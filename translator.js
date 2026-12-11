/* v6.47: vertaalbalk, gebruikt de bestaande gedeelde woordenlijst uit app.js. */
(()=>{'use strict';
const source=document.getElementById('translateSource'),target=document.getElementById('translateTarget'),swap=document.getElementById('translateSwap'),speak=document.getElementById('translateSpeak'),status=document.getElementById('translateStatus');
if(!source||!target||!swap||!speak)return;
let reversed=false,items=[],pending=null;
const clean=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es').replace(/[¡!¿?.,;:]/g,'').replace(/\s+/g,' ').trim();
const removeArticle=s=>clean(s).replace(/^(?:el|la|los|las|un|una)\s+/,'');
function translate(){const text=source.value.trim();target.value='';if(!text){status.textContent='Typ links een woord of zin.';return;}
 const field=reversed?'es':'nl',result=reversed?'nl':'es',key=clean(text);
 const match=items.find(w=>clean(w[field])===key)||items.find(w=>removeArticle(w[field])===key);
 if(match){target.value=String(match[result]||'');status.textContent='Vertaling uit de woordenlijst.';}else{status.textContent=items.length?'Niet gevonden in de woordenlijst. Dit is geen onbeperkte online vertaler.':'Woordenlijst wordt geladen. Log zo nodig in.';}}
source.addEventListener('input',()=>{clearTimeout(pending);pending=setTimeout(translate,180);});
swap.addEventListener('click',()=>{const previous=target.value||source.value;reversed=!reversed;source.value=previous;source.placeholder=reversed?'Spaans':'Nederlands';target.placeholder=reversed?'Nederlands':'Spaans';source.setAttribute('aria-label',source.placeholder+' invoeren');target.setAttribute('aria-label',target.placeholder+' vertaling');translate();source.focus();});
speak.addEventListener('click',()=>{const text=target.value.trim();if(!text){status.textContent='Geen vertaling om uit te spreken.';return;}if(!('speechSynthesis'in window)){status.textContent='Uitspraak is niet beschikbaar in deze browser.';return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replaceAll('/',' '));u.lang=reversed?'nl-NL':'es-ES';u.rate=.85;const voices=speechSynthesis.getVoices();u.voice=voices.find(v=>v.lang.toLowerCase()===u.lang.toLowerCase())||voices.find(v=>v.lang.toLowerCase().startsWith(reversed?'nl':'es'))||null;speechSynthesis.speak(u);});
window.addEventListener('spanishVocabularyUpdated',event=>{items=Array.isArray(event.detail)?event.detail:[];translate();});
})();
