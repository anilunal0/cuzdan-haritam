# Cüzdan

Kredi kartı ekstrelerini (Türkiye'de sık kullanılan bankaların PDF ekstreleri) cihazda işleyen, mobil öncelikli harcama takip uygulaması.

- Ekstre yükleme, elle harcama ve kredi takibi
- Anahtar sözcük ve marka tabanlı otomatik kategori tahmini
- Dönem karşılaştırması, kategori limitleri, gelecek dönem yükümlülükleri
- Harcama görünümleri: baloncuk, halka, kutular, takvim, akış, şehir, kavanoz; seçilebilir kısa bilgiler
- Son üç ay ortalamasıyla kategori ve işyeri karşılaştırması, düzenli ödemeler, ay özeti
- Bildirimler: ödeme günü, limit, ortalama üstü harcama, çift çekim, zam, fiyat alarmı; takvim (.ics) hatırlatıcısı
- Çevrimdışı çalışma, CSV dışa aktarma
- Birikim takibi: altın, gümüş, döviz ve diğer varlıklar için canlı fiyatla değerleme, kâr/zarar, hedef ve gelişim
- Hazır temalar, kullanıcı teması oluşturma, yılbaşı ve yağmur efektleri
- Öğretici, tutar gizleme, tarihe göre değişen varsayılan tema (15 Aralık - 6 Ocak: Yılbaşı)
- Kuyumcu fiyatı (Altınkaynak düzeyine oranlanır, `kuyumcu.json`) ya da serbest piyasa seçeneği
- Favori fiyatlar: seçilen altın ve döviz fiyatları Birikim ekranının üstünde
- Yedekleme ve geri yükleme

Tüm veriler kullanıcının cihazında saklanır. Bu depo kişisel veri içermez; yedek dosyaları ve ekstreler depoya eklenmemelidir.

Fiyat verisi: [Truncgil Finans](https://finans.truncgil.com), yedek olarak [Gramhane](https://api.gramhane.com). Bu servislere yalnızca fiyat isteği gönderilir, kullanıcı verisi gönderilmez.

PDF okuma: [pdf.js](https://github.com/mozilla/pdf.js) (Apache 2.0).
