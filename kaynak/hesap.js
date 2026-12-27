// Hesap hareketleri okuyucusu (vadesiz hesap, banka kartı): PDF, Excel (.xlsx, HTML .xls) ve CSV.
// Bankaların sütun sırası farklıdır. Tutar ve yön, bakiyenin satırdan satıra değişimiyle bulunur ve aynı hesapla doğrulanır.
(function (kok) {
  'use strict';
  const node = typeof module === 'object' && module.exports, Sinif = node ? require('./siniflandir.js') : kok.Sinif, yar = () => (node ? require('./ekstre.js') : kok.Ekstre).yar;
  const yuv = (n) => Math.round(n * 100) / 100, kr = (n) => Math.round(n * 100);
  const PARA = /(?:\d{1,3}(?:\.\d{3})+|\d+),\d{2}(?!\d)|(?:\d{1,3}(?:,\d{3})+|\d+)\.\d{2}(?!\d)/g, sayi = (t) => Number(t.slice(0, -3).replace(/[.,]/g, '') + '.' + t.slice(-2));
  const TARIH = /^\D{0,3}(?:\d{1,6}\s+){0,1}(\d{2})[./-](\d{2})[./-](20\d{2})(?!\d)|^\s*(20\d{2})-(\d{2})-(\d{2})(?!\d)/, gecerli = (g, a) => +g > 0 && +g < 32 && +a > 0 && +a < 13;
  function tarihAl(t) { const m = t.match(TARIH); if (!m) return null; const [g, a, y] = m[1] ? [m[1], m[2], m[3]] : [m[6], m[5], m[4]]; return gecerli(g, a) ? {t: `${y}-${a}-${g}`, son: m[0].length} : null; }

  // ---------- PDF parçalarından satırlar: metin ve her harfin sayfadaki yeri ----------
  function satirlar(sayfalar) {
    const l = [];
    for (const [no, parca] of sayfalar.entries()) {
      const S = []; for (const p of parca) { if (!p.m || !p.m.trim()) continue; let s = S.find((q) => Math.abs(q.y - p.y) <= 2); if (!s) S.push(s = {y: p.y, p: []}); s.p.push(p); }
      S.sort((a, b) => b.y - a.y).forEach((s) => {
        s.p.sort((a, b) => a.x - b.x); let m = '', x = [], r = [], sag = null;
        for (const p of s.p) { if (sag != null && p.x - sag > Math.min(1, 0.25 * (p.sag - p.x) / p.m.length || 1)) { m += p.x - sag > 9 ? '  ' : ' '; while (x.length < m.length) { x.push(p.x); r.push(p.x); } } const g = (p.sag - p.x) / p.m.length; for (let i = 0; i < p.m.length; i++) { m += p.m[i]; x.push(p.x + g * i); r.push(p.x + g * (i + 1)); } sag = p.sag; }
        l.push({m, x, r, y: s.y, s: no});
      });
    }
    return l;
  }
  // Satırdaki para değerleri: {v, isaret, x: sağ kenar, i, j}. Tarih, saat ve oran parçaları alınmaz.
  function paralar(l, bicim) {
    const o = []; PARA.lastIndex = 0; let m, oncekiS = -1; // oncekiS: önceki değerin kullandığı işaretin yeri
    while ((m = PARA.exec(l.m))) {
      const i = m.index, j = i + m[0].length, p = l.m.slice(0, i), n = l.m.slice(j); if (/[\d][.,:/]?$/.test(p) || /^[.,:/]\d/.test(n) || /%\s?$/.test(p) || /^\s?%/.test(n) || bicim && m[0].slice(-3, -2) !== bicim) continue;
      const on = p.match(/(^|[\s(])([-−+])\s?(?:TL|TRY|₺)?\s?$/) || p.match(/(^|\s)()(?:₺|TL)\s?$/), son0 = n.match(/^\s?(?:TL|TRY|₺)?\s?(\([-+BA]\)|[-−+](?!\d)|[BA](?=\s|$))/), arada = (t, k) => l.x[t] == null || l.r[k] == null ? 0 : l.x[t] - l.r[k], isI = son0 ? j + son0[0].length - 1 : 0, sonra = son0 && /[-−+]/.test(son0[1]) && n.slice(son0[0].length).search(/\S/), son = son0 && /[-−+]$/.test(son0[0]) && sonra >= 0 && /\d/.test(n[son0[0].length + sonra] || '') && arada(isI, j - 1) > arada(isI + 1 + sonra, isI) ? null : son0, par = /\($/.test(p.trimEnd()) && /^\s?(?:TL|TRY)?\)/.test(n), k = on && on[2] && !(oncekiS === i - on[0].trimStart().length) && on[2] || son && son[1].replace(/[()]/g, '') || (par ? '-' : '');
      if (son && /[-−+]/.test(son[1])) oncekiS = isI;
      o.push({v: sayi(m[0]), isaret: /[-−B]/.test(k) ? -1 : /[+A]/.test(k) ? 1 : 0, x: l.r[j - 1], x0: l.x[i], i: i - (on ? on[0].trimStart().length : 0), j: j + (son ? son[0].length : 0)});
    }
    return o;
  }

  // ---------- Bakiye zinciri ----------
  // kayitlar: [{tarih, P: [{v, isaret, s: sütun}], ...}] sayfadaki sırayla. Hangi sütunun bakiye olduğu ve sıranın yönü denenerek bulunur.
  function zincir(K, basliklar) {
    const say = new Map(); K.forEach((k) => new Set(k.P.map((p) => p.s)).forEach((s) => say.set(s, (say.get(s) || 0) + 1)));
    const secenek = [...say].filter(([, n]) => n >= Math.max(2, K.length * 0.6)).map(([s]) => (k) => k.P.find((p) => p.s === s)); secenek.push((k) => k.P[k.P.length - 1], (k) => k.P[0], (k) => k.P[1]);
    let en = null;
    for (const f of secenek) for (const yon of [1, -1]) {
      const L = yon > 0 ? K : [...K].reverse(), e = new Map(); let onc = null, tut = 0, den = 0;
      for (const k of L) { const b = f(k); if (!b) continue; const bv = b.v * (b.isaret || 1); if (onc != null && k.P.length > 1) { den++; const d = kr(bv) - kr(onc), a = d && k.P.find((p) => p !== b && kr(p.v) === Math.abs(d)); if (a) { tut++; e.set(k, {a, y: Math.sign(d)}); } } onc = bv; }
      if (den && (!en || tut > en.tut)) en = {tut, den, e, f};
    }
    const iyi = en && en.tut >= Math.max(1, en.den * 0.5) && (en.den > 1 || en.tut === en.den), sut = new Map(), isr = new Map(); let ters = 0;
    if (iyi) for (const {a, y} of en.e.values()) { sut.set(a.s, (sut.get(a.s) || 0) + 1); isr.set(a.s, (isr.get(a.s) || 0) + y); if (a.isaret) ters += a.isaret === y ? 1 : -1; }
    const ana = [...sut].sort((a, b) => b[1] - a[1]).map(([s]) => s); let tutan = 0, tek = 0;
    const islem = [];
    for (const k of K) {
      let a, y; const z = iyi && en.e.get(k);
      if (z) { a = z.a; y = z.y; tutan++; } else {
        const b = iyi ? en.f(k) : null, l = k.P.filter((p) => p !== b); if (!l.length) continue; // yalnız bakiye yazan satır (devir)
        a = ana.map((s) => l.find((p) => p.s === s)).find(Boolean) || (iyi ? l[l.length - 1] : l.find((p) => p.isaret) || l[0]);
        if (iyi) tek++; const bs = basliklar && basliklar(a), n = sut.get(a.s) || 0;
        y = a.isaret ? a.isaret * (ters < 0 ? -1 : 1) : bs || (n > 2 && Math.abs(isr.get(a.s)) === n ? Math.sign(isr.get(a.s)) : 0);
      }
      if (a.v) islem.push({k, tutar: a.v, yon: y, a, kesin: !!z});
    }
    return {islem, bakiyeli: !!iyi, tutan, tek: Math.max(0, tek - 1)}; // zincirin ilk satırı önceki bakiye olmadan doğrulanamaz
  }

  // ---------- Açıklamadan tür ve işyeri ----------
  const GELEN = /\bgelen\b|\bmaas|yatirma|yatan|alacak|\biade\b|\biptal|faiz (gelir|tahakkuk|odeme)|emekli|\bburs\b/;
  function tur(d, yon) {
    if (yon > 0) return /\bmaas|ucret odemesi|emekli ayl|personel odeme|hakedis/.test(d) ? 'maas' : /\biade|\biptal|chargeback/.test(d) && !/\b(eft|fast|havale)\b/.test(d) ? 'iade' : 'gelen';
    if (/(kredi ?kart|k\.? ?kart|\bkart(iniz|i)? ?(borc|ekstre)|bonus|maximum|axess|bankkart|worldcard|cardfinans|paraf).{0,40}(odeme|borc|tahsil|ekstre)|(odeme|borc|tahsil).{0,25}kredi ?kart/.test(d) && !/aidat|ucret/.test(d)) return 'odeme';
    if (/\bvirman|kendi hesab|hesaplar(im)? ?aras|vadeli|mevduat|birikim hesab|hesap acilis|ek hesap (kapama|odeme)|hesabima/.test(d)) return 'virman';
    if (/\b(altin|gumus|platin|doviz|usd|eur|euro|dolar|fon\w*|hisse|bono|tahvil|eurobond|bist|halka arz|kiymetli maden)\b.{0,30}\b(alis|alim|alimi|alisi|satin al\w*|talep\w*)\b|\b(alis|alim)\b.{0,20}\b(altin|gumus|doviz|usd|eur|fon|hisse)\b|yatirim hesab/.test(d)) return 'yatirim';
    if (/\batm\b.{0,30}(cekim|cekme|cekilen)|para ?cek|nakit ?cek|\bcekim\b/.test(d) && !/ucret|komisyon/.test(d)) return 'nakit';
    if (/\bkredi.{0,14}(taksit|odeme|tahsil|geri)|taksit tahsil|\b(ihtiyac|konut|tasit) kredi/.test(d)) return 'kredi';
    if (/(ucret|komisyon|masraf|\bbsmv\b|\bkkdf\b|\bfaiz|isletim)/.test(d) && !/okul|kurs|egitim|\bmaas/.test(d)) return 'ucret';
    if (/\b(eft|fast|havale|hvl|swift|kolas|kolay adres|para (transfer|gonder)\w*|giden (transfer|para)|gonderilen|transfer)\b/.test(d)) return /\bkira(si|m|miz)?\b|\baidat|apartman|site yonetim|\bokul|\bkurs\b|kres\b/.test(d) ? 'alis' : 'transfer';
    return 'alis';
  }
  const GENEL = new Set(('pos encard bankakarti banka karti kart karti kartla debit troy visa mastercard bkm alisveris alisverisi harcama harcamasi satis satisi satin alma peşin pesin islem islemi uye isyeri isyeri eticaret ticaret internet mobil sube subesi subesiz bankacilik bankaciligi yurtici yurt ici disi temassiz chip pin odeme odemesi tahsilat otomatik talimat talimati fatura faturasi giden gelen gonderilen gonderim eft fast havale para transferi transfer hesaptan hesaba hesap hesabi alici gonderen aciklama ref referans sorgu no nolu prov provizyon tutar tutari tarih tarihi saat tl try iscep iscebim diger cep atm cekme cekim kanal kanali kodu numarali kolay adres swift ile ve bireysel anlik sistem').split(' '));
  const temizle = (t) => t.replace(/\bTR\d{2}[\d ]{8,30}/gi, ' ').replace(/[\dxX*#•]{4}[ -]?[\dxX*#•]{0,4}[*xX#•]{2,}[\dxX*#•\s-]*\d{0,4}/g, ' ').replace(/\b\d{2}[./-]\d{2}[./-]\d{2,4}\b/g, ' ').replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, ' ').replace(/\b\d{5,}\b/g, ' ').replace(/\b[A-Z]{0,3}\d{6,}[A-Z\d]*\b/g, ' ').replace(/[₺]/g, ' ');
  function isyeri(ham, t, katla) {
    const l = temizle(ham).split(/\s{2,}|\s*[-–—,;|]\s+|\s+[-–—]\s*|\s*[:]\s*|\s\/\s|\*/).map((x) => x.trim().split(/\s+/)).map((w) => { const g = (x) => GENEL.has(katla(x).replace(/[^a-z]/g, '')) || !/\p{L}/u.test(x); while (w.length && g(w[0])) w = w.slice(1); while (w.length && g(w[w.length - 1])) w = w.slice(0, -1); return w.join(' ').replace(/^[^\p{L}\d]+|[^\p{L}\d.)]+$/gu, ''); }).filter((x) => /\p{L}{3}/u.test(x));
    // Marka geçen parça önceliklidir, yoksa ilk anlamlı parça
    const m = l.find((x) => Sinif.bul(x)[2] === 'marka'); return (m || (t === 'transfer' ? l.filter((x) => !/bankas|bank\b/i.test(katla(x)))[0] : null) || l[0] || '').slice(0, 60);
  }
  // ---------- Hesaptan gönderilen para ----------
  // Alıcı adını ve gönderim türünü açıklamadan bulur; gönderim olmayan satırda null döner. Türler: kisi, kira, kurum, kendi
  const TRANSFER = /\b(eft|fast|havale|hvl|swift|kolas|kolay adres|para (transfer|gonder)\w*|giden (transfer|para)|gonderilen|transfer)\b/, KURUM = /\b(a\.? ?s|ltd|limited|sti|anonim|tic|ticaret|san|sanayi|holding|koop\w*|vakf\w*|vakif|dernek\w*|dernegi|belediye\w*|bakanlig\w*|mudurlug\w*|baskanlig\w*|universite\w*|okul\w*|kolej\w*|kurs\w*|kres\w*|sigorta\w*|eczane\w*|market\w*|otel\w*|hastane\w*|klinig?\w*|noter\w*|avukatlik|insaat|gida|otomotiv|turizm|magaza\w*|sendika\w*|odasi|birlig\w*)\b/;
  const AMAC = /^(kira\w*|aidat\w*|bedel\w*|borc\w*|icin|ucret\w*|odeme\w*|harclik\w*|hediye\w*|yardim\w*|masraf\w*|taksit\w*|depozito\w*|ocak|subat|mart|nisan|mayis|haziran|temmuz|agustos|eylul|ekim|kasim|aralik|ayi|ay|yemek|alisveris|para\w*|bireysel|diger|konut|isyeri|daire\w*|no|blok|kat|\d+)$/;
  const GON_GENEL = /^(gonder\w*|yapilan|yolla\w*|alici\w*|aciklama\w*|ref\w*|kolas|kolay|adres\w*|int|hvl|swift|mbl|mob|sorgu|fis|tl|try|tutar\w*|adi|soyadi|unvan\w*|sn|sayin|iban\w*|cep|bireysel|kisi\w*)$/, BANKA = /^(\w*bank|garanti|bbva|ziraat|akbank|qnb|enpara|papara|teb|ing|kuveyt|albaraka|odea|hsbc|isbank|turkiye|tcziraat|bankasi)$/;
  function gonderim(x) {
    const {katla} = yar(), d = katla(x.acik || x.ham || ''); if (!['transfer', 'virman', 'alis'].includes(x.cins) || x.cins !== 'virman' && !TRANSFER.test(d)) return null; if (x.cins === 'virman') return {tur: 'kendi', ad: 'Kendi hesaplarınız', not: x.acik};
    // Ad: genel ve amaç bildiren sözcükler ayıklandıktan sonra kalan, en az iki sözcüklü ilk parça
    const P = temizle(x.acik || '').split(/\s{2,}|\s*[-–—,;|/:]\s*/).map((p) => { const w = p.trim().split(/\s+/).filter(Boolean), g = (q) => { const k = katla(q).replace(/[^a-z0-9]/g, ''); return GENEL.has(k) || GON_GENEL.test(k) || !/\p{L}/u.test(q); }; while (w.length && g(w[0])) w.shift(); const i = w.findIndex((q, j) => { const k = katla(q).replace(/[^a-z0-9]/g, ''); return j > 0 && !KURUM.test(katla(w.slice(j).join(' '))) && (KURUM.test(katla(w[j - 1])) || AMAC.test(k) || BANKA.test(k) || g(q) || (/^\p{Lu}{2,}$/u.test(w[0]) && /^\p{Ll}/u.test(q))); }); return {ad: (i > 0 ? w.slice(0, i) : w).slice(0, 5).join(' '), n: i > 0 ? i : w.length, amac: !w.length || AMAC.test(katla(w[0]).replace(/[^a-z0-9]/g, ''))}; }).filter((p) => /\p{L}{2}/u.test(p.ad) && !/\bbank(asi)?\b/.test(katla(p.ad)));
    const s = P.find((p) => p.n > 1 && !p.amac) || P.find((p) => !p.amac), ad = s ? Sinif.baslik(s.ad) : 'Adı okunamayan alıcı', a = katla(ad);
    const tur = /\bkira(si|m|miz)?\b|\baidat|apartman|site yonetim/.test(d) ? 'kira' : KURUM.test(a) || Sinif.bul(ad)[2] === 'marka' ? 'kurum' : 'kisi'; return {tur, ad, not: x.acik};
  }
  const SABIT = {nakit: ['Nakit çekim', 'diger'], kredi: ['Kredi taksiti', 'kredi'], ucret: ['Banka ücreti', 'diger'], odeme: ['Kredi kartı ödemesi', 'diger'], virman: ['Kendi hesabınıza aktarım', 'diger'], yatirim: ['Yatırım', 'kuyum'], maas: ['Maaş', 'diger']};
  // dis: harcama sayılmayan satırın nedeni
  function kayit(tarih, tutar, yon, ham, katla) {
    const d = katla(ham), y = yon || (GELEN.test(d) ? 1 : -1), t = tur(d, y), ad = isyeri(ham, t, katla), kisa = ham.replace(/\s+/g, ' ').trim().slice(0, 140); let [firma, kat] = SABIT[t] || Sinif.bul(ad || 'x'), h = ad;
    if (!SABIT[t] && !ad) [firma, kat] = [t === 'transfer' ? 'Para transferi' : t === 'gelen' ? 'Gelen para' : t === 'iade' ? 'İade' : /fatura/.test(d) ? 'Fatura ödemesi' : 'Hesap işlemi', /fatura/.test(d) ? 'fatura' : 'belirsiz'];
    else if (t === 'alis' && kat === 'belirsiz') { const g = Sinif.bul(kisa); kat = /\bkira(si|m|miz)?\b|\baidat|apartman|site yonetim/.test(d) ? 'ev' : /\bokul|\bkurs\b|kres\b/.test(d) ? 'egitim' : g[2] === 'sozcuk' ? g[1] : /fatura/.test(d) ? 'fatura' : kat; }
    if (t === 'transfer' || t === 'gelen') kat = 'diger'; if (SABIT[t] || t === 'transfer') h = firma;
    const r = {tarih, firma, kat, tutar: t === 'iade' ? -tutar : tutar, no: null, say: null, tur: t === 'iade' ? 'iade' : t === 'ucret' ? 'ucret' : 'alis', ham: h || firma, acik: kisa, cins: t}; if (['odeme', 'virman', 'yatirim', 'transfer', 'gelen', 'maas'].includes(t)) r.dis = t; return r;
  }

  // ---------- Sonuç ----------
  function sonuc(z, tum, aralik, banka) {
    const {katla} = yar(); if (!z.islem.length) throw new Error('islem-yok');
    const l = z.islem.map((x) => kayit(x.k.tarih, x.tutar, x.yon, x.k.ham, katla)).sort((a, b) => a.tarih < b.tarih ? -1 : a.tarih > b.tarih ? 1 : 0), n = new Map();
    // Kimlik içerikten gelir: aynı hareket başka bir dosyada yeniden gelse de aynı kalır.
    for (const x of l) { const a = `${x.tarih}|${kr(x.tutar)}|${x.dis === 'gelen' || x.dis === 'maas' ? '+' : '-'}|${katla(x.acik).replace(/[^a-z0-9]/g, '').slice(0, 60)}`; let h = 5381; for (const c of a) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; const k = h.toString(36), i = n.get(k) || 0; n.set(k, i + 1); x.id = 'h' + k + (i ? '-' + i : ''); }
    let bas = l[0].tarih, bitis = l[l.length - 1].tarih; if (aralik && aralik[0] <= bas && aralik[1] >= bitis) [bas, bitis] = aralik;
    return {tip: 'hesap', banka, no: hesapNo(tum), bas, bitis, islemler: l, tutuyor: z.bakiyeli ? z.tek === 0 : null, tutmayan: z.bakiyeli ? z.tek : 0};
  }
  const hesapNo = (t) => { const i = t.match(/\bTR\s?\d{2}(?:\s?\d{4}){5}\s?\d{2}\b/i) || t.match(/\bTR\s?\d{2}[\d*xX ]{12,30}?(\d{4}|\d{2} ?\d{2})\b/i); if (i) return i[0].replace(/\D/g, '').slice(-4); const m = t.match(/hesap\s*(?:no|numaras\S)\s*:?\s*([\d\s/-]{6,24})/i); const s = m && m[1].replace(/\D/g, ''); return s && s.length >= 4 ? s.slice(-4) : null; };
  function aralikBul(l) {
    for (const t of l) { const m = [...t.matchAll(/(\d{2})[./-](\d{2})[./-](20\d{2})/g)].filter((x) => gecerli(x[1], x[2])).map((x) => `${x[3]}-${x[2]}-${x[1]}`); if (m.length >= 2 && m[0] <= m[1] && !PARA.test(t.replace(/\d{2}[./-]\d{2}[./-]20\d{2}/g, ''))) { PARA.lastIndex = 0; return [m[0], m[1]]; } PARA.lastIndex = 0; }
    return null;
  }
  // Döviz ve altın hesapları TL harcaması değildir.
  const dovizMi = (ust, govde) => /(doviz cinsi|para birimi|hesap turu|hesap cinsi|doviz kodu)\s*:?\s*(usd|eur|gbp|chf|xau|altin|euro|dolar|abd)/.test(ust) || (govde.match(/\d,\d{2}\s?(USD|EUR|GBP|CHF|XAU)\b/g) || []).length > (govde.match(/\d,\d{2}\s?(TL|TRY|₺)/g) || []).length + 3 || /\b(usd|eur|gbp) (vadesiz|hesab)/.test(ust);

  const BASLIK = (d) => /tarih/.test(d) && /bakiye/.test(d) || /tarih/.test(d) && /aciklama/.test(d) && /tutar|borc|alacak/.test(d);
  const DIPNOT = /^(sayfa|page|\d+\s*\/\s*\d+$|toplam|genel toplam|donem (sonu|basi)|bu belge|bu dokum|www\.|mersis|ticaret sicil|genel mudurluk|musteri iletisim)|belge dogrulama|elektronik imza|sicil no|\.com\.tr/;
  function coz(sayfalar) {
    const {katla, onar, duzle, bankaBul} = yar(), L = satirlar(sayfalar), d = L.map((x) => katla(x.m.replace(/\s+/g, ' ').trim()));
    const bi = d.findIndex((x, i) => BASLIK(x) || BASLIK(x + ' ' + (d[i + 1] || ''))), ilkT = L.findIndex((x) => tarihAl(duzle(x.m)) && paralar(x).length);
    // Yazımı belirle: 1.234,56 mı 1,234.56 mı
    let v = 0, n = 0; L.forEach((x) => paralar(x).forEach((p) => { if (x.m.slice(p.i, p.j).match(/,\d{2}(?!\d)/)) v++; else n++; })); const bicim = v >= n ? ',' : '.';
    const T = L.map((x) => { const t = tarihAl(duzle(x.m)) || tarihAl(x.m); return t && t.t; }), P = L.map((x) => paralar(x, bicim)), basla = Math.max(0, bi >= 0 ? bi + 1 : ilkT);
    const satirB = (i) => { let j = i + 1; while (j < L.length && !T[j] && L[j].s === L[i].s && j < i + 5) j++; return P[i].length > 0 || P.slice(i + 1, j).some((p) => p.length); };
    const TR = L.map((x, i) => i >= basla && T[i] && satirB(i) && !(DIPNOT.test(d[i])) ? i : -1).filter((i) => i >= 0); if (!TR.length) throw new Error('islem-yok');
    // Kaydırılmış açıklama tarihin altında mı, iki yanında mı (dikey ortalı hücre)?
    const basS = new Set(d.map((x, i) => BASLIK(x) || BASLIK(x + ' ' + (d[i + 1] || '')) ? i : -1).flatMap((i) => i < 0 ? [] : BASLIK(d[i]) ? [i] : [i, i + 1])), yazili = (i) => i >= basla && T[i] == null && !basS.has(i) && !DIPNOT.test(d[i]) && /\p{L}|\d/u.test(L[i].m);
    let ust = 0, alt = 0; const ilkler = new Set(TR.filter((i) => i > 0 && (i - 1 < basla || L[i - 1].s !== L[i].s || basS.has(i - 1)) || i > 1 && yazili(i - 1) && (i - 2 < basla || L[i - 2].s !== L[i].s || basS.has(i - 2)))); ilkler.forEach((i) => { if (i > basla && yazili(i - 1) && L[i - 1].s === L[i].s && L[i - 1].y - L[i].y < 16) ust++; else alt++; }); const ortali = ust > alt;
    const blok = new Map(TR.map((i) => [i, [i]]));
    for (let i = basla; i < L.length; i++) {
      if (blok.has(i) || !yazili(i)) continue; const once = TR.filter((t) => t < i && L[t].s === L[i].s).pop(), sonra = TR.find((t) => t > i && L[t].s === L[i].s); let h = null;
      if (ortali) { const a = once == null ? 99 : L[once].y - L[i].y, b = sonra == null ? 99 : L[i].y - L[sonra].y; if (Math.min(a, b) < 22) h = a <= b ? once : sonra; }
      else if (once != null) { const B = blok.get(once), s = B[B.length - 1]; if (L[s].y - L[i].y < 17 && i - s <= 2) h = once; }
      if (h != null) blok.get(h).push(i);
    }
    // Para sütunları sağ kenara göre kümelenir.
    const K = TR.map((i) => { const B = blok.get(i).sort((a, b) => a - b), pj = P[i].length ? [i] : B; return {tarih: T[i], P: pj.flatMap((j) => P[j].map((p) => ({...p, l: j}))), B}; }), kume = [];
    K.flatMap((k) => k.P).sort((a, b) => a.x - b.x).forEach((p) => { const s = kume[kume.length - 1]; if (s && p.x - s.x <= 5) { s.x = p.x; p.s = s.no; } else { kume.push({x: p.x, no: kume.length}); p.s = kume.length - 1; } });
    K.forEach((k) => { k.ham = k.B.map((j) => { let m = L[j].m; P[j].slice().reverse().forEach((p) => { if (k.P.some((q) => q.l === j && q.i === p.i)) m = m.slice(0, Math.max(0, p.i)) + ' '.repeat(3) + m.slice(p.j); }); m = m.replace(/\s(TL|TRY)(?=\s|$)/g, ' '); if (j === k.B.find((q) => T[q])) { const q = duzle(m.slice(0, 60)); const t = tarihAl(m); m = t ? m.slice(t.son) : tarihAl(q) ? m.replace(/^\s*\d{1,2}\s+\p{L}+\s+20\d{2}/u, '') : m; m = m.replace(/^[\s-]*\d{1,2}[:.]\d{2}([:.]\d{2})?/, ' ').replace(/^\s*\d{2}[./-]\d{2}[./-]20\d{2}/, ' '); } return m; }).join('  '); k.ham = k.ham.split(/(\s{2,})/).map((x) => /^\s/.test(x) ? x : onar(x)).join(''); });
    const bl = bi >= 0 ? [L[bi], L[bi + 1]].filter(Boolean) : [], bx = bl.flatMap((x) => [...x.m.matchAll(/bor\S|alacak|\S{1,2}kan|giren|yat\S+|\S{1,2}ekilen/gi)].map((m) => ({x: x.r[m.index + m[0].length - 1], y: /bor|kan|ekilen/i.test(m[0]) ? -1 : 1})));
    const z = zincir(K, bx.length > 1 ? (a) => { const e = bx.map((b) => [Math.abs(b.x - a.x), b.y]).sort((p, q) => p[0] - q[0])[0]; return e && e[0] < 45 ? e[1] : 0; } : null);
    const ustM = L.slice(0, basla || TR[0]).map((x) => x.m.replace(/\s+/g, ' ')), tum = L.map((x) => x.m).join('\n'); if (dovizMi(katla(ustM.join('\n')), tum)) throw new Error('doviz-hesabi');
    const disi = L.map((x, i) => i < TR[0] || DIPNOT.test(d[i]) ? x.m.replace(/\s+/g, ' ').trim() : '').filter(Boolean);
    return sonuc(z, ustM.join('\n'), aralikBul(ustM.map((x) => duzle(x))), bankaBul(disi));
  }
  // Metin bir hesap dökümü mü? Tablo başlığında bakiye sütunu olur, kart ekstresinde olmaz.
  const benzer = (satir, katla) => satir.some((x, i) => { const a = katla(x), b = a + ' ' + katla(satir[i + 1] || ''); return a.length < 160 && /tarih/.test(b) && /bakiye/.test(b) && /(aciklama|tutar|borc|alacak|islem)/.test(b) && !/\d,\d\d/.test(b) && !/onceki|devreden|ekstre|kesim/.test(b); });

  // ---------- Excel ve CSV ----------
  async function sis(b) { return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); }
  async function zip(u8) {
    const v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), o = new Map(); let i = u8.length - 22; while (i >= 0 && v.getUint32(i, true) !== 0x06054b50) i--; if (i < 0) throw new Error('islem-yok');
    let n = v.getUint16(i + 10, true), p = v.getUint32(i + 16, true); if (n > 2000) throw new Error('islem-yok');
    for (; n--;) { if (v.getUint32(p, true) !== 0x02014b50) break; const y = v.getUint16(p + 10, true), b = v.getUint32(p + 20, true), a = v.getUint16(p + 28, true), e = v.getUint16(p + 30, true), c = v.getUint16(p + 32, true), k = v.getUint32(p + 42, true), ad = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + a)), s = k + 30 + v.getUint16(k + 26, true) + v.getUint16(k + 28, true); o.set(ad, async () => new TextDecoder().decode(y ? await sis(u8.subarray(s, s + b)) : u8.subarray(s, s + b))); p += 46 + a + e + c; }
    return o;
  }
  const xml = (t) => { const d = new DOMParser().parseFromString(t, 'application/xml'); return d; }, etk = (d, a) => [...d.getElementsByTagNameNS('*', a)];
  async function xlsx(u8) {
    const z = await zip(u8), al = async (a) => z.has(a) ? z.get(a)() : '', ort = etk(xml(await al('xl/sharedStrings.xml') || '<a/>'), 'si').map((x) => etk(x, 't').map((t) => t.textContent).join('')), st = xml(await al('xl/styles.xml') || '<a/>');
    const oz = new Map(etk(st, 'numFmt').map((x) => [x.getAttribute('numFmtId'), x.getAttribute('formatCode') || ''])), xf = etk(etk(st, 'cellXfs')[0] || st, 'xf').map((x) => { const i = x.getAttribute('numFmtId'); return +i >= 14 && +i <= 22 || /[dy]/i.test((oz.get(i) || '').replace(/"[^"]*"|\[[^\]]*\]/g, '')); }), T = [];
    for (const a of [...z.keys()].filter((x) => /^xl\/worksheets\/[^/]+\.xml$/.test(x)).sort()) {
      const s = []; for (const r of etk(xml(await z.get(a)()), 'row')) { const h = []; etk(r, 'c').forEach((c, i) => { const k = (c.getAttribute('r') || '').match(/^[A-Z]+/), q = k ? [...k[0]].reduce((x, y) => x * 26 + y.charCodeAt(0) - 64, 0) - 1 : i, t = c.getAttribute('t'), v = (etk(c, 'v')[0] || {}).textContent; h[q] = t === 's' ? ort[+v] : t === 'inlineStr' ? etk(c, 't').map((x) => x.textContent).join('') : v == null ? '' : t === 'str' || isNaN(v) ? v : xf[+c.getAttribute('s')] && +v > 30000 && +v < 80000 ? new Date(Math.round((+v - 25569) * 864e5)).toISOString().slice(0, 10) : +v; }); s.push(Array.from(h, (x) => x ?? '')); }
      T.push(s);
    }
    return T;
  }
  const html = (t) => [...new DOMParser().parseFromString(t, 'text/html').querySelectorAll('table')].filter((x) => !x.querySelector('table')).map((x) => [...x.rows].map((r) => [...r.cells].map((c) => c.textContent.replace(/\s+/g, ' ').trim())));
  function csv(t) { const a = [';', '\t', ',', '|'].map((x) => [x, t.split('\n').slice(0, 40).reduce((n, l) => n + l.split(x).length - 1, 0) * (x === ',' ? 0.4 : 1)]).sort((x, y) => y[1] - x[1])[0][0], s = [[]]; let h = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { h += '"'; i++; } else q = false; } else h += c; } else if (c === '"' && !h) q = true; else if (c === a) { s[s.length - 1].push(h.trim()); h = ''; } else if (c === '\n') { s[s.length - 1].push(h.trim()); h = ''; s.push([]); } else if (c !== '\r') h += c; } s[s.length - 1].push(h.trim()); return [s]; }
  const metinAl = (u8) => { if (u8[0] === 0xff && u8[1] === 0xfe) return new TextDecoder('utf-16le').decode(u8); try { return new TextDecoder('utf-8', {fatal: true}).decode(u8); } catch { return new TextDecoder('windows-1254').decode(u8); } };
  // Hücreleri para değerine çevirir; sayı değilse null
  function hucre(x, nokta) { if (typeof x === 'number') return {v: Math.abs(yuv(x)), isaret: x < 0 ? -1 : 0, sayi: true}; const t = String(x).trim(); const m = t.match(/^([-−+(])?\s?(?:TL|TRY|₺)?\s?((?:\d{1,3}(?:[.,]\d{3})+|\d+)(?:[.,]\d{1,2})?)\s?(?:TL|TRY|₺)?\s?([-−+)BA])?$/); if (!m) return null; let n = m[2]; const o = n.match(/[.,]\d{1,2}$/); if (!o && !nokta) { n = n.replace(/[.,]/g, ''); } else if (o) n = n.slice(0, -o[0].length).replace(/[.,]/g, '') + '.' + o[0].slice(1); return {v: +n, isaret: /[-−(]/.test(m[1] || '') || /[-−B]/.test(m[3] || '') ? -1 : /\+/.test(m[1] || '') || /[+A]/.test(m[3] || '') ? 1 : 0}; }
  function tabloCoz(T, dosyaAd) {
    const {katla, duzle, bankaBul} = yar(); let en = null;
    for (const s of T) for (let i = 0; i < Math.min(s.length, 60); i++) { const d = s[i].map((x) => katla(String(x))), dt = d.findIndex((x) => /tarih/.test(x)); if (dt < 0 || s[i].filter((x) => String(x).trim()).length < 3 || !d.some((x) => /tutar|borc|alacak|cikan|giren/.test(x))) continue; const n = s.length - i; if (!en || n > en.n) en = {n, s, i, d, dt}; }
    if (!en) throw new Error('islem-yok'); const {s, i, d, dt} = en, ust = s.slice(0, i).map((r) => r.filter((x) => String(x).trim()).join(' ')), paraS = d.map((x, k) => /tutar|bakiye|borc|alacak|cikan|giren|yatan|cekilen/.test(x) && !/doviz tutar|limit|puan/.test(x) ? k : -1).filter((k) => k >= 0), metS = d.map((x, k) => k !== dt && !paraS.includes(k) && !/tarih|valor|saat|dekont|fis|referans|islem no|sira|sube|kanal|hesap no|iban|doviz|para birimi|limit|etiket/.test(x) ? k : -1).filter((k) => k >= 0);
    const oncelik = (k) => /aciklama/.test(d[k]) ? 0 : 1; metS.sort((a, b) => oncelik(a) - oncelik(b)); const K = [];
    for (const r of s.slice(i + 1)) { const t = tarihAl(duzle(String(r[dt] ?? ''))) || tarihAl(String(r[dt] ?? '').replace(/^(\d)([./])/, '0$1$2').replace(/([./])(\d)([./])/, '$10$2$3')); if (!t) continue; const P = paraS.map((k) => { const h = hucre(r[k] ?? ''); return h && h.v ? {...h, s: k} : /bakiye/.test(d[k]) && h ? {...h, s: k} : null; }).filter(Boolean); if (P.length) K.push({tarih: t.t, P, ham: metS.map((k) => String(r[k] ?? '').trim()).filter(Boolean).join('  ')}); }
    if (!K.length) throw new Error('islem-yok'); const bas_ = (a) => /borc|cikan|cekilen/.test(d[a.s]) ? -1 : /alacak|giren|yatan/.test(d[a.s]) ? 1 : 0;
    // Bakiye sütunu bellidir: tek seçenek olarak sona alınır.
    const bk = d.findIndex((x) => /bakiye/.test(x)); if (bk >= 0) K.forEach((k) => { k.P.sort((a, b) => (a.s === bk) - (b.s === bk)); });
    const tum = ust.join('\n') + '\n' + dosyaAd; if (dovizMi(katla(tum), '')) throw new Error('doviz-hesabi'); return sonuc(zincir(K, bas_), tum, aralikBul(ust.map((x) => duzle(x))), bankaBul([...ust, dosyaAd, ...s.slice(-4).map((r) => r.join(' ')).filter((x) => !tarihAl(x))]));
  }
  async function dosya(u8, ad) {
    if (u8[0] === 0x50 && u8[1] === 0x4b) return tabloCoz(await xlsx(u8), ad); if (u8[0] === 0xd0 && u8[1] === 0xcf) throw new Error('eski-excel');
    const m = metinAl(u8); if (/<table|<html/i.test(m.slice(0, 4000))) return tabloCoz(html(m), ad); return tabloCoz(csv(m.replace(/^\ufeff/, '')), ad);
  }

  // ---------- Aylara bölme ----------
  // Her takvim ayı ayrı kayıttır. Dosyanın kapsamadığı günlerin eski kayıtları ve elle verilen kararlar korunur.
  const ayBol = (e) => [...new Set(e.islemler.map((x) => x.tarih.slice(0, 7)))].sort().map((d) => { const son = `${d}-${String(new Date(Date.UTC(+d.slice(0, 4), +d.slice(5), 0)).getUTCDate()).padStart(2, '0')}`, l = e.islemler.filter((x) => x.tarih.startsWith(d)); return {donem: d, bas: e.bas > d + '-01' ? e.bas : d + '-01', bitis: e.bitis < son ? e.bitis : son, son, islemler: l}; });
  function birlestir(eski, a) {
    if (!eski) return {islemler: a.islemler, bas: a.bas, bitis: a.bitis}; const kr_ = new Map(eski.islemler.filter((x) => x.elle).map((x) => [x.id, x]));
    const l = [...eski.islemler.filter((x) => x.tarih < a.bas || x.tarih > a.bitis), ...a.islemler.map((x) => { const y = kr_.get(x.id); if (!y || x.elle) return x; const {dis, ...z} = x; return {...z, elle: true, ...(y.dis ? {dis: y.dis} : {})}; })].sort((p, q) => p.tarih < q.tarih ? -1 : p.tarih > q.tarih ? 1 : 0);
    return {islemler: l, bas: eski.bas < a.bas ? eski.bas : a.bas, bitis: eski.bitis > a.bitis ? eski.bitis : a.bitis};
  }
  const api = {coz, benzer, dosya, tabloCoz, csv, ayBol, birlestir, tur, gonderim};
  if (node) module.exports = api; else kok.Hesap = api;
})(typeof window === 'undefined' ? globalThis : window);
