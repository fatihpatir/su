// Service Worker for Water Reminder PWA
const CACHE_NAME = 'water-reminder-v2';
const urlsToCache = [
    '.',
    'index.html',
    'manifest.json',
    'sw.js'
];

// Install event
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(urlsToCache);
            })
            .catch(() => {
                // Fail silently if some resources are not available
            })
    );
    self.skipWaiting();
});

// Activate event
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Fetch event
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') {
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                if (response) {
                    return response;
                }
                return fetch(event.request).then((response) => {
                    if (!response || response.status !== 200 || response.type === 'error') {
                        return response;
                    }
                    const responseToCache = response.clone();
                    caches.open(CACHE_NAME)
                        .then((cache) => {
                            cache.put(event.request, responseToCache);
                        });
                    return response;
                });
            })
            .catch(() => {
                // Return cached response or offline page
                return caches.match('index.html');
            })
    );
});

// Handle messages from client
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
        const { title, options } = event.data;
        self.registration.showNotification(title, options);
    }
});

// Background sync for periodic reminders
self.addEventListener('sync', (event) => {
    if (event.tag && event.tag.startsWith('water-reminder-')) {
        const remindersData = event.tag.replace('water-reminder-', '');
        event.waitUntil(
            self.registration.showNotification('💧 Su İçme Zamanı!', {
                body: 'Sağlığın için su içmeyi unutma!',
                tag: 'water-reminder',
                requireInteraction: false
            })
        );
    }
});

// Handle notification click
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window' }).then((clientList) => {
            for (let i = 0; i < clientList.length; i++) {
                const client = clientList[i];
                if (client.url === '/' && 'focus' in client) {
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow('/su/');
            }
        })
    );
});

// Periodic background sync (every hour)
self.addEventListener('periodicsync', (event) => {
    if (event.tag === 'water-reminder-hourly') {
        event.waitUntil(
            self.registration.showNotification('💧 Su İçme Zamanı!', {
                body: 'Sağlığın için su içmeyi unutma!',
                requireInteraction: false
            })
        );
    }
});