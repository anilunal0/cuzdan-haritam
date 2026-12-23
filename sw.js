// Çevrimdışı çalışma: uygulama dosyaları cihazda saklanır. Sayfanın kendisi her zaman önce ağdan istenir, böylece yeni sürüm hemen gelir.
const V = new URL(self.location).searchParams.get('v') || '0', AD = 'cuzdan-' + V;
const DOSYA = ['tema', 'depo', 'tablo', 'siniflandir', 'ekstre', 'goruntu', 'fiyat', 'birikim', 'efekt', 'gorunum', 'analiz', 'hikaye', 'risk', 'gundem', 'bildirim', 'yukle', 'app'].map((x) => `${x}.js?v=${V}`), SABIT = ['pdf.min.js', 'pdf.worker.min.js', 'ikon.svg', 'ikon-192.png', 'ikon-180.png', 'manifest.webmanifest'];
const kok = new URL('./', self.location).href, bilinen = new Set([...DOSYA, ...SABIT].map((x) => kok + x));
self.addEventListener('install', (e) => { e.waitUntil(caches.open(AD).then((c) => c.addAll(['./', ...DOSYA, ...SABIT].map((x) => new Request(x, {cache: 'reload'})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((x) => x.startsWith('cuzdan-') && x !== AD).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(kok)) return;
  if (r.mode === 'navigate') {
    e.respondWith((async () => {
      const c = await caches.open(AD), ag = fetch(r).then((y) => { if (y.ok) { const k = y.clone(), s = y.clone(); s.text().then((t) => { if (t.includes('app.js?v=' + V)) return c.put('./', k); }).catch(() => {}); } return y; });
      ag.catch(() => {}); const sakli = await c.match('./'); if (!sakli) return ag;
      return Promise.race([ag.catch(() => sakli), new Promise((ok) => setTimeout(() => ok(sakli.clone()), 5000))]);
    })()); return;
  }
  // Görsel okuyucu yalnızca ilk kullanımda iner ve sürümler arasında saklanır.
  if (r.url.startsWith(kok + 'ocr/')) { e.respondWith(caches.open('okuyucu-1').then((c) => c.match(r.url).then((m) => m || fetch(r).then((y) => { if (y.ok) c.put(r.url, y.clone()); return y; })))); return; }
  if (bilinen.has(r.url)) e.respondWith(caches.open(AD).then((c) => c.match(r).then((m) => m || fetch(r).then((y) => { if (y.ok) c.put(r, y.clone()); return y; }))));
});
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then((l) => l.length ? l[0].focus() : self.clients.openWindow('./'))); });
