
const prefix="szia-"+self.registration.scope+"-",name=prefix+"e8b127958fd551"
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["./192.png","./512.png","./app.webmanifest","./city.svg","./index.html","./night.svg","./ny-night.svg","./ny.svg","./us.svg","./assets/index-BOlL2ANe.css","./assets/index-D4sDv3Jn.js"].map(path=>new Request(path,{cache:"reload"})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==="GET"&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(name).then(async c=>await c.match(e.request.mode==="navigate"?"./index.html":e.request,{ignoreVary:true})||fetch(e.request)))}
