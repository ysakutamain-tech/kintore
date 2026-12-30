/* 筋トレ記録 PWA の保存係 app-1.1.0
   画面のファイルを端末に置き、電波がなくてもすぐ開けるようにする。台帳との通信（script.google.com）には触らない。
   画面を直したら、この行と index.html の版の番号を必ず一緒に上げる。 */
const CACHE='kintore-app-1.1.0';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('message',e=>{ if(e.data==='take') self.skipWaiting(); if(e.data==='claim') e.waitUntil(self.clients.claim()); });
// 替わる瞬間に claim すると、ちょうど開きかけの画面が止まることがあるので、ここではしない（最初の1回だけ、画面のほうから頼む）
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('kintore-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request.mode==='navigate'?'./index.html':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
