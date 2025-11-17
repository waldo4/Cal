const CACHE_NAME = 'calculadora-ganancia-v2'; // Incrementa la versión si cambias los archivos
const urlsToCache = [
    '/', // Esto es importante para que el service worker se active en la raíz
    '/index.html',
    '/style.css',
    '/script.js',
    '/manifest.json',
    '/icon-192x192.png',
    '/icon-512x512.png'
];

self.addEventListener('install', event => {
    console.log('Service Worker: Evento Install');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Service Worker: Cache abierto');
                return cache.addAll(urlsToCache);
            })
            .catch(error => {
                console.error('Service Worker: Fallo en el caching durante la instalación:', error);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Cache hit - devuelve el recurso del cache
                if (response) {
                    return response;
                }
                // Si no está en cache, intenta buscarlo en la red
                return fetch(event.request).catch(() => {
                    // Si falla la red y no hay caché para el recurso, puedes devolver una página offline, etc.
                    console.log('Service Worker: Error de red o recurso no cacheado', event.request.url);
                    // Opcional: devolver una página offline genérica
                    // return caches.match('/offline.html');
                });
            })
    );
});

self.addEventListener('activate', event => {
    console.log('Service Worker: Evento Activate');
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cache => {
                    if (cache !== CACHE_NAME) {
                        console.log('Service Worker: Borrando cache antiguo:', cache);
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
});