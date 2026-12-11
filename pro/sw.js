// Antrenör Tahtası Pro · yalnızca /pro/ klasöründe çalışır, başka önbelleklere dokunmaz
const P='atp-pro-',C=P+'v61',F=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(/\.mp4$/.test(u.pathname))return;if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.includes('/pro/'))return;
  const html=e.request.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)||/\.webmanifest$/.test(u.pathname);
  // Sayfa her açılışta sunucuya sorulur (tarayıcı önbelleği atlanır), böylece güncellemeler hemen görünür; internet yoksa kayıtlı kopya açılır
  e.respondWith((html?fetch(u.href,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{});return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});
