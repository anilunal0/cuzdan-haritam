// Ekstre okuyucu: pdf.js'in verdiği metin parçalarından işlemleri çıkarır, işyeri ile kategoriyi eşler.
// Banka, metinden kendiliğinden belirlenir. İş Bankası, Akbank, DenizBank ve Enpara için özel, diğer bankalar için genel okuyucu çalışır.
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
  const son4 = (t) => { const m = t.match(/\d{4}[ \-]?(?:\d\d)?[*xX#•][*xX#•\d\s\-]{2,14}?(\d{4})(?!\d)/); return m ? m[1] : null; };
  const PARA2 = '(?:\\d{1,3}(?:[.,]\\d{3})+|\\d+)[.,]\\d{2}(?!\\d)', TARIH = '(\\d{2})[./-](\\d{2})[./-](\\d{4})';
  // Hem 1.234,56 hem 1,234.56 yazımını okur: son ayraç kuruşu ayırır.
  const sayi2 = (t) => Number(t.slice(0, -3).replace(/[.,]/g, '') + '.' + t.slice(-2));
  // Bazı ekstrelerde Türkçe harfler metinde kaybolur; başlıklar bu harfler olmadan da bulunur.
  const etiket = (e) => [...e].map((c) => c === ' ' ? '\\s*' : /[^\x00-\x7f]/.test(c) && c !== 'ı' && c !== 'İ' ? '\\S{0,2}\\s?' : /[iIıİ]/.test(c) ? '\\S{0,2}' : c).join('');
  const AYRAC = '[^\\d\\-]{0,40}?';
  const ara = (t, l, deger) => { for (const e of l) { const m = t.match(new RegExp(etiket(e) + AYRAC + deger, 'i')); if (m) return m; } return null; };
  const isoM = (m, i = 1) => `${m[i + 2]}-${m[i + 1]}-${m[i]}`;

  // Satırlar konumlarıyla birlikte: {m: metin, y, s: sayfa}
  function satirlaK(sayfalar) {
    const l = [];
    for (const [no, parcalar] of sayfalar.entries()) {
      const S = [];
      for (const p of parcalar) { if (!p.m) continue; let s = S.find((q) => Math.abs(q.y - p.y) <= 2); if (!s) { if (!p.m.trim()) continue; S.push(s = {y: p.y, p: []}); } s.p.push(p); }
      S.sort((a, b) => b.y - a.y).forEach((s) => { s.p.sort((a, b) => a.x - b.x); let t = '', sag = null; for (const p of s.p) { t += (sag != null && p.x - sag > Math.min(1, 0.25 * (p.sag - p.x) / p.m.length || 1) ? ' ' : '') + p.m; sag = p.sag; } l.push({m: duzle(onar(t)), y: s.y, s: no}); });
    }
    return l.filter((x) => x.m);
  }
  // Ay adıyla yazılan tarihler (17 Haziran 2026) gün.ay.yıl biçimine, "TL.1.234,-" yazımı "1.234,00 TL" biçimine çevrilir.
  const AYLAR = ['ocak|oca', '\\S{0,2}\\s?ubat|[şs]ub', 'mart|mar', 'n\\S{0,2}san|n\\Ss', 'may\\S{0,2}\\s?s|may', 'haz\\S{0,2}ran|haz', 'temmuz|tem', 'a\\S{0,2}\\s?ustos|a[ğg]u', 'eyl\\S{0,2}\\s?l|eyl', 'ek\\S{0,2}m|ek[iİı]', 'kas\\S{0,2}\\s?m|kas', 'aral\\S{0,2}\\s?k|ara'];
  const AYLI = new RegExp(`(^|[^\\d.,/])(\\d{1,2})\\s?(?:${AYLAR.map((a) => `(${a})`).join('|')})\\.?\\s?(20\\d{2})(?!\\d)`, 'gi');
  const duzle = (t) => t.replace(/(^|\s)b+o+[sş]+l+u+k+(?=\s|$)/gi, ' ').replace(AYLI, (_, once, g, ...k) => `${once}${g.padStart(2, '0')}.${String(k.slice(0, 12).findIndex(Boolean) + 1).padStart(2, '0')}.${k[12]}`)
    .replace(/(-\s?)?(?:TL\.|₺)\s?(\d[\d.]*,(?:\d{2}|-))(?!\d)/g, (_, e, n) => `${e ? '-' : ''}${n.replace(/-$/, '00')} TL`).replace(/\s+/g, ' ').trim();
  // Harf yerine denetim karakteri gelen (Enpara) metinlerde bilinen sözcükler onarılır, kalan boşluklar atılır.
  const onar = (t) => t.replace(/[\x00-\x1f\x7f-\x9f\ufffd\ue000-\uf8ff]+/g, '\ufffd').replace(/(^|\s)\ufffd\s?deme/g, '$1Ödeme').replace(/\ufffd\s?ubesi/g, 'Şubesi').replace(/Al\S?\ufffdveri\ufffd?/g, 'Alışveriş').replace(/(^|\s)\ufffd\s?cret/g, '$1ücret').replace(/\ufffd/g, '').replace(/\s+/g, ' ').trim();

  // Banka imzaları: [ad, geçiş, kesin]. Kart programı adları (World, Bonus, Maximum) birden çok bankada kullanıldığı için tek başına yetmez.
  const IMZA = [
    ['enpara', /enpara/g, /enpara bank|enpara\.com/], ['akbank', /akbank|chip-? ?para|\baxess\b|wings card/g, /akbank\.com|akbank t/], ['denizbank', /deniz ?bank|deniz ?bonus|denizkart|mobildeniz/g, /denizbank\.com|denizbank a/],
    ['isbank', /isbank|is bankasi|iscep/g, /isbank\.com|is bankasi a|maximum\.com/], ['ziraat', /ziraat(?! ?kati)|bankkart/g, /ziraatbank\.com|ziraat bankasi|bankkart\.com/], ['vakifbank', /vaki?f ?bank|vaki?fkart|vb m\S{0,2}steri/g, /vakifbank\.com|vaki?flar bankasi|vb m\S{0,2}steri/],
    ['halkbank', /halk ?bank|\bparaf/g, /halkbank\.com|halk ?bankasi|paraf\.com|parafcard/], ['garanti', /garanti ?bbva|garanti bankasi|bonusflas|shop ?& ?fly/g, /garantibbva\.com|garanti bankasi a/], ['yapikredi', /yapi? ?(ve )?kredi/g, /yapi?kredi\.com|yapi? ve kredi bankasi/],
    ['qnb', /\bqnb|finansbank|cardfinans/g, /qnbcard|qnb\.com|qnb bank a|finansbank a/], ['teb', /\bteb\b|cepteteb|t\S{0,2}rk ekonomi bankasi/g, /teb\.com|t\S{0,2}rk ekonomi bankasi|kredi kart ekstre ozeti/], ['ing', /\bing bank|\bing bonus|\bing\.com|\bing a\.s/g, /\bing\.com\.tr|\bing bank a/],
    ['kuveytturk', /kuveyt ?t|saglam kart/g, /kuveytturk\.com|kuveyt ?t\S{0,2}rk katilim/], ['albaraka', /albaraka/g, /albaraka\.com|albaraka t\S{0,2}rk kat/], ['turkiyefinans', /t\S{0,2}rkiye ?finans/g, /turkiyefinans\.com|t\S{0,2}rkiye finans kat/], ['hsbc', /\bhsbc\b/g, /hsbc\.com|hsbc bank a/],
    ['sekerbank', /s?ekerbank/g, /sekerbank\.com|sekerbank t/], ['odeabank', /odea ?bank/g, /odeabank\.com|odea ?bank a/], ['fibabanka', /fiba ?banka/g, /fibabanka\.com|fibabanka a/], ['anadolubank', /anadolubank/g, /anadolubank\.com|anadolubank a/], ['burgan', /burgan/g, /burgan\.com|burgan bank a/],
    ['ziraatkatilim', /ziraat ?katilim/g, /ziraatkatilim\.com|ziraat katilim bankasi/], ['vakifkatilim', /vaki?f ?katilim/g, /vakifkatilim\.com|vaki?f katilim bankasi/], ['emlakkatilim', /emlak ?katilim/g, /emlakkatilim\.com|emlak katilim bankasi/]];
  // İşlem satırlarında başka bankaların adı geçebilir (ATM, havale); banka yalnızca diğer satırlardan aranır.
  function bankaBul(l) {
    const d = l.filter((x) => !/^\d{2}[./-]\d{2}[./-]\d{4}/.test(x)).map(katla), k = d.join('\n'), bas = d.slice(0, 12).join('\n'), n = (r, t = k) => (t.match(r) || []).length;
    const puan = (ad) => (ad === 'enpara' && /ekstre borcu/.test(k) && /ekstre tarihi/.test(k) ? 1.5 : 0) + (ad === 'akbank' && /genel toplam/.test(k) && /ekstre d\S{0,2}nemi/.test(k) ? 3 : 0) + (ad === 'isbank' ? Math.min(n(/maximum/g), 2) * 0.5 + (/hesap ozeti borcu/.test(k) && n(/maximum|isbank|iscep/g) ? 1 : 0) : 0);
    const p = IMZA.map(([ad, r, kesin]) => [ad, Math.min(n(r), 4) + (kesin.test(k) ? 5 : 0) + (n(r, bas) ? 3 : 0) + puan(ad)]).sort((a, b) => b[1] - a[1]);
    return p[0][1] >= 1 ? p[0][0] : 'diger';
  }

  // Özet alanları: borç, asgari, kesim, son ödeme, önceki borç
  const PD = `([-−]\\s?)?(${PARA2})(?![./]\\d)\\s?(?:TL|TRY|₺)?\\s?(\\(-\\))?`, deger = (m) => m ? (m[1] || m[3] ? -1 : 1) * sayi2(m[2]) : null;
  const SONRAKI = new RegExp(`(bir\\s*)?(sonraki|gelecek)[^\\d]{0,70}(?:\\d{2}[./-]\\d{2}[./-]\\d{4}|${PARA2})?`, 'gi'), ONCEKI = new RegExp(`(bir\\s*)?(\\S{0,2}ncek\\S|devreden|ge\\S{1,2}en d\\S{1,2}nem)[^\\d]{0,70}(?:${PARA2})?`, 'gi');
  const ESIT = new RegExp(`(${PARA2})\\s*(?:TL)?\\s*\\+\\s*(${PARA2})\\s*(?:TL)?(?:\\s*\\+\\s*(${PARA2})\\s*(?:TL)?)?\\s*[-−]\\s*(${PARA2})\\s*(?:TL)?\\s*=\\s*(-?\\s?${PARA2})`);
  const BORC = {akbank: ['Genel Toplam', 'Dönem Borcu', 'Hesap Özeti Borcu', 'Toplam Borç'], halkbank: ['Hesap Bakiyesi', 'Dönem Borcu', 'Toplam Borç'], garanti: ['Toplam Ekstre Borcu', 'Dönem Borcu', 'Ekstre Borcu', 'Toplam Borç'], '': ['Ekstre Borcu', 'Dönem Borcu', 'Hesap Özeti Borcu', 'Toplam Borç', 'Genel Toplam', 'Hesap Bakiyesi']};
  function bilgi(satirlar, banka) {
    // Başlıkları üst satırda, değerleri alt satırda yan yana duran özet kutusu
    const kutu = {}, kutuS = new Set(); satirlar.forEach((l, i) => {
      if (/\d/.test(l) || !satirlar[i + 1]) return; const d = katla(l), y = [['kesim', /hesap ?kesim/], ['sonOdeme', /son ?o?deme/], ['borc', /(d\S?nem|ekstre) ?borcu/], ['asgari', /asgari|minimum|min\./]].map(([a, r]) => [a, d.search(r)]).filter((x) => x[1] >= 0).sort((a, c) => a[1] - c[1]); if (y.length < 2) return;
      const T_ = satirlar[i + 1].match(new RegExp('\\d{2}[./-]\\d{2}[./-]\\d{4}', 'g')) || [], P_ = satirlar[i + 1].replace(/\d{2}[./-]\d{2}[./-]\d{4}/g, ' ').match(new RegExp(PARA2, 'g')) || [];
      if (T_.length < y.filter(([a]) => /kesim|son/.test(a)).length || P_.length !== y.filter(([a]) => !/kesim|son/.test(a)).length) return;
      kutuS.add(i); for (const [a] of y) if (/kesim|son/.test(a)) kutu[a] = kutu[a] || T_.shift().split(/[./-]/).reverse().join('-'); else kutu[a] = kutu[a] ?? sayi2(P_.shift());
    });
    const oz = satirlar.filter((l, i) => !kutuS.has(i)).map((l) => l.replace(SONRAKI, ' ').replace(ONCEKI, ' ')).join('\n'), onceki = satirlar.map((l, i) => /nceki|devreden|devir|gecen donem/.test(katla(l)) ? l + '\n' + (/\d/.test(l) ? '' : satirlar[i + 1] || '') : '').filter(Boolean).join('\n');
    const aralik = ara(oz, ['Ekstre Dönemi', 'Hesap Özeti Dönemi'], TARIH + '\\s*[-–]\\s*' + TARIH), k = ara(oz, ['Hesap Kesim Tarihi', 'Ekstre Kesim Tarihi', 'Hesap Özeti Kesim Tarihi', 'Ekstre Tarihi', 'Hesap Özeti Tarihi', 'Kesim Tarihi'], TARIH), so = ara(oz, ['Son Ödeme Tarihi', 'Son Ödeme Günü'], TARIH);
    const b = {aralik, kesim: aralik ? isoM(aralik, 4) : k ? isoM(k) : null, sonOdeme: so ? isoM(so) : null, borc: deger(ara(oz, BORC[banka] || BORC[''], PD)),
      asgari: deger(ara(oz, ['Asgari Ödeme Tutarı', 'Minimum Ödeme Tutarı', 'Min. Ödeme Tutarı', 'En Az Ödeme Tutarı', 'Gereken Asgari Tutar', 'Asgari Tutar', 'Asgari Ödeme'], PD)),
      devir: deger(ara(onceki, ['nceki ekstre bakiyeniz', 'nceki Dönem Hesap Özeti Bakiyesi', 'nceki Dönem Borcu', 'nceki Hesap Özeti', 'nceki Hesap Bakiyesi', 'nceki Dönem', 'nceki Ekstre', 'Geçen Dönem', 'Devreden'], PD))};
    for (const a in kutu) b[a] = kutu[a];
    // "önceki + harcama (+ faiz) - ödeme = borç" satırı, aritmetiği tutuyorsa en güvenilir kaynaktır
    for (const l of satirlar) { const e = l.match(ESIT); if (!e) continue; const [a, c, f, o, t] = [e[1], e[2], e[3], e[4], e[5]].map((x) => x ? (/^-/.test(x) ? -1 : 1) * sayi2(x.replace(/^-\s?/, '')) : 0); if (Math.abs(a + c + f - o - t) < 0.01) { b.devir = a; b.borc = b.borc ?? t; } }
    return b;
  }
  function sonuc(b, banka, tum, islemler, odenen, devirS) {
    if (!islemler.length) throw new Error('islem-yok');
    islemler.forEach((r, i) => { r.id = 'i' + i; });
    const {aralik, kesim, borc} = b, devir = b.devir ?? devirS ?? null, toplam = yuv(islemler.reduce((a, r) => a + r.tutar, 0)), tarihler = islemler.map((r) => r.tarih).sort(), bitis = kesim || tarihler[tarihler.length - 1], d = new Date(bitis + 'T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() - 1); d.setUTCDate(d.getUTCDate() + 1);
    // Önceki borç okunabildiyse tam hesap yapılır; okunamadıysa yalnızca eşleşme doğrulanır, uyuşmazlık iddia edilmez.
    const tutuyor = borc == null ? null : devir != null ? Math.abs(yuv(devir + odenen + toplam) - borc) < 0.01 : Math.abs(toplam - borc) < 0.01 ? true : null;
    return {banka, kart: son4(tum), donem: bitis.slice(0, 7), baslangic: aralik ? isoM(aralik) : kesim ? d.toISOString().slice(0, 10) : tarihler[0], bitis, sonOdeme: b.sonOdeme, borc, asgari: b.asgari, toplam, tutuyor, islemler};
  }

  const ODEME = /(^|[^a-z])o?deme(niz|si|leriniz)?([^a-z]|$)|tahsilat|hesaptan|havale|\beft\b|\bfast\b|aktarim|virman|tesekkur/;
  function cozDiger(satirlar, banka) {
    const tum = satirlar.join('\n'), b = bilgi(satirlar, banka);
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
    return sonuc(b, banka, tum, islemler, odenen);
  }

  // ---------- Genel okuyucu: tarihle başlayan satırlar, çok sütunlu tutarlar ----------
  const DOVIZ = 'USD|EUR|GBP|CHF|JPY|AED|SAR|RUB|RSD|BGN|GEL|AZN|SEK|NOK|DKK|CAD|AUD|PLN|HUF|CZK|RON|\\$|€|£';
  // Satırdaki para değerleri. haric: döviz tutarı, taksit gösterimi (5x100,00, 100,00x6=600,00, 900,00/3) ya da parantez içi
  function jetonlar(g) {
    const l = [], r = new RegExp(PARA2, 'g'); let m;
    while ((m = r.exec(g))) {
      const i = m.index, j = i + m[0].length, p = g.slice(0, i), n = g.slice(j); if (/\d[.,]?$/.test(p) || /^[.,]\d/.test(n)) continue;
      const kodO = p.match(new RegExp(`(${DOVIZ})[ .]?$`)), kodBagli = kodO && l.length && !g.slice(l[l.length - 1].j, i - kodO[0].length).trim();
      const on = (p.match(/(?:^|[\s(])([-−]|\+\s?)$/) || [])[1], son = (n.match(/^\s?(?:TL|TRY|₺)?\s?(\([-+]\)|[-+−](?!\s?\d))/) || [])[1], alacak = /^\s?(?:TL|TRY|₺)?\s?A(?:lacak)?$/.test(n);
      l.push({i, j, v: sayi2(m[0]), eksi: !!(on || son || alacak), sonEksi: /^[-−]/.test(son || ''),
        haric: (kodO && !kodBagli) || new RegExp(`^\\s?(${DOVIZ})(?![A-Za-z])`).test(n) || /[x×=]\s?$/.test(p) || /\/\s?[+-]?\s?$/.test(p) || /^\s?[x×]\s?\d/.test(n) || /^\s?\/\s?\d/.test(n) || /%\s?$/.test(p) || /^\s?%/.test(n) || (p.match(/\(/g) || []).length > (p.match(/\)/g) || []).length});
    }
    return l;
  }
  const UCRET = /faiz|kkdf|bsmv|gecikme|yillik ucret|kart ucreti|avans ucreti|aidat|kart uyelik|vade fark|kar payi|islem bedeli/, harfVar = (t) => /[a-z]{2}/.test(katla(t).replace(/\b(tl|try)\b/g, ''));
  function parcaMi(t) { // hücrede kaydırılmış açıklamanın üst ya da alt parçası
    if (t.length > 80 || /\d{2}[./-]\d{2}[./-]\d{4}|[*#•]{2}|[xX]{4}/.test(t) || jetonlar(t).some((x) => !/^\s?\/\s?\d/.test(t.slice(x.j)))) return false;
    return !/^(sayfa|toplam|genel toplam|kart no|islem tarihi|tarih|ek kart|ana kart|sayin)|kesim tarih|son odeme/.test(katla(t)) && t.split(' ').length <= 12;
  }
  function genelSatir(L, kesim, ay) {
    const TS = new RegExp('^' + TARIH + '\\s*(.*)$'), islemler = []; let odenen = 0, devir = null;
    const tarihli = L.map((x) => { const m = x.m.match(TS); return m && +m[2] && +m[2] < 13 && +m[1] && +m[1] < 32 ? m : null; }), parca = new Map();
    L.forEach((x, i) => { // her parça, sayfada dikey olarak en yakın tarih satırına aittir
      if (tarihli[i] || !parcaMi(x.m)) return; let e = null, u = 17; for (let j = Math.max(0, i - 3); j <= Math.min(L.length - 1, i + 3); j++) if (tarihli[j] && L[j].s === x.s) { const f = Math.abs(L[j].y - x.y); if (f < u) { u = f; e = j; } } if (e != null) parca.set(e, [...(parca.get(e) || []), {t: x.m, ust: i < e}]);
    });
    const ekle = (m, t, eksi, ham, no, say) => {
      let f = ham.trim().replace(/\([^)]*taksi[td][^)]*\)/gi, ' ').replace(/\s*taksi[td]\S*\s*:?\s*\(?\d{1,2}\s*\/\s*\d{1,2}\)?\s*$/i, '').replace(/^sonradan taksit\s*/i, '').replace(/^\d{2}\/\d{2}\s+(?=\S)/, '').replace(new RegExp(`^[\\d.,]+\\s?(${DOVIZ})\\s+`), '').replace(/\s*\d{1,2}\s*\.\s*(taksit|iade).*$/i, '').replace(/\s*\(?\d{1,2}\s*\/\s*\d{1,2}\)?\s*\.?\s*taksi[td].*$/i, '').replace(new RegExp(`\\s+(${DOVIZ})[ .]?$`), '').replace(/\([^)]*$/, '').trim().replace(/\s+\S+\s+TUR$/, '').replace(/\s\d{4}\*\d{3,4}$/, '').replace(/[\s*+\-−/:]+$/, '').replace(/\s+/g, ' ').trim();
      if (ay.sehir && !/^[^/]*(pay|param|iyzi|i̇yzi|moka|papara|iade|i̇ade|craft|ozan)[^/]*\/[^/]*$/i.test(f.toLocaleLowerCase('tr-TR'))) f = f.replace(/\s*\/[^/]{3,}$/, ''); // VakıfBank: İŞYERİ/ŞEHİR
      let q; if (no == null && (q = f.match(/\s(\d{1,2})\/(\d{1,2})$/)) && +q[2] > 1 && +q[1] && +q[1] <= +q[2]) { no = +q[1]; say = +q[2]; f = f.slice(0, q.index); }
      const d = katla(f), odemeS = /^(kredi karti )?(borc )?o?demeniz|^o?deme(niz)?( icin)?\W+tesekk|o?deme tesekk|^hesaptan (otomatik )?o?deme|^otomatik o?deme/.test(d);
      if (!eksi && ay.soz && /\biade|\biptal/.test(d)) eksi = true;
      if ((eksi && ODEME.test(d)) || odemeS) { odenen -= t; return; }
      const [firma, kat] = Sinif.bul(f || 'Kart işlemi'), tutar = eksi ? -t : t; if (no != null && no > say) [no, say] = [say, no];
      islemler.push({tarih: isoM(m), firma, kat, tutar, no: no ?? null, say: say ?? null, tur: tutar < 0 ? 'iade' : UCRET.test(d) ? 'ucret' : no > 1 ? 'eski' : 'alis', ham: f.replace(/\d{7,}/g, '').trim()});
    };
    for (let i = 0; i < L.length; i++) {
      const m = tarihli[i], kl = katla(L[i].m);
      if (!m) {
        if (!/\d/.test(kl) && /(gelecek|sonraki|ileri|onumuzdeki) (donem|ay)/.test(kl) && /taksit/.test(kl) && islemler.length) break; // gelecek dönem taksit planı
        if (ay.ucret && kesim && kl.length < 70 && !/%|oran/.test(kl) && /^(donem|alisveris|nakit|gecikme|akdi|kkdf|bsmv|faiz)/.test(kl) && /faiz|kkdf|bsmv/.test(kl)) { const j = jetonlar(L[i].m).filter((x) => !x.haric); if (j.length === 1 && j[0].v) ekle([0, kesim.slice(8), kesim.slice(5, 7), kesim.slice(0, 4)], j[0].v, false, L[i].m.slice(0, j[0].i)); }
        continue;
      }
      if (kesim && isoM(m) > kesim) continue;
      let g = m[4].replace(new RegExp('^' + TARIH + '\\s*'), ' '); const ikiTarih = g !== m[4]; g = g.trim();
      for (let j = 1; j <= 2 && !jetonlar(g).length; j++) { const n = L[i + j]; if (!n || tarihli[i + j] || /^sayfa/i.test(n.m)) break; g += ' ' + n.m; }
      const hepsi = jetonlar(g); let c = hepsi.filter((x) => !x.haric && !(ay.sec === 'son' && x.sonEksi)); if (!c.length) continue;
      if (/^\W*(o?nceki|devreden|devir|gecen donem)/.test(katla(g))) { devir = c[c.length - 1].v; continue; }
      const it = g.match(/lem\S?n\s*\d{1,2}\s*\/\s*\d{1,2}\s*taksi[td]\S*/i), sonra = it ? c.filter((x) => x.i >= it.index + it[0].length) : []; if (sonra.length) c = sonra;
      const t = ay.sec === 'son' ? c[c.length - 1] : c[0]; if (!t.v) continue;
      let ham = g.slice(0, hepsi.find((x) => x.i > 3 || !x.haric)?.i ?? t.i), no = null, say = null, q; const pr = parca.get(i) || [], bos = !harfVar(ham);
      if (bos) { const ad = pr.filter((x) => harfVar(x.t) && !/^\d{1,2}\s?\.\s?taksit$/i.test(x.t)).sort((a, b) => b.ust - a.ust).map((x) => x.t).join(' '); if (ad) ham = ad; else if (ikiTarih) continue; else ham = g.slice(t.j).replace(/^\s?(TL|TRY)\b/, '').trim(); }
      if ((q = g.match(/(\d{1,2})\s*\/\s*(\d{1,2})\s*\.?\s*taksi[td]/i) || g.match(/taksit\S*\s*:?\s*\(?(\d{1,2})\s*\/\s*(\d{1,2})(?![\d/])/i) || g.slice(t.j).match(/^\s?(?:TL)?\s+(\d{1,2})\/(\d{1,2})(?=\s|$)/))) { no = +q[1]; say = +q[2]; }
      else if ((q = g.match(/(?:^|[^\d.,])(\d{1,2})\s?\.\s*taksit/i))) { no = +q[1]; const k = g.match(/[x×]\s?(\d{1,2})\s?=/), n = g.match(/(?:^|\s)(\d{1,2})\s?[x×]\s?\d/); say = k ? +k[1] : n ? no + +n[1] : /son taksit/i.test(g) ? no : null; }
      else { // taksit bilgisi alt satırda ya da kaydırılmış parçada
        for (let j = 1; j <= 2 && no == null && L[i + j] && !tarihli[i + j]; j++) if ((q = L[i + j].m.match(/(?:lem\S?n|nin)\s*(\d{1,2})\s*\/\s*(\d{1,2})/i))) { no = +q[1]; say = +q[2]; }
        const a = pr.map((x) => x.t.match(/^(\d{1,2})\s?\.\s?taksit$/i)).find(Boolean), b = pr.map((x) => x.t.match(/^[\d.,]+\s?\/\s?(\d{1,2})\s?-?$/)).find(Boolean); if (no == null && a && b) { no = +a[1]; say = +b[1]; }
      }
      if (no && !say) no = null;
      ekle(m, t.v, t.eksi, ham, no, say);
    }
    return {islemler, odenen, devir};
  }
  // Sütun sırası bankaya göre değişir: önce beklenen düzen, borçla eşleşmezse diğerleri denenir. Eşleşen yoksa beklenen düzen kullanılır.
  function cozGenel(L, banka) {
    const satirlar = L.map((x) => x.m), tum = satirlar.join('\n'), b = bilgi(satirlar, banka), A = banka === 'garanti' ? ['son', 'ilk'] : ['ilk', 'son']; let ilk = null;
    for (const sec of A) for (const [ucret, soz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const g = genelSatir(L, b.kesim, {sec, ucret, soz, sehir: banka === 'vakifbank'}); if (!g.islemler.length) continue; const s = sonuc(b, banka, tum, g.islemler, g.odenen, g.devir); if (s.tutuyor) return s; ilk = ilk || s;
    }
    if (!ilk) throw new Error('islem-yok'); return ilk;
  }
  function coz(sayfalar) {
    const L = satirlaK(sayfalar), l = L.map((x) => x.m), banka = bankaBul(l), k = katla(l.join('\n')); let e = null;
    // Hesap hareketleri (banka kartı) ayrı okunur. Kart ekstresi okuyucuları bunlarda çalışmaz.
    const H = typeof module === 'object' && module.exports ? require('./hesap.js') : kok.Hesap, kesin = /vadesiz|\biban\b/.test(k) && /bakiye/.test(k) && !/son ?o?deme ?tarih|asgari|kredi karti (ekstre|hesap ozet)/.test(k);
    if (kesin || H.benzer(l, katla)) { try { const h = H.coz(sayfalar); if (kesin || h.tutuyor || h.tutmayan < h.islemler.length * 0.4 && h.tutuyor != null) return h; } catch (h) { if (kesin || h.message === 'doviz-hesabi') throw h; } }
    const dene = (f) => { if (e && e.tutuyor) return; try { const s = f(); if (!e || s.tutuyor) e = s; } catch { /* düzen farklı, sıradaki okuyucu dener */ } };
    if (banka === 'isbank') dene(() => cozIs(sayfalar));
    if (['isbank', 'akbank', 'denizbank', 'enpara'].includes(banka)) dene(() => cozDiger(l, banka));
    dene(() => cozGenel(L, banka));
    if (!e) throw new Error('islem-yok'); return e;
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
const BANKA = {isbank: ['İş Bankası', 'İş', '#6ea0ff'], ziraat: ['Ziraat Bankası', 'Zr', '#ff9a8f'], vakifbank: ['VakıfBank', 'Va', '#ffc94d'], halkbank: ['Halkbank', 'Ha', '#7cb8ff'], garanti: ['Garanti BBVA', 'Ga', '#6fd3a0'], yapikredi: ['Yapı Kredi', 'YK', '#8fa8ff'], akbank: ['Akbank', 'Ak', '#ff8b7d'], qnb: ['QNB', 'QN', '#d08be0'], denizbank: ['DenizBank', 'Dz', '#5cc8e8'], enpara: ['Enpara', 'En', '#c39bff'], teb: ['TEB', 'TE', '#8fd86a'], kuveytturk: ['Kuveyt Türk', 'KT', '#5fd0b0'], ing: ['ING', 'IN', '#ffad5c'], turkiyefinans: ['Türkiye Finans', 'TF', '#66cfe0'], albaraka: ['Albaraka Türk', 'Al', '#ffa873'], hsbc: ['HSBC', 'HS', '#ff9aa8'], sekerbank: ['Şekerbank', 'Şe', '#a5dc7c'], odeabank: ['Odeabank', 'Od', '#9db4ff'], fibabanka: ['Fibabanka', 'Fi', '#86c5ff'], anadolubank: ['Anadolubank', 'An', '#e8b98a'], burgan: ['Burgan Bank', 'Bu', '#7fd1c7'], ziraatkatilim: ['Ziraat Katılım', 'ZK', '#f0a49c'], vakifkatilim: ['Vakıf Katılım', 'VK', '#f2cf78'], emlakkatilim: ['Emlak Katılım', 'EK', '#a9d3a0'], diger: ['Diğer banka', '?', '#b8b6c4']};
  const api = {coz, pdfOku, BANKA, yar: {katla, onar, duzle, bankaBul}};
  if (typeof module === 'object' && module.exports) module.exports = api; else kok.Ekstre = api;
})(this);
