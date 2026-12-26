// saves the app so it opens without internet
const C='photosense-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icon.png']))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{
  if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));}
  return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}))));
