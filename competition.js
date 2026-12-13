import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,collection,getDocs,runTransaction,query,where} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import {firebaseConfig} from './firebase-config.js';
const $=id=>document.getElementById(id),app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);let user=null,game=null,gameId='',index=0,good=0,answered=false,username='';
const msg=t=>$('status').textContent=t;
$('login').onclick=()=>signInWithPopup(auth,new GoogleAuthProvider()).catch(e=>msg(e.message));
const cleanName=v=>String(v||'').trim().toLowerCase();
async function loadUsername(){
 if(!user)return;
 try{const snap=await getDoc(doc(db,'users',user.uid));username=snap.data()?.username||'';
 $('account').textContent=username?('Welkom, '+username+'!'):'Nog geen gebruikersnaam ingesteld';
 
 }catch(e){msg('Gebruikersnaam ophalen mislukt: '+e.message)}
}
onAuthStateChanged(auth,async u=>{user=u;$('login').hidden=!!u;
 $('account').textContent=u?'Gebruikersnaam laden...':'Niet ingelogd';
 $('allScoresSection').hidden=!(u&&u.email?.toLowerCase()==='frank.van.der.zandt@gmail.com');$('myChallenges').hidden=!u;$('setup').hidden=!u;$('join').hidden=!u;
 if(u){await loadUsername();void loadMyChallenges();}else{username='';$('myChallengesList').replaceChildren();}
});
const norm=s=>String(s||'').trim().toLowerCase();
const shuffle=a=>a.map(x=>({x,k:Math.random()})).sort((a,b)=>a.k-b.k).map(x=>x.x);
$('create').onclick=async()=>{if(!user)return;try{
 const emails=[...new Set($('invitees').value.split(',').map(norm).filter(x=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)))];if(!emails.length)throw Error('Vul minimaal één geldig e-mailadres in.');if(emails.length>10)throw Error('Maximaal tien deelnemers.');
 const ids=(await getDocs(collection(db,'vocabulary'))).docs.map(x=>({id:x.id,...x.data()})).filter(w=>w.nl&&w.es);
 if(ids.length<50)throw Error('Er zijn te weinig woorden beschikbaar.');
 const count=Number($('count').value),chosen=shuffle(ids).slice(0,count),questions=chosen.map(w=>{const others=shuffle(ids.filter(x=>x.cat===w.cat&&norm(x.es)!==norm(w.es))).slice(0,3);return {q:w.nl,options:shuffle([w.es,...others.map(x=>x.es)]),correct:w.es};});
 const ref=doc(collection(db,'competitions'));gameId=ref.id;const expires=Date.now()+48*3600*1000;
 await setDoc(ref,{title:$('title').value.trim().slice(0,60)||'Spaanse uitdaging',ownerUid:user.uid,ownerEmail:norm(user.email),emails:[norm(user.email),...emails],createdAt:Date.now(),expires,questions});
 $('code').value=gameId;msg('Uitdaging aangemaakt. Deel de code via Kopieer uitnodiging.');await openGame();
 }catch(e){msg('Aanmaken mislukt: '+e.message)}};
async function openGame(){if(!user)return;try{const id=$('code').value.trim();if(!/^[A-Za-z0-9]{10,30}$/.test(id))throw Error('Ongeldige wedstrijdcode.');const snap=await getDoc(doc(db,'competitions',id));if(!snap.exists())throw Error('Wedstrijd niet gevonden of geen toegang.');game=snap.data();gameId=id;const finished=Date.now()>game.expires;
 $('details').textContent=game.title+' · '+game.questions.length+' vragen · '+(finished?'gesloten':'open tot '+new Date(game.expires).toLocaleString('nl-NL'));
 const results=await getDocs(collection(db,'competitions',id,'results'));const entries=results.docs.map(x=>x.data()).sort((a,b)=>b.good-a.good||a.completedAt-b.completedAt);
 $('rank').replaceChildren();$('rank').hidden=true;$('showRanking').hidden=false;$('showRanking').textContent='🏆 Bekijk ranglijst';const heading=document.createElement('h3');heading.textContent='Ranglijst';$('rank').append(heading);if(!entries.length){const empty=document.createElement('p');empty.textContent='Er zijn nog geen resultaten voor deze uitdaging.';$('rank').append(empty);}entries.forEach((r,i)=>{const line=document.createElement('p');line.textContent=(i+1)+'. '+(r.username||'Deelnemer')+' · '+r.good+'/'+game.questions.length+' goed';$('rank').append(line)});
 $('play').hidden=finished||results.docs.some(x=>x.id===user.uid);$('copy').hidden=false;$('shareWhatsapp').hidden=false;msg('Uitdaging geladen.');}catch(e){msg('Openen mislukt: '+e.message)}}
