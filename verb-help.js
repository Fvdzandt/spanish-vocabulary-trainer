(()=>{'use strict';
const active=document.getElementById('activeExercise');if(!active)return;
const pages=window.SpanishHelpPages||{};
const btn=document.createElement('button');btn.id='verbHelpOpen';btn.type='button';btn.textContent='?';btn.hidden=true;active.prepend(btn);
const dialog=document.createElement('dialog');dialog.id='verbHelpDialog';dialog.innerHTML='<div class="verb-help-head"><h2 id="verbHelpTitle"></h2><button id="verbHelpClose" type="button" aria-label="Close">×</button></div><div id="helpPageBody"></div><button id="verbHelpDone" type="button"></button>';document.body.append(dialog);
const title=dialog.querySelector('#verbHelpTitle'),body=dialog.querySelector('#helpPageBody'),done=dialog.querySelector('#verbHelpDone');
let category=null;
const texts={nl:{help:'Hulp',close:'Terug naar oefening',selection:'Woordselectie in deze vraag',pronoun:'Persoonsvorm'},en:{help:'Help',close:'Back to exercise',selection:'Word selection in this question',pronoun:'Subject pronoun'},es:{help:'Ayuda',close:'Volver al ejercicio',selection:'Selección de palabras de esta pregunta',pronoun:'Pronombre personal'}};
function lang(){const v=document.getElementById('uiLanguageChoice')?.value||localStorage.getItem('uiLanguage')||document.documentElement.lang||'nl';return ['nl','en','es'].includes(v)?v:'nl';}
function update(){btn.hidden=!category||active.hidden;const l=lang();btn.title=texts[l].help;btn.setAttribute('aria-label',texts[l].help);if(btn.hidden&&dialog.open)dialog.close();}
function node(tag,text){const e=document.createElement(tag);e.textContent=text;return e;}
function render(){const l=lang(),t=texts[l],page=pages[category];if(!page)return;title.textContent=t.help+' · '+page.labels[l];done.textContent=t.close;body.replaceChildren();body.append(node('p',t.selection+': '+page.labels[l]));if(page.forms){body.append(node('p',page.intro[l]));const wrap=node('div','');wrap.className='verb-help-scroll';const table=document.createElement('table');const caption=node('caption',page.labels[l]);table.append(caption);const tr=document.createElement('tr');tr.append(node('th',t.pronoun));Object.keys(page.forms).forEach(k=>tr.append(node('th',k)));const head=document.createElement('thead');head.append(tr);table.append(head);const tbody=document.createElement('tbody');page.pronouns.forEach((pronoun,i)=>{const row=document.createElement('tr');row.append(node('th',pronoun));Object.values(page.forms).forEach(forms=>row.append(node('td',forms[i])));tbody.append(row);});table.append(tbody);wrap.append(table);body.append(wrap,node('p',page.note[l]));}else body.append(node('p',page.placeholder[l]));}
btn.addEventListener('click',()=>{render();dialog.showModal();});const close=()=>dialog.close();dialog.querySelector('#verbHelpClose').addEventListener('click',close);done.addEventListener('click',close);dialog.addEventListener('click',e=>{if(e.target===dialog)close();});
window.addEventListener('spanishQuestionChanged',e=>{category=pages[e.detail?.category]?e.detail.category:null;update();if(dialog.open)render();});
window.addEventListener('spanishQuestionStopped',()=>{category=null;update();});
document.getElementById('uiLanguageChoice')?.addEventListener('change',()=>{update();if(dialog.open)render();});
new MutationObserver(update).observe(active,{attributes:true,attributeFilter:['hidden']});update();
})();