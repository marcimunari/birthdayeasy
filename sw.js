/* Service worker — Compleanni
   Gestisce: cache offline leggera, notifiche programmate (Notification Triggers)
   e il click sulla notifica che apre WhatsApp o l'app. */
const CACHE = 'compleanni-v1';
const CORE = ['./', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).catch(()=>{})));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* offline: prova la rete, poi la cache */
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  e.respondWith(
    fetch(r).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(r, copy)).catch(()=>{});
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match('./index.html')))
  );
});

/* click sulla notifica: apre il link WhatsApp salvato, o mette a fuoco l'app */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil((async () => {
    const all = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (url.startsWith('http')) {
      const w = await clients.openWindow(url);
      if (w) return;
    }
    if (all.length) { all[0].focus(); return; }
    await clients.openWindow('./');
  })());
});
