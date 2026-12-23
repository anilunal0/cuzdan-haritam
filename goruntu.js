// Banka uygulamasının ekran görüntüsünden, kopyalanan metinden ya da tek satırlık yazıdan harcama çıkarır.
// Görüntü yalnızca bu cihazda işlenir. Okuyucu (Tesseract) ilk kullanımda ocr/ klasöründen yüklenir.
(function (kok) {
  const Sinif = kok.Sinif || (typeof require === 'function' ? require('./siniflandir.js') : null), duz = Sinif.duz;
  const AYLAR = ['OCAK', 'SUBAT', 'MART', 'NISAN', 'MAYIS', 'HAZIRAN', 'TEMMUZ', 'AGUSTOS', 'EYLUL', 'EKIM', 'KASIM', 'ARALIK'], GUN = ['PAZAR', 'PAZARTESI', 'SALI', 'CARSAMBA', 'PERSEMBE', 'CUMA', 'CUMARTESI'];
  const iki = (n) => String(n).padStart(2, '0'), iso = (y, a, g) => `${y}-${iki(a)}-${iki(g)}`;
  const simdi = () => { const d = new Date(); return iso(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
  const kay = (t, n) => { const d = new Date(t + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const fark = (a, b) => (Date.parse(a) - Date.parse(b)) / 864e5;
  const orta = (l) => { const s = [...l].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };
  // İki sözcük arasındaki harf farkı
  function uzak(a, b) {
    let o = Array.from({length: b.length + 1}, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const y = [i]; for (let j = 1; j <= b.length; j++) y[j] = Math.min(y[j - 1] + 1, o[j] + 1, o[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); o = y; }
    return o[b.length];
  }
  const ayNo = (w) => { const x = duz(w).replace(/ /g, ''); if (x.length < 3) return 0; const i = AYLAR.findIndex((a) => a === x || a.slice(0, 3) === x || (x.length > 3 && a.startsWith(x)) || (x.length > 4 && uzak(a, x) <= 1)); return i + 1; };
  const gecerli = (y, a, g) => a >= 1 && a <= 12 && g >= 1 && g <= new Date(Date.UTC(y, a, 0)).getUTCDate();
  // Yılı yazmayan tarih, bugünden sonraya düşüyorsa geçen yıla aittir.
  const yilsiz = (a, g, b) => { let y = +b.slice(0, 4); if (!gecerli(y, a, g)) y--; if (!gecerli(y, a, g)) return null; const t = iso(y, a, g); return fark(t, b) > 1 ? iso(y - 1, a, g) : t; };
  // Metindeki ilk tarihi bulur ve metinden çıkarır. {t: tarih, k: kalan metin, s: şüpheli mi}
  function tarih(m, b, yazi) {
    let r;
    const sil = (x) => m.replace(x, ' ').replace(/\s+/g, ' ').trim();
    if ((r = m.match(/(?:^|[^\d.,])(\d{1,2})\s?[./-]\s?(\d{1,2})\s?[./-]\s?(20\d{2}|\d{2})(?![\d,])/)) && gecerli(+r[3] < 100 ? 2000 + +r[3] : +r[3], +r[2], +r[1])) return {t: iso(+r[3] < 100 ? 2000 + +r[3] : +r[3], +r[2], +r[1]), k: sil(r[0])};
    // Noktası okunamamış tarih: 2112.2026, 21.122026, 17412.2026 (araya giren rakam aslında nokta)
    if ((r = m.match(/(?:^|\s)([\d./]{4,7}?)[./]?(20\d{2})(?!\d)/))) {
      const x = r[1].replace(/[./]/g, ''), y = +r[2], d = x.length === 4 ? [[x.slice(0, 2), x.slice(2)], [x.slice(0, 2), '1' + x[3]]] : x.length === 5 ? [[x.slice(0, 2), x.slice(3)]] : [];
      const u = d.find(([g, a]) => gecerli(y, +a, +g)); if (u) return {t: iso(y, +u[1], +u[0]), k: sil(r[0]), s: d.indexOf(u) > 0 || x.length === 5};
    }
    const re = /(\d{1,2})\s*([A-Za-zÇĞİÖŞÜçğıöşü]{3,8})\.?(?:\s*(20\d{2}))?(?=[\s,.;:]|$)/g;
    while ((r = re.exec(m))) { const a = ayNo(r[2]); if (!a) continue; const t = r[3] ? (gecerli(+r[3], a, +r[1]) ? iso(+r[3], a, +r[1]) : null) : yilsiz(a, +r[1], b); if (t) return {t, k: sil(r[0])}; }
    if ((r = m.match(/(?:^|\s)(\d{2})[./](\d{2})(?=\s|$)/)) && gecerli(2024, +r[2], +r[1])) return {t: yilsiz(+r[2], +r[1], b), k: sil(r[0])};
    const s = m.split(/\s+/), d = s.map((w) => duz(w));
    let i = d.indexOf('BUGUN'); if (i >= 0) return {t: b, k: s.filter((_, n) => n !== i).join(' ')};
    i = d.indexOf('DUN'); if (i >= 0) return {t: kay(b, -1), k: s.filter((_, n) => n !== i).join(' ')};
    // Gün adı yalnızca elle yazılan metinde tarih sayılır: "salı berber 300", "pazar günü kahve 90"
    if (yazi) { i = GUN.indexOf(d[0]); const g = /^GUNU?$/.test(d[1] || ''); if (i >= 0 && (g || i)) { const w = new Date(b + 'T00:00:00Z').getUTCDay(), n = (w - i + 7) % 7 || 7; return {t: kay(b, -n), k: s.slice(g ? 2 : 1).join(' ')}; } }
    return null;
  }
  const say = (t) => { const x = t.replace(/[^\d.,]/g, ''), n = x.length - x.search(/[.,]\d{2}$/) === 3 ? +x.slice(0, -3).replace(/[.,]/g, '') + +x.slice(-2) / 100 : +x.replace(/[.,]/g, ''); return isFinite(n) ? Math.round(n * 100) / 100 : 0; };

  // ---------- Görüntüden okunan sözcükler ----------
  const ATLA = /(^| )(BAKIYE|BAKIYESI|LIMIT|LIMITI|LIMITINIZ|KULLANILABILIR|DONEM ICI|DONEM BORCU|GUNCEL BORC|TOPLAM|ASGARI|EKSTRE BORCU|EKSTRE TUTARI|KALAN BORC|KALAN TUTAR|SON ODEME|MAXIPUAN|WORLDPUAN|PARAF ?PARA|KAZANILAN|PUANINIZ|HESAP KESIM|TOPLAM BORC)( |$)/;
  const GENEL = /^(MARKET|ALISVERIS|YEME ICME|GIYIM|DIGER|ULASIM|SAGLIK|EGLENCE|EGITIM|AKARYAKIT|FATURA|HARCAMA|HARCAMALAR|ODEME|ODEMELER|TAKSITLI|PESIN|TEK CEKIM|PROVIZYON|BEKLEYEN|BEKLEYEN ISLEM|PARA TRANSFERI|KREDI KARTI|BANKA KARTI|SANAL KART|TUMU|GIDEN|GELEN|DETAY|TL|POS|ISLEM|KART|(BANKA |KREDI |SANAL )?KART[IU]?( ILE)? (ALISVERIS|HARCAMA)[A-Z]*|.* ILE ALISVERIS|TAKSITLENDIR|EKSTRE BEKLEYEN)$/;
  const TUTAR = /^([+*\-−–—~]?)\s*[₺]?([\dOo]{1,3}(?:[.,][\dOo]{3})*[.,][\dOo]{2}|[\dOo]{1,7}[.,][\dOo]{2})(\s*|7|T|1)(TL|TI|T|L|₺|TRY)?$/;
  function tutar(w, sonraki, o) {
    let m = w.t.replace(/[|]/g, ''), arti = false; const s = w.s || [], rk = s.filter((x) => /\d/.test(x[0])).map((x) => x[4] - x[2]), ort = orta(rk);
    // Küçük basılmış ilk rakam aslında artı işaretidir ("+2.000,00" bazen "42.000,00" okunur); üstüne binen harf de aynı işaretin izidir.
    if (s.length > 4 && /^[4t†1f]/.test(s[0][0]) && s[0][4] - s[0][2] < ort * 0.8) { arti = true; m = s.slice(1).filter((x) => x[1] >= s[0][3] - (x[3] - x[1]) * 0.4 && !/^[+*]/.test(x[0])).map((x) => x[0]).join('').replace(/[|]/g, ''); }
    m = m.replace(/^[4t][*+]/, '+');
    let r = m.match(TUTAR);
    if (!r) { const y = /^(TL|TI|₺|TRY)\b/.test(sonraki || '') && m.match(/^([+*\-−–—~]?)(\d{1,3}(?:\.\d{3})*|\d{1,6})$/); if (!y) return w.x0 > (o.W || 0) * 0.5 && o.W && /^[+*\-−–—]?\S{0,2}\d/.test(m) && (m.match(/\d/g) || []).length > 2 && m.length > 4 && !/[:%]/.test(m) ? {n: null, yon: /^[+*]/.test(m) || arti ? 1 : /^[\-−–—]/.test(m) ? -1 : 0, sup: true} : null; r = y; }
    const n = say(r[2].replace(/[Oo]/g, '0')); if (!n || n > 5e6) return null;
    return {n, yon: arti || /[+*]/.test(r[1]) ? 1 : r[1] ? -1 : 0, sup: w.c < 30};
  }
  const kutu = (l) => ({x0: Math.min(...l.map((w) => w.x0)), y0: Math.min(...l.map((w) => w.y0)), x1: Math.max(...l.map((w) => w.x1)), y1: Math.max(...l.map((w) => w.y1))});
  // Sözcükler [{t, c, x0, y0, x1, y1, s}] → işlemler. renk(kutu): yazının yeşil olup olmadığını söyler (isteğe bağlı).
  function coz(sozcuk, o) {
    const b = o.bugun || simdi(), H = o.H || 1e9, son = [];
    let W = sozcuk.filter((w) => w.t.trim() && !(w.c < 25 && w.t.length < 3)).map((w) => ({...w, y: (w.y0 + w.y1) / 2, h: w.y1 - w.y0}));
    const boy = orta(W.filter((w) => w.t.length > 2).map((w) => w.h)) || 20; W = W.filter((w) => w.h < boy * 3);
    // Üst üste yazılmış gün ve ay ("21" altında "ARA")
    const blok = [];
    for (const g of W.filter((w) => /^\d{1,2}$/.test(w.t) && +w.t > 0 && +w.t < 32)) {
      const a = W.find((w) => w.y > g.y && w.y - g.y < boy * 3 && Math.abs((w.x0 + w.x1) / 2 - (g.x0 + g.x1) / 2) < boy * 1.3 && w.x1 - w.x0 < boy * 5 && ayNo(w.t)); if (!a) continue;
      const t = yilsiz(ayNo(a.t), +g.t, b); if (t) { blok.push({t, y: (g.y + a.y) / 2, s: g.t.length < 2}); g.at = a.at = true; }
    }
    W = W.filter((w) => !w.at).sort((x, y) => x.y - y.y);
    // Satırlar
    const S = [];
    for (const w of W) { const s = S.find((q) => Math.abs(q.y - w.y) < Math.max(q.h, w.h) * 0.45); if (s) { s.w.push(w); s.y = s.w.reduce((a, x) => a + x.y, 0) / s.w.length; s.h = Math.max(s.h, w.h); } else S.push({w: [w], y: w.y, h: w.h}); }
    S.sort((x, y) => x.y - y.y);
    const cap = [];
    for (const s of S) {
      s.w.sort((x, y) => x.x0 - y.x0); let i = s.w.length - 1; const ar = [];
      for (; i >= 0; i--) { const t = tutar(s.w[i], s.w[i + 1] && s.w[i + 1].t, o); if (t && !tarih(s.w[i].t, b)) { ar.push({...t, w: s.w[i], i}); const o_ = s.w[i - 1]; if (o_ && /^[+\-−–—*]$/.test(o_.t) && !t.yon) { ar[0].yon = /[+*]/.test(o_.t) ? 1 : -1; s.w[i - 1].at = true; } } }
      const sag = ar[0] || null; s.a = sag;
      const met = s.w.filter((w, n) => !w.at && !ar.some((q) => q.i === n || (q.i + 1 === n && /^(TL|TI|T|L|₺|TRY)$/.test(w.t)))); s.mw = met;
      s.m = met.map((w) => w.t).join(' ').trim(); const t = tarih(s.m, b); if (t) { s.t = t.t; s.ts = t.s; s.m = t.k; }
      s.m = s.m.replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, ' ').replace(new RegExp(`(^|\\s)(${['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'].join('|')})(?=\\s|$)`, 'g'), s.t ? ' ' : '$&').replace(/^[^\p{L}\d]+|[^\p{L}\d).&+]+$/gu, '').replace(/\s+/g, ' ').trim();
      s.d = duz(s.m); if (s.a) cap.push(s);
    }
    // Bakiye, limit ve özet kutusundaki tutarlar işlem değildir.
    const once = (s) => S.filter((q) => q.y < s.y && s.y - q.y < boy * 3.2 && !q.a).pop();
    const sagK = orta(cap.filter((s) => s.a.n != null).map((s) => s.a.w.x1));
    let L = cap.filter((s) => { if (ATLA.test(s.d)) return false; if (s.a.n == null && Math.abs(s.a.w.x1 - sagK) > boy * 2.6) return false; if (s.d.replace(/[^A-Z]/g, '').length > 2) return true; const u = once(s); return !(u && ATLA.test(u.d)); });
    // Aynı hücrede, asıl tutarın altındaki küçük tutar (bakiye ya da döviz karşılığı) atlanır.
    L = L.filter((s, i) => { const u = L[i - 1]; return !(u && s.d.length < 3 && s.y - u.y < boy * 2.2 && s.a.w.h < u.a.w.h * 0.93); });
    if (!L.length) return {l: [], kaynak: null};
    const ara = L.slice(1).map((s, i) => s.y - L[i].y), adim = orta(ara) || boy * 6, sinir = Math.min(adim * 0.75, boy * 4.2);
    const tr = S.filter((s) => !s.a && s.t && s.d.replace(/[^A-Z]/g, '').length < 3), yakin = (y) => L.reduce((a, s, i) => Math.abs(s.y - y) < Math.abs(L[a].y - y) ? i : a, 0);
    const hucre = L.map((s) => ({s, met: [], t: s.t || null, ts: s.ts}));
    blok.forEach((x) => { const h = hucre[yakin(x.y)]; if (!h.t && Math.abs(h.s.y - x.y) < sinir) { h.t = x.t; h.ts = x.s; } });
    // Tarih satırı işlemin altında mı (ayrıntı satırı), yoksa bir grubun başlığı mı?
    if (tr.length && hucre.some((h) => !h.t)) {
      const ust = [], alt = []; tr.forEach((q) => { const u = L.filter((s) => s.y < q.y).pop(), a = L.find((s) => s.y > q.y); if (u) ust.push(q.y - u.y); if (a) alt.push(a.y - q.y); });
      const baslik = !ust.length || tr.length < L.length * 0.6 || (alt.length && orta(alt) < orta(ust)) || !!(o.baslik);
      if (baslik) L.forEach((s, i) => { if (hucre[i].t) return; const q = tr.filter((x) => x.y < s.y + boy * 0.3).pop(); if (q) { hucre[i].t = q.t; hucre[i].ts = q.ts; } else { hucre[i].t = tr[0].t; hucre[i].tb = true; } });
      else tr.forEach((q) => { const h = hucre[yakin(q.y)]; if (!h.t && Math.abs(h.s.y - q.y) < sinir) { h.t = q.t; h.ts = q.ts; } });
      if (!baslik) tr.forEach((q) => { q.kul = true; });
    }
    S.forEach((q) => { if (q.a || !q.m || q.d.length < 2 || (tr.includes(q) && q.d.length < 3)) return; const i = yakin(q.y); if (Math.abs(L[i].y - q.y) < sinir && !ATLA.test(q.d)) hucre[i].met.push(q); });
    for (const h of hucre) {
      const {s} = h, gen = (q) => GENEL.test(q.d) || q.d.split(' ').every((w) => GENEL.test(w)), l = [...h.met, ...(s.m ? [s] : [])].sort((x, y) => x.y - y.y).filter((q) => /\p{L}{2}|\p{L}\d/u.test(q.m)), oz = l.filter((q) => !gen(q));
      let ad = (oz[0] || l[0] || {m: ''}).m; const ik = oz[1];
      if (ik && !ik.t && !ik.a && !/[a-zçğıöşü]{3}/.test(ik.m + oz[0].m) && Math.abs(kutu(ik.mw).x0 - kutu(oz[0].mw).x0) < boy && !oz[0].t && ik.y - oz[0].y < boy * 2.1) ad += ' ' + ik.m;
      if (!h.t) { const q = l.find((x) => x.t); if (q) { h.t = q.t; h.ts = q.ts; } }
      const kes = s.y0 = Math.max(...[s, ...h.met].map((q) => kutu(q.w).y1)) > H - boy * 0.4; if (kes && kutu(s.w).y1 > H - 4) continue;
      let yon = s.a.yon; if (!yon && o.yesil && o.yesil(s.a.w)) yon = 1;
      son.push(tanimla({ham: temizAd(ad), tutar: s.a.n, yon, tarih: h.t, kut: {x0: s.a.w.on || s.a.w.x0, on: !!s.a.w.on, y0: s.a.w.y0, x1: s.a.w.x1, y1: s.a.w.y1}, kon: {tutar: s.a.sup, tarih: !h.t || !!h.ts || !!h.tb, ad: false}}, b));
    }
    sirala(son);
    const t = duz(sozcuk.map((w) => w.t).join(' ')); return {l: son, kaynak: /(^| )(IBAN|HESAP HAREKET|HESABIM|VADESIZ|HESAP DETAY|KULLANILABILIR BAKIYE)/.test(t) ? 'hesap' : /(^| )(DONEM ICI|KART HAREKET|KARTIM|KREDI KART|EKSTRE|KULLANILABILIR LIMIT|KART LIMIT)/.test(t) ? 'kart' : null};
  }
  // Listeler tarihe göre sıralıdır; sıradan sapan tarih okuma hatası olabilir.
  function sirala(l) {
    const t = l.filter((x) => x.tarih); if (t.length < 3) return; let az = 0, ar = 0; for (let i = 1; i < t.length; i++) { if (t[i].tarih < t[i - 1].tarih) az++; if (t[i].tarih > t[i - 1].tarih) ar++; } const yn = az >= ar ? 1 : -1;
    t.forEach((x, i) => { const u = t[i - 1], a = t[i + 1]; if (u && a && fark(u.tarih, a.tarih) * yn >= 0 && (fark(u.tarih, x.tarih) * yn < 0 || fark(x.tarih, a.tarih) * yn < 0)) { if (u.tarih === a.tarih) x.tarih = u.tarih; x.kon.tarih = true; } });
  }
  const temizAd = (m) => m.replace(/^([^\p{L}\d]|\S\s(?=\S{3}))+/u, '').replace(/^[1JIİil|]ADE(?=\s|$)/, 'İADE').replace(/(\d)\s*\/\s*(\d)/g, '$1/$2').replace(/\s+/g, ' ').trim();
  // İşlemin türü: harcama, iade, kart ödemesi, gelen para ya da para transferi
  function tanimla(x, b) {
    const d = duz(x.ham), tk = x.ham.match(/(?:^|\s)\(?(\d{1,2})\/(\d{1,2})\)?(?:\s*(?:TAKS[İI]T|taksit|Taksit))?(?=\s|$)/); let tur = 'alis';
    if (tk && +tk[1] <= +tk[2] && +tk[2] > 1 && +tk[2] <= 36) { x.taksit = [+tk[1], +tk[2]]; x.ham = x.ham.replace(tk[0], ' ').replace(/\s+/g, ' ').trim(); }
    if (/(^| )(IADE|IPTAL)/.test(d)) tur = 'iade';
    else if (/(KART|BORC|EKSTRE).*ODEME|ODEMENIZ|TESEKKUR|HESAPTAN ODEME|KARTA ODEME/.test(d)) tur = 'odeme';
    else if (x.yon > 0) tur = 'gelen';
    else if (/(^| )(HAVALE|EFT|FAST|VIRMAN|PARA TRANSFER|PARA GONDER|GIDEN TRANSFER)/.test(d)) tur = 'transfer';
    const [firma, kat] = isyeri(x.ham.replace(/^İADE\s+/, '')); Object.assign(x, {tur, firma, kat}); if (!x.ham) x.kon.ad = true; if (x.tarih && fark(x.tarih, b) > 1) { x.kon.tarih = true; } return x;
  }
  // Harfi yanlış okunmuş işyeri adını bilinen adlara yaklaştırır.
  let bilinen = []; const bil = (l) => { bilinen = [...new Set(l)].map((f) => [duz(f), f]).filter((x) => x[0].length > 4); };
  function isyeri(ham) {
    const h = ham.replace(/(^|\s)A[1lIİ|]{1,2}[0OQ]{1,2}[1lIİ|](?=\s|[A-ZÇĞİÖŞÜ]|$)/, '$1A101 ').trim(), [f, k, v] = Sinif.bul(h || 'Bilinmeyen İşyeri'); if (v === 'marka' || !h) return [f, k];
    const d = duz(h), df = duz(f), ay = bilinen.find(([x]) => x === df); if (ay) return [ay[1], k];
    for (const m of Sinif.markalar()) { const p = d.slice(0, m.d.length), kd = m.d.length; if (kd < 5) continue; const e = kd < 8 ? 1 : 2; if ([d.slice(0, kd - 1), p, d.slice(0, kd + 1)].some((q) => uzak(q, m.d) <= e) && (d.length <= kd + 1 || / /.test(d.slice(kd - 1, kd + 2)))) return [m.ad, m.k]; }
    const y = df.length > 6 && bilinen.find(([x]) => Math.abs(x.length - df.length) < 3 && uzak(x, df) <= (df.length > 11 ? 2 : 1)); return y ? [y[1], k] : [f, k];
  }

  // ---------- Kopyalanan ya da elle yazılan metin ----------
  const PR = '(\\d{1,3}(?:\\.\\d{3})+(?:,\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)';
  // "Migros 450", "dün berber 300 lira", "22 aralık opet 1.500"
  function hizli(m, b = simdi()) {
    const l = [];
    for (const p of m.split(/\n|;|,\s+(?=\S)|\s+ve\s+(?=[^\d]*\D\s+\d)/)) {
      let x = p.trim(); if (!x) continue; const t = tarih(x, b, true); if (t) x = t.k;
      const ad = (q) => q.replace(/(^|\s)(tl|lira|liralık|türk lirası|₺|harcadım|verdim|ödedim|aldım|tuttu)(?=\s|$|[.,!])/giu, ' ').replace(/\s+/g, ' ').replace(/^[\s\-:,.]+|[\s\-:,.]+$/g, '').trim();
      const re = new RegExp(`(^|\\s)₺?${PR}\\s*(bin(?=\\s|$))?\\s*(tl|lira|₺)?(?=\\s|$|[.!])`, 'giu'), a = [...x.matchAll(re)]; if (!a.length) { l.push({ham: ad(x), tutar: null, tarih: t ? t.t : b}); continue; }
      const c = a.find((q) => q[4]) || a[a.length - 1], s = c[2], n = (/^\d{1,3}(\.\d{3})+/.test(s) ? +s.replace(/\./g, '').replace(',', '.') : +s.replace(',', '.')) * (c[3] ? 1000 : 1);
      const h = ad(x.slice(0, c.index) + ' ' + x.slice(c.index + c[0].length)), [firma, kat] = h ? isyeri(h) : ['', 'belirsiz']; l.push({ham: h, firma: h && (/[a-zçğıöşü]/.test(h) && !Sinif.markaMi(h) ? h[0].toLocaleUpperCase('tr-TR') + h.slice(1) : firma), kat, tutar: Math.round(n * 100) / 100, tarih: t ? t.t : b});
    }
    return l;
  }
  // Banka mesajı: "... MIGROS işyerinden 450,00 TL tutarında harcama yapıldı"
  function mesaj(m, b) {
    const l = [];
    for (const p of m.split(/\n+/)) {
      const r = p.match(/(\d{1,3}(?:\.\d{3})*,\d{2}|\d+[.,]\d{2}|\d+)\s*(?:TL|TRY|₺)/i); if (!r || !/harcama|al[ıi][şs]veri[şs]|i[şs]lem|[öo]deme/i.test(p)) continue;
      const q = p.match(/((?:[^\s]+\s+){0,5}?[^\s]+?)(?:['’]\s*[dt][ea]n?|\s+(?:firmas[ıi]nda[n]?|i[şs][ -]?yerinde[n]?|ma[ğg]azas[ıi]nda[n]?))(?=[\s,])/iu), t = tarih(p, b); if (!q) continue;
      let ad = q[1]; const ks = [...ad.matchAll(/(?:^|\s)(?:kart\S*(?:\s+ile)?|tarih\S*|saat\S*|\d{1,2}:\d{2}\S*|\d{1,2}[./]\d{1,2}\S*|ile|biten)(?=\s)/giu)].pop(); if (ks) ad = ad.slice(ks.index + ks[0].length); ad = ad.replace(/^[^\p{L}\d]+/u, '').trim(); const u = tarih(ad, b); if (u) ad = u.k; if (!/\p{L}{2}/u.test(ad)) continue;
      l.push(tanimla({ham: ad, tutar: say(r[1]), yon: /iade/i.test(p) ? 1 : -1, tarih: t ? t.t : b, kon: {tutar: false, tarih: !t, ad: false}}, b));
    }
    return l;
  }
  // Fotoğraftan "Kopyala" ile alınan ya da başka yerden yapıştırılan liste
  function metin(m, b = simdi()) {
    const sms = mesaj(m, b); if (sms.length) return sms;
    const S = m.split(/\n/).map((x) => x.trim()).filter(Boolean).map((x) => { const r = x.match(/(^|\s)([+\-−–]?)\s?₺?(\d{1,3}(?:\.\d{3})*,\d{2}|\d+,\d{2})\s*(TL|₺|TRY)?(?=\s|$)/); let k = r ? (x.slice(0, r.index) + ' ' + x.slice(r.index + r[0].length)).trim() : x; const t = tarih(k, b); if (t) k = t.k; k = k.replace(/\b\d{1,2}:\d{2}\b/g, '').trim(); return {a: r && {n: say(r[3]), yon: r[2] === '+' ? 1 : r[2] ? -1 : 0}, t: t && t.t, m: k, d: duz(k)}; }).filter((x) => !ATLA.test(x.d));
    const A = S.map((x, i) => x.a ? i : -1).filter((i) => i >= 0); if (!A.length) return []; const tek = A.filter((i) => S[i].d.length > 2).length > A.length / 2, alt = S.slice(A[A.length - 1] + 1).some((x) => x.t), l = []; let sonT = null;
    A.forEach((i, n) => {
      const bas = n ? A[n - 1] + 1 : 0, bit = n + 1 < A.length ? A[n + 1] : S.length, on = S.slice(bas, i), ar = S.slice(i + 1, bit); let ad = S[i].d.length > 2 ? S[i].m : '', t = S[i].t;
      if (!ad) { const uy = (x) => x.d.length > 2 && !GENEL.test(x.d), so = on.map((x) => !!x.t).lastIndexOf(true), sn = on.slice(so + 1).filter(uy), c = on.filter(uy); ad = (so >= 0 && sn.length ? sn[0] : alt || !n || so >= 0 ? c[c.length - 1] : c[0]); ad = (ad || on.filter((x) => x.d.length > 2).pop() || {m: ''}).m; }
      const ot = on.filter((x) => x.t).pop(), at = ar.find((x) => x.t); if (!t) t = alt ? (at || ot || {}).t : (ot || {}).t || sonT || (!tek && at ? at.t : null); if (t) sonT = t;
      l.push(tanimla({ham: temizAd(ad), tutar: S[i].a.n, yon: S[i].a.yon, tarih: t || null, kon: {tutar: false, tarih: !t, ad: !ad}}, b));
    });
    return l;
  }

  // ---------- Tekrarlar ----------
  const benzer = (a, b) => { const x = duz(a).replace(/ /g, ''), y = duz(b).replace(/ /g, ''); if (!x || !y) return true; const n = Math.min(x.length, y.length); return x.slice(0, 4) === y.slice(0, 4) || x.includes(y) || y.includes(x) || uzak(x.slice(0, n), y.slice(0, n)) <= n * 0.4; };
  const ayni = (a, b) => Math.abs(a.tutar - b.tutar) < 0.005 && (a.tarih === b.tarih || a.kon && a.kon.tarih || b.kon && b.kon.tarih) && benzer(a.firma, b.firma);
  // Üst üste binen görüntüler: aynı işlem kaç görüntüde görünürse görünsün, tek görüntüdeki en yüksek adedi kadar sayılır.
  function birlestir(listeler) {
    const son = []; let tekrar = 0;
    for (const l of listeler) { const kul = new Set(); for (const x of l) { const e = son.find((y) => !kul.has(y) && ayni(x, y)); if (e) { kul.add(e); tekrar++; if (e.kon.tarih && !x.kon.tarih) { e.tarih = x.tarih; e.kon.tarih = false; } if (e.kon.tutar && !x.kon.tutar) e.kon.tutar = false; } else { son.push(x); kul.add(x); } } }
    return {l: son, tekrar};
  }

  // ---------- Tarayıcıda okuma ----------
  const KL = new URL('ocr/', kok.document ? document.baseURI : 'http://x/').href; let isci = null;
  const yeniNesil = () => { try { return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])); } catch { return false; } };
  let ilerleme = () => {};
  function hazirla() {
    return isci ||= (async () => {
      if (!kok.Tesseract) await new Promise((ok, no) => { const e = document.createElement('script'); e.src = 'ocr/tesseract.min.js'; e.onload = ok; e.onerror = () => no(new Error('okuyucu-yok')); document.head.append(e); });
      return kok.Tesseract.createWorker('tur', 1, {workerPath: KL + 'worker.min.js', corePath: KL + (yeniNesil() ? 'tesseract-core-simd-lstm.wasm.js' : 'tesseract-core-lstm.wasm.js'), langPath: KL, workerBlobURL: false, cacheMethod: 'none', logger: (x) => ilerleme(x), errorHandler: () => {}});
    })().catch((e) => { isci = null; throw e; });
  }
  async function resim(d) {
    const u = URL.createObjectURL(d);
    try { const r = new Image(); r.src = u; await r.decode(); return r; } finally { setTimeout(() => URL.revokeObjectURL(u), 4000); }
  }
  // Gri tonlama, koyu zeminde ters çevirme ve okuyucu için uygun boya getirme
  function isle(r) {
    const gw = r.naturalWidth || r.width, gh = r.naturalHeight || r.height, hw = gw > gh ? Math.min(gw, 2000) : gw < 700 ? Math.min(1100, gw * 2) : Math.min(gw, Goruntu.en), k = Math.min(hw / gw, Math.sqrt(9e6 / gw / gh)), w = Math.round(gw * k), h = Math.round(gh * k), t = document.createElement('canvas'); t.width = w; t.height = h;
    const x = t.getContext('2d', {willReadFrequently: true}); x.imageSmoothingQuality = 'high'; x.drawImage(r, 0, 0, w, h); const p = x.getImageData(0, 0, w, h), a = p.data, renkli = new Uint8ClampedArray(a), hs = new Uint32Array(256); 
    for (let i = 0; i < a.length; i += 4) { const g = (a[i] * 77 + a[i + 1] * 150 + a[i + 2] * 29) >> 8; a[i] = g; hs[g]++; }
    let koyu = 0; for (let i = 0; i < 118; i++) koyu += hs[i]; const ters = koyu > w * h / 2; for (let i = 0; i < a.length; i += 4) { const g = ters ? 255 - a[i] : a[i]; a[i] = a[i + 1] = a[i + 2] = g; }
    x.putImageData(p, 0, 0);
    const yesil = (q) => { let y = 0, n = 0; for (let j = q.y0; j < q.y1; j += 1) for (let i = q.x0; i < q.x1; i += 1) { const o = (j * w + i) * 4, R = renkli[o], G = renkli[o + 1], B = renkli[o + 2], e = Math.max(R, G, B), m = Math.min(R, G, B); if (e - m > 60) { n++; if (G === e && G - R > 40) y++; } } return n > 30 && y > n * 0.7; };
    return {t, w, h, yesil};
  }
  // Tutarın önüne yazılan ₺ simgesi rakam sanılabilir ("₺450,00" → "6450,00"). Simge her satırda aynı biçimde durur, rakamlar değişir:
  // ilk işaretin biçimi tutarların çoğunda birebir aynıysa para simgesidir ve atılır.
  function simgeAt(sz, t) {
    const x = t.getContext('2d'), A = sz.map((w, i) => ({w, n: sz[i + 1]})).filter(({w, n}) => /^\S{0,3}\d[\d.,]*[.,]\d{2}$/.test(w.t) && !tarih(w.t, simdi()) && !(n && /^(TL|TI|₺|TRY)/.test(n.t) && Math.abs(n.y0 - w.y0) < 20)).map(({w}) => { const i = w.s.findIndex((q) => !/^[+\-−–—*~]$/.test(q[0])), q = w.s[i], r = w.s[i + 1]; return q && r && !/[.,]/.test(r[0]) | /^\d$/.test(q[0]) ? {w, i, q} : null; }).filter(Boolean);
    if (A.length < 4) return;
    for (const a of A) { const [, x0, y0, x1, y1] = a.q, c = document.createElement('canvas'); c.width = 12; c.height = 16; const z = c.getContext('2d'); z.imageSmoothingQuality = 'high'; z.fillStyle = '#fff'; z.fillRect(0, 0, 12, 16); if (x1 > x0 && y1 > y0) z.drawImage(t, x0, y0, x1 - x0, y1 - y0, 0, 0, 12, 16); const d = z.getImageData(0, 0, 12, 16).data, v = []; for (let i = 0; i < d.length; i += 4) v.push(255 - d[i]); const o = v.reduce((p, q) => p + q, 0) / v.length, u = Math.sqrt(v.reduce((p, q) => p + (q - o) ** 2, 0)) || 1; a.v = v.map((q) => (q - o) / u); }
    const bz = (a, b) => a.v.reduce((p, q, i) => p + q * b.v[i], 0), g = A.map((a) => A.filter((b) => bz(a, b) > 0.93)).sort((a, b) => b.length - a.length)[0];
    if (g.length < 4 || g.length < A.length * 0.7) return;
    for (const {w, i} of A) { w.s = w.s.filter((_, n) => n !== i); w.t = w.s.map((q) => q[0]).join(''); w.on = w.s[i][1]; }
  }
  async function gorsel(dosya, ilerle = () => {}) {
    ilerleme = (x) => ilerle(x.status === 'recognizing text' ? 0.15 + x.progress * 0.7 : 0.05, x.status); const w = await hazirla(), rs = await resim(dosya), {t, w: W, h: H, yesil} = isle(rs);
    await w.setParameters({tessedit_pageseg_mode: '11', tessedit_char_whitelist: '', user_defined_dpi: '300'});
    const r = await w.recognize(t, {}, {blocks: true, text: false}), sz = (r.data.blocks || []).flatMap((b) => b.paragraphs.flatMap((p) => p.lines.flatMap((l) => l.words.map((x) => ({t: x.text, c: x.confidence, ...x.bbox, s: x.symbols.map((q) => [q.text, q.bbox.x0, q.bbox.y0, q.bbox.x1, q.bbox.y1])})))));
    simgeAt(sz, t); const s = coz(sz, {W, H, yesil}); s.sozcuk = sz;
    // Tutarlar ikinci kez, yalnızca rakam okuyacak biçimde denetlenir; uyuşmayan işaretlenir.
    ilerleme = () => {}; await w.setParameters({tessedit_pageseg_mode: '7', tessedit_char_whitelist: '0123456789.,+-'});
    for (const [i, x] of s.l.entries()) {
      const q = x.kut, h = q.y1 - q.y0, k = 36 / Math.max(8, h), py = h * 0.45, px = h * 0.7, c = document.createElement('canvas'); c.width = Math.round((q.x1 - q.x0 + px * 2) * k); c.height = Math.round((h + py * 2) * k); const z = c.getContext('2d'); z.fillStyle = '#fff'; z.fillRect(0, 0, c.width, c.height); { const sl = q.on ? 1 : px; z.drawImage(t, q.x0 - sl, q.y0 - py, q.x1 - q.x0 + sl + px, h + py * 2, (px - sl) * k, 0, (q.x1 - q.x0 + sl + px) * k, c.height); }
      const y = (await w.recognize(c)).data.text.replace(/\s/g, ''), m = y.match(/(?:\d{1,3}(?:[.,]\d{3})+|\d{1,6})[.,]\d{2}(?=[17.]{0,3}$)/); x.ikinci = y; const n = m ? say(m[0]) : null, rk = y.replace(/\D/g, '');
      if (x.tutar == null) { x.tutar = n; x.kon.tutar = true; } else {
        // İki okuma aynı rakamlarla başlıyorsa uyuşuyordur; sondaki bir iki fazlalık "TL" yazısının izidir.
        const b = x.tutar.toFixed(2).replace('.', ''), uy = [rk, ...(x.yon > 0 ? [rk.slice(1), rk.slice(2)] : [])].some((q) => q.startsWith(b) && q.length - b.length <= 2); x.kon.tutar = !uy;
      }
      if (x.kon.tutar) { /* onay ekranında gösterilir */ } else if (!x.yon && /^\+/.test(y)) { x.yon = 1; if (x.tur === 'alis') x.tur = 'gelen'; }
      ilerle(0.85 + 0.15 * (i + 1) / s.l.length, 'denetim');
    }
    const or = (rs.naturalWidth || rs.width) / W;
    for (const x of s.l) if (x.kon.tutar || x.kon.tarih || x.kon.ad) { const q = x.kut, h = q.y1 - q.y0, y0 = Math.max(0, q.y0 - h * 1.7), yh = Math.min(H, q.y1 + h * 1.7) - y0, c = document.createElement('canvas'); c.width = 640; c.height = Math.round(640 * yh / W); c.getContext('2d').drawImage(rs, 0, y0 * or, W * or, yh * or, 0, 0, c.width, c.height); x.kirp = c.toDataURL('image/jpeg', 0.72); }
    return s;
  }
  const kapat = () => { if (isci) isci.then((w) => w.terminate()).catch(() => {}); isci = null; };
  const Goruntu = {coz, tarih, hizli, metin, birlestir, ayni, benzer, bil, gorsel, hazirla, kapat, fark, en: 800};
  if (typeof module === 'object' && module.exports) module.exports = Goruntu; else kok.Goruntu = Goruntu;
})(typeof window === 'undefined' ? globalThis : window);
