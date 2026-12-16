(()=>{
'use strict';
const start=document.getElementById('start'),active=document.getElementById('activeExercise');
if(!start||!active)return;
const button=document.createElement('button');button.id='verbHelpOpen';button.type='button';button.textContent='?';button.title='Ayuda: verbos regulares';button.setAttribute('aria-label','Ayuda sobre la conjugación de verbos regulares');button.hidden=true;
active.insertBefore(button,active.firstChild);
const dialog=document.createElement('dialog');dialog.id='verbHelpDialog';dialog.setAttribute('aria-labelledby','verbHelpTitle');
dialog.innerHTML=`<div class="verb-help-head"><h2 id="verbHelpTitle">¿Cómo se conjugan los verbos regulares?</h2><button type="button" id="verbHelpClose" aria-label="Cerrar ayuda">×</button></div>
<p>En español, los verbos regulares terminan en <strong>-ar</strong>, <strong>-er</strong> o <strong>-ir</strong>. Para conjugarlos en <strong>presente de indicativo</strong>, quitamos la terminación del infinitivo y añadimos la terminación correspondiente a la persona.</p>
<div class="verb-help-scroll"><table><caption>Presente de indicativo: tres modelos</caption><thead><tr><th scope="col">Pronombre personal</th><th scope="col">hablar (-ar)</th><th scope="col">comer (-er)</th><th scope="col">vivir (-ir)</th></tr></thead><tbody>
<tr><th scope="row">yo</th><td>habl<strong>o</strong></td><td>com<strong>o</strong></td><td>viv<strong>o</strong></td></tr>
<tr><th scope="row">tú</th><td>habl<strong>as</strong></td><td>com<strong>es</strong></td><td>viv<strong>es</strong></td></tr>
<tr><th scope="row">él / ella / usted</th><td>habl<strong>a</strong></td><td>com<strong>e</strong></td><td>viv<strong>e</strong></td></tr>
<tr><th scope="row">nosotros / nosotras</th><td>habl<strong>amos</strong></td><td>com<strong>emos</strong></td><td>viv<strong>imos</strong></td></tr>
<tr><th scope="row">vosotros / vosotras</th><td>habl<strong>áis</strong></td><td>com<strong>éis</strong></td><td>viv<strong>ís</strong></td></tr>
<tr><th scope="row">ellos / ellas / ustedes</th><td>habl<strong>an</strong></td><td>com<strong>en</strong></td><td>viv<strong>en</strong></td></tr></tbody></table></div>
<h3>Ejemplos</h3><ul><li><strong>Yo hablo</strong> español.</li><li><strong>Tú comes</strong> una manzana.</li><li><strong>Nosotros vivimos</strong> en los Países Bajos.</li></ul>
<p><strong>Recuerda:</strong> el pronombre personal puede omitirse: «Hablo español» significa «Yo hablo español». «Usted» y «ustedes» usan las terminaciones de tercera persona. Esta tabla muestra los verbos <em>regulares</em> en presente, no los verbos irregulares ni otros tiempos.</p><button type="button" id="verbHelpDone">Volver al ejercicio</button>`;
document.body.append(dialog);
const close=()=>dialog.close();dialog.querySelector('#verbHelpClose').addEventListener('click',close);dialog.querySelector('#verbHelpDone').addEventListener('click',close);dialog.addEventListener('click',e=>{if(e.target===dialog)close();});
button.addEventListener('click',()=>dialog.showModal());
let regularStarted=false;
start.addEventListener('click',()=>{regularStarted=true;queueMicrotask(update);});
for(const id of ['dailyChallenge','practiceMistakes','stop','dailyHeaderBack']){const el=document.getElementById(id);if(el)el.addEventListener('click',()=>{regularStarted=false;update();});}
function update(){button.hidden=!(regularStarted&&!active.hidden&&!document.getElementById('practice').hidden);if(button.hidden&&dialog.open)dialog.close();}
new MutationObserver(update).observe(active,{attributes:true,attributeFilter:['hidden','style','class']});
new MutationObserver(update).observe(document.getElementById('practice'),{attributes:true,attributeFilter:['hidden','style','class']});
update();
})();
