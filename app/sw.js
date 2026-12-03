/* SimScout web app, offline copy (written by tools/webdata.py) */
const C = 'simscout-app-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin || u.pathname.indexOf('/app/') !== 0) return;
  if (u.pathname.indexOf('/app/d/') === 0) {  /* country files carry ?v=<data version>: cached copy first, older versions dropped */
    e.respondWith(caches.open(C).then(c => c.match(r).then(m => m || fetch(r).then(res => {
      if (res.ok) { c.put(r, res.clone()); c.keys().then(ks => ks.forEach(k => { const ku = new URL(k.url); if (ku.pathname === u.pathname && ku.search !== u.search) c.delete(k); })); }
      return res; }))));
    return;
  }
  if (r.mode !== 'navigate') return;
  /* the page itself: network first, the saved copy when offline */
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cl = res.clone(); caches.open(C).then(c => c.put(new Request(u.origin + '/app/'), cl)); } return res; })
    .catch(() => caches.open(C).then(c => c.match(new Request(u.origin + '/app/'))).then(m => m || Response.error())));
});
