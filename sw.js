const name='bisa-upload-v1'
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.addAll(['./','index.html','manifest.json','logo.svg','voices.js','book0.js','book1.js','book2.js'].map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil(clients.claim())
self.onfetch=e=>e.respondWith(caches.match(e.request,{cacheName:name}).then(r=>r||fetch(e.request)))
