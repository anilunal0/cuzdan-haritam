// Çevrimdışı çalışma: uygulama dosyaları cihazda saklanır. Uygulama ağı beklemeden cihazdaki kopyayla açılır.
// Yeni sürümü sayfa arka planda denetler ve bu dosyayı yeni sürüm numarasıyla kaydeder; kurulum bitince sonraki açılış yeni sürümdür.
const V = new URL(self.location).searchParams.get('v') || '0', AD = 'cuzdan-' + V;
const DOSYA = ['tema', 'depo', 'tablo', 'siniflandir', 'ekstre', 'goruntu', 'fiyat', 'birikim', 'turk', 'efekt', 'gorunum', 'analiz', 'hikaye', 'risk', 'gundem', 'bildirim', 'yukle', 'app'].map((x) => `${x}.js?v=${V}`), SABIT = ['pdf.min.js', 'pdf.worker.min.js', 'ikon.svg', 'ikon-192.png', 'ikon-180.png', 'manifest.webmanifest'];
const kok = new URL('./', self.location).href, bilinen = new Set([...DOSYA, ...SABIT].map((x) => kok + x));
self.addEventListener('install', (e) => { e.waitUntil((async () => {
  const c = await caches.open(AD); await c.addAll([...DOSYA, ...SABIT].map((x) => new Request(x, {cache: 'reload'})));
  const y = await fetch('./?v=' + V, {cache: 'reload'}), t = await y.clone().text(); if (!y.ok || !t.includes('app.js?v=' + V + '"')) { await caches.delete(AD); throw new Error('sayfa henüz bu sürümde değil'); }
  await c.put('./', new Response(t, {headers: {'content-type': 'text/html; charset=utf-8'}})); await self.skipWaiting();
})()); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((x) => x.startsWith('cuzdan-') && x !== AD).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(kok)) return;
  if (r.mode === 'navigate') {
    const sakla = caches.open(AD).then((c) => c.match('./'));
    e.respondWith(sakla.then((y) => y || fetch(r)));
    // Emniyet: sayfadaki denetim çalışmasa bile eski kopya sonsuza dek kalmaz. Yayındaki sürüm farklıysa kopya silinir, sonraki açılış ağdan gelir.
    e.waitUntil(new Promise((ok) => setTimeout(ok, 15000)).then(() => fetch('index.html?t=' + Date.now(), {cache: 'no-store'})).then((y) => y.ok ? y.text() : '').then((t) => { const y = (t.match(/app\.js\?v=(\d+)/) || [])[1]; if (y && y !== V) return caches.open(AD).then((c) => c.delete('./')); }).catch(() => {}));
    return;
  }
  // Görsel okuyucu yalnızca ilk kullanımda iner ve sürümler arasında saklanır.
  if (r.url.startsWith(kok + 'ocr/')) { e.respondWith(caches.open('okuyucu-1').then((c) => c.match(r.url).then((m) => m || fetch(r).then((y) => { if (y.ok) c.put(r.url, y.clone()); return y; })))); return; }
  if (bilinen.has(r.url)) e.respondWith(caches.open(AD).then((c) => c.match(r).then((m) => m || fetch(r).then((y) => { if (y.ok) c.put(r, y.clone()); return y; }))));
});
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then((l) => l.length ? l[0].focus() : self.clients.openWindow('./'))); });
// ---------- Günlük bildirim ----------
// Dışarıdan yalnızca boş bir sinyal gelir. İçerik, uygulamanın son açılışında cihazda sakladığı özetten burada seçilir.
const BV = 'bildirim-veri', gunNo = (t) => Math.round(Date.parse(t) / 864e5), iki = (n) => String(n).padStart(2, '0'), yerelGun = (d) => `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
const AY = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
const oku = async (c, k) => { try { return await (await c.match(k)).json(); } catch { return null; } };
function sec(v, dr, simdi) {
  const b = yerelGun(simdi), sn = yerelGun(new Date(+simdi + 36e5)) + 'T' + iki(new Date(+simdi + 36e5).getHours()) + ':' + iki(simdi.getMinutes()), l = [];
  for (const x of v.hat || []) if (x.t <= sn && !dr[x.id]) l.push({...x, b: 'Hatırlatma: ' + x.b});
  for (const x of v.ol || []) if (x.t === b && !dr[x.id]) l.push(x);
  if (v.tekrar) for (const x of v.ac || []) if (!dr[x.id] || gunNo(b) - gunNo(dr[x.id]) >= v.tekrar) l.push(x);
  if (l.length) return l.slice(0, 3);
  const s = (v.tar || []).find((x) => x.t > b), k = s ? gunNo(s.t) - gunNo(b) : 0, eski = gunNo(b) - gunNo(v.y) > 35;
  return [{id: 'gunluk', b: eski ? 'Yeni ekstrenizi ekleme zamanı' : 'Bugün ilgilenmeniz gereken bir şey yok', m: [s && `Sıradaki: ${s.b}, ${k === 1 ? 'yarın' : `${+s.t.slice(8)} ${AY[+s.t.slice(5, 7) - 1]}`}.`, eski ? 'Uygulamayı bir süredir açmadınız.' : v.oz].filter(Boolean).join(' ') || 'Cüzdan günlük denetimini yaptı.'}];
}
async function gunluk() {
  const c = await caches.open(BV), v = await oku(c, './veri'), dr = await oku(c, './durum') || {}, simdi = new Date();
  const l = v ? sec(v, dr, simdi) : [{id: 'gunluk', b: 'Cüzdan', m: 'Güncel özet için uygulamayı açın.'}];
  await Promise.all(l.map((x) => self.registration.showNotification(x.b, {body: x.m || '', tag: x.id, renotify: true, icon: 'ikon-192.png', lang: 'tr'})));
  const b = yerelGun(simdi); for (const x of l) if (x.id !== 'gunluk') dr[x.id] = b; for (const [k, t] of Object.entries(dr)) if (gunNo(b) - gunNo(t) > 120) delete dr[k];
  await c.put('./durum', new Response(JSON.stringify(dr)));
}
self.addEventListener('push', (e) => { e.waitUntil(gunluk().catch(() => self.registration.showNotification('Cüzdan', {body: 'Güncel özet için uygulamayı açın.', tag: 'gunluk', icon: 'ikon-192.png', lang: 'tr'}))); });
