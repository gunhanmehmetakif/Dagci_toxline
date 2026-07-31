# Dağcı Doğal — Tasarım Sistemi

Bu belge, `style.css` içinde **fiilen uygulanan** sistemi anlatır. Değerler oradaki CSS
değişkenlerinden alınmıştır; tasarımda bir değişiklik yaparken önce burayı güncelleyin.

Tasarım dili tek cümleyle: **toprak paleti, editoryal serif, sinematik ve sakin.**
Süs değil, boşluk ve tipografi taşır. Gölge yerine 1 px çizgi, parlak renk yerine ton farkı.

---

## Renkler

`:root` içinde tanımlıdır.

| Değişken | Değer | Kullanım |
|---|---|---|
| `--ink` | `#12180F` | En koyu zemin; hero, final CTA, footer. Ana metin rengi. |
| `--forest` | `#1C3325` | Kurumsal ana yeşil; dolu butonlar, ticker, koyu bölümler, kaydırma çubuğu. |
| `--moss` | `#2E5639` | Etkileşim yeşili; bağlantılar, ikonlar, hover durumları, `::selection`. |
| `--sage` | `#7E9A80` | Soluk yeşil. Yalnızca ikincil vurgular için; gövde metninde kullanmayın. |
| `--bone` | `#F5F1E6` | Kart ve kutu zemini; koyu bölümlerde metin rengi. |
| `--cream` | `#FCFAF5` | Sayfa zemini (marka deseninin altında taban renk). |
| `--paper` | `#FAF9F3` | Desen üzerindeki yazı zemini (`.plate`) ve açık butonlar (`.btn--light`). |
| `--gold` | `#B8974E` | Aksan; sıra numaraları, madde imleri, odak halkası (`:focus-visible`). |
| `--clay` | `#A8794F` | Nadir sıcak aksan. |
| `--line` | `rgba(28,51,37,.14)` | Açık zeminde 1 px ayırıcı. |
| `--line-light` | `rgba(245,241,230,.16)` | Koyu zeminde 1 px ayırıcı. |

Koyu bölümlerde metin `rgba(245,241,230,…)` opaklık kademeleriyle kurulur:
`.82` ana metin, `.66` ikincil, `.5` etiket.

## Tipografi

İki aile: başlıklarda organik serif, gövdede teknik sans.

- **Fraunces** (`--f-display`) — `h1,h2,h3` ve rakamsal vurgular. Ağırlık 300–400,
  `letter-spacing:-.018em`, `line-height:1.06`. Büyük boyutta italik kesim (`.serif-em`)
  marka sesinin imzasıdır.
- **Inter** (`--f-body`) — gövde, etiket, buton. Ağırlık 300–500.

Ölçek sınıfları akışkandır (`clamp`), ayrı mobil değer gerekmez:

| Sınıf | Boyut |
|---|---|
| `.display` | `clamp(2.9rem, 8.4vw, 7rem)` |
| `.h2` | `clamp(2rem, 4.6vw, 3.9rem)` |
| `.h3` | `clamp(1.3rem, 1.9vw, 1.75rem)` |
| `.lead` | `clamp(1.05rem, 1.35vw, 1.3rem)`, ağırlık 300 |
| gövde | `clamp(.98rem, .4vw + .9rem, 1.06rem)`, `line-height:1.7` |
| `.eyebrow` | `.7rem`, `letter-spacing:.22em`, büyük harf, önünde 26 px çizgi |

Bazı bölüm başlıkları `--f-body` ile 500 ağırlıkta kurulur (`.feats h3`, `.step h3`,
`.why__i h3`, `.tl h3`). Bu bilinçlidir: serif yalnızca üst kademede kalır.

## Yerleşim

- `--max: 1320px` — içerik genişliği (`.wrap`).
- `--pad: clamp(1.25rem, 5vw, 5.5rem)` — yatay kenar boşluğu.
- `--gap: clamp(4.5rem, 11vw, 9.5rem)` — bölümler arası dikey ritim (`.section`).

