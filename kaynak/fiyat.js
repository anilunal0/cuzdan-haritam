// Canlı altın, gümüş ve döviz fiyatları. Birincil kaynak Truncgil, yanıt vermezse Gramhane.
// Canlı kaynaklar serbest piyasa (spot) fiyatı verir; kuyumcu fiyatı bundan farklıdır. Altınkaynak'ın herkese açık servisi
// tarayıcıdan okunamadığı için aynı dakikada alınmış Altınkaynak fiyatları (kuyumcu.json) esas alınır ve gram altının
// o andan bu yana değişimi oranında güncellenir.
// Son okunan fiyatlar cihazda tutulur; bağlantı yokken tarihiyle birlikte gösterilir.
(() => {
  'use strict';
  const K = 'cuzdan-fiyat';
  // kod: [Truncgil anahtarı, Gramhane anahtarı]
  const ESLEME = {
    gram: ['GRA', 'ALTIN'], ceyrek: ['CEYREKALTIN', 'Çeyrek (Yeni)'], yarim: ['YARIMALTIN', 'Yarım (Yeni)'], tam: ['TAMALTIN', 'Ziynet Lira (Yeni)'],
    cumhuriyet: ['CUMHURIYETALTINI', 'Cumhuriyet'], gremse: ['GREMSEALTIN', '2.5\'luk (Yeni)'], resat: ['RESATALTIN'], bilezik: ['YIA', '22 Ayar Bilezik'],
    ayar18: ['18AYARALTIN', '18 Ayar'], ayar14: ['14AYARALTIN', '14 Ayar'], gumus: ['GUMUS', 'GUMUS'], platin: ['GPL'],
    usd: ['USD', 'USD'], eur: ['EUR', 'EUR'], gbp: ['GBP', 'GBP'], chf: ['CHF', 'CHF'],
  };
  const KAYNAK = [
    {ad: 'Truncgil Finans', url: 'https://finans.truncgil.com/v4/today.json', oku: (j) => ({t: j.Update_Date, al: (k) => { const x = j[ESLEME[k][0]]; return x && {al: +x.Buying, sat: +x.Selling, deg: +x.Change}; }})},
    {ad: 'Gramhane', url: 'https://api.gramhane.com/v1/prices.json', oku: (j) => ({t: j.meta && j.meta.tarih, al: (k) => { const n = ESLEME[k][1], x = n && ((j.kurlar || {})[n] || (j.ziynet_ve_diger || {})[n]); return x && {al: +x.alis, sat: +x.satis, deg: +x.yuzde}; }})},
  ];
  let kuy = {"t":"2026-12-22 18:46","kaynak":"Altınkaynak","ref":{"Truncgil Finans":{"altin":5969.96,"gumus":68.8},"Gramhane":{"altin":6047.53,"gumus":70.36}},"v":{"gram":[6008,6101],"ceyrek":[9814,10100],"yarim":[19531,20185],"tam":[38954,40393],"cumhuriyet":[40043,40922],"gremse":[96483,99930],"resat":[39628,42890],"bilezik":[5506,5910],"ayar18":[4164,4559],"ayar14":[3412,3556],"gumus":[65.5,75.82]}};
  let son = null, surer = null, hata = false, tur = 'kuyumcu';
  try { if (localStorage.getItem('cuzdan-fiyat-turu') === 'serbest') tur = 'serbest'; } catch { /* varsayılan */ }
  const gecerli = (j) => j && /^\d{4}-\d\d-\d\d \d\d:\d\d/.test(j.t || '') && j.ref && j.ref['Truncgil Finans'] && j.ref['Truncgil Finans'].altin > 0 && j.v && Array.isArray(j.v.gram) && Object.values(j.v).every((x) => x[0] > 0 && x[1] >= x[0]);
  const kuyOku = () => fetch('kuyumcu.json', {cache: 'no-store'}).then((r) => r.ok ? r.json() : null).then((j) => { if (gecerli(j) && j.t > kuy.t) { kuy = j; dispatchEvent(new Event('fiyat')); } }).catch(() => {});
  kuyOku(); setInterval(kuyOku, 10 * 60000);
  try { son = JSON.parse(localStorage.getItem(K)); } catch { /* önbellek yok */ }
  async function birinden(k) {
    const c = new AbortController(), s = setTimeout(() => c.abort(), 9000);
    try {
      const r = await fetch(k.url, {cache: 'no-store', signal: c.signal, credentials: 'omit'}); if (!r.ok) throw new Error('durum');
      const o = k.oku(await r.json()), v = {};
      for (const x of Object.keys(ESLEME)) { const f = o.al(x); if (f && f.al > 0 && f.sat > 0) v[x] = {al: f.al, sat: f.sat, deg: Number.isFinite(f.deg) ? f.deg : null}; }
      if (!v.gram || !/^\d{4}-\d\d-\d\d \d\d:\d\d/.test(o.t || '')) throw new Error('bicim');
      return {kaynak: k.ad, t: o.t, alindi: Date.now(), v};
    } finally { clearTimeout(s); }
  }
  // Aynı anda tek istek; sonuç ya da hata "fiyat" olayıyla duyurulur.
  function yenile() {
    return surer ||= (async () => {
      const yas = () => son ? Date.now() - son.alindi : Infinity, dene = (k) => birinden(k).catch(() => null);
      // Kaynaklar birbirinden farklı olduğundan, sahte kâr/zarar olmasın diye kısa kesintilerde son fiyat korunur. Kuyumcu fiyatı
      // her kaynağın kendi gram altınına oranlandığı için yedeğe on dakikada, serbest piyasada bir saatte geçilir.
      let r = await dene(KAYNAK[0]); if (!r) { await new Promise((o) => setTimeout(o, 1500)); r = await dene(KAYNAK[0]); }
      if (!r && (yas() > (tur === 'kuyumcu' ? 6e5 : 36e5) || son.kaynak !== KAYNAK[0].ad)) r = await dene(KAYNAK[1]);
      hata = !r && yas() > 5 * 60000; if (r) { son = r; try { localStorage.setItem(K, JSON.stringify(r)); } catch { /* yalnız bellekte */ } }
      surer = null; dispatchEvent(new Event('fiyat')); return !!r;
    })();
  }
  function al(k) {
    const x = son && son.v[k], o = kuy.v[k], ref = son && kuy.ref[son.kaynak]; if (tur === 'serbest' || !o || !ref) return x || null;
    const g = son.v[k === 'gumus' ? 'gumus' : 'gram'], b = ref[k === 'gumus' ? 'gumus' : 'altin']; if (!g || !b) return x || null;
    const c = (g.al + g.sat) / 2 / b, y = (n) => n * c < 1000 ? Math.round(n * c * 100) / 100 : Math.round(n * c); return {al: y(o[0]), sat: y(o[1]), deg: g.deg};
  }
  // Veri, kaynağın kendi saatine göre de yeniyse canlı sayılır (kaynak saati Türkiye saatidir).
  const yeni = () => !!son && !hata && Date.now() - son.alindi < 5 * 60000 && Math.abs(Date.now() - Date.parse(son.t.slice(0, 16).replace(' ', 'T') + ':00+03:00')) < 20 * 60000;
  const turSec = (t) => { tur = t; try { localStorage.setItem('cuzdan-fiyat-turu', t); } catch { /* yalnız bu oturumda */ } };
  window.Fiyat = {yenile, durum: () => ({son, hata, suruyor: !!surer}), al, yeni, tur: () => tur, turSec, kuyumcu: () => kuy, anahtar: () => (son ? son.alindi : 0) + tur + kuy.t};
})();
