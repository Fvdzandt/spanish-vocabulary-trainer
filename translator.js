/* Versie 6.60: Google Translate openen; geen Azure- of MyMemory-API. */
(()=>{'use strict';
const source=document.getElementById('translateSource'),target=document.getElementById('translateTarget'),swap=document.getElementById('translateSwap'),speak=document.getElementById('translateSpeak'),open=document.getElementById('translateGoogle'),status=document.getElementById('translateStatus');
if(!source||!target||!swap||!open||!status)return;
let reversed=false;
function link(){const text=source.value.trim();if(!text){status.textContent='Typ eerst een woord of zin.';source.focus();return;}
const from=reversed?'es':'nl',to=reversed?'nl':'es';
const url='https://translate.google.com/?sl='+from+'&tl='+to+'&text='+encodeURIComponent(text)+'&op=translate';
const tab=window.open(url,'_blank','noopener,noreferrer');
status.textContent='Google Translate wordt geopend in een nieuw tabblad. Als dat niet gebeurt, sta pop-ups toe.';
}
open.addEventListener('click',link);
source.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();link();}});
source.addEventListener('input',()=>{target.value='';status.textContent='Klik op Google Translate openen om je tekst te vertalen.';});
swap.addEventListener('click',()=>{reversed=!reversed;source.placeholder=reversed?'Spaans':'Nederlands';target.placeholder=reversed?'Nederlands':'Spaans';source.setAttribute('aria-label',source.placeholder+' invoeren');target.setAttribute('aria-label',target.placeholder+' vertaling');target.value='';status.textContent='Vertaalrichting gewijzigd. Klik op Google Translate openen.';source.focus();});
if(speak)speak.addEventListener('click',()=>{const text=target.value.trim();if(!text){status.textContent='De vertaling staat in Google Translate. Gebruik daar de luidspreker voor uitspraak.';return;}if(!('speechSynthesis' in window))return;const u=new SpeechSynthesisUtterance(text);u.lang=reversed?'nl-NL':'es-ES';speechSynthesis.cancel();speechSynthesis.speak(u);});
})();