Kırılma noktaları yalnızca ikidir: **600 px** (ürün/adım/sertifika ızgaraları çoklu sütuna
geçer) ve **900 px** (masaüstü menü açılır, split düzenler iki sütuna ayrılır).

## Köşeler

Şekil dili **köşeli**dir; yumuşak değil.

- Kart, medya kutusu, koyu bölüm kutuları: **3–4 px**.
- Kaydırma çubuğu: **2 px**.
- Tam kapsül (`100px`) **yalnızca** buton, etiket (`.card__tag`) ve marka rozetlerinde.

Yeni bir bileşende kapsül kullanmadan önce iki kez düşünün — sistemin geri kalanı keskindir.

## Marka deseni

`dagci-desen.webp` — yeşil elma dilimleri, defne/biberiye yaprakları ve sandaloz sakızı
taneleriyle kurulmuş seyrek bir örüntü. Sayfa zeminidir; `body` üzerinde döşenir.

- Üstünde `--desen-perde` (varsayılan `.45`) opaklığında krem perde vardır. Metin
  okunurluğunu bu perde korur. Deseni belirginleştirmek için değeri düşürün, soldurmak
  için yükseltin — tek dokunuşla ayarlanır.
- Döşeme genişliği `1200px`. Motif boyutu buradan ayarlanır; küçültmek deseni sıklaştırır.
- Desenin kendi zemini `#F7F5F2`, yani `--cream` ile neredeyse aynı; ek olarak
  `background-color:var(--cream)` taban olarak durur, görsel yüklenmezse sayfa bozulmaz.
- **Koyu bantlarda kullanılmaz.** Desen açık renkli olduğu için ink/forest zeminde
  motifler kaybolur, bant yalnızca grileşir. Koyu bölümler kendi zeminleriyle desenin
  üstünü kapatır.
- Kart, pano ve ızgara hücreleri donuktur (`--bone` / `--cream`); desenin üzerinde ayrı
  bir katman gibi durmaları bilinçlidir, derinlik buradan gelir.

## Yazı zemini (`.plate`)

Desen üzerinde kalan yazılar `--paper` zeminle sarılır. Zemin, dikdörtgen bir kutu değil
**yazının kendi şeklidir**: her satır kutusu ayrı boyanır, satır sonlarında kenar metnin
bittiği yerde biter.

Bunun tek yolu inline kutulardır, bu yüzden zemin blok öğeye değil içindeki
`<span class="plate">` öğesine uygulanır:

```html
<h2 class="h2"><span class="plate">Acele etmeyen bir üretim.</span></h2>
```

Blok öğe blok kalır — kenar boşlukları, `max-width` ölçüleri ve `text-wrap:balance`
çalışmaya devam eder. `box-decoration-break:clone` padding ve köşeyi her satırda tekrarlar.

Kurallar:

- **Yalnızca desenin göründüğü yerlerde** kullanılır. Koyu bantlardaki yazılara asla
  eklenmez — krem zemin, açık metnin altında ters etki yapar.
- Donuk panoların (kart, `.formula`, `.mission`, `.legal__note`, ızgara hücreleri, künye
  tablosu) içindeki yazılara eklenmez; o yüzeyler zaten zemin sağlar.
- Başlıklarda satır aralığı `1.36`'ya açılır, yoksa sıkı satırlarda (`1.06`) zemin
  kutuları üst üste biner ve etki kaybolur.
- `.eyebrow` bir flex kutudur (içinde çizgi taşır); `inline`'a çevrilmez, `.eyebrow.plate`
  kuralıyla tek parça zemin alır.
- Kendi çerçevesi olan öğelere (`.brands b` rozetleri, `.allprod a` bağlantısı) eklenmez;
  çift çerçeve görüntüsü oluşur.

## Derinlik

Gölge neredeyse yoktur. Katman hissi ton farkı ve 1 px çizgiyle kurulur.

