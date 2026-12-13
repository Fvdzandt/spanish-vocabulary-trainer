import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,collection,getDocs} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import {firebaseConfig} from './firebase-config.js';
const $=id=>document.getElementById(id),app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);let user=null,game=null,gameId='',index=0,good=0,answered=false;
const msg=t=>$('status').textContent=t;
$('login').onclick=()=>signInWithPopup(auth,new GoogleAuthProvider()).catch(e=>msg(e.message));
onAuthStateChanged(auth,u=>{user=u;$('login').hidden=!!u;$('account').textContent=u?.email||'Niet ingelogd';$('setup').hidden=!u;$('join').hidden=!u;});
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
 $('rank').replaceChildren();const heading=document.createElement('h3');heading.textContent='Ranglijst';$('rank').append(heading);entries.forEach((r,i)=>{const line=document.createElement('p');line.textContent=(i+1)+'. '+r.email+' · '+r.good+'/'+game.questions.length+' goed';$('rank').append(line)});
 $('play').hidden=finished||results.docs.some(x=>x.id===user.uid);$('copy').hidden=false;msg('Uitdaging geladen.');}catch(e){msg('Openen mislukt: '+e.message)}}
$('load').onclick=openGame;
$('copy').onclick=async()=>{const text='Doe mee aan mijn Spaanse uitdaging! Open '+new URL('competition.html',location.href).href+' en vul wedstrijdcode '+gameId+' in. Log in met het uitgenodigde Google-account.';try{await navigator.clipboard.writeText(text);msg('Uitnodiging gekopieerd.')}catch(_){msg(text)}};
$('play').onclick=()=>{index=0;good=0;$('quiz').hidden=false;$('play').hidden=true;show()};
function show(){const q=game.questions[index];answered=false;$('next').hidden=true;$('feedback').textContent='';$('progress').textContent='Vraag '+(index+1)+' van '+game.questions.length;$('question').textContent=q.q;$('answers').replaceChildren();q.options.forEach(opt=>{const b=document.createElement('button');b.textContent=opt;b.onclick=()=>{if(answered)return;answered=true;const ok=opt===q.correct;if(ok)good++;$('feedback').textContent=ok?'Goed!':'Niet goed. Correct: '+q.correct;for(const x of $('answers').children)x.disabled=true;$('next').hidden=false};$('answers').append(b)})}
$('next').onclick=async()=>{index++;if(index<game.questions.length){show();return;}$('next').disabled=true;try{await setDoc(doc(db,'competitions',gameId,'results',user.uid),{uid:user.uid,email:norm(user.email),good,total:game.questions.length,completedAt:Date.now()});$('quiz').hidden=true;msg('Klaar! Je score: '+good+'/'+game.questions.length);await openGame();}catch(e){index--;msg('Opslaan mislukt: '+e.message)}finally{$('next').disabled=false}};
