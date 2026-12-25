// Çevrimdışı çalışma: uygulama dosyaları cihazda saklanır. Uygulama ağı beklemeden cihazdaki kopyayla açılır.
// Yeni sürümü sayfa arka planda denetler ve bu dosyayı yeni sürüm numarasıyla kaydeder; kurulum bitince sonraki açılış yeni sürümdür.
const V = new URL(self.location).searchParams.get('v') || '0', AD = 'cuzdan-' + V;
const DOSYA = [`app.js?v=${V}`], SABIT = ['yazi/red-hat-1.woff2', 'yazi/red-hat-2.woff2', 'yazi/cark-1.woff2', 'yazi/cark-2.woff2', 'pdf.min.js', 'pdf.worker.min.js', 'ikon.svg', 'ikon-192.png', 'ikon-180.png', 'manifest.webmanifest'];
const kok = new URL('./', self.location).href, bilinen = new Set([...DOSYA, ...SABIT].map((x) => kok + x));
// Sayfa bu sürümde değilse kurulum durur ve eldeki kopyaya dokunulmaz: yeni yayında tarayıcı bu dosyayı eski numarayla da çalıştırır.
self.addEventListener('install', (e) => { e.waitUntil((async () => {
  const y = await fetch('./?v=' + V, {cache: 'reload'}), t = await y.text(); if (!y.ok || !t.includes('app.js?v=' + V + '"')) throw new Error('sayfa bu sürümde değil');
  const c = await caches.open(AD); await c.addAll([...DOSYA, ...SABIT].map((x) => new Request(x, {cache: 'reload'})));
  await c.put('./', new Response(t, {headers: {'content-type': 'text/html; charset=utf-8'}})); await self.skipWaiting();
})()); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((x) => x.startsWith('cuzdan-') && x !== AD).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(kok)) return;
  if (r.mode === 'navigate') {
    // Kendi kopyası yoksa kurulmuş başka bir sürümün kopyası, o da yoksa ağ
    e.respondWith(caches.open(AD).then((c) => c.match('./')).then((y) => y || caches.match(kok)).then((y) => y || fetch(r)));
    return;
  }
  // Görsel okuyucu yalnızca ilk kullanımda iner ve sürümler arasında saklanır.
  if (r.url.startsWith(kok + 'ocr/')) { e.respondWith(caches.open('okuyucu-1').then((c) => c.match(r.url).then((m) => m || fetch(r).then((y) => { if (y.ok) c.put(r.url, y.clone()); return y; })))); return; }
  if (bilinen.has(r.url) || r.url.startsWith(kok + 'app.js?v=')) e.respondWith(caches.match(r).then((m) => m || fetch(r).then((y) => { if (y.ok && bilinen.has(r.url)) { const k = y.clone(); e.waitUntil(caches.open(AD).then((c) => c.put(r, k))); } return y; })));
});
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then((l) => l.length ? l[0].focus() : self.clients.openWindow('./'))); });
// ---------- Günlük bildirim ----------
// Dışarıdan yalnızca boş bir sinyal gelir. İçerik, uygulamanın son açılışında cihazda sakladığı özetten burada seçilir.
const BV = 'bildirim-veri', gunNo = (t) => Math.round(Date.parse(t) / 864e5), iki = (n) => String(n).padStart(2, '0'), yerelGun = (d) => `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
const AY = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
const oku = async (c, k) => { try { return await (await c.match(k)).json(); } catch { return null; } };
function sec(v, dr, simdi) {
  const b = yerelGun(simdi), sn = yerelGun(new Date(+simdi + 36e5)) + 'T' + iki(new Date(+simdi + 36e5).getHours()) + ':' + iki(simdi.getMinutes()), l = [];
  for (const x of v.hat || []) if (x.t <= sn && !dr[x.id]) l.push({...x, m: 'Hatırlatma. ' + (x.m || '')});
  for (const x of v.ol || []) if (x.t === b && !dr[x.id]) l.push(x);
  if (v.tekrar) for (const x of v.ac || []) if (!dr[x.id] || gunNo(b) - gunNo(dr[x.id]) >= v.tekrar) l.push(x);
  if (l.length) return l.slice(0, 3);
  const s = (v.tar || []).find((x) => x.t >= b), k = s ? gunNo(s.t) - gunNo(b) : 0, eski = gunNo(b) - gunNo(v.y) > 35;
  return [{id: 'gunluk', b: eski ? 'Yeni ekstrenizi ekleyin' : 'Bugün yeni bir uyarı yok', m: [s && `Sıradaki ödeme: ${s.b}, ${k === 0 ? 'bugün' : k === 1 ? 'yarın' : `${+s.t.slice(8)} ${AY[+s.t.slice(5, 7) - 1]}`}.`, eski ? 'Uygulamayı bir süredir açmadınız.' : v.oz].filter(Boolean).join(' ') || 'Günlük kontrol tamam.'}];
}
// Öngörü araştırması önemli bir gelişme eklediyse o da bildirilir. Veri sitedeki herkese açık dosyadan okunur.
async function gelisme(v, dr, simdi) {
  if (v && v.gl === false) return []; const k = new AbortController(), s = setTimeout(() => k.abort(), 8000);
  try {
    const j = await (await fetch('gorunum.json', {cache: 'no-store', signal: k.signal})).json(), m = new Map();
    for (const x of j.gelisme || []) { const yas = +simdi - Date.parse(String(x.s).replace(' ', 'T') + ':00+03:00'); if (x.o >= 2 && yas > -6e5 && yas < 12 * 36e5 && !dr['og-' + x.s]) m.set(x.s, [...(m.get(x.s) || []), x]); }
    return [...m].slice(0, 2).map(([a, l]) => { l.sort((p, q) => q.o - p.o); return {id: 'og-' + a, b: l.length > 1 ? `Piyasada ${l.length} yeni gelişme` : `${((j.grup || {})[l[0].g[0]] || {ad: 'Piyasa'}).ad} için yeni gelişme`, m: l.length > 1 ? l.map((x) => x.b).join('. ') + '.' : `${l[0].b}. ${l[0].m}`}; });
  } catch { return []; } finally { clearTimeout(s); }
}
async function gunluk() {
  const c = await caches.open(BV), v = await oku(c, './veri'), dr = await oku(c, './durum') || {}, simdi = new Date();
  const g = await gelisme(v, dr, simdi), l = g.length ? [...g, ...(simdi.getHours() >= 19 && v ? sec(v, dr, simdi).filter((x) => x.id !== 'gunluk') : [])] : v ? sec(v, dr, simdi) : [{id: 'gunluk', b: 'Günlük kontrol zamanı', m: 'Güncel durumunuzu görmek için uygulamayı açın.'}];
  await Promise.all(l.map((x) => self.registration.showNotification(x.b, {body: x.m || '', tag: x.id, renotify: true, icon: 'ikon-192.png', lang: 'tr'})));
  const b = yerelGun(simdi); for (const x of l) if (x.id !== 'gunluk') dr[x.id] = b; for (const [k, t] of Object.entries(dr)) if (gunNo(b) - gunNo(t) > 120) delete dr[k];
  await c.put('./durum', new Response(JSON.stringify(dr)));
}
self.addEventListener('push', (e) => { e.waitUntil(gunluk().catch(() => self.registration.showNotification('Günlük kontrol zamanı', {body: 'Güncel durumunuzu görmek için uygulamayı açın.', tag: 'gunluk', icon: 'ikon-192.png', lang: 'tr'}))); });
