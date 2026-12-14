# Dağcı Doğal Ürünler — Toxline

Dağcı Doğal Ürünler için yaptığım site; canlı adres: https://toxline.com.tr.

![HTML5](https://img.shields.io/badge/HTML5-E34F26) ![CSS3](https://img.shields.io/badge/CSS3-1572B6) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E) ![Apache](https://img.shields.io/badge/Apache%20.htaccess-D22128)

![Toxline sitesinin açılışı](docs/vitrin/acilis.gif)

![Toxline sitesi dizüstünde](docs/vitrin/kapak.jpg)

## Ne işe yarar

Dağcı Doğal Ürünler'in Toxline serisini tanıtır. Ziyaretçiler ürünleri, içerik ve kullanım bilgilerini, üretim hikâyesini ve marka hakkındaki bilgileri inceleyebilir. Ürün bağlantıları sipariş için ayrı bir siteye, iletişim bağlantıları WhatsApp'a yönlendirir; bu sitede sepet veya ödeme akışı yoktur.

## Özellikler

- Tam ekran tanıtım videosu ve videonun sesini açıp kapatma düğmesi
- Sirke, çay ve macun için ürün kartları ve dış sipariş bağlantıları
- İçerik, kullanım adımları ve üretim bilgileri bölümleri
- Hakkımızda ve Gizlilik Politikası sayfaları
- Mobil menü ve farklı ekran genişliklerine uyumlu düzen
- Kaydırdıkça beliren bölümler ve azaltılmış hareket tercihine uyum
- Kabul veya ret seçeneği sunan, tercihi tarayıcıda saklayan çerez bildirimi; gizlilik sayfasından tercihi sıfırlama
- WhatsApp iletişim bağlantıları

## Ekran görüntüleri

### Anasayfa

![Anasayfa](docs/vitrin/anasayfa.png)

### Hakkımızda

![Hakkımızda sayfası](docs/vitrin/hakkimizda.png)

### Telefonda

![Mobil görünüm](docs/vitrin/mobil.png)

<details>
<summary>Ham ekran görüntüleri</summary>

![Anasayfa ham görüntüsü](docs/screenshots/1-anasayfa.png)
![Hakkımızda ham görüntüsü](docs/screenshots/2-hakkimizda.png)
![Gizlilik ham görüntüsü](docs/screenshots/3-gizlilik.png)
![Mobil anasayfa ham görüntüsü](docs/screenshots/m1-anasayfa.png)
![Mobil hakkımızda ham görüntüsü](docs/screenshots/m2-hakkimizda.png)
![Mobil gizlilik ham görüntüsü](docs/screenshots/m3-gizlilik.png)

</details>

## Teknolojiler

- HTML5, CSS3 ve JavaScript; derleme adımı olmayan statik site
- Yerel Fraunces ve Inter yazı tipleri, WebP görseller ve MP4 tanıtım videosu
- Hostinger üzerinde Apache/LiteSpeed uyumlu `.htaccess` yapılandırması

## Yerelde görüntüleme

Depoyu indirdikten sonra kök dizindeki `index.html` dosyasını bir tarayıcıda açın. Yerel HTTP sunucusu kullanmak isterseniz proje kökünde `python -m http.server 8000` komutunu çalıştırıp `http://localhost:8000` adresine gidin. Diğer sayfalar `hakkimizda.html` ve `gizlilik.html` dosyalarıdır.

## Proje yapısı

```text
index.html, hakkimizda.html, gizlilik.html  Sayfalar
app.js, style.css                        Etkileşim ve görünüm
.htaccess, robots.txt, sitemap.xml       Sunucu ve arama motoru dosyaları
deploy.sh                                FTP yükleme betiği
docs/vitrin/, docs/screenshots/          Portföy görselleri
DESIGN.md                                 Uygulanan tasarım sistemi
```

## Yayına alma

Site Hostinger'da statik olarak yayınlanır. `.htaccess` kanonik adrese yönlendirme, özel 404 sayfası, sıkıştırma, önbellek ve güvenlik başlıklarını tanımlar. `deploy.sh`, yalnızca betikte listelenen site dosyalarını yükler; `docs/` görselleri yükleme listesinde değildir.

Betik, depo kökündeki ve sürüm kontrolü dışında tutulan `.env` dosyasından şu değişkenleri okur:

| Değişken | Amaç |
| --- | --- |
| `FTP_HOST` | Sunucu adı; zorunlu |
| `FTP_USER` | Kullanıcı adı; zorunlu |
| `FTP_PASS` | Parola; zorunlu |
| `FTP_PROTOCOL` | `ftp`, `ftps` veya `sftp`; isteğe bağlı |
| `FTP_PORT` | Protokole göre seçilen portu geçersiz kılmak için; isteğe bağlı |
| `FTP_REMOTE_DIR` | Uzak hedef dizin; isteğe bağlı |

`curl` ve Bash gereklidir. Bağlantıyı sınamak için `./deploy.sh --test`, tüm listelenen dosyaları yüklemek için `./deploy.sh`, yalnızca seçilen dosyaları yüklemek için `./deploy.sh index.html style.css` kullanılır. Bu komutlar uzak sunucuya bağlanır; yerel görüntüleme için gerekli değildir.

## Lisans

Kod portföy amacıyla paylaşılmıştır. Marka, logo, ürün görselleri, videolar ve metinler Dağcı Doğal Ürünler'e aittir; izinsiz kullanılamaz.

Kod: Mehmet Akif Günhan.