$('load').onclick=openGame;
$('showRanking').onclick=()=>{if(!game||!gameId){msg('Open eerst een uitdaging met de wedstrijdcode.');return;}const el=$('rank');el.hidden=!el.hidden;$('showRanking').textContent=el.hidden?'🏆 Bekijk ranglijst':'🏆 Verberg ranglijst';};
const invitationText=()=> 'Doe mee aan mijn Spaanse uitdaging! Open '+new URL('competition.html',location.href).href+' en vul wedstrijdcode '+gameId+' in. Log in met het uitgenodigde Google-account.';
$('shareWhatsapp').onclick=()=>{if(!gameId){msg('Maak of open eerst een uitdaging.');return;}window.open('https://wa.me/?text='+encodeURIComponent(invitationText()),'_blank','noopener,noreferrer');};
$('copy').onclick=async()=>{const text=invitationText();try{await navigator.clipboard.writeText(text);msg('Uitnodiging gekopieerd.')}catch(_){msg(text)}};
$('play').onclick=()=>{index=0;good=0;$('quiz').hidden=false;$('play').hidden=true;show();$('quiz').scrollIntoView({behavior:'smooth',block:'start'});};
function show(){const q=game.questions[index];answered=false;$('next').hidden=true;$('feedback').textContent='';$('progress').textContent='Vraag '+(index+1)+' van '+game.questions.length;$('question').textContent=q.q;$('answers').replaceChildren();q.options.forEach(opt=>{const b=document.createElement('button');b.textContent=opt;b.onclick=()=>{if(answered)return;answered=true;const ok=opt===q.correct;if(ok)good++;$('feedback').textContent=ok?'Goed!':'Niet goed. Correct: '+q.correct;for(const x of $('answers').children)x.disabled=true;$('next').hidden=false};$('answers').append(b)})}
$('next').onclick=async()=>{index++;if(index<game.questions.length){show();return;}$('next').disabled=true;try{await setDoc(doc(db,'competitions',gameId,'results',user.uid),{uid:user.uid,email:norm(user.email),username:username||'Deelnemer',good,total:game.questions.length,completedAt:Date.now()});$('quiz').hidden=true;msg('Klaar! Je score: '+good+'/'+game.questions.length);await openGame();void loadMyChallenges();}catch(e){index--;msg('Opslaan mislukt: '+e.message)}finally{$('next').disabled=false}};

