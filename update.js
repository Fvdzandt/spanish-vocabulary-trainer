/* PWA updatebeheer v6.46. Geen Firebase-gegevens worden gewijzigd. */
(()=>{'use strict';
 if(!('serviceWorker' in navigator)||!window.isSecureContext)return;
 const banner=document.getElementById('appUpdateBanner');
 const install=document.getElementById('installAppUpdate');
 const later=document.getElementById('laterAppUpdate');
 let registration=null,waiting=null,requested=false,refreshing=false;
 function show(worker){
  if(!worker||!navigator.serviceWorker.controller)return;
  waiting=worker;banner.hidden=false;
 }
 function monitor(reg){
  if(reg.waiting)show(reg.waiting);
  reg.addEventListener('updatefound',()=>{
   const worker=reg.installing;if(!worker)return;
   worker.addEventListener('statechange',()=>{
    if(worker.state==='installed')show(reg.waiting||worker);
   });
  });
 }
 install.addEventListener('click',()=>{
  if(!waiting)return;
  requested=true;install.disabled=true;install.textContent='Bijwerken...';
  waiting.postMessage({type:'SKIP_WAITING'});
 });
 later.addEventListener('click',()=>{banner.hidden=true;});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(refreshing)return;
  // Only reload on a user-initiated update; never interrupt an active exercise.
  if(requested){refreshing=true;location.reload();}
 });
 window.addEventListener('load',async()=>{
  try{
   registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
   monitor(registration);
   // GitHub Pages updates are checked on startup, when returning to the app, and periodically.
   const check=async()=>{if(!navigator.onLine||!registration)return;try{await registration.update();if(registration.waiting)show(registration.waiting);}catch(e){console.warn('Updatecontrole mislukt:',e);}};
   check();window.addEventListener('online',check);
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});
   window.setInterval(()=>{if(!document.hidden)check();},60*60*1000);
  }catch(e){console.warn('Updatecontrole niet beschikbaar:',e);}
 });
})();
