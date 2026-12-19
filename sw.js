const CACHE='spaans-v8-77';
const CORE=['./','./index.html','./admin-presence.js?v=8.77','./admin-messages.js?v=8.77',
  './settings-menu-layout.js?v=8.77',
  './verb-help.js?v=8.77','./help.html','./app.js?v=8.77','./conversations.js?v=8.77','./update.js?v=8.77','./translator.js?v=8.77','./firebase-config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./logo-app.png','./flag-nl.svg','./flag-es.svg','./flag-en.svg','./i18n.js?v=8.77','./username-settings.js?v=8.77','./apple-touch-icon.png','./favicon-64.png','./challenge-notifications.js?v=8.77','./competition.html?v=8.77','./competition.js?v=8.77','./pwa-actions.js?v=8.77','./tests.html?v=8.77','./tests.js?v=8.77','./tests-data.json?v=8.77','./help.html'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(async cache=>{
  await Promise.all(CORE.map(async url=>{try{await cache.add(url);}catch(err){console.warn('Niet gecachet:',url,err);}}));
 }));
});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil(Promise.all([
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('spaans-v')&&k!==CACHE).map(k=>caches.delete(k)))),
  self.clients.claim()
 ]));});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);if(url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){
  event.respondWith(fetch(req).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(req,copy));}
   return response;
  }).catch(async()=>await caches.match(req)||await caches.match('./index.html')));
  return;
 }
 event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(req,copy));}
  return response;
 })));
});
