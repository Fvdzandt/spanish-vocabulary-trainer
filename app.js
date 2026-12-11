'use strict';
const CLIENT_ID='545697190025-20smfjvjvge9ccifi7t9na7ieq1n10kn.apps.googleusercontent.com';
const CATS=['Woorden','Werkwoorden','Onregelmatige werkwoorden','Vervoegingen regelmatig','Vervoegingen onregelmatig'];
const PREVIOUS='frank_vocab_categories_v4'; const SHEET_ID='10X0Gpykod4E8mGQT6sm5VWOETZ1ByA-1Tum0iMX80lE'; let userEmail='', KEY='';
const $=id=>document.getElementById(id);
const example=[['huis','casa'],['hond','perro'],['boek','libro'],['water','agua']];
const empty=()=>Object.fromEntries(CATS.map(c=>[c,[]]));
function normalize(w){return {nl:String(w.nl||''),es:String(w.es||''),good:Number(w.good)||0,bad:Number(w.bad)||0,streak:Number(w.streak)||0,due:String(w.due||'')};}
let state={byCat:empty(),pending:[],selected:['Woorden']};
function loadUser(email){userEmail=email.toLowerCase();KEY='frank_vocab_user_v5_'+userEmail;let stored;try{stored=JSON.parse(localStorage.getItem(KEY));}catch(_){}state=stored&&stored.byCat?stored:{byCat:empty(),pending:[],selected:['Woorden']};for(const c of CATS)state.byCat[c]=(state.byCat[c]||[]).map(normalize);state.pending=state.pending||[];state.selected=(state.selected||['Woorden']).filter(c=>CATS.includes(c));if(!state.selected.length)state.selected=['Woorden'];$('account').textContent='Ingelogd: '+userEmail;$('adminOpen').hidden=!isAdmin();for(let box of $('tabs').querySelectorAll('input'))box.checked=state.selected.includes(box.value);stop();stats();}
let token=null,session=null,current=null,last=null,answered=false,nextTimer=null,lastAnswer='',syncBusy=false,needsSync=false;
function save(){if(!KEY)return;try{localStorage.setItem(KEY,JSON.stringify(state));}catch(_){status('Lokale opslag mislukt.');}}
function status(s){$('status').textContent=s;}
function key(w){return w.nl.trim().toLocaleLowerCase()+'|'+w.es.trim().toLocaleLowerCase();}
function level(w){return w.good+w.bad===0?'new':w.streak>=5?'mastered':'practice';}
function datePlus(n){let d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function apply(w,ok){w[ok?'good':'bad']++;w.streak=ok?w.streak+1:0;w.due=datePlus(ok?[0,1,1,2,4,7,14,30][Math.min(w.streak,7)]:0);}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function allSelected(){return state.selected.flatMap(cat=>state.byCat[cat].map(w=>({cat,w})));}
function stats(){let n={new:0,practice:0,mastered:0};allSelected().forEach(({w})=>n[level(w)]++);$('stats').replaceChildren();for(const [text,v] of [['🔴 Nieuw',n.new],['🟠 Oefenen',n.practice],['🟢 Beheerst',n.mastered]]){let x=document.createElement('span');x.textContent=text+': '+v;$('stats').append(x);}}
function speak(text){if(!('speechSynthesis'in window)){status('Uitspraak wordt niet ondersteund door deze browser.');return;}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text.replace(/^\s*(yo|tú|él\/ella|nosotros|vosotros|ellos\/ellas)\s+/i,(m)=>m.replaceAll('/',' ')));u.lang='es-ES';u.rate=.85;let voices=speechSynthesis.getVoices();let voice=voices.find(v=>v.lang.toLowerCase()==='es-es')||voices.find(v=>v.lang.toLowerCase().startsWith('es'));if(voice)u.voice=voice;speechSynthesis.speak(u);}
function stop(){const hadSession=!!session;if(nextTimer)clearTimeout(nextTimer);nextTimer=null;session=null;current=null;answered=false;$('choices').replaceChildren();$('question').textContent='';$('progress').textContent='Kies je categorieën en start een sessie.';if(hadSession)queueSync();}
function eligible(){const filter=$('filter').value;return allSelected().filter(({w})=>filter==='all'||filter==='due'&&(!w.due||w.due<=datePlus(0))||level(w)===filter);}
function pick(){let pool=eligible();if(!pool.length)return null;let noRepeat=pool.filter(x=>x.w!==last);if(noRepeat.length)pool=noRepeat;let weights=pool.map(({w})=>1+(level(w)==='new'?3:level(w)==='practice'?2:0)+Math.min(5,w.bad)+(!w.due||w.due<=datePlus(0)?3:0));let r=Math.random()*weights.reduce((a,b)=>a+b,0),i=0;while(i<weights.length-1&&r>=weights[i])r-=weights[i++];return pool[i];}
function nextQuestion(){if(!session)return;if(session.done>=session.limit&&session.limit>0){finish();return;}answered=false;$('feedback').textContent='';$('choices').replaceChildren();let chosen=pick();if(!chosen){finish();return;}current=chosen;last=chosen.w;$('question').textContent=chosen.w.nl+' ('+chosen.cat+')';$('progress').textContent='Vraag '+(session.done+1)+(session.limit?' van '+session.limit:'')+' • '+session.correct+' goed, '+session.wrong+' fout';let other=[];for(let x of shuffle(allSelected().filter(x=>x.w!==chosen.w))){if(x.w.es.toLocaleLowerCase()!==chosen.w.es.toLocaleLowerCase()&&!other.some(y=>y.w.es.toLocaleLowerCase()===x.w.es.toLocaleLowerCase()))other.push(x);if(other.length===3)break;}if(other.length<3){status('Minimaal vier verschillende Spaanse antwoorden nodig.');stop();return;}for(let x of shuffle([chosen,...other])){let b=document.createElement('button');b.textContent=x.w.es;b.onclick=()=>answer(x===chosen,b);$('choices').append(b);}}
function answer(ok,button){if(answered||!current||!session)return;answered=true;apply(current.w,ok);state.pending.push({type:'answer',cat:current.cat,nl:current.w.nl,es:current.w.es,ok});session.done++;session[ok?'correct':'wrong']++;lastAnswer=current.w.es;save();$('feedback').textContent=ok?'✅ Goed!':'❌ Correct: '+lastAnswer;for(let b of $('choices').children){b.disabled=true;if(b.textContent===lastAnswer)b.classList.add('ok');}if(!ok)button.classList.add('bad');stats();if($('speak').checked)speak(lastAnswer);nextTimer=setTimeout(()=>{nextTimer=null;nextQuestion();},1500);}
function finish(){let s=session;stop();$('question').textContent='Sessie afgerond!';$('progress').textContent=s.done+' vragen • '+s.correct+' goed • '+s.wrong+' fout';$('feedback').textContent='Resultaten lokaal opgeslagen. Automatische synchronisatie wordt gestart.';}
function start(){if(!userEmail){status('Log eerst in met Google.');return;}if(nextTimer)clearTimeout(nextTimer);let words=allSelected();if(new Set(words.map(x=>x.w.es.toLocaleLowerCase())).size<4){status('Selecteer categorieën met samen minstens vier verschillende Spaanse antwoorden.');return;}if(!eligible().length){status('Geen woorden in het gekozen leerniveau.');return;}session={done:0,correct:0,wrong:0,limit:Number($('limit').value)||0};nextQuestion();}
function init(){for(let c of CATS){let label=document.createElement('label'),cb=document.createElement('input');cb.type='checkbox';cb.value=c;cb.checked=state.selected.includes(c);cb.onchange=()=>{let checked=[...$('tabs').querySelectorAll('input:checked')].map(x=>x.value);if(!checked.length){cb.checked=true;status('Kies minimaal één categorie.');return;}state.selected=checked;save();stop();stats();};label.append(cb,document.createTextNode(c));$('tabs').append(label);let option=document.createElement('option');option.value=c;option.textContent=c;if($('category'))$('category').append(option);}stats();}
async function api(url,options={}){if(!token)throw Error('Log eerst in met Google.');let r=await fetch(url,{...options,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json',...(options.headers||{})}});if(!r.ok)throw Error('Google API '+r.status+': '+(await r.text()).slice(0,160));return r.json();}
const root='https://sheets.googleapis.com/v4/spreadsheets/'+SHEET_ID;
const quote=s=>"'"+s.replaceAll("'","''")+"'";
const urlRange=r=>root+'/values/'+encodeURIComponent(r);
async function api(url,options={}){if(!token)throw Error('Log eerst in met Google.');let r=await fetch(url,{...options,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json',...(options.headers||{})}});if(!r.ok)throw Error('Google API '+r.status+': '+(await r.text()).slice(0,150));return r.json();}
function userTab(){return 'Statistieken_'+userEmail.toLowerCase().replace(/[^a-z0-9]/g,'_').slice(0,75);}
async function ensureUserTab(){let m=await api(root+'?fields=sheets(properties(title))');let names=new Set(m.sheets.map(x=>x.properties.title));if(!names.has(userTab()))await api(root+':batchUpdate',{method:'POST',body:JSON.stringify({requests:[{addSheet:{properties:{title:userTab()}}}]})});}
async function sync(){if(syncBusy){needsSync=true;return;}if(!userEmail){status('Log eerst in.');return;}if(!navigator.onLine){status('Offline: je resultaten blijven lokaal.');return;}if(session){needsSync=true;return;}syncBusy=true;try{status('Automatisch synchroniseren...');await ensureUserTab();let fresh={};for(let cat of CATS){let r=await api(urlRange(quote(cat)+'!A2:B'));fresh[cat]=(r.values||[]).filter(row=>row[0]&&row[1]).map(row=>normalize({nl:row[0],es:row[1]}));}
let r=await api(urlRange(quote(userTab())+'!A2:G'));let saved=new Map((r.values||[]).filter(x=>x[0]&&x[1]&&x[2]).map(x=>[x[0]+'|'+key({nl:x[1],es:x[2]}),normalize({nl:x[1],es:x[2],good:x[3],bad:x[4],streak:x[5],due:x[6]})]));
for(let cat of CATS)for(let w of fresh[cat]){let x=saved.get(cat+'|'+key(w));if(x){w.good=x.good;w.bad=x.bad;w.streak=x.streak;w.due=x.due;}}
for(let op of state.pending){let w=fresh[op.cat]?.find(w=>key(w)===key(op));if(w&&op.type==='answer')apply(w,op.ok);}
let rows=[];for(let cat of CATS)for(let w of fresh[cat])rows.push([cat,w.nl,w.es,w.good,w.bad,w.streak,w.due]);
// All rows are rewritten only to the signed-in user's own statistics tab.
await api(urlRange(quote(userTab())+'!A1:G')+':clear',{method:'POST',body:'{}'});
await api(urlRange(quote(userTab())+'!A1:G'+(rows.length+1))+'?valueInputOption=RAW',{method:'PUT',body:JSON.stringify({values:[['Categorie','Nederlands','Spaans','Goed','Fout','Reeks','Volgende herhaling'],...rows]})});
state.byCat=fresh;state.pending=[];save();stats();status('Automatisch gesynchroniseerd om '+new Date().toLocaleTimeString('nl-NL'));}catch(e){status('Synchronisatie mislukt: '+e.message+'. Lokale resultaten blijven bewaard; probeer later opnieuw.');}finally{syncBusy=false;if(needsSync&&!session){needsSync=false;setTimeout(()=>sync(),1500);}}}
async function resetStats(){if(!userEmail||!token){status('Log eerst in.');return;}if(session){status('Stop eerst je sessie.');return;}if(state.pending.length){status('Synchroniseer eerst je antwoorden voordat je reset.');return;}if(!confirm('Alleen jouw persoonlijke scores resetten? De gedeelde woordenlijst blijft behouden.'))return;try{await ensureUserTab();await api(urlRange(quote(userTab())+'!D2:G')+':clear',{method:'POST',body:'{}'});for(let cat of CATS)state.byCat[cat].forEach(w=>{w.good=0;w.bad=0;w.streak=0;w.due='';});save();stats();status('Jouw persoonlijke statistieken zijn gereset.');}catch(e){status('Reset mislukt: '+e.message);}}
function queueSync(){if(!userEmail||!token||!navigator.onLine)return;if(session){needsSync=true;return;}sync();}
function login(){if(!window.google?.accounts?.oauth2){status('Google login nog niet geladen.');return;}google.accounts.oauth2.initTokenClient({client_id:CLIENT_ID,scope:'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/userinfo.email',callback:async r=>{if(r.error){status('Login mislukt: '+r.error);return;}token=r.access_token;try{let response=await fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+token}});if(!response.ok)throw Error('Accountgegevens niet beschikbaar');let profile=await response.json();if(!profile.email)throw Error('Geen e-mailadres ontvangen');loadUser(profile.email);await sync();await heartbeat();}catch(e){status('Inloggen of synchroniseren mislukt: '+e.message);}}}).requestAccessToken();}

function showPersonalStats(){
  const box=$('statsBreakdown');box.replaceChildren();
  $('statsAccount').textContent=userEmail?'Account: '+userEmail:'Nog niet ingelogd. Log in om je eigen resultaten te bekijken.';
  if(!userEmail){$('statsSummary').textContent='Geen persoonlijk profiel geladen.';return;}
  let totals={words:0,good:0,bad:0,new:0,practice:0,mastered:0};
  for(const cat of CATS){
    let data=state.byCat[cat]||[],good=0,bad=0,lv={new:0,practice:0,mastered:0};
    for(const w of data){good+=w.good;bad+=w.bad;lv[level(w)]++;}
    totals.words+=data.length;totals.good+=good;totals.bad+=bad;
    for(const k of Object.keys(lv))totals[k]+=lv[k];
    const row=document.createElement('div');row.className='statrow';
    const heading=document.createElement('strong');heading.textContent=cat;
    const info=document.createElement('small');const attempts=good+bad;
    info.textContent=data.length+' woorden · '+good+' goed · '+bad+' fout · '+(attempts?Math.round(100*good/attempts)+'% goed':'nog niet geoefend')+' · 🔴 '+lv.new+' 🟠 '+lv.practice+' 🟢 '+lv.mastered;
    row.append(heading,info);box.append(row);
  }
  const n=totals.good+totals.bad;
  $('statsSummary').textContent='Totaal: '+totals.words+' woorden · '+n+' antwoorden · '+totals.good+' goed · '+totals.bad+' fout · '+(n?Math.round(100*totals.good/n)+'% goed':'nog niet geoefend')+' · 🔴 Nieuw '+totals.new+' · 🟠 Oefenen '+totals.practice+' · 🟢 Beheerst '+totals.mastered;
}
$('login').onclick=login;$('showStats').addEventListener('click',()=>{try{showPersonalStats();const dialog=$('statsDialog');if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}catch(e){status('Statistieken kunnen niet worden geladen: '+e.message);}});$('sync').onclick=()=>token?sync():login();$('start').onclick=start;$('resetStats').onclick=resetStats;$('stop').onclick=stop;$('pronounce').onclick=()=>{if(lastAnswer)speak(lastAnswer);else status('Beantwoord eerst een vraag.');};$('filter').onchange=()=>{stop();stats();};window.addEventListener('online',queueSync);document.addEventListener('visibilitychange',()=>{if(!document.hidden)queueSync();});setInterval(()=>{if(userEmail&&token&&!session)queueSync();},60000);
// Lightweight presence: each participant writes only to their own stats tab.
// Timestamp is considered recent for three minutes; no background tracking.
const PRESENCE_MS=3*60*1000;
const ADMIN_EMAIL='frank.van.der.zandt@gmail.com';
const isAdmin=()=>userEmail.toLowerCase()===ADMIN_EMAIL;
let presenceBusy=false;
async function heartbeat(){
 if(!userEmail||!token||!navigator.onLine||document.hidden||presenceBusy)return;
 presenceBusy=true;
 try{
   await ensureUserTab();
   const r=quote(userTab())+'!I1:J2';
   await api(urlRange(r)+'?valueInputOption=RAW',{method:'PUT',body:JSON.stringify({values:[['Account','Laatst actief (UTC)'],[userEmail,new Date().toISOString()]]})});
 }catch(e){console.warn('Presence update:',e.message);}finally{presenceBusy=false;}
}
async function showAdminDashboard(){
 if(!isAdmin()){status('Geen beheerdersrechten voor dit account.');return;}
 const activeBox=$('presenceList'),registeredBox=$('registeredList');activeBox.replaceChildren();registeredBox.replaceChildren();
 $('presenceStatus').textContent='Actieve gebruikers laden...';$('registeredStatus').textContent='Gebruikers laden...';
 try{
  const meta=await api(root+'?fields=sheets(properties(title))');
  const tabs=meta.sheets.map(x=>x.properties.title).filter(x=>x.startsWith('Statistieken_'));
  if(!tabs.length){$('presenceStatus').textContent='Niemand recent actief.';$('registeredStatus').textContent='Nog geen gebruikers met een statistiekentabblad.';return;}
  const params=tabs.map(t=>'ranges='+encodeURIComponent(quote(t)+'!I2:J2')).join('&');
  const result=await api(root+'/values:batchGet?'+params);
  const now=Date.now(),active=[],users=[];
  for(let i=0;i<tabs.length;i++){
   const row=result.valueRanges?.[i]?.values?.[0];
   const fallback=tabs[i].slice('Statistieken_'.length).replaceAll('_',' ')+' (account uit tabbladnaam)';
   const email=row?.[0]||fallback;
   const time=row?.[1]?Date.parse(row[1]):NaN;
   users.push({email,time});
   if(Number.isFinite(time)&&time<=now+30000&&now-time<=PRESENCE_MS)active.push({email,time});
  }
  active.sort((a,b)=>b.time-a.time);
  $('presenceStatus').textContent=active.length+' recent actief in de afgelopen 3 minuten.';
  if(!active.length)activeBox.textContent='Geen recent actieve gebruikers.';
  for(const a of active){const row=document.createElement('p');row.textContent='🟢 '+a.email+' · '+new Date(a.time).toLocaleTimeString('nl-NL');activeBox.append(row);}
  $('registeredStatus').textContent=users.length+' gebruikersprofielen gevonden (niet noodzakelijk alle gebruikers met toegang).';
  users.sort((a,b)=>a.email.localeCompare(b.email));
  for(const u of users){const row=document.createElement('p');row.textContent='👤 '+u.email+(Number.isFinite(u.time)?' · laatst gezien '+new Date(u.time).toLocaleString('nl-NL'):' · geen activiteitsgegevens');registeredBox.append(row);}
 }catch(e){$('presenceStatus').textContent='Laden mislukt: '+e.message;$('registeredStatus').textContent='Controleer je toegang tot Google Sheets.';}
}
$('adminOpen').addEventListener('click',()=>{if(!isAdmin())return;$('adminDialog').showModal();showAdminDashboard();});
$('adminRefresh').addEventListener('click',showAdminDashboard);
$('adminClose').addEventListener('click',()=>$('adminDialog').close());
window.addEventListener('online',()=>setTimeout(heartbeat,1000));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)heartbeat();});
setInterval(heartbeat,60000);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});init();status('Log in om de gedeelde woordenlijst en je persoonlijke statistieken te laden.');


