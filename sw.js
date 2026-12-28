const V='cube-3715584f93',FILES=['./','index.html','three.min.js','font.css','lexend-latin-400-normal.woff2','lexend-latin-600-normal.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cube-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// newest page when there is signal, the saved one when there isn't
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(e.request.mode==='navigate'?fetch(e.request).then(r=>{const c=r.clone();if(r.ok)caches.open(V).then(k=>k.put('index.html',c));return r}).catch(()=>caches.match('index.html')):caches.match(e.request).then(r=>r||fetch(e.request)))});
