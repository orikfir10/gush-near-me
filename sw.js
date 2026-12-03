const V='gush-v3-20261203-prices-beitar1';
const CORE=['./','index.html','style.css','app.js','data.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())
  .then(()=>self.clients.matchAll({type:'window'}))
  .then(cs=>Promise.all(cs.map(c=>{
    try{if(c.postMessage)c.postMessage({type:'gush-sw-updated',v:V})}catch(err){}
    return c.navigate?c.navigate(c.url):Promise.resolve();
  })))
)});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='gush-version'&&e.source)e.source.postMessage({type:'gush-version',v:V})});
// network-first for app files (fresh data when online), cache fallback offline
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))}
 else if(/fonts\.(googleapis|gstatic)\.com/.test(u.host)){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r})))}});
