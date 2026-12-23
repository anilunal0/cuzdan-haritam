# Cüzdan

Banka uygulamasının ekran görüntülerini ve PDF ekstreleri cihazda okuyan, mobil öncelikli harcama takip uygulaması.

- Ekran görüntüsünden harcama okuma (tutarlar iki kez okunur, şüpheliler onaya sunulur, tekrarlar ayıklanır)
- Ekstre yükleme, tek satırla hızlı giriş, sabit ödemeler ve kredi takibi; ekran görüntüsünden gelen kayıtlar ekstreyle eşleşir
- Riskli harcama uyarıları: banka kesintileri, abonelik ve fatura artışı, çift çekim, tanınmayan işlem
- Anahtar sözcük ve marka tabanlı otomatik kategori tahmini
- Dönem karşılaştırması, kategori limitleri, gelecek dönem yükümlülükleri
- Harcama görünümleri: baloncuk, halka, kutular, takvim, akış, şehir, kavanoz; seçilebilir kısa bilgiler
- Son üç ay ortalamasıyla kategori ve işyeri karşılaştırması, düzenli ödemeler, ay özeti
- Bildirimler: ödeme günü, limit, ortalama üstü harcama, çift çekim, zam, fiyat alarmı; takvim (.ics) hatırlatıcısı
- Çevrimdışı çalışma
- Excel tablosu (.xlsx): önce ekranda önizleme, sonra kaydedilecek yeri seçerek kaydetme ya da paylaşma
- Birikim takibi: altın, gümüş, döviz ve diğer varlıklar için canlı fiyatla değerleme, kâr/zarar, hedef ve gelişim
- Görünüm: varlıkları etkileyen gelişmeler sade bir neden zinciriyle, bugünkü fiyata göre yüzde değişim grafiği (1 ay, 3 ay, 1 yıl), kurum beklentileri (`gundem.json`, 8 günden eskiyse yön gösterilmez). Altın ve gümüşte aralık piyasa oynaklık göstergesinden, orta çizgi TCMB anketindeki dolar beklentisinden hesaplanır. Yatırım tavsiyesi değildir
- TÜRK teması: dantel, kilim motifleri, Boğaz ve çay, Anıtkabir ve ay yıldız
- Telefona ekleme ve bildirim açma için adım adım anlatım
- Günlük bildirim: `.github/workflows/bildirim.yml` günde bir kez kayıtlı telefona içeriksiz bir sinyal gönderir, bildirimi telefon kendi kayıtlarından hazırlar. Telefonun adresi `TELEFON` adlı gizli ayardadır
- Ay özeti: yeni dönem yüklendiğinde ana ekranda açılan, okunduktan birkaç gün sonra ayrıntılara taşınan kartlı özet
- Fatura ve abonelik değişimleri, saat seçerek Hatırlat, işlem yapılmayan önemli bildirimlerin yinelenmesi, eski hatırlatmaların kendiliğinden silinmesi
- Harcama ve Birikim arasında sağa sola kaydırarak geçiş
- Hazır temalar, kullanıcı teması oluşturma, yılbaşı ve yağmur efektleri
- Öğretici, tutar gizleme, tarihe göre değişen varsayılan tema (15 Aralık - 6 Ocak: Yılbaşı)
- Kuyumcu fiyatı (Altınkaynak düzeyine oranlanır, `kuyumcu.json`) ya da serbest piyasa seçeneği
- Favori fiyatlar: seçilen altın ve döviz fiyatları Birikim ekranının üstünde
- Yedekleme ve geri yükleme

Tüm veriler kullanıcının cihazında saklanır. Bu depo kişisel veri içermez; yedek dosyaları ve ekstreler depoya eklenmemelidir.

Fiyat verisi: [Truncgil Finans](https://finans.truncgil.com), yedek olarak [Gramhane](https://api.gramhane.com). Bu servislere yalnızca fiyat isteği gönderilir, kullanıcı verisi gönderilmez.

Görsel okuma: [Tesseract.js](https://github.com/naptha/tesseract.js) ve Türkçe dil verisi (Apache 2.0), `ocr/` klasöründe; yalnızca ilk kullanımda iner.

PDF okuma: [pdf.js](https://github.com/mozilla/pdf.js) (Apache 2.0).

Yazı tipi: [Red Hat Display](https://github.com/RedHatOfficial/RedHatFont) (SIL Open Font License 1.1), `yazi/` klasöründe.

## Kaynak ve yayın dosyaları

Kod `kaynak/` klasöründedir. `node kaynak/yapi.mjs <sürüm>` komutu bunları tek dosyada (`app.js`) birleştirir ve `index.html` sayfasını üretir. Kökteki `app.js` ile `index.html` elle değiştirilmez.
