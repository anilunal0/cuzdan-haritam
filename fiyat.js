// Canlı altın, gümüş ve döviz fiyatları. Birincil kaynak Truncgil, yanıt vermezse Gramhane.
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
  let son = null, surer = null, hata = false;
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
      // Kaynakların fiyatları birbirinden farklıdır. Kaynak değişimi sahte kâr/zarar göstermesin diye
      // yedeğe ancak elde bir saatten yeni ana kaynak fiyatı yoksa geçilir.
      let r = await dene(KAYNAK[0]); if (!r) { await new Promise((o) => setTimeout(o, 1500)); r = await dene(KAYNAK[0]); }
      if (!r && (yas() > 36e5 || son.kaynak !== KAYNAK[0].ad)) r = await dene(KAYNAK[1]);
      hata = !r && yas() > 5 * 60000; if (r) { son = r; try { localStorage.setItem(K, JSON.stringify(r)); } catch { /* yalnız bellekte */ } }
      surer = null; dispatchEvent(new Event('fiyat')); return !!r;
    })();
  }
  window.Fiyat = {yenile, durum: () => ({son, hata, suruyor: !!surer}), al: (k) => (son && son.v[k]) || null};
})();
