/* Bio Explorer service worker: makes the app fast on slow internet and usable offline. */
const CACHE = 'bio-explorer-v2';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function precacheAll(port) {
  try {
    const res = await fetch('/precache.json', { cache: 'no-store' });
    const { urls } = await res.json();
    const cache = await caches.open(CACHE);
    let done = 0;
    for (const u of urls) {
      try {
        if (!(await cache.match(u))) {
          const r = await fetch(u);
          if (r.ok) await cache.put(u, r);
        }
      } catch (_) {}
      done++;
      port && port.postMessage({ done, total: urls.length });
    }
    port && port.postMessage({ finished: true });
  } catch (err) {
    port && port.postMessage({ error: String(err) });
  }
}

self.addEventListener('message', (e) => {
  if (e.data === 'precache') precacheAll(e.ports && e.ports[0]);
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname === '/precache.json') return;

  // Pages: try the network first so updates arrive, fall back to the saved copy.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((r) => {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return r;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('/'))
        )
    );
    return;
  }

  // Files (scripts, styles, fonts, 3D models): use the saved copy first.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(
      (hit) =>
        hit ||
        fetch(req).then((r) => {
          if (r.ok && (r.type === 'basic' || r.type === 'default')) {
            const copy = r.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return r;
        })
    )
  );
});
