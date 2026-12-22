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
- Sepet, masa siparişi ve takip ekranı eklenmiştir. Yönetim sekmesi yerel API ile çalışır. Canlı API yayını bekleniyor.

Geliştirme desteği ve kapak görseli için ChatGPT kullanıldı.

Ödev 1 tasarımı, sepet, rezervasyon ve tema tercihleri uyarlandı. Görseller ilk sitenin herkese açık img klasöründen gelir. İki sitenin tarayıcı kayıtları ayrı tutulur.

GitHub Pages önizlemesi, sunucunun önceden hesapladığı kategori, stok, vejetaryen ve sıralama sonuçlarını kullanır. Serbest arama yerel API ile kullanılabilir. Canlı API hazır olduğunda VITE_API_URL değerini Render kök adresi olarak ayarlayıp npm run build çalıştırın. docs klasörünü main dalına gönderin.

### Sipariş akışı

Sepet yalnızca ürün numarası ve adetlerini içerir; masa numarası ile birlikte POST isteğiyle API'ye gönderilir. API güncel fiyatla kesin tutarı hesaplar. Başarılı yanıt sonrası sepet boşalır, son sipariş numarası tarayıcıya kaydedilir. Sorgula butonu siparişi API'den tekrar ister. Başarısız işlemde bütün hata mesajları listelenir ve sepet korunur. GitHub Pages üzerindeki kayıtlı menü önizlemesi canlı API kurulmadan sipariş göndermez.

## Müşteri ve Yönetim

- Müşteri menüden ürün seçebilir, adedi değiştirebilir ve yerel API ile masasına sipariş verebilir. Son sipariş numarası ve sekme seçimi tarayıcıda saklanır.
- Yönetim sekmesi istatistikleri ve kategori dağılımını gösterir. Ürün ekleme, düzenleme ve onaylı silme desteklenir.
- Masa siparişleri en yeniden eskiye sıralanır. Personel siparişleri durumlarına göre süzebilir, hazırlanan siparişi iptal edebilir veya bir sonraki duruma geçirebilir.

[Müşteri ekranı](ekran-goruntuleri/musteri.jpg) ve [yerel yönetim ekranı](ekran-goruntuleri/yonetim.jpg)

## Kurulum ve bilinen sınırlar

İki depoda da Node.js 24.2+ ile npm install ve npm run dev çalıştırın. Web tarafında http://localhost:5173/menu.html adresine gidin. Üretim için VITE_API_URL değişkenini son eğik çizgi olmadan servis adresine ayarlayın ve npm run build çalıştırın. docs dizini Pages kaynağıdır.

Ücretsiz Render servisi boşta kaldığında uyuyabilir. İlk istek gecikebilir. JSON dosyalarındaki değişiklikler geçici dosya sistemi nedeniyle yeniden dağıtımda kaybolabilir. Kalıcı kullanım için veritabanı gerekir. Eğitim projesinde kullanıcı girişi bulunmaz. Gerçek müşteri verisi girilmemelidir.
