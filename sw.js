const CACHE_PREFIX = 'shiji-' + self.registration.scope + '-';
const CACHE_NAME = CACHE_PREFIX + 'v5';
const ASSETS = ['./', './index.html', './manifest.webmanifest','./shiji-rice.svg','./shiji-rice-192.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS.map(path=>new Request(path,{cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(x => x.startsWith(CACHE_PREFIX) && x !== CACHE_NAME).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if(event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE_NAME).then(cache => cache.match(event.request,{ignoreSearch:true})).then(cached => cached || fetch(event.request)));
});


