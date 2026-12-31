// Hält Schach 1500 offline verfügbar: zuerst Internet, sonst Speicher.
const C='schach-v6',F=['./','index.html','stil.css','figuren.css','app.js','brett.js','motor.js','inhalt.js','eroeffnungen.js','erklaer.js','lernen.js','wissen.js','lektionen.json','chess.js','aufgaben.json','stockfish.js','stockfish.wasm','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('schach-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
  const gross=/\.wasm$|stockfish\.js$/.test(u.pathname);const netz=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
  e.respondWith(gross?caches.match(e.request).then(h=>h||netz()):netz().catch(()=>caches.match(e.request,{ignoreSearch:true})))});
