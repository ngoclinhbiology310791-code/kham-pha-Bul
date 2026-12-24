/* Khoa Hoc (v2.2 dong ho) - PWA service worker - cache v16 */
var CACHE = 'khoa-hoc-v16';
var CORE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './bear-xmas.webp',
  './bear-polar.webp',
  './map-3d.webp',
  './topic-universe.webp',
  './topic-ocean.webp',
  './topic-brain.webp',
  './topic-sky.webp'
];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(CORE); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ return k===CACHE? null : caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  if(e.request.mode === 'navigate'){
    e.respondWith(
      caches.match('./index.html').then(function(cached){
        var net = fetch(e.request).then(function(r){
          var copy = r.clone();
          caches.open(CACHE).then(function(c){ c.put('./index.html', copy); });
          return r;
        }).catch(function(){ return cached; });
        return cached || net;
      })
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(function(hit){
    return hit || fetch(e.request).then(function(r){
      var copy = r.clone();
      caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
      return r;
    }).catch(function(){ return hit; });
  }));
});