Tek istisna kart hover'ıdır: `0 26px 60px -30px rgba(18,24,15,.42)` — geniş, yumuşak,
neredeyse görünmez. Yüzen WhatsApp butonu bunun dışındadır.

Izgaralar (`.blend`, `.timeline`, `.why`, `.certs`) `gap:1px` + zemin rengi tekniğiyle
çizilir; ayrı `border` tanımlanmaz.

## Hareket

- `--ease: cubic-bezier(.22,.61,.36,1)` — tüm geçişlerde bu kullanılır.
- Süreler: mikro etkileşim `.2–.4s`, bileşen geçişi `.5–.8s`, sahne geçişi `.95–1.6s`.
- `.rv` sınıfı IntersectionObserver ile görünüre girince açılır; `data-d="1|2|3"` ile
  kademeli gecikme verilir.
- Ana sayfada `body.intro`, ilk ~2 saniye yalnızca videoyu gösterip arayüzü sonra açar.
- `prefers-reduced-motion` altında tüm animasyon ve geçişler `.01ms`'ye indirilir,
  `.rv` doğrudan görünür hâle gelir. Yeni bileşenler bu kurala uymak zorundadır.

## Bileşenler

**Nav** — `data-mode` niteliğiyle iki durumu vardır: hero üzerindeyken `over` (şeffaf,
krem logo), kaydırınca `solid` (bulanık krem zemin, renkli logo, kısalan yükseklik).

**Butonlar** — `.btn` temeldir; hover'da 2 px yukarı kalkar.
`--solid` (forest/bone), `--light` (`--paper`/ink), `--ghost` (1 px çerçeve).
Birincil eylem daima `--solid`'tir; açık butonlar koyu zeminlerde ikincil olarak durur.

**Kartlar** — `.card` hover'da yükselir, ürün görseli büyür ve altındaki elips gölge
daralır. Şeffaf PNG'lerin "masaya oturmuş" hissi buradan gelir.

**Kaydırma çubuğu** — tarayıcının kendi çubuğu gizlidir (yerleşim genişliğini
etkilememesi için). Yerine `.oscroll` rayı geçer: 1 px nötr kılavuz çizgi + 3 px
çubuk. Arkasındaki bölüm koyuya döndüğünde `app.js` `data-tone="dark"` ekler ve ray
krem tona geçer. Mobilde ve dokunmatik cihazlarda gizlidir.

**Yasal metinler** — `.legal` bloğu, `74ch` ölçü genişliğinde uzun metin için.
Doldurulması gereken alanlar `.fill` ile işaretlenir.

## Erişilebilirlik

- `:focus-visible` → 2 px `--gold` halka, 3 px offset. Kaldırmayın.
- Her sayfada `.skip` atlama bağlantısı ve tek bir `<h1>` bulunur.
- Dekoratif görseller `aria-hidden` veya boş `alt` alır; anlam taşıyanlar açıklayıcı `alt`.
- Koyu bölümlerde metin opaklığını `.6`'nın altına indirmeyin — kontrast düşer.

## Varlıklar

Görseller **WebP** olarak sunulur; sosyal paylaşım görseli (`og-image.jpg`) JPG kalır,
çünkü bazı crawler'lar WebP okumaz. `dagci-logo.png` ve `dagci-logo-cream.png` dosyaları
sitede kullanılmaz; favicon ve WebP türevlerinin üretildiği **kaynak dosyalardır**, silmeyin.

Site `https://www.toxline.com.tr/` adresinde yayınlanır. `og:url`, `og:image` ve
`canonical` etiketleri her sayfada bu adrese göre yazılmıştır; alan adı değişirse
dört sayfada da güncellenmelidir.

Yeni bir görsel eklerken: gerçek gösterim boyutunun ~3 katında üret, WebP'ye çevir,
`<img>` üzerine `width`/`height` yaz (yerleşim kaymasını önler) ve ekranın altında
kalanlara `loading="lazy"` ekle.
