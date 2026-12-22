// Ekstre okuyucu: pdf.js'in verdiği metin parçalarından işlemleri çıkarır, işyeri ile kategoriyi eşler.
// İş Bankası, Akbank, DenizBank ve Enpara kredi kartı ekstreleri tanınır; banka metinden kendiliğinden belirlenir.
(function (kok) {
  const Sinif = typeof module === 'object' && module.exports ? require('./siniflandir.js') : kok.Sinif;
  const sayi = (s) => Number(s.replace(/\./g, '').replace(',', '.'));
  const yuv = (n) => Math.round(n * 100) / 100;
  const iso = (s) => { const [g, a, y] = s.split(/[./]/); return `${y}-${a}-${g}`; };
  // İş Bankası Maximum. sayfalar: her sayfa için [{x, sag, y, m}] metin parçaları
  function cozIs(sayfalar) {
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
    return {banka: 'isbank', kart: son4(tum), donem: bitis.slice(0, 7), baslangic: kesim ? d.toISOString().slice(0, 10) : tarihler[0], bitis,
      sonOdeme: sonOdeme ? iso(sonOdeme) : null, borc: borc != null ? sayi(borc) : null, asgari: asgari ? sayi(asgari) : null,
      toplam, tutuyor: hesap == null ? null : Math.abs(hesap - sayi(borc)) < 0.01, islemler};
  }

  // ---------- Akbank, DenizBank, Enpara ----------
  const katla = (t) => t.replace(/[İIı]/g, 'i').toLowerCase().replace(/i̇/g, 'i').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ö/g, 'o').replace(/ü/g, 'u');
  const son4 = (t) => { const m = t.match(/\d{4}[ \-]?(?:\d\d)?[*xX#•][*xX#•\d \-]{3,12}?(\d{4})(?!\d)/); return m ? m[1] : null; };
  const PARA2 = '(?:\\d{1,3}(?:[.,]\\d{3})+|\\d+)[.,]\\d{2}(?!\\d)', TARIH = '(\\d{2})[./-](\\d{2})[./-](\\d{4})';
  // Hem 1.234,56 hem 1,234.56 yazımını okur: son ayraç kuruşu ayırır.
  const sayi2 = (t) => Number(t.slice(0, -3).replace(/[.,]/g, '') + '.' + t.slice(-2));
  // Bazı ekstrelerde Türkçe harfler metinde kaybolur; başlıklar bu harfler olmadan da bulunur.
  const etiket = (e) => [...e].map((c) => c === ' ' ? '\\s*' : /[^\x00-\x7f]/.test(c) && c !== 'ı' && c !== 'İ' ? '\\S{0,2}\\s?' : /[iIıİ]/.test(c) ? '\\S{0,2}' : c).join('');
  const AYRAC = '[^\\d\\-]{0,40}?';
  const ara = (t, l, deger) => { for (const e of l) { const m = t.match(new RegExp(etiket(e) + AYRAC + deger, 'i')); if (m) return m; } return null; };
  const isoM = (m, i = 1) => `${m[i + 2]}-${m[i + 1]}-${m[i]}`;

  function satirla(sayfalar) {
    const l = [];
    for (const parcalar of sayfalar) {
      const S = [];
      for (const p of parcalar) { if (!p.m.trim()) continue; let s = S.find((q) => Math.abs(q.y - p.y) <= 2); if (!s) S.push(s = {y: p.y, p: []}); s.p.push(p); }
      S.sort((a, b) => b.y - a.y).forEach((s) => { s.p.sort((a, b) => a.x - b.x); let t = '', sag = null; for (const p of s.p) { t += (sag != null && p.x - sag > 1 ? ' ' : '') + p.m; sag = p.sag; } l.push(onar(t)); });
    }
    return l.filter(Boolean);
  }
  // Harf yerine denetim karakteri gelen (Enpara) metinlerde bilinen sözcükler onarılır, kalan boşluklar atılır.
  const onar = (t) => t.replace(/[\x00-\x1f\x7f-\x9f\ufffd\ue000-\uf8ff]+/g, '\ufffd').replace(/(^|\s)\ufffd\s?deme/g, '$1Ödeme').replace(/\ufffd\s?ubesi/g, 'Şubesi').replace(/Al\S?\ufffdveri\ufffd?/g, 'Alışveriş').replace(/(^|\s)\ufffd\s?cret/g, '$1ücret').replace(/\ufffd/g, '').replace(/\s+/g, ' ').trim();

  function bankaBul(t) {
    const k = katla(t), n = (r) => (k.match(r) || []).length;
    if (/hesap ozeti borcu/.test(k) && /hesap kesim tarihi/.test(k) && n(/isbank|is bankasi|iscep|maximum/g) && !n(/denizbank|akbank/g)) return 'isbank';
    const p = [['enpara', n(/enpara/g) + (/ekstre borcu/.test(k) && /ekstre tarihi/.test(k) ? 3 : 0)], ['akbank', n(/akbank|chip-? ?para|\baxess\b|wings card/g) + (/genel toplam/.test(k) && /ekstre d\S{0,2}nemi/.test(k) ? 3 : 0)], ['denizbank', n(/deniz ?bank|deniz ?bonus|denizkart|mobildeniz/g)], ['isbank', n(/isbank|is bankasi|iscep/g)]].sort((a, b) => b[1] - a[1]);
    return p[0][1] ? p[0][0] : 'diger';
  }

  const ODEME = /(^|[^a-z])o?deme(niz|si|leriniz)?([^a-z]|$)|tahsilat|hesaptan|havale|\beft\b|\bfast\b|aktarim|virman|tesekkur/;
  function cozDiger(satirlar, banka) {
    const tum = satirlar.join('\n'), onceki = satirlar.filter((l) => /nceki|devreden/i.test(l)).join('\n'), oz = satirlar.filter((l) => !/nceki|devreden|sonraki|gelecek/i.test(l)).join('\n');
    const PD = `(-\\s?)?(${PARA2})\\s?(?:TL|TRY|₺)?\\s?(\\(-\\))?`, deger = (m) => m ? (m[1] || m[3] ? -1 : 1) * sayi2(m[2]) : null;
    const aralik = ara(oz, ['Ekstre Dönemi', 'Hesap Özeti Dönemi'], TARIH + '\\s*[-–]\\s*' + TARIH), k = ara(oz, ['Hesap Kesim Tarihi', 'Ekstre Kesim Tarihi', 'Ekstre Tarihi', 'Hesap Özeti Tarihi', 'Kesim Tarihi'], TARIH);
    const kesim = aralik ? isoM(aralik, 4) : k ? isoM(k) : null, so = ara(oz, ['Son Ödeme Tarihi'], TARIH);
    const borc = deger(ara(oz, banka === 'akbank' ? ['Genel Toplam', 'Dönem Borcu', 'Hesap Özeti Borcu', 'Toplam Borç'] : ['Ekstre Borcu', 'Dönem Borcu', 'Hesap Özeti Borcu', 'Toplam Borç', 'Genel Toplam'], PD));
    const asgari = deger(ara(oz, ['Asgari Ödeme Tutarı', 'Minimum Ödeme Tutarı', 'En Az Ödeme Tutarı', 'Gereken Asgari Tutar', 'Asgari Tutar'], PD)), devir = deger(ara(onceki, ['nceki ekstre bakiyeniz', 'nceki Dönem Hesap Özeti Bakiyesi', 'nceki Dönem Borcu', 'nceki Hesap Özeti', 'nceki Dönem', 'nceki Ekstre', 'Devreden'], PD));
    const TS = new RegExp('^' + TARIH + '\\s*(.*)$'), VAR = new RegExp(PARA2), islemler = []; let odenen = 0;
    for (let i = 0; i < satirlar.length; i++) {
      const m = satirlar[i].match(TS); if (!m || +m[2] > 12 || +m[1] > 31 || !+m[2]) continue;
      let g = m[4]; for (let j = 1; j <= 2 && !VAR.test(g); j++) { const n = satirlar[i + j]; if (!n || TS.test(n) || /^sayfa/i.test(n)) break; g += ' ' + n; } // iki satıra bölünmüş açıklama
      g = g.replace(new RegExp('^' + TARIH + '\\s*'), ''); let no = null, say = null, firmaH, t, eksi, q;
      if ((q = g.match(new RegExp(`^(.*?)\\s*\\(\\s*(${PARA2})\\s*TL[^)]*\\)\\s*(\\d{1,3})\\s*/\\s*(\\d{1,3})\\s*\\.?\\s*taksit\\s*(${PARA2})\\s*(\\(-\\))?`, 'i')))) { firmaH = q[1]; say = +q[3]; no = +q[4]; if (no > say) [no, say] = [say, no]; t = sayi2(q[5]); eksi = !!q[6]; } // Akbank: (toplam TL) 6/2.taksit tutar
      else if (banka === 'akbank' && (q = g.match(new RegExp(`^(.*?)\\s*(-\\s?)?(${PARA2})(?!\\s*(?:USD|EUR|GBP|CHF|\\$|€))\\s*(?:TL)?\\s*(\\(-\\)|-(?=\\s|$))?`)))) { firmaH = q[1]; t = sayi2(q[3]); eksi = !!(q[2] || q[4]); } // tutardan sonra chip-para sütunu gelebilir
      else if ((q = g.match(new RegExp(`^(.*?)(?:^|\\s)([-+])?\\s*(${PARA2})\\s*(?:TL|TRY|₺)?\\s*(\\([-+]\\)|[-+]|A(?:lacak)?|B)?$`, 'i')))) { firmaH = q[1]; t = sayi2(q[3]); eksi = !!(q[2] || (q[4] && !/^b$/i.test(q[4]))); }
      else continue;
      if (!t) continue;
      if ((q = firmaH.match(new RegExp(`\\s*(?:Peş\\S*\\s*)?(?:Taksit\\.?\\s*)?(?:\\d{1,3}\\.\\s*Tk\\b[^\\d]*)?${PARA2}\\s*/\\s*(\\d{1,3})\\s*-\\s*(\\d{1,3})(?:\\s+${PARA2})?\\s*$`, 'i')))) { say = +q[1]; no = +q[2]; firmaH = (/nakit/i.test(firmaH) ? 'Nakit avans ' : '') + firmaH.slice(0, q.index) + (/tk\s*faiz/i.test(q[0]) ? ' FAİZ' : ''); } // DenizBank: 1.Tk Anapara 2,297.26/4-1
      else if (no == null && (q = firmaH.match(/\(?(\d{1,2})\s*\/\s*(\d{1,2})\)?\s*\.?\s*(?:taksi[td]\S*)/i) || firmaH.match(/taksit\S*\s*:?\s*\(?(\d{1,2})\s*\/\s*(\d{1,2})\)?/i))) { no = Math.min(+q[1], +q[2]); say = Math.max(+q[1], +q[2]); firmaH = firmaH.replace(q[0], ' '); }
      firmaH = firmaH.replace(new RegExp(`\\s+(TR|TUR)\\s+${PARA2}$`), ' TR').replace(new RegExp(`\\s+${PARA2}\\s*(?:TL)?$`), '').replace(/[\s*-]+$/, '').replace(/\s+/g, ' ').trim();
      const d = katla(firmaH);
      if ((eksi && ODEME.test(d)) || /^(kredi karti )?o?deme(niz)?( icin)?( |$).*(tesekkur|hesap|sube|enpara|akbank|deniz)|^hesaptan (otomatik )?o?deme/.test(d)) { odenen -= t; continue; }
      const [firma, kat] = Sinif.bul(firmaH || 'Kart işlemi'), tutar = eksi ? -t : t;
      islemler.push({tarih: isoM(m), firma, kat, tutar, no, say, tur: tutar < 0 ? 'iade' : /faiz|kkdf|bsmv|gecikme|yillik ucret|kart ucreti|aidat|kart uyelik/.test(d) ? 'ucret' : no > 1 ? 'eski' : 'alis', ham: firmaH.replace(/\d{7,}/g, '').trim()});
    }
    if (!islemler.length) throw new Error('islem-yok');
    islemler.forEach((r, i) => { r.id = 'i' + i; });
    const toplam = yuv(islemler.reduce((a, r) => a + r.tutar, 0)), tarihler = islemler.map((r) => r.tarih).sort(), bitis = kesim || tarihler[tarihler.length - 1], d = new Date(bitis + 'T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() - 1); d.setUTCDate(d.getUTCDate() + 1);
    // Önceki borç okunabildiyse tam hesap yapılır; okunamadıysa yalnızca eşleşme doğrulanır, uyuşmazlık iddia edilmez.
    const tutuyor = borc == null ? null : devir != null ? Math.abs(yuv(devir + odenen + toplam) - borc) < 0.01 : Math.abs(toplam - borc) < 0.01 ? true : null;
    return {banka, kart: son4(tum), donem: bitis.slice(0, 7), baslangic: aralik ? isoM(aralik) : kesim ? d.toISOString().slice(0, 10) : tarihler[0], bitis, sonOdeme: so ? isoM(so) : null, borc, asgari, toplam, tutuyor, islemler};
  }
  function coz(sayfalar) {
    const l = satirla(sayfalar), banka = bankaBul(l.join('\n'));
    if (banka === 'isbank') { try { return cozIs(sayfalar); } catch { /* düzeni farklıysa genel okuyucu dener */ } }
    return cozDiger(l, banka);
  }

  // Akbank PDF'lerinde yazı EBCDIC kodludur ve yazı tipi bu kodları açıklamaz: harfler özgün karakter kodlarından çözülür.
  const EBCDIC = "                                                                  âäàáãåçñÇ.<(+!&éêëèíîïìßĞİ*);^-/ÂÄÀÁÃÅÇÑş,%_>?øÉÊËÈÍÎÏÌı:ÖŞ'=ÜØabcdefghi«»}`¦±°jklmnopqrªºæ¸Æ¤µöstuvwxyz¡¿]$@®¢£¥·©§¶¼½¾¬|¯¨´×çABCDEFGHI­ôöòóõğJKLMNOPQR¹ûüùúÿü÷STUVWXYZ²ÔÖÒÓÕ0123456789³ÛÜÙÚ ";
  const okunur = (s) => /ekstre|hesap|tarih|kart|borc|bakiye/.test(katla(s.map((p) => p.m).join(' ')));
  async function kodCoz(sayfa, parcalar, pdfjs) {
    const l = await sayfa.getOperatorList(), G_ = []; l.fnArray.forEach((f, i) => { if (f === pdfjs.OPS.showText) for (const g of l.argsArray[i][0]) if (g && typeof g === 'object') G_.push(g); });
    let n = 0;
    return parcalar.map((p) => { let t = ''; for (const c of p.m) { let j = n; while (j < G_.length && j - n < 60 && G_[j].unicode !== c) j++; if (j < G_.length && G_[j].unicode === c) { t += EBCDIC[(G_[j].originalCharCode ?? 0) & 255]; n = j + 1; } else t += ' '; } return {...p, m: t}; });
  }
  async function pdfOku(veri, pdfjs, ilerle, parola) {
    const belge = await pdfjs.getDocument({data: veri, isEvalSupported: false, disableFontFace: true, useSystemFonts: false, ...(parola ? {password: parola} : {})}).promise;
    const sayfalar = [], ham = [];
    for (let n = 1; n <= belge.numPages; n++) {
      const s = await belge.getPage(n), t = await s.getTextContent(), p = t.items.map((i) => ({x: i.transform[4], sag: i.transform[4] + i.width, y: Math.round(i.transform[5]), m: i.str, dik: Math.abs(i.transform[1]) >= 0.01}));
      sayfalar.push(p); ham.push(s); if (ilerle) ilerle(n / belge.numPages);
    }
    if (sayfalar.some((p) => p.length) && !sayfalar.some(okunur)) { const c = []; for (const [i, p] of sayfalar.entries()) c.push(await kodCoz(ham[i], p, pdfjs)); if (c.some(okunur)) c.forEach((p, i) => { sayfalar[i] = p; }); }
    if (!sayfalar.some((p) => p.length)) throw new Error('islem-yok');
    return coz(sayfalar.map((p) => p.filter((x) => !x.dik)));
  }
  const BANKA = {isbank: ['İş Bankası', 'İş', '#6ea0ff'], akbank: ['Akbank', 'Ak', '#ff8b7d'], denizbank: ['DenizBank', 'Dz', '#5cc8e8'], enpara: ['Enpara', 'En', '#c39bff'], diger: ['Diğer banka', '?', '#b8b6c4']};
  const api = {coz, pdfOku, BANKA};
  if (typeof module === 'object' && module.exports) module.exports = api; else kok.Ekstre = api;
})(this);
