const CACHE_NAME = 'thyroid-amor-v1.0';
const urlsToCache = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/manifest.json'
];

// Instalación del Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache abierto');
        return cache.addAll(urlsToCache);
      })
  );
});

// Activación y limpieza de caches antiguos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Eliminando cache antiguo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Estrategia de cache: Network First, fallback to Cache
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request)
      .then(response => {
        // Si la respuesta es válida, la guardamos en cache
        if (response && response.status === 200) {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(event.request, responseToCache);
            });
        }
        return response;
      })
      .catch(() => {
        // Si falla la red, intentamos servir desde cache
        return caches.match(event.request)
          .then(response => {
            if (response) {
              return response;
            }
            // Si no está en cache, retornamos una página offline
            return caches.match('/index.html');
          });
      })
  );
});

// Sincronización en segundo plano
self.addEventListener('sync', event => {
  if (event.tag === 'sync-symptoms') {
    event.waitUntil(syncSymptoms());
  }
});

async function syncSymptoms() {
  // Aquí iría la lógica para sincronizar datos pendientes
  console.log('Sincronizando síntomas...');
}

// Notificaciones push
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : '¡Recuerda tomar tu medicamento!',
    icon: 'icon-192x192.png',
    badge: 'icon-72x72.png',
    vibrate: [200, 100, 200],
    actions: [
      { action: 'view', title: 'Ver', icon: 'icon-96x96.png' },
      { action: 'dismiss', title: 'Cerrar', icon: 'icon-96x96.png' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('Thyroid Amor', options)
  );
});

// Manejar clicks en notificaciones
self.addEventListener('notificationclick', event => {
  event.notification.close();

  if (event.action === 'view') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Background fetch para descargas grandes
self.addEventListener('backgroundfetchsuccess', event => {
  console.log('Descarga en segundo plano completada');
});

self.addEventListener('backgroundfetchfailure', event => {
  console.log('Descarga en segundo plano fallida');
});
