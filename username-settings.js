import {getApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,doc,getDoc,runTransaction} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const button=document.getElementById('settingsUsernameSave');
const field=document.getElementById('settingsUsername');
const message=document.getElementById('settingsUsernameInfo');
const say=text=>{message.textContent=text;message.dataset.saveStatus=text.startsWith('Opgeslagen')?'success':text.startsWith('Opslaan mislukt')?'error':'pending';};
if(button&&field&&message){
 button.addEventListener('click',async()=>{
  const name=field.value.trim();
  if(!/^[A-Za-z0-9_]{3,20}$/.test(name)){say('Gebruik 3 tot 20 tekens: letters, cijfers en _.');return;}
  const auth=getAuth(getApp()),user=auth.currentUser;
  if(!user){say('Log eerst in om je gebruikersnaam op te slaan.');return;}
  const db=getFirestore(getApp());button.disabled=true;say('Gebruikersnaam opslaan…');
  try{
   const profileRef=doc(db,'users',user.uid),key=name.toLowerCase(),claimRef=doc(db,'usernames',key);
   await runTransaction(db,async tx=>{
    const profile=await tx.get(profileRef),claim=await tx.get(claimRef);
    if(!profile.exists())throw Error('Gebruikersprofiel ontbreekt.');
    const old=String(profile.data().username||'').trim(),oldKey=old.toLowerCase();
    const oldRef=oldKey&&oldKey!==key?doc(db,'usernames',oldKey):null;
    const oldClaim=oldRef?await tx.get(oldRef):null;
    if(claim.exists()&&claim.data().uid!==user.uid)throw Error('Deze gebruikersnaam is al bezet.');
    if(!claim.exists())tx.set(claimRef,{uid:user.uid});
    if(old!==name)tx.update(profileRef,{username:name});
    if(oldRef&&oldClaim?.exists()&&oldClaim.data().uid===user.uid)tx.delete(oldRef);
   });
   const saved=await getDoc(profileRef);
   if(saved.data()?.username!==name)throw Error('Firebase heeft de nieuwe naam niet bevestigd.');
   field.value=name;say('Opgeslagen als '+name+'.');
   window.dispatchEvent(new CustomEvent('spanishUsernameUpdated',{detail:{name,uid:user.uid}}));
  }catch(error){console.error('Username save failed',error);say('Opslaan mislukt: '+(error.code?error.code+' · ':'')+error.message);}
  finally{button.disabled=false;}
 });
}
