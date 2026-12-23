const name='bisa-upload-book-v3'
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.addAll(['./','index.html','manifest.json','logo.svg','voices.js','voices2.js','voices3.js','book0.js','book1.js','book2.js'].map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 const old=await clients.matchAll({type:'window'})
 await clients.claim()
 await Promise.all(old.filter(c=>c.url.split(/[?#]/)[0]===self.registration.scope).map(c=>c.navigate(c.url).catch(()=>{})))
})())
self.onfetch=e=>e.respondWith(caches.match(e.request,{cacheName:name}).then(r=>r||fetch(e.request)))
