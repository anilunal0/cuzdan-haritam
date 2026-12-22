// Ekstre okuyucu: pdf.js'in verdiği metin parçalarından işlemleri çıkarır, firmayı ve kategoriyi bulur.
(function (kok) {
  // [desen, firma adı, kategori] : bilinen firmalar. Büyük harfe çevrilmiş açıklamada aranır.
  const BILINEN = [
    ['DEICHMANN', 'Deichmann', 'alisveris'],
    ['TRENDYOL', 'Trendyol', 'alisveris'],
    ['HEPSIBURADA', 'Hepsiburada', 'alisveris'],
    ['AMAZON', 'Amazon', 'alisveris'],
    ['(^|\\W)N11(\\W|$)', 'n11', 'alisveris'],
    ['GETIR|GETİR', 'Getir', 'market'],
    ['YEMEKSEPETI|YEMEK SEPETI', 'Yemeksepeti', 'yeme'],
    ['MIGROS|MİGROS', 'Migros', 'market'],
    ['CARREFOUR', 'CarrefourSA', 'market'],
    ['APPLE.COM', 'Apple', 'fatura'],
    ['NETFLIX', 'Netflix', 'fatura'],
    ['YOUTUBE', 'YouTube', 'fatura'],
    ['SPOTİFY|SPOTIFY', 'Spotify', 'fatura'],
    ['BIM A', 'BİM', 'market'],
    ['MAVI JEANS', 'Mavi Jeans', 'alisveris'],
    ['TT MOBIL', 'Türk Telekom Mobil', 'fatura'],
    ['TURKCELL', 'Turkcell', 'fatura'],
    ['VODAFONE', 'Vodafone', 'fatura'],
    ['TURKNET', 'TurkNet', 'fatura'],
    ['DOMİNOS|DOMINOS', "Domino's", 'yeme'],
    ['BUBILET', 'Bubilet', 'eglence'],
    ['A101', 'A101', 'market'],
    ['SİMİTÇİ', 'Simitçi Dünyası', 'yeme'],
    ['LCWAIKIKI|LC WAIKIKI', 'LC Waikiki', 'alisveris'],
    ['IKEA.*RESTORAN', 'IKEA Restoran', 'yeme'],
    ['IKEA', 'IKEA', 'ev'],
    ['^SOK |ŞOK ', 'ŞOK', 'market'],
    ['YILLIK ÜCRET', 'Kart yıllık ücreti', 'fatura'],
  ];
  // Tanınmayan firmalar için adın içindeki ipuçları.
  const IPUCU = [
    [/PETROL|AKARYAKIT|OPET|SHELL|TOTAL|AYTEMIZ|AYTEMİZ|LUKOIL/, 'yakit'],
    [/MARKET|GROSS|GIDA|MANAV|KASAP|BAKKAL|FIRIN|KURUYEM/, 'market'],
    [/ECZANE|HASTANE|KLINIK|KLİNİK|OPTIK|OPTİK|MEDIKAL|MEDİKAL/, 'saglik'],
    [/KUYUM|ALTIN|SARRAF/, 'kuyum'],
    [/CAFE|KAFE|COFFEE|KAHVE|DÖNER|DONER|KEBAP|PIZZA|BURGER|RESTORAN|RESTAURANT|LOKANTA|PASTANE|TATLI|SİMİT|SIMIT|ASPAVA|KANTİN|KANTIN|BÖREK|PİDE|ÇORBA|UNLU/, 'yeme'],
    [/GIYIM|GİYİM|AYAKKABI|TEKSTIL|TEKSTİL|JEANS|AKSESUAR|KOTON|DEFACTO|ZARA|FLO /, 'alisveris'],
    [/BELEDIYE|BELEDİYE|OTOPARK|EGO|METRO|TAKSI|TAKSİ|TCDD|HGS|OGS|TURIZM|TURİZM|HAVAYOL/, 'ulasim'],
    [/FATURA|FAT\.|ELEKTRIK|ELEKTRİK|DOGALGAZ|DOĞALGAZ|SIGORTA|SİGORTA|FAİZ|ÜCRETİ|KKDF|BSMV/, 'fatura'],
    [/SINEMA|SİNEMA|BILET|BİLET|TIYATRO|TİYATRO|STEAM|PLAYSTATION|OYUN/, 'eglence'],
    [/YAPI|MOBILYA|MOBİLYA|NALBUR|ÇİÇEK|CICEK|HALI|KIRTASIYE|KIRTASİYE|KOÇTAŞ|KOCTAS/, 'ev'],
  ];
  const sayi = (s) => Number(s.replace(/\./g, '').replace(',', '.'));
  const yuv = (n) => Math.round(n * 100) / 100;
  const iso = (s) => { const [g, a, y] = s.split(/[./]/); return `${y}-${a}-${g}`; };
  // Bankalar İ yerine I yazıyor: harfi yanındaki ünlüye bakarak seç (YENI: yeni, YILMAZ: yılmaz).
  const iSec = (s) => /İ/.test(s) ? s : s.replace(/\p{L}+/gu, (w) => w.split('').map((c, i, a) => {
    if (c !== 'I') return c;
    const once = a.slice(0, i).reverse().find((x) => /[AEIOUÖÜİı]/.test(x) && x !== 'I'), sonra = a.slice(i + 1).find((x) => /[AEOUÖÜ]/.test(x));
    return /[AOU]/.test(once || sonra || 'E') ? 'I' : 'İ';
  }).join(''));
  const baslik = (s) => s.toLocaleLowerCase('tr-TR').replace(/(^|[\s./&-])(\p{L})/gu, (_, a, b) => a + b.toLocaleUpperCase('tr-TR'));

  function firmaBul(aciklama) {
    const A = aciklama.toLocaleUpperCase('tr-TR').replace(/İSTANBUL|ISTANBUL/g, 'ISTANBUL');
    const ham = aciklama.toUpperCase();
    for (const [d, ad, k] of BILINEN) { const r = new RegExp(d); if (r.test(aciklama) || r.test(A) || r.test(ham)) return [ad, k]; }
    let ad = aciklama.replace(/^(İADE\/|IADE\/|S\/|IYZICO\/|PAYTR\/|PAYCELL\/|PARAM\/|SIPAY\/)+/i, '').replace(/\d{7,}/g, '')
      .replace(/\s+(TR|TU|IE|GB|NL|US|DE)$/, '').replace(/\s*(ANKARA|ISTANBUL|İSTANBUL|IZMIR|İZMİR|ESKISEHIR|BURSA|ANTALYA|KONYA)$/i, '').replace(/\s+/g, ' ').trim();
    const ip = IPUCU.find(([r]) => r.test(A) || r.test(ham));
    return [baslik(iSec(ad) || 'Bilinmeyen'), ip ? ip[1] : 'belirsiz'];
  }

  // sayfalar: her sayfa için [{x, sag, y, m}] metin parçaları
  function coz(sayfalar) {
    const satirlar = [];
    for (const parcalar of sayfalar) {
      const S = [];
      for (const p of parcalar) {
        if (!p.m.trim()) continue;
        let s = S.find((q) => Math.abs(q.y - p.y) <= 2);
        if (!s) S.push(s = {y: p.y, p: []});
        s.p.push(p);
      }
      S.sort((a, b) => b.y - a.y).forEach((s) => s.p.sort((a, b) => a.x - b.x));
      const tb = S.flatMap((s) => s.p).find((p) => p.m.trim() === 'TUTAR');
      S.forEach((s) => satirlar.push({p: s.p, m: s.p.map((p) => p.m).join(' ').replace(/\s+/g, ' ').trim(), sag: tb ? tb.sag : null}));
    }
    const tum = satirlar.map((s) => s.m).join('\n');
    const bul = (r) => (tum.match(r) || [])[1];
    const kesim = bul(/Hesap Kesim Tarihi:?\s*(\d\d[./]\d\d[./]\d{4})/i), sonOdeme = bul(/Son Ödeme Tarihi:?\s*(\d\d[./]\d\d[./]\d{4})/i);
    const borc = bul(/Hesap Özeti Borcu:?\s*(-?[\d.]+,\d\d)/i);
    const asgari = bul(/Asgari Tutar:?\s*(-?[\d.]+,\d\d)/i) || bul(/(-?[\d.]+,\d\d) TL\n[^\n]*Asgari Tutar/i);
    let devir = null, odenen = 0; const islemler = [];
    const PARA = /^-?[\d.]*\d,\d\d$/;
    for (const s of satirlar) {
      const t = s.p.find((p) => PARA.test(p.m.trim()) && (s.sag == null || Math.abs(p.sag - s.sag) < 8));
      if (/ÖNCEKİ HESAP ÖZETİ BAKİYE/.test(s.m) && t) { devir = sayi(t.m.trim()); continue; }
      const m = s.m.match(/^(\d\d[./]\d\d[./]\d{4})\s+(.+)$/);
      if (!m || !t) continue; // yalnız puan sütunu dolu satırlar para hareketi değildir
      const metin = s.p.filter((p) => p.x < t.x).map((p) => p.m).join(' ').replace(/\s+/g, ' ').trim().replace(/^\d\d[./]\d\d[./]\d{4}\s*/, '');
      const tutar = sayi(t.m.trim());
      if (tutar < 0 && /AKTARIM|ÖDEME|ODEME/.test(metin)) { odenen += tutar; continue; }
      const k = s.m.match(/(\d+)\/(\d+) taksid?i \(([\d.,]+)\)/i);
      const [firma, kat] = firmaBul(metin);
      const no = k ? +k[1] : null, say = k ? +k[2] : null;
      islemler.push({tarih: iso(m[1]), firma, kat, tutar, no, say,
        tur: tutar < 0 ? 'iade' : /YILLIK ÜCRET|FAİZ|KKDF|BSMV|GECİKME/.test(metin) ? 'ucret' : no > 1 ? 'eski' : 'alis',
        ham: metin.replace(/\d{7,}/g, '').trim()});
    }
    if (!islemler.length) throw new Error('islem-yok');
    islemler.forEach((r, i) => { r.id = 'i' + i; });
    const toplam = yuv(islemler.reduce((a, r) => a + r.tutar, 0));
    const tarihler = islemler.map((r) => r.tarih).sort();
    const bitis = kesim ? iso(kesim) : tarihler[tarihler.length - 1];
    const d = new Date(bitis + 'T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() - 1); d.setUTCDate(d.getUTCDate() + 1);
    const hesap = borc != null && devir != null ? yuv(devir + odenen + toplam) : null;
    return {donem: bitis.slice(0, 7), baslangic: kesim ? d.toISOString().slice(0, 10) : tarihler[0], bitis,
      sonOdeme: sonOdeme ? iso(sonOdeme) : null, borc: borc != null ? sayi(borc) : null, asgari: asgari ? sayi(asgari) : null,
      toplam, tutuyor: hesap == null ? null : Math.abs(hesap - sayi(borc)) < 0.01, islemler};
  }
  async function pdfOku(veri, pdfjs, ilerle) {
    const belge = await pdfjs.getDocument({data: veri, isEvalSupported: false, disableFontFace: true, useSystemFonts: false}).promise;
    const sayfalar = [];
    for (let n = 1; n <= belge.numPages; n++) {
      const t = await (await belge.getPage(n)).getTextContent();
      sayfalar.push(t.items.filter((i) => Math.abs(i.transform[1]) < 0.01).map((i) => ({x: i.transform[4], sag: i.transform[4] + i.width, y: Math.round(i.transform[5]), m: i.str})));
      if (ilerle) ilerle(n / belge.numPages);
    }
    return coz(sayfalar);
  }
  const api = {coz, pdfOku, firmaBul};
  if (typeof module === 'object' && module.exports) module.exports = api; else kok.Ekstre = api;
})(this);
