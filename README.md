# BPR 103 Ödev 2 – Kafe Sipariş Sistemi

- Ders Kodu: BPR 103
- Ders Adı: Web Tasarımı ve Kodlama
- Dönem: 2026-2027 Güz
- Öğretim Elemanı: Öğr. Gör. Hüseyin Umut Yüksel
- Ödev No: 2
- Ödev Adı: Kafe Sipariş Sistemi
- Öğrenci Adı Soyadı: Arda Ataseven
- Öğrenci No: 260053005
- Program: Bilgisayar Programcılığı
- GitHub Kullanıcı Adı: theardata7
- GitHub Repo Linki: https://github.com/theardata7/bpr103-odev2-api-260053005, https://github.com/theardata7/bpr103-odev2-web-260053005
- Yayın Adresi (Ön Yüz): https://theardata7.github.io/bpr103-odev2-web-260053005/
- API Adresi: Yerel geliştirme için http://localhost:3000

## Velmora Beach Café • Geliştirme sürümü

Velmora menüsü 13 kategoride 168 ürün içerir. Ödev 2 fiyat tavanı nedeniyle 48 fiyat 2000 TL ile sınırlandı. Node 24.2+ ile klasörde `npm ci` ardından `npm run dev` çalıştırın.

Önce API'yi başlatın. Tarayıcıda http://localhost:5173 adresini açın.

- Kategori, metin araması, stok, vejetaryen seçimi ve fiyat sıralaması sunucuda çalışır.
- [Frankfurter v2](https://frankfurter.dev/) üzerinden https://api.frankfurter.dev/v2/rates?base=TRY&quotes=EUR,USD çağrılır. Bağlantı yoksa TL kullanılır.
- Vite ve sade JavaScript kullanıldı. canvas-confetti başarılı sipariş sonrasında kutlama animasyonu oluşturur.
- Sepet, masa siparişi ve takip ekranı eklenmiştir. Yönetim ve canlı API yayını sonraki aşamadır.

Geliştirme desteği ve kapak görseli için ChatGPT kullanıldı.

Ödev 1 tasarımı, sepet, rezervasyon ve tema tercihleri uyarlandı. Görseller ilk sitenin herkese açık img klasöründen gelir. İki sitenin tarayıcı kayıtları ayrı tutulur.

GitHub Pages önizlemesi, sunucunun önceden hesapladığı kategori, stok, vejetaryen ve sıralama sonuçlarını kullanır. Serbest arama yerel API ile kullanılabilir. Canlı API hazır olduğunda VITE_API_URL değerini Render kök adresi olarak ayarlayıp npm run build çalıştırın. docs klasörünü main dalına gönderin.

### Sipariş akışı

Sepet yalnızca ürün numarası ve adetlerini içerir; masa numarası ile birlikte POST isteğiyle API'ye gönderilir. API güncel fiyatla kesin tutarı hesaplar. Başarılı yanıt sonrası sepet boşalır, son sipariş numarası tarayıcıya kaydedilir. Sorgula butonu siparişi API'den tekrar ister. Başarısız işlemde bütün hata mesajları listelenir ve sepet korunur. GitHub Pages üzerindeki kayıtlı menü önizlemesi canlı API kurulmadan sipariş göndermez.
