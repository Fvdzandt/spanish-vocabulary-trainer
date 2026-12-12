/* Versie 6.82: Google Translate openen; geen Azure- of MyMemory-API. */
(()=>{'use strict';
const source=document.getElementById('translateSource'),target=document.getElementById('translateTarget'),swap=document.getElementById('translateSwap'),speak=document.getElementById('translateSpeak'),open=document.getElementById('translateGoogle'),status=document.getElementById('translateStatus');
if(!source||!target||!swap||!open||!status)return;
let reversed=false;
async function link(){const text=source.value.trim();if(!text){status.textContent='Typ eerst een woord of zin.';source.focus();return;}
const from=reversed?'es':'nl',to=reversed?'nl':'es';
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
// Google Translate Android app links do not consistently pass the text parameter.
// The mobile web translator uses q, whereas desktop uses text.
const url=mobile
 ?'https://translate.google.com/m?hl=nl&sl='+from+'&tl='+to+'&q='+encodeURIComponent(text)
 :'https://translate.google.com/?sl='+from+'&tl='+to+'&text='+encodeURIComponent(text)+'&op=translate';
// Copy as fallback if Android opens the native Translate app without the text.
if(mobile&&navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(text);}catch(_){}}
const anchor=document.createElement('a');anchor.href=url;anchor.target='_blank';anchor.rel='noopener noreferrer';document.body.append(anchor);anchor.click();anchor.remove();
status.textContent=mobile?'Google Translate geopend. Ontbreekt de tekst in de Android-app? Plak dan de automatisch gekopieerde tekst.':'Google Translate wordt geopend in een nieuw tabblad.';
}
open.addEventListener('click',link);
source.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();link();}});
source.addEventListener('input',()=>{target.value='';status.textContent='Klik op Google Translate openen om je tekst te vertalen.';});
swap.addEventListener('click',()=>{reversed=!reversed;source.placeholder=reversed?'Spaans':'Nederlands';target.placeholder=reversed?'Nederlands':'Spaans';source.setAttribute('aria-label',source.placeholder+' invoeren');target.setAttribute('aria-label',target.placeholder+' vertaling');target.value='';status.textContent='Vertaalrichting gewijzigd. Klik op Google Translate openen.';source.focus();});
if(speak)speak.addEventListener('click',()=>{const text=target.value.trim();if(!text){status.textContent='De vertaling staat in Google Translate. Gebruik daar de luidspreker voor uitspraak.';return;}if(!('speechSynthesis' in window))return;const u=new SpeechSynthesisUtterance(text);u.lang=reversed?'nl-NL':'es-ES';speechSynthesis.cancel();speechSynthesis.speak(u);});
})();