// Admin-only overzicht; Firestore rules must independently enforce owner access.
$('loadAllScores').addEventListener('click',async()=>{
 const box=$('allScoresList'),status=$('allScoresStatus'),button=$('loadAllScores');
 box.replaceChildren();
 if(!user||user.email?.toLowerCase()!=='frank.van.der.zandt@gmail.com'){status.textContent='Alleen beschikbaar voor de beheerder.';return;}
 button.disabled=true;status.textContent='Resultaten ophalen...';
 try{
  const games=await getDocs(collection(db,'competitions'));
  const items=games.docs.sort((a,b)=>(b.data().createdAt||0)-(a.data().createdAt||0));
  if(!items.length){status.textContent='Er zijn nog geen uitdagingen.';return;}
  let total=0;
  for(const item of items){
   const data=item.data(),results=await getDocs(collection(db,'competitions',item.id,'results'));
   total+=results.size;
   const details=document.createElement('details');details.style.margin='12px 0';
   const summary=document.createElement('summary');summary.textContent=(data.title||'Uitdaging')+' · '+results.size+' resultaten · '+item.id;details.append(summary);
   const ordered=results.docs.map(x=>x.data()).sort((a,b)=>(b.good||0)-(a.good||0));
   if(!ordered.length){const empty=document.createElement('p');empty.textContent='Nog geen resultaten.';details.append(empty);}
   ordered.forEach((r,i)=>{const line=document.createElement('p');line.textContent=(i+1)+'. '+(r.username||'Deelnemer')+' · '+r.good+'/'+(r.total||data.questions?.length||'?')+' goed';details.append(line);});
   box.append(details);
  }
  status.textContent=items.length+' uitdagingen, '+total+' resultaten.';
 }catch(e){status.textContent='Ophalen mislukt: '+e.message;}
 finally{button.disabled=false;}
});


async function loadMyChallenges(){
 const current=user,button=$('refreshMyChallenges'),box=$('myChallengesList'),status=$('myChallengesStatus');
 if(!current)return;
 button.disabled=true;box.replaceChildren();status.textContent='Uitdagingen ophalen...';
 try{
  // Firestore Rules require an array-contains query, not an unrestricted list.
  const games=await getDocs(query(collection(db,'competitions'),where('emails','array-contains',norm(current.email))));
  if(user?.uid!==current.uid)return;
  const items=games.docs.sort((a,b)=>(b.data().createdAt||0)-(a.data().createdAt||0));
  if(!items.length){status.textContent='Je hebt nog geen uitdagingen gemaakt of ontvangen.';return;}
  let count=0;
  for(const item of items){
   const data=item.data(),rows=await getDocs(collection(db,'competitions',item.id,'results'));
   if(user?.uid!==current.uid)return;
   const mine=rows.docs.some(x=>x.id===current.uid),owner=data.ownerUid===current.uid;
   const ownerDone=rows.docs.some(x=>x.id===data.ownerUid),expired=Date.now()>data.expires;
   const total=Array.isArray(data.emails)?data.emails.length:0;
   const done=rows.size;
   let state;
   if(expired)state='Gesloten'+(mine?' · Jij hebt gespeeld':' · Niet gespeeld');
   else if(done>=total&&total>0)state='Klaar · Alle deelnemers hebben gespeeld';
   else if(!mine)state='Open voor mij · Jij kunt nog spelen';
   else if(owner&&!ownerDone)state='Open voor uitdager';
   else state='Door jou afgerond · Wacht op '+(total-done)+' deelnemer(s)';
   const card=document.createElement('div');card.className='challenge-row';
   const title=document.createElement('strong');title.textContent=data.title||'Spaanse uitdaging';card.append(title);
   const meta=document.createElement('p');meta.textContent=(owner?'Door jou gemaakt':'Uitgenodigd')+' · '+(data.questions?.length||0)+' vragen · '+done+'/'+total+' gespeeld';card.append(meta);
   const badge=document.createElement('p');badge.className='challenge-state';badge.textContent=state;card.append(badge);
   const until=document.createElement('small');until.textContent='Sluit: '+new Date(data.expires).toLocaleString('nl-NL');card.append(until);
   const open=document.createElement('button');open.type='button';open.textContent='Open uitdaging';
   open.addEventListener('click',()=>{$('code').value=item.id;void openGame();$('join').scrollIntoView({behavior:'smooth',block:'start'});});
   card.append(document.createElement('br'),open);box.append(card);count++;
  }
  status.textContent=count+' uitdagingen gevonden.';
 }catch(e){status.textContent='Ophalen mislukt: '+e.message+' Controleer de Firestore-listregels.';}
 finally{button.disabled=false;}
}
$('refreshMyChallenges').addEventListener('click',loadMyChallenges);
