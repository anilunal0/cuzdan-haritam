# Cüzdan Haritam

Kredi kartı ekstresini (İş Bankası Maximum PDF) tarayıcıda okuyup harcamaları türlerine ayıran, telefonda uygulama gibi çalışan sayfa.

- Depoda hiçbir harcama verisi yoktur. Ekstre ve kayıtlar yalnızca kullananın tarayıcısında kalır.
- Yedek almak ve geri yüklemek Ayarlar'dadır. Yedek dosyasını bu depoya koyma, içinde harcamaların olur.
- PDF okuma için [pdf.js](https://github.com/mozilla/pdf.js) kullanır (Apache 2.0).

## Şifreli PDF kasası

PDF'ler tarayıcıda AES-256-GCM ile şifrelenir ve kullanıcının **ayrı, özel** deposuna konur. Bu depoya hiçbir PDF konmaz.
Anahtar parola, 6 rakamlı PIN ve rastgele 120 bitlik anahtar kodundan türetilir (PBKDF2-SHA256, 600.000 tur). Üçünden biri kaybolursa dosyalar açılamaz.
