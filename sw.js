/* GeoBook v0.7.0: controlled SW updates, no automatic destructive DB migration. */
const CACHE='geobook-shell-v0.7.0';
const CORE=['./','./index.html','./admin.html','./personal-editor.html','./manifest.webmanifest','./css/main.css','./css/admin.css','./css/routes.css','./css/memory.css','./css/advanced.css','./css/offline.css','./js/app.js','./js/geo.js','./js/pmtiles-layer.js','./js/routes/routes.js','./js/memory/memory.js','./js/memory/analysis.js','./js/memory/advanced.js','./js/admin/admin.js','./js/offline/personal-editor.js','./js/offline/editor-map.js','./js/offline/offline.js','./js/offline/sw-update.js','./js/offline/install-pwa.js','./js/poi/poi-manager.js','./js/poi/proximity.js','./js/poi/alerts.js','./js/poi/storage.js','./js/poi/exchange.js','./js/poi/user-ui.js','./data/pois.json','./vendor/leaflet/leaflet.js','./vendor/leaflet/leaflet.css','./vendor/pmtiles/pmtiles.js','./assets/icons/geobook-192.png','./assets/icons/geobook-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)))});
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if((k.startsWith('geobook-')||k.startsWith('geomemoria-'))&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==self.location.origin)return; // Never intercept OSM tiles or third-party assets.
 if(req.mode==='navigate'){e.respondWith((async()=>{try{const res=await fetch(req);return res.ok?res:(await caches.match(req))||res}catch{return (await caches.match(req))||(await caches.match('./index.html'))||Response.error()}})());return}
 if(url.pathname.endsWith('/data/pois.json')){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(req);if(r.ok)await c.put(req,r.clone());return r}catch{return await c.match(req)||Response.error()}})());return}
 e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(req);return hit||fetch(req)})());
});
