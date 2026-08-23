#!/usr/bin/env bash
# Toxline statik site -> Hostinger FTP yukleyici
# Kullanim:
#   ./deploy.sh          -> gerekli dosyalari sunucuya yukler
#   ./deploy.sh --test   -> sadece baglantiyi dener, dosya yollamaz
#   ./deploy.sh index.html style.css   -> sadece verilen dosyalari yukler
set -uo pipefail
cd "$(dirname "$0")"

# --- siteye gereken dosyalar (beyaz liste) ---
SITE_FILES=(
  index.html hakkimizda.html gizlilik.html 404.html
  style.css app.js
  .htaccess robots.txt sitemap.xml
  googleb59edf7a8b9f8c69.html
  favicon.png apple-touch-icon.png og-image.jpg
  dagci-logo.webp dagci-logo-cream.webp dagci-desen.webp
  dagci-doga.webp dagci-hero.mp4 dagci-hero-poster.webp
  toxline-sandaloz-sakizli-yesil-elma-sirkesi-500ml.webp
  toxline-sandaloz-sakizli-cay-100gr.webp
  toxline-sandaloz-sakizli-macun-450gr.webp
  fonts/fraunces-latin.woff2 fonts/fraunces-latin-ext.woff2
  fonts/inter-latin.woff2 fonts/inter-latin-ext.woff2
)

# --- .env oku ---
if [ ! -f .env ]; then
  echo "HATA: .env dosyasi yok." >&2; exit 1
fi
while IFS='=' read -r key val; do
  case "$key" in ''|'#'*) continue ;; esac
  key="${key// /}"
  val="${val%$'\r'}"
  val="${val#\"}"; val="${val%\"}"
  val="${val#\'}"; val="${val%\'}"
  export "$key=$val"
done < .env

: "${FTP_HOST:=}"; : "${FTP_USER:=}"; : "${FTP_PASS:=}"
: "${FTP_PROTOCOL:=ftp}"; : "${FTP_PORT:=}"; : "${FTP_REMOTE_DIR:=/public_html}"

missing=()
[ -n "$FTP_HOST" ] || missing+=(FTP_HOST)
[ -n "$FTP_USER" ] || missing+=(FTP_USER)
[ -n "$FTP_PASS" ] || missing+=(FTP_PASS)
if [ ${#missing[@]} -gt 0 ]; then
  echo "HATA: .env icinde eksik alan: ${missing[*]}" >&2; exit 1
fi

# --- protokol / port ---
EXTRA=()
case "$FTP_PROTOCOL" in
  ftp)  SCHEME=ftp;  [ -n "$FTP_PORT" ] || FTP_PORT=21 ;;
  ftps) SCHEME=ftp;  [ -n "$FTP_PORT" ] || FTP_PORT=21; EXTRA+=(--ssl-reqd -k) ;;
  sftp) SCHEME=sftp; [ -n "$FTP_PORT" ] || FTP_PORT=65002; EXTRA+=(-k) ;;
  *) echo "HATA: FTP_PROTOCOL ftp, ftps veya sftp olmali (su an: $FTP_PROTOCOL)" >&2; exit 1 ;;
esac

DIR="/${FTP_REMOTE_DIR#/}"; DIR="${DIR%/}"
BASE="$SCHEME://$FTP_HOST:$FTP_PORT"
CURL=(curl --silent --show-error --fail --connect-timeout 20 --ftp-create-dirs
      --user "$FTP_USER:$FTP_PASS" "${EXTRA[@]}")

echo "Sunucu : $SCHEME://$FTP_HOST:$FTP_PORT$DIR/"
echo "Kullanici: $FTP_USER"
echo

# --- baglanti testi ---
if ! "${CURL[@]}" --list-only "$BASE$DIR/" > /tmp/toxline-ls.$$ 2>/tmp/toxline-err.$$; then
  echo "BAGLANTI BASARISIZ:" >&2; cat /tmp/toxline-err.$$ >&2
  rm -f /tmp/toxline-ls.$$ /tmp/toxline-err.$$; exit 1
fi
echo "Baglanti OK. Sunucudaki mevcut dosyalar:"
sed 's/^/  /' /tmp/toxline-ls.$$ | head -30
rm -f /tmp/toxline-ls.$$ /tmp/toxline-err.$$
echo

if [ "${1:-}" = "--test" ]; then
  echo "(--test modu: dosya yuklenmedi)"; exit 0
fi

# --- yuklenecek dosyalar ---
if [ $# -gt 0 ]; then FILES=("$@"); else FILES=("${SITE_FILES[@]}"); fi

ok=0; fail=0
for f in "${FILES[@]}"; do
  if [ ! -f "$f" ]; then
    printf '  !! %-24s yerelde yok, atlandi\n' "$f"; fail=$((fail+1)); continue
  fi
  size=$(du -h "$f" | cut -f1)
  if "${CURL[@]}" -T "$f" "$BASE$DIR/$f" 2>/tmp/toxline-err.$$; then
    printf '  OK %-24s %s\n' "$f" "$size"; ok=$((ok+1))
  else
    printf '  HATA %-22s %s\n' "$f" "$(cat /tmp/toxline-err.$$)"; fail=$((fail+1))
  fi
  rm -f /tmp/toxline-err.$$
done

echo
echo "Bitti: $ok yuklendi, $fail hata."
[ "$fail" -eq 0 ] || exit 1
