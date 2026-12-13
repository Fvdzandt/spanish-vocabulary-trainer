import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,collection,getDocs,runTransaction} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import {firebaseConfig} from './firebase-config.js';
const $=id=>document.getElementById(id),app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);let user=null,game=null,gameId='',index=0,good=0,answered=false,username='';
const msg=t=>$('status').textContent=t;
$('login').onclick=()=>signInWithPopup(auth,new GoogleAuthProvider()).catch(e=>msg(e.message));
const cleanName=v=>String(v||'').trim().toLowerCase();
async function loadUsername(){
 if(!user)return;
 try{const snap=await getDoc(doc(db,'users',user.uid));username=snap.data()?.username||'';
 $('username').value=username;$('account').textContent=username?('Welkom, '+username+'!'):'Nog geen gebruikersnaam ingesteld';
 $('nameInfo').textContent=username?'Je kunt je gebruikersnaam later wijzigen.':'Kies een unieke gebruikersnaam van 3 tot 20 tekens.';
 }catch(e){msg('Gebruikersnaam ophalen mislukt: '+e.message)}
}
$('saveName').onclick=async()=>{
 if(!user)return;
 const name=cleanName($('username').value);
 if(!/^[a-z0-9_]{3,20}$/.test(name)){msg('Gebruik 3-20 tekens: kleine letters, cijfers of _.');return;}
 if(name===username){msg('Deze gebruikersnaam is al ingesteld.');return;}
 $('saveName').disabled=true;
 try{const old=username;
 await runTransaction(db,async tx=>{
 const profile=doc(db,'users',user.uid),claim=doc(db,'usernames',name);
 const reads=await Promise.all([tx.get(profile),tx.get(claim),...(old?[tx.get(doc(db,'usernames',old))]:[])]);
 if(reads[1].exists()&&reads[1].data().uid!==user.uid)throw Error('Deze gebruikersnaam is al bezet.');
 tx.set(claim,{uid:user.uid});
 tx.update(profile,{username:name});
 if(old&&old!==name&&reads[2]?.exists()&&reads[2].data().uid===user.uid)tx.delete(doc(db,'usernames',old));
 });username=name;$('account').textContent='Welkom, '+name+'!';$('nameInfo').textContent='Gebruikersnaam opgeslagen.';msg('Gebruikersnaam bijgewerkt.');
 }catch(e){msg('Opslaan mislukt: '+e.message)}finally{$('saveName').disabled=false}
};
onAuthStateChanged(auth,async u=>{user=u;$('login').hidden=!!u;
 $('account').textContent=u?'Gebruikersnaam laden...':'Niet ingelogd';
 $('profile').hidden=!u;$('setup').hidden=!u;$('join').hidden=!u;
 if(u)await loadUsername();else username='';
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
 $('rank').replaceChildren();$('rank').hidden=true;$('showRanking').textContent='🏆 Bekijk ranglijst';const heading=document.createElement('h3');heading.textContent='Ranglijst';$('rank').append(heading);if(!entries.length){const empty=document.createElement('p');empty.textContent='Er zijn nog geen resultaten voor deze uitdaging.';$('rank').append(empty);}entries.forEach((r,i)=>{const line=document.createElement('p');line.textContent=(i+1)+'. '+(r.username||'Deelnemer')+' · '+r.good+'/'+game.questions.length+' goed';$('rank').append(line)});
 $('play').hidden=finished||results.docs.some(x=>x.id===user.uid);$('copy').hidden=false;$('shareWhatsapp').hidden=false;msg('Uitdaging geladen.');}catch(e){msg('Openen mislukt: '+e.message)}}
$('load').onclick=openGame;
$('showRanking').onclick=()=>{const el=$('rank');el.hidden=!el.hidden;$('showRanking').textContent=el.hidden?'🏆 Bekijk ranglijst':'🏆 Verberg ranglijst';};
const invitationText=()=> 'Doe mee aan mijn Spaanse uitdaging! Open '+new URL('competition.html',location.href).href+' en vul wedstrijdcode '+gameId+' in. Log in met het uitgenodigde Google-account.';
$('shareWhatsapp').onclick=()=>{if(!gameId){msg('Maak of open eerst een uitdaging.');return;}window.open('https://wa.me/?text='+encodeURIComponent(invitationText()),'_blank','noopener,noreferrer');};
$('copy').onclick=async()=>{const text=invitationText();try{await navigator.clipboard.writeText(text);msg('Uitnodiging gekopieerd.')}catch(_){msg(text)}};
$('play').onclick=()=>{index=0;good=0;$('quiz').hidden=false;$('play').hidden=true;show()};
function show(){const q=game.questions[index];answered=false;$('next').hidden=true;$('feedback').textContent='';$('progress').textContent='Vraag '+(index+1)+' van '+game.questions.length;$('question').textContent=q.q;$('answers').replaceChildren();q.options.forEach(opt=>{const b=document.createElement('button');b.textContent=opt;b.onclick=()=>{if(answered)return;answered=true;const ok=opt===q.correct;if(ok)good++;$('feedback').textContent=ok?'Goed!':'Niet goed. Correct: '+q.correct;for(const x of $('answers').children)x.disabled=true;$('next').hidden=false};$('answers').append(b)})}
$('next').onclick=async()=>{index++;if(index<game.questions.length){show();return;}$('next').disabled=true;try{await setDoc(doc(db,'competitions',gameId,'results',user.uid),{uid:user.uid,email:norm(user.email),username:username||'Deelnemer',good,total:game.questions.length,completedAt:Date.now()});$('quiz').hidden=true;msg('Klaar! Je score: '+good+'/'+game.questions.length);await openGame();}catch(e){index--;msg('Opslaan mislukt: '+e.message)}finally{$('next').disabled=false}};
