// Kayıtlar bu tarayıcının deposunda durur; dışarı hiçbir şey gönderilmez.
(() => {
  const K = 'cuzdan-haritam';
  let M = new Map(), cb = null;
  try { M = new Map(JSON.parse(localStorage.getItem(K) || '[]')); } catch { /* bozuk ya da kapalı depo: boş başla */ }
  const ver = () => JSON.stringify([...M]);
  const haber = () => cb && cb({empty: !M.size, metadata: {fromCache: false}, docs: [...M].map(([id, d]) => ({id, data: () => d}))});
  const degis = (f) => { const eski = new Map(M); f(); try { localStorage.setItem(K, ver()); } catch (e) { M = eski; throw e; } haber(); };
  window.Depo = {ver, al: (t) => {
    const l = JSON.parse(t);
    if (!Array.isArray(l) || !l.every((x) => Array.isArray(x) && typeof x[0] === 'string' && x[1] && typeof x[1] === 'object')) throw new Error('yedek-degil');
    degis(() => { M = new Map(l); });
  }};
  const kol = {onSnapshot: (f) => { cb = f; haber(); }, doc: (id) => ({set: async (d) => degis(() => M.set(id, d)), delete: async () => degis(() => M.delete(id))})};
  window.claude = {use: async (n) => n === 'user' ? {id: async () => 'ben'} : {collection: () => kol}};
  // PDF'ler boyutları nedeniyle IndexedDB'de durur.
  const vt = () => new Promise((ok, no) => { const r = indexedDB.open('cuzdan-pdf', 1); r.onupgradeneeded = () => r.result.createObjectStore('pdf'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const is = async (tur, f) => { const d = await vt(); try { return await new Promise((ok, no) => { const t = d.transaction('pdf', tur), r = f(t.objectStore('pdf')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); } finally { d.close(); } };
  window.Pdf = {koy: (donem, ad, ham) => is('readwrite', (o) => o.put({ad, ham}, donem)), al: async (donem) => { const p = await is('readonly', (o) => o.get(donem)); if (!p) throw new Error('yok'); return p; }, sil: (donem) => is('readwrite', (o) => o.delete(donem)), hepsi: () => is('readonly', (o) => o.getAllKeys())};
  // Uygulama içi yedekler: en yeni iki yedek saklanır, daha eskiler silinir. PDF'ler girmez.
  const YK = 'cuzdan-yedek', yt = () => new Promise((ok, no) => { const r = indexedDB.open(YK, 1); r.onupgradeneeded = () => r.result.createObjectStore('y', {keyPath: 'z'}); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const yis = async (tur, f) => { const d = await yt(); try { return await new Promise((ok, no) => { const t = d.transaction('y', tur), r = f(t.objectStore('y')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); }); } finally { d.close(); } };
  const yl = async () => (await yis('readonly', (o) => o.getAll())).sort((a, b) => b.z - a.z);
  window.Yedek = {
    liste: async () => (await yl()).map(({z, n, oto}) => ({z, n, oto})), metin: async (z) => (await yis('readonly', (o) => o.get(z))).m, temizle: () => yis('readwrite', (o) => o.clear()),
    async al(oto) {
      if (!M.size) return null; const l = await yl(), y = {z: Date.now(), n: M.size, oto: !!oto, m: ver()};
      // Kayıtlar değişmediyse yeni kopya açılmaz, var olanın tarihi yenilenir; böylece önceki yedek kaybolmaz.
      const sil = l[0] && l[0].m === y.m ? [l[0]] : l.slice(1);
      // En eski yedek yenisinin iki katından çok kayıt taşıyorsa (kayıtlar yanlışlıkla silinmiş olabilir) o korunur.
      if (sil.length && sil[0] !== l[0] && l[1].n > 2 * y.n && l[1].n > l[0].n) sil[0] = l[0];
      await yis('readwrite', (o) => { sil.forEach((x) => o.delete(x.z)); return o.put(y); }); return y;
    },
  };
  try { localStorage.removeItem('cuzdan-kasa'); } catch { /* eski kasa ayarı yoksa sorun değil */ }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
})();
