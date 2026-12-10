/* Versioned, scope-specific offline cache. Never touches wallet storage. */
const PREFIX='rewardwallet-shell:'+self.registration.scope+':', CACHE=PREFIX+'0.4.0-dev.m5.2';
const FILES=['./','./index.html','./styles.css','./rewards.js','./seed.js','./storage.js','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const URLS=new Set(FILES.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{let c=await caches.open(CACHE);await c.addAll([...URLS].map(u=>new Request(u,{cache:'reload'})));})()));
// Do not skipWaiting: the new version activates once old clients close, avoiding mixed releases.
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;u.search='';u.hash='';if(!URLS.has(u.href))return;event.respondWith((async()=>{let c=await caches.open(CACHE),hit=await c.match(u.href);return hit||fetch(r);})());});
