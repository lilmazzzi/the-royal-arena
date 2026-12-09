/* ✦ Service Worker کاخ خاندان — برای نصب و کار بدون اینترنت ✦ */
const VER='royal-v1';
const CORE=['./','index.html','login.html','dashboard.html','arena.html','clans.html','archive.html','fame.html','tree.html','gallery.html','quotes.html','guide.html','creator.html',
  'css/style.css','css/audio.css','js/data.js','js/audio.js','js/ambient.js','js/app.js','js/pwa.js','manifest.webmanifest',
  'icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VER).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.protocol!=='http:'&&u.protocol!=='https:')return;
  /* ابتدا شبکه (تا تغییرات سایت زود دیده شود)، اگر نبود از حافظه */
  e.respondWith(
    fetch(r).then(res=>{
      if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(VER).then(c=>c.put(r,cp)).catch(()=>{})}
      return res;
    }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error())))
  );
});
