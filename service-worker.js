// Xocoxtly PWA Service Worker — v7
// Cambios vs v6:
//   · v6 borraba TODOS los caches en cada activate y no interceptaba fetch
//     ("always load fresh from network"). Resultado: cada apertura de la app
//     re-descargaba el bundle completo mas ~500 KB de librerias de CDN.
//   · v7 cachea los assets estaticos y las librerias de CDN (cache-first) y
//     deja el HTML en network-first, para que un deploy nuevo se vea de
//     inmediato sin perder el arranque instantaneo del resto.
//
// Estrategias:
//   index.html / navegacion                 → network-first (deploy se ve al instante)
//   assets propios (logo, iconos, manifest) → cache-first + revalidacion
//   librerias de CDN (react, firebase, jspdf) → cache-first (URLs versionadas)
//   Firestore / FCM / cualquier API         → SIN interceptar (streams de larga vida)

const VERSION      = 'v11';
const SHELL_CACHE  = 'xocoxtly-shell-' + VERSION;
const ASSET_CACHE  = 'xocoxtly-assets-' + VERSION;
const VENDOR_CACHE = 'xocoxtly-vendor-' + VERSION;
const ALL_CACHES   = [SHELL_CACHE, ASSET_CACHE, VENDOR_CACHE];

// Assets propios que vale la pena tener listos desde la instalacion.
const PRECACHE = [
  '/logo_oficial.jpeg',
  '/icon-192.png',
];

// CDNs cuyas URLs incluyen version -> son inmutables, cache-first sin caducidad.
const VENDOR_HOSTS = [
  'www.gstatic.com',
  'unpkg.com',
  'cdnjs.cloudflare.com',
];

// Nunca interceptar: conexiones de datos en vivo.
const BYPASS_HOSTS = [
  'firestore.googleapis.com',
  'firebaseinstallations.googleapis.com',
  'fcmregistrations.googleapis.com',
  'firebaseremoteconfig.googleapis.com',
  'www.googleapis.com',
];

/* ── Install: precachear lo propio y tomar el control de inmediato ────────── */
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(ASSET_CACHE)
      // addAll falla entero si un archivo falta; los agregamos uno por uno.
      .then(c => Promise.all(PRECACHE.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

/* ── Activate: borrar solo los caches de versiones anteriores ─────────────── */
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => !ALL_CACHES.includes(k)).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* ── Helpers ──────────────────────────────────────────────────────────────── */
function isVendor(url) { return VENDOR_HOSTS.includes(url.hostname); }
function isBypass(url) { return BYPASS_HOSTS.includes(url.hostname); }

function isOwnAsset(url) {
  return url.origin === self.location.origin &&
         /\.(png|jpe?g|svg|webp|ico|json|woff2?)$/i.test(url.pathname);
}

// cache-first: responde del cache y, si no esta, va a la red y guarda.
async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  if (hit) {
    // Revalidacion silenciosa en segundo plano (no bloquea la respuesta).
    fetch(request).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone());
    }).catch(() => {});
    return hit;
  }
  const res = await fetch(request);
  if (res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone());
  return res;
}

// network-first: intenta la red; si falla (sin senal), sirve la ultima copia.
async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(request);
    if (res && res.ok) cache.put(request, res.clone());
    return res;
  } catch (err) {
    const hit = (await cache.match(request)) || (await cache.match('/index.html'));
    if (hit) return hit;
    throw err;
  }
}

/* ── Fetch ────────────────────────────────────────────────────────────────── */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (_) { return; }

  if (isBypass(url)) return;                       // Firestore y APIs: pasar de largo
  if (url.origin === self.location.origin && url.pathname === '/version.json') return;   // siempre de la red
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Documento HTML: siempre red primero para no servir un deploy viejo.
  if (req.mode === 'navigate' ||
      (url.origin === self.location.origin && url.pathname.endsWith('.html'))) {
    e.respondWith(networkFirst(req, SHELL_CACHE));
    return;
  }

  if (isVendor(url))   { e.respondWith(cacheFirst(req, VENDOR_CACHE)); return; }
  if (isOwnAsset(url)) { e.respondWith(cacheFirst(req, ASSET_CACHE));  return; }
  // El resto (service-worker.js, etc.) sigue su curso normal.
});

/* ── Push: FCM push cuando la app esta cerrada o en segundo plano ─────────── */
self.addEventListener('push', e => {
  let data = { title: 'Pedido listo para entregar', body: 'Revisa la app', orderId: '' };
  try { if (e.data) data = { ...data, ...e.data.json() }; } catch (_) {}

  const options = {
    body:   data.body,
    icon:   '/icon-192.png',
    badge:  '/icon-192.png',
    tag:    'xocoxtly-' + (data.orderId || 'ready'),
    renotify: true,
    requireInteraction: true,
    vibrate: [300, 100, 300, 100, 300],
    sound: 'default',
    data: { orderId: data.orderId, url: self.location.origin },
    actions: [
      { action: 'open', title: 'Ver pedido' },
    ],
  };

  e.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

/* ── Click en la notificacion ─────────────────────────────────────────────── */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const targetUrl = (e.notification.data && e.notification.data.url) || self.location.origin;
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) {
        if (c.url.startsWith(self.location.origin) && 'focus' in c) {
          return c.focus();
        }
      }
      return clients.openWindow(targetUrl);
    })
  );
});

/* ── Mensajes desde la app (cuando esta abierta / en primer plano) ────────── */
self.addEventListener('message', e => {
  const { type, orders, orderId } = e.data || {};

  if (type === 'NOTIFY_READY' && orders && orders.length > 0) {
    const promises = orders.map(o => {
      const extra = o.client ? ' · ' + o.client : '';
      return self.registration.showNotification('Pedido listo para entregar', {
        body:   o.label + extra + ' — ya puedes salir',
        icon:   '/icon-192.png',
        badge:  '/icon-192.png',
        tag:    'xocoxtly-ready-' + o.id,
        renotify: true,
        requireInteraction: true,
        vibrate: [300, 100, 300],
        data: { orderId: o.id, url: self.location.origin },
      });
    });
    e.waitUntil(Promise.all(promises));
  }

  if (type === 'CLOSE_NOTIFICATION' && orderId) {
    e.waitUntil(
      self.registration.getNotifications({ tag: 'xocoxtly-ready-' + orderId })
        .then(ns => ns.forEach(n => n.close()))
    );
  }
});
