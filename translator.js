/* Versie 6.49: woordenlijst eerst, daarna MyMemory online. */
(()=>{'use strict';
const source=document.getElementById('translateSource'),target=document.getElementById('translateTarget'),swap=document.getElementById('translateSwap'),speak=document.getElementById('translateSpeak'),status=document.getElementById('translateStatus');
if(!source||!target||!swap||!speak||!status)return;
let reversed=false,items=[],timer=null,request=0,controller=null;
const clean=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es').replace(/[¡!¿?.,;:]/g,'').replace(/\s+/g,' ').trim();
const withoutArticle=s=>clean(s).replace(/^(?:el|la|los|las|un|una)\s+/,'');
const bytes=s=>new TextEncoder().encode(s).length;
function cancel(){clearTimeout(timer);request++;if(controller){controller.abort();controller=null;}}
async function translate(){const seq=++request,text=source.value.trim();target.value='';if(!text){target.title='';status.textContent='Typ links een woord of zin.';return;}
 const field=reversed?'es':'nl',result=reversed?'nl':'es',key=clean(text);
 const match=items.find(w=>clean(w[field])===key)||items.find(w=>withoutArticle(w[field])===key);
 if(match&&match[result]){target.value=String(match[result]);target.title=target.value;status.textContent='Vertaling uit je woordenlijst.';return;}
 if(!navigator.onLine){status.textContent='Offline: deze tekst staat niet in je woordenlijst.';return;}
 if(bytes(text)>3000){status.textContent='Maximaal 3000 bytes per vertaling.';return;}
 controller=new AbortController();const current=controller;
 const timeout=setTimeout(()=>current.abort(),12000);
 status.textContent='Online vertalen…';
 try{
  const pair=reversed?'es|nl':'nl|es';
  // MyMemory accepts at most 500 bytes per request. Translate longer text in segments.
  const pieces=text.match(/[^.!?\n]+(?:[.!?]+|$)|\n+/g)?.map(x=>x.trim()).filter(Boolean)||[text];
  const chunks=[];
  for(const piece of pieces){
   if(bytes(piece)>450){let part='';for(const word of piece.split(/(\s+)/)){
     if(bytes(part+word)>450&&part){chunks.push(part.trim());part='';}
     if(bytes(word)>450){for(const char of word){if(bytes(part+char)>450){chunks.push(part.trim());part='';}part+=char;}}
     else part+=word;
   }if(part.trim())chunks.push(part.trim());}
   else if(chunks.length&&bytes(chunks[chunks.length-1]+' '+piece)<=450)chunks[chunks.length-1]+=' '+piece;
   else chunks.push(piece);
  }
  if(chunks.length>15)throw Error('Te veel tekst om in een keer te vertalen.');
  const results=[];
  for(let i=0;i<chunks.length;i++){
   if(seq!==request)return;
   status.textContent='Online vertalen… '+(i+1)+'/'+chunks.length;
   const url='https://api.mymemory.translated.net/get?'+new URLSearchParams({q:chunks[i],langpair:pair});
   const response=await fetch(url,{signal:current.signal,cache:'no-store'});
   if(!response.ok)throw Error('HTTP '+response.status);
   const data=await response.json();
   if(seq!==request)return;
   const translated=String(data?.responseData?.translatedText||'').trim();
   if(Number(data?.responseStatus)!==200||!translated||data?.quotaFinished)throw Error(data?.responseDetails||'Geen vertaling beschikbaar');
   results.push(translated);
   target.value=results.join(' ');target.title=target.value;
  }
  status.textContent='Online vertaling (MyMemory): '+chunks.length+' deel'+(chunks.length===1?'':'en')+'. Klik op het resultaat en gebruik de pijltjestoetsen om langere tekst te lezen.';
 }catch(e){if(seq!==request)return;status.textContent=e.name==='AbortError'?'Vertaling duurt te lang. Probeer opnieuw.':'Online vertaling niet beschikbaar: '+String(e.message||'onbekende fout').slice(0,90);}
 finally{clearTimeout(timeout);if(controller===current)controller=null;}
}
function schedule(){cancel();target.value='';timer=setTimeout(translate,650);}
source.addEventListener('input',schedule);
swap.addEventListener('click',()=>{const next=target.value||source.value;cancel();reversed=!reversed;source.value=next;source.placeholder=reversed?'Spaans':'Nederlands';target.placeholder=reversed?'Nederlands':'Spaans';source.setAttribute('aria-label',source.placeholder+' invoeren');target.setAttribute('aria-label',target.placeholder+' vertaling');schedule();source.focus();});
speak.addEventListener('click',()=>{const text=target.value.trim();if(!text){status.textContent='Geen vertaling om uit te spreken.';return;}if(!('speechSynthesis'in window)){status.textContent='Uitspraak niet beschikbaar in deze browser.';return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replaceAll('/',' '));u.lang=reversed?'nl-NL':'es-ES';u.rate=.85;const voices=speechSynthesis.getVoices();u.voice=voices.find(v=>v.lang.toLowerCase()===u.lang.toLowerCase())||voices.find(v=>v.lang.toLowerCase().startsWith(reversed?'nl':'es'))||null;speechSynthesis.speak(u);});
window.addEventListener('spanishVocabularyUpdated',event=>{items=Array.isArray(event.detail)?event.detail:[];if(source.value.trim())schedule();});
})();
