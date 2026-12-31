const C='pere-v3',CDN=['www.gstatic.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
const FILES=['./','manifest.webmanifest','icon-192.png',...['app','auth','firestore'].map(n=>'https://www.gstatic.com/firebasejs/10.12.2/firebase-'+n+'-compat.js'),'https://cdn.jsdelivr.net/npm/lucide@0.383.0/dist/umd/lucide.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(u=>fetch(u,u.startsWith('http')?{mode:'no-cors'}:{cache:'no-cache'}).then(r=>c.put(u,r)).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),own=u.origin===location.origin;
if(r.method!=='GET'||!(own||CDN.includes(u.hostname)))return;
e.respondWith(fetch(r,own?{cache:'no-cache'}:{}).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreVary:true})))});
