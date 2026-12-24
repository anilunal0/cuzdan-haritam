// Canlı altın, gümüş ve döviz fiyatları. Üç bağımsız kaynak aynı anda okunur:
//   Altınkaynak  kuyumcunun kendi alış ve satış fiyatı (asıl fiyat)
//   Truncgil     serbest piyasa fiyatı ve günlük değişim
//   Gramhane     ikinci serbest piyasa kaynağı
// Kuyumcu ile borsa fiyatının düz ortalaması hiçbir yerde geçmeyen bir fiyat verir. Bu yüzden ekrana Altınkaynak'ın fiyatı yazılır;
// diğer ikisinden bulunan beklenen fiyata uymuyorsa ya da okunamıyorsa yerine o ikisinin ortalamasından hesaplanan fiyat geçer.
// Altınkaynak tarayıcıdan doğrudan okumaya izin vermediği için herkese açık sayfası r.jina.ai okuyucusuyla alınır.
// Son okunan fiyatlar cihazda tutulur; bağlantı yokken saatiyle birlikte gösterilir.
// iPhone, ana ekrana eklenen uygulamada "sayfa gizli" bilgisini uykudan dönünce yanlış verebiliyor. Orada bu bilgiye güvenilmez;
// uygulama gerçekten arka plandaysa telefon zaten bütün zamanlayıcıları durdurur.
const evUyg = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
window.arkada = () => document.hidden && !evUyg();
(() => {
  'use strict';
  const K = 'cuzdan-fiyat', KO = 'cuzdan-fiyat-oran', KI = 'cuzdan-fiyat-iz';
  // kod: [Altınkaynak, Truncgil, Gramhane]
  const ES = {
    gram: ['GA', 'GRA', 'ALTIN'], ceyrek: ['C', 'CEYREKALTIN', 'Çeyrek (Yeni)'], yarim: ['Y', 'YARIMALTIN', 'Yarım (Yeni)'], tam: ['T', 'TAMALTIN', 'Ziynet Lira (Yeni)'],
    cumhuriyet: ['A_T', 'CUMHURIYETALTINI', 'Cumhuriyet'], gremse: ['G', 'GREMSEALTIN', '2.5\'luk (Yeni)'], besli: ['A5', 'BESLIALTIN'], resat: ['PR', 'RESATALTIN'], hamit: ['PH', 'HAMITALTIN'],
    bilezik: ['PB', 'YIA', '22 Ayar Bilezik'], ajda: ['PB', 'YIA', '22 Ayar Bilezik'], ayar18: ['18', '18AYARALTIN'], ayar14: ['14', '14AYARALTIN'], has: ['HH_T', 'HAS', 'Has'],
    gumus: ['AG_T', 'GUMUS', 'GUMUS'], platin: [null, 'GPL'], usd: ['USD', 'USD', 'USD'], eur: ['EUR', 'EUR', 'EUR'], gbp: ['GBP', 'GBP', 'GBP'], chf: ['CHF', 'CHF', 'CHF'],
  };
  const KOD = Object.keys(ES), DOVIZ = ['usd', 'eur', 'gbp', 'chf'], AK = 'https://r.jina.ai/https://static.altinkaynak.com/public/', AD = {A: 'Altınkaynak', T: 'Truncgil', G: 'Gramhane'};
  // Altınkaynak fiyatının serbest piyasadaki gram altına (gümüşte grama, dövizde kura) oranı. Kaynaklar birlikte okundukça cihazda yenilenir.
  const ILK = {
    A: {gram: [6073, 6173], ceyrek: [9920, 10219], yarim: [19741, 20422], tam: [39373, 40868], cumhuriyet: [40474, 41403], gremse: [97521, 101104], besli: [200492, 208844], resat: [40054, 43385], hamit: [40054, 43385], bilezik: [5565, 5980], ajda: [5565, 5980], ayar18: [4209, 4613], ayar14: [3449, 3598], has: [6102, 6150], gumus: [67.24, 77.84], usd: [51.459, 51.63], eur: [54.834, 55.092], gbp: [65.309, 66.086], chf: [58.918, 59.692]},
    T: {gram: 6068.04, gumus: 70.82, usd: 51.628, eur: 55.176, gbp: 65.99, chf: 59.737}, G: {gram: 6112.5, gumus: 72.209, usd: 51.512, eur: 54.915, gbp: 65.544, chf: 59.283},
  };
  const orta = (x) => (x.al + x.sat) / 2, dayanak = (k) => DOVIZ.includes(k) || k === 'gumus' ? k : 'gram', depo = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch { /* yalnız bellekte */ } return null; };
  let oranlar = {T: {}, G: {}}; for (const s of ['T', 'G']) for (const [k, [a, b]] of Object.entries(ILK.A)) oranlar[s][k] = [a / ILK[s][dayanak(k)], b / ILK[s][dayanak(k)]];
  const kay = depo(KO); if (kay && kay.T && kay.G) oranlar = {T: {...oranlar.T, ...kay.T}, G: {...oranlar.G, ...kay.G}};
  let son = depo(K), surer = null, hata = false, tur = 'kuyumcu'; try { if (localStorage.getItem('cuzdan-fiyat-turu') === 'serbest') tur = 'serbest'; } catch { /* varsayılan */ }

  // ---------- Kaynakların okunması ----------
  const an = (t) => Date.parse(t.slice(0, 19).replace(' ', 'T') + (t.length < 19 ? ':00' : '') + '+03:00'), TAR = /^\d{4}-\d\d-\d\d \d\d:\d\d/;
  async function cek(u, ms, metin) {
    const c = new AbortController(), s = setTimeout(() => c.abort(), ms);
    try { const r = await fetch(u, {cache: 'no-store', signal: c.signal, credentials: 'omit'}); if (!r.ok) throw new Error('durum'); return metin ? await r.text() : await r.json(); } finally { clearTimeout(s); }
  }
  const gecer = (x) => x && x.al > 0 && x.sat >= x.al && x.sat < x.al * 1.6 ? x : null;
  function topla(t, bul) { const v = {}; for (const k of KOD) { const x = gecer(bul(k)); if (x) v[k] = x; } if (!v.gram || !TAR.test(t || '')) throw new Error('bicim'); return {t: t.slice(0, 19), v}; }
  const say = (m) => +String(m).replace(/\./g, '').replace(',', '.'), taze = () => '?_=' + Math.floor(Date.now() / 2e4);
  // Aradaki sunucular dosyanın eski kopyasını verebiliyor; dakikaya bağlı ek, her dakika yeni kopya ister.
  const dakika = () => '?_=' + Math.floor(Date.now() / 6e4);
  const dizi = (m) => JSON.parse(m.slice(m.indexOf('[{'), m.lastIndexOf('}]') + 2));
  let dvz = {z: 0, l: []}; const hal = {A: null, T: null, G: null}; // hal: kaynağın son okuma sonucu
  const dovizAl = () => cek(AK + 'Currency' + taze(), 8000, true).then(dizi).then((l) => { dvz = {z: Date.now(), l}; return l; }).catch(() => Date.now() - dvz.z < 6e5 ? dvz.l : []);
  const OKU = {
    async A(hafif) {
      const [al, dv] = await Promise.all([cek(AK + 'Gold' + taze(), 8000, true).then(dizi), hafif && Date.now() - dvz.z < 110000 ? dvz.l : dovizAl()]), m = new Map([...al, ...dv].map((x) => [x.Kod, x])), g = m.get('GA'), z = /^(\d\d)\.(\d\d)\.(\d{4}) (.{8})/.exec(g.GuncellenmeZamani);
      return topla(`${z[3]}-${z[2]}-${z[1]} ${z[4]}`, (k) => { const x = m.get(ES[k][0]); return x && {al: say(x.Alis), sat: say(x.Satis)}; });
    },
    async T() { const j = await cek('https://finans.truncgil.com/v4/today.json' + dakika(), 8000); return topla(j.Update_Date, (k) => { const x = j[ES[k][1]]; return x && {al: +x.Buying, sat: +x.Selling, deg: Number.isFinite(+x.Change) ? +x.Change : null}; }); },
    async G() { const j = await cek('https://api.gramhane.com/v1/prices.json' + dakika(), 8000); return topla(j.meta && j.meta.tarih, (k) => { const n = ES[k][2], x = n && ((j.kurlar || {})[n] || (j.ziynet_ve_diger || {})[n]); return x && {al: +x.alis, sat: +x.satis, deg: Number.isFinite(+x.yuzde) ? +x.yuzde : null}; }); },
  };

  // ---------- Birleştirme ----------
  // Serbest piyasa kaynaklarından Altınkaynak'ta beklenen fiyat (okunan kaynakların ortalaması)
  function beklenen(k, h) { const l = ['T', 'G'].map((s) => { const r = oranlar[s][k], d = h[s] && h[s].v[dayanak(k)]; return r && d && [r[0] * orta(d), r[1] * orta(d)]; }).filter(Boolean); return l.length ? {n: l.length, al: l.reduce((a, x) => a + x[0], 0) / l.length, sat: l.reduce((a, x) => a + x[1], 0) / l.length} : null; }
  const uzak = (a, b, o) => Math.abs(orta(a) / orta(b) - 1) > o, yuvar = (n) => n < 1000 ? Math.round(n * 1000) / 1000 : Math.round(n);
  // İki piyasa kaynağı birbirini tutmuyorsa Altınkaynak'a (yoksa son bilinen fiyata) uzak kalan o turda kullanılmaz.
  function ele(h, once) {
    const y = {...h, ...(h.T && {T: {...h.T, v: {...h.T.v}}}), ...(h.G && {G: {...h.G, v: {...h.G.v}}})};
    for (const d of ['gram', 'gumus', ...DOVIZ]) {
      const b = ['T', 'G'].map((s) => [s, beklenen(d, {[s]: h[s]})]).filter((x) => x[1]), o = (h.A && h.A.v[d]) || (once && once.k && once.k[d]); if (!o || !b.length) continue;
      const at = b.length > 1 ? uzak(b[0][1], b[1][1], 0.03) ? b.sort((p, q) => Math.abs(orta(q[1]) / orta(o) - 1) - Math.abs(orta(p[1]) / orta(o) - 1))[0][0] : null : h.A && uzak(b[0][1], o, 0.06) && once && once.k && once.k[d] && !uzak(o, once.k[d], 0.06) ? b[0][0] : null;
      if (at) for (const k of KOD) if (dayanak(k) === d) delete y[at].v[k];
    }
    return y;
  }
  // Okunan verinin gerçekten güncel olup olmadığı diğer kaynaklarla karşılaştırılarak anlaşılır. Serbest piyasa kaynağı iki durumda eski sayılır:
  // saati en yeni kaynaktan 10 dakikadan fazla gerideyse ya da saati yeni görünse de fiyatları 10 dakikadır aynı kalmışken diğerleri oynamışsa.
  const iz = depo(KI) || {};
  function eskiler(h) {
    const y = {}, simdi = Date.now(), l = Object.values(h).map((x) => an(x.t)).filter((t) => t < simdi + 3e5), enY = l.length ? Math.max(...l) : 0, g = new Date(simdi + 108e5), tatil = [0, 6].includes(g.getUTCDay());
    const gor = (s) => orta(beklenen('gram', {[s]: h[s]})), olc = (s) => { const o = ['T', 'G'].find((x) => x !== s && h[x] && !y[x] && enY - an(h[x].t) < 6e5); return h.A && enY - an(h.A.t) < 6e5 ? orta(h.A.v.gram) : o ? gor(o) : null; };
    for (const s of ['T', 'G'].filter((x) => h[x]).sort((a, b) => an(h[a].t) - an(h[b].t))) {
      const ref = olc(s), im = JSON.stringify(h[s].v), i = iz[s], r = Object.fromEntries(Object.keys(h).filter((x) => x !== s && !y[x]).map((x) => [x, orta(h[x].v.gram)]));
      // Hafta sonu piyasa kapalıdır: saati eski olsa da diğerleriyle aynı fiyatı veren kaynak geçerlidir.
      if (enY - an(h[s].t) > 6e5 && !(tatil && ref && Math.abs(gor(s) / ref - 1) < 0.003)) y[s] = true;
      if (!i || i.im !== im) iz[s] = {im, z: simdi, r}; else if (simdi - i.z > 6e5 && Object.keys(r).some((x) => i.r[x] && Math.abs(r[x] / i.r[x] - 1) > 0.0025)) y[s] = true; else i.r = {...r, ...i.r};
    }
    depo(KI, iz); return y;
  }
  // Truncgil o an yoksa son serbest piyasa fiyatı, okunabilen kaynaktaki değişim kadar ilerletilir. Kaynak değiştirilmez: iki kaynağın farkı sahte kazanç gibi görünür.
  function ilerlet(once, h) {
    const s = ['G', 'A'].find((x) => h[x] && once.ham && once.ham[x]), y = {}; if (!s) return once.v;
    for (const [k, x] of Object.entries(once.v)) { const b = h[s].v[dayanak(k)], e = once.ham[s].v[dayanak(k)], r = b && e && k !== 'platin' ? orta(b) / orta(e) : 1; y[k] = Math.abs(r - 1) > 0.05 ? x : {al: x.al * r, sat: x.sat * r, deg: x.deg == null ? x.deg : Math.round(((1 + x.deg / 100) * r - 1) * 1e4) / 100}; }
    return y;
  }
  function birlestir(h, once) {
    const v = {}, A = h.A, simdi = Date.now(), bg = beklenen('gram', h), hes = [];
    // Altınkaynak'ın saati yarım saatten eskiyse (hafta sonu ya da kesinti) ancak piyasa o fiyattan uzaklaşmadıysa kullanılır.
    const kul = A && (simdi - an(A.t) < 30 * 60000 || !bg || !uzak(A.v.gram, bg, 0.01));
    for (const k of KOD) {
      const p = (h.T && h.T.v[k]) || (h.G && h.G.v[k]), b = beklenen(k, h), a = kul && A.v[k], e = once && once.k && once.k[k], dT = h.T && h.T.v[dayanak(k)], dG = h.G && h.G.v[dayanak(k)];
      // Tek karşılaştırma kaynağı varsa hangisinin yanıldığına son bilinen fiyat karar verir.
      const kotu = a && b && uzak(a, b, 0.06) && (b.n > 1 || (e && uzak(a, e, 0.06)));
      if (a && !kotu) v[k] = {al: a.al, sat: a.sat}; else if (b) { v[k] = {al: yuvar(b.al), sat: yuvar(b.sat)}; hes.push(k); } else { if (p || e) v[k] = p || e; continue; }
      // Günlük değişim hep aynı kapanışa göre verilir. Truncgil o an yoksa son değişim fiyatla birlikte ilerletilir; Gramhane başka bir kapanışı esas alır.
      const ayniGun = once && once.t && once.t.slice(0, 10) === new Date(simdi + 108e5).toISOString().slice(0, 10);
      v[k].deg = dT && dT.deg != null ? dT.deg : ayniGun && e && e.deg != null ? Math.round(((1 + e.deg / 100) * orta(v[k]) / orta(e) - 1) * 1e4) / 100 : dG && dG.deg != null ? dG.deg : null;
    }
    if (kul && simdi - an(A.t) < 10 * 60000) { for (const s of ['T', 'G']) if (h[s] && Math.abs(an(h[s].t) - an(A.t)) < 10 * 60000) for (const k of KOD) { const x = A.v[k], d = h[s].v[dayanak(k)]; if (x && d && !hes.includes(k) && !uzak(x, beklenen(k, {[s]: h[s]}) || x, 0.04)) oranlar[s][k] = [x.al / orta(d), x.sat / orta(d)]; } depo(KO, oranlar); }
    return {k: v, hes, kul: !!kul && hes.length < 5};
  }
  // Önceki sürümün kaydı: yalnız serbest piyasa fiyatı vardır.
  if (son && son.v && !son.k) { const h = {[son.kaynak === 'Gramhane' ? 'G' : 'T']: {t: son.t, v: son.v}}; son = {...son, ham: h, ...birlestir(h)}; } if (son && !(son.v && son.v.gram)) son = null;

  // Aynı anda tek istek; sonuç ya da hata "fiyat" olayıyla duyurulur. Telefon uyurken yarım kalan istek sonrakileri bekletmesin: 20 saniyeyi geçen bırakılır.
  // hafif: kendiliğinden yenileme. Altınkaynak her seferinde, dakikada bir değişen diğer kaynaklar bir dakika dolunca okunur.
  let basla = 0, sira = 0, bos = 0, deneme = 0; const elde = {T: null, G: null};
  function yenile(hafif) {
    if (surer && Date.now() - basla < 20000) return surer; basla = Date.now(); const no = ++sira;
    return surer = (async () => {
      const dene = async (s) => {
        if (hafif === true && s !== 'A' && elde[s] && Date.now() - elde[s].z < 50000) return elde[s].x;
        try { const x = await OKU[s](hafif === true); hal[s] = {ok: true, t: x.t}; if (s !== 'A') elde[s] = {z: Date.now(), x}; return x; } catch (e) { hal[s] = {ok: false, t: hal[s] && hal[s].t, n: e.name === 'AbortError' ? 'yanıt vermedi' : e.message === 'durum' ? 'reddetti' : e.name === 'TypeError' ? 'bağlanamadı' : 'okunamadı'}; return null; }
      };
      let [A, T, G] = await Promise.all(['A', 'T', 'G'].map(dene));
      if (!A) { await new Promise((o) => setTimeout(o, 1500)); const hic = !T && !G; [A, T] = await Promise.all([dene('A'), hic ? dene('T') : T]); }
      deneme = Date.now();
      // İnternet varken üst üste hiçbir kaynak yanıt vermiyorsa bağlantı uykudan dönüşte takılmış olabilir.
      if (A || T || G) bos = 0; else if (++bos >= 2) dispatchEvent(new Event('fiyat-takildi'));
      if (no !== sira) return false;
      // Tek seferlik aksamada kuyumcunun üç dakikadan yeni fiyatı, hesaplanan fiyattan daha doğrudur.
      const okundu = !!(A || T || G); if (okundu && !A && son && son.ham && son.ham.A && Date.now() - an(son.ham.A.t) < 3 * 60000) A = son.ham.A;
      const yas = son ? Date.now() - son.alindi : Infinity, oku = {A, T, G}, es = eskiler({...(A && {A}), ...(T && {T}), ...(G && {G})}); if (es.T) T = null; if (es.G) G = null;
      if (A || T || G) {
        const h = {...(A && {A}), ...(T && {T}), ...(G && {G})}, t = ele(h, son), b = birlestir(t, son), drm = {}, cik = {};
        for (const s of ['A', 'T', 'G']) { drm[s] = !oku[s] ? 'yok' : es[s] || (s === 'A' && !b.kul && Date.now() - an(A.t) >= 30 * 60000) ? 'eski' : 'ok'; if (h[s] && t[s]) cik[s] = Object.keys(h[s].v).filter((k) => !t[s].v[k]); }
        const v = T ? {...(son && son.v), ...(t.G && t.G.v), ...t.T.v} : son && son.vt && Date.now() - son.vt < 36e5 ? ilerlet(son, h) : G ? G.v : son ? son.v : A.v, zaman = [A, T, G].filter(Boolean).map((x) => x.t).sort().pop();
        son = {t: b.kul && Date.now() - an(A.t) < 20 * 60000 ? A.t : zaman, alindi: Date.now(), v, vt: T ? Date.now() : son ? son.vt : 0, ham: h, drm, cik, kaynak: b.kul ? AD.A : T ? AD.T : AD.G, ...b}; hata = false; depo(K, son);
      } else hata = yas > 5 * 60000;
      surer = null; dispatchEvent(new Event('fiyat')); return !!(A || T || G);
    })();
  }
  const serbest = (k) => (son && son.v[k]) || null, al = (k) => son ? (tur === 'serbest' ? son.v[k] : son.k[k]) || null : null;
  // Bir ürünün kaynaklardaki fiyatı: [ad, durum, saat, fiyat]. Fiyat yalnız güncelliği doğrulanan kaynak için verilir ("ok").
  // Diğer durumlar: bekle (okunuyor), yok (okunamadı), eski (okundu ama güncel değil), ayri (diğer kaynaklarla uyuşmuyor).
  const saat_ = (t) => (t.slice(0, 10) === new Date(Date.now() + 108e5).toISOString().slice(0, 10) ? '' : new Date(an(t) + 108e5).toLocaleDateString('tr-TR', {day: 'numeric', month: 'short', timeZone: 'UTC'}) + ' ') + t.slice(11, 16);
  const durumu = (s) => !son || !son.drm || Date.now() - son.alindi > 5 * 60000 ? (surer || !deneme ? 'bekle' : 'yok') : son.drm[s];
  const kaynaklar = (k) => ['A', 'T', 'G'].filter((s) => ES[k] && ES[k][s === 'A' ? 0 : s === 'T' ? 1 : 2]).map((s) => {
    const x = son && son.ham && son.ham[s], d = durumu(s), e = d !== 'ok' ? d : !x || !x.v[k] ? 'yok' : ((son.cik || {})[s] || []).includes(k) ? 'ayri' : 'ok'; return e === 'ok' ? [AD[s], e, saat_(x.t), x.v[k]] : [AD[s], e];
  });
  // Veri, kaynağın kendi saatine göre de yeniyse canlı sayılır (kaynak saati Türkiye saatidir).
  const yeni = () => !!son && !hata && Date.now() - son.alindi < 5 * 60000 && Math.abs(Date.now() - an(son.t)) < 20 * 60000;
  const turSec = (t) => { tur = t; try { localStorage.setItem('cuzdan-fiyat-turu', t); } catch { /* yalnız bu oturumda */ } };
  // Kuyumcu fiyatı o an Altınkaynak'tan mı okundu, yoksa diğer kaynaklardan mı hesaplandı?
  const dogrudan = () => tur === 'serbest' || !!(son && son.kul);
  window.Fiyat = {yenile, dogrudan, deneme: () => deneme, hal: () => ['A', 'T', 'G'].map((s) => [AD[s], hal[s], durumu(s), hal[s] && hal[s].t && saat_(hal[s].t), !!(son && son.cik && (son.cik[s] || []).includes('gram'))]), durum: () => ({son, hata, suruyor: !!surer}), al, serbest, kaynaklar, yeni, tur: () => tur, turSec, hesapli: (k) => tur === 'kuyumcu' && !!son && (son.hes || []).includes(k), anahtar: () => (son ? son.alindi : 0) + tur, imza: () => JSON.stringify([tur, son && (tur === 'serbest' ? son.v : son.k)])};
})();
