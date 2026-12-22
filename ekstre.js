// Ekstre okuyucu: pdf.js'in verdiği metin parçalarından işlemleri çıkarır, işyeri ile kategoriyi eşler.
(function (kok) {
  const Sinif = typeof module === 'object' && module.exports ? require('./siniflandir.js') : kok.Sinif;
  const sayi = (s) => Number(s.replace(/\./g, '').replace(',', '.'));
  const yuv = (n) => Math.round(n * 100) / 100;
  const iso = (s) => { const [g, a, y] = s.split(/[./]/); return `${y}-${a}-${g}`; };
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
      const [firma, kat] = Sinif.bul(metin);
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
  const api = {coz, pdfOku};
  if (typeof module === 'object' && module.exports) module.exports = api; else kok.Ekstre = api;
})(this);
