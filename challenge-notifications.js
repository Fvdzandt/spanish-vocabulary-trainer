// v7.77: toont uitsluitend nieuwe, onbeantwoorde uitnodigingen voor het ingelogde account.
import {initializeApp,getApps,getApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,collection,query,where,onSnapshot,doc,getDoc} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import {firebaseConfig} from './firebase-config.js';
const app=getApps().length?getApp():initializeApp(firebaseConfig);
const auth=getAuth(app),db=getFirestore(app),badge=document.getElementById('newChallengeBadge'),link=document.getElementById('homeCompetitionLink');
let stop=null,generation=0;
function display(n){if(!badge||!link)return;badge.hidden=n===0;badge.textContent=n?`${n} nieuw${n===1?'':'e'}`:'';link.setAttribute('aria-label',n?`Uitdaging met medegebruikers, ${n} nieuwe uitnodiging${n===1?'':'en'}`:'Uitdaging met medegebruikers');}
async function countPending(snapshot,uid,token){
  try{
    const now=Date.now();let count=0;
    for(const item of snapshot.docs){
      const data=item.data();
      if(data.schemaVersion!==2||data.ownerUid===uid||!Array.isArray(data.participantUids)||!data.participantUids.includes(uid)||data.expires<=now)continue;
      const reply=await getDoc(doc(db,'competitions',item.id,'responses',uid));
      if(reply.exists())continue;
      const result=await getDoc(doc(db,'competitions',item.id,'results',uid));
      if(!result.exists())count++;
    }
    if(token===generation)display(count);
  }catch(error){if(token===generation){display(0);console.warn('Uitdagingstatus niet beschikbaar:',error);}}
}
onAuthStateChanged(auth,user=>{
  generation++;if(stop){stop();stop=null;}display(0);if(!user)return;
  const token=generation;
  stop=onSnapshot(query(collection(db,'competitions'),where('participantUids','array-contains',user.uid)),snapshot=>{void countPending(snapshot,user.uid,token);},error=>{if(token===generation){display(0);console.warn('Uitdagingen controleren mislukt:',error);}});
});
