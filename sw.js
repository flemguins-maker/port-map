// ?v= gets round the host's ten-minute cache, which could otherwise put the last version's page in with this one.
// Keeps the page's own files so it opens with no connection. The plan itself is saved by index.html.
const V='port-map-shell-f64a8fdb12',F=['./','index.html','manifest.webmanifest','tripfellow-192.png','tripfellow-512.png','overpass.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(async u=>{const r=await fetch(u+'?v='+V,{cache:'reload'});if(!r.ok)throw Error(r.status);await c.put(u,r)}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('port-map-shell-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/(content\.bin|keys\.json|p\/[^/]+)$/.test(u.pathname))return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
// A tap on a notification brings the app to the front; Refresh on one refreshes it
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(x=>x.url.startsWith(self.registration.scope));if(!w)return self.clients.openWindow('./');if(e.action==='refresh')w.postMessage('refresh');return w.focus()}))});
