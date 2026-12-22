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
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
})();
