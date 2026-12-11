'use strict';
const {onCall,HttpsError}=require('firebase-functions/v2/https');
const admin=require('firebase-admin');
admin.initializeApp();
const db=admin.firestore();
const OWNER='frank.van.der.zandt@gmail.com';
const norm=v=>String(v||'').trim().toLowerCase();
function checkAdmin(request){if(!request.auth||!request.auth.token.email_verified||norm(request.auth.token.email)!==OWNER)throw new HttpsError('permission-denied','Alleen de eigenaar.');}
function requireAuth(request){if(!request.auth||!request.auth.token.email_verified)throw new HttpsError('unauthenticated','Log in met een geverifieerd Google-account.');}
const emailValid=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)&&e.length<=254;
exports.register=onCall(async(request)=>{
 requireAuth(request);const uid=request.auth.uid,email=norm(request.auth.token.email);
 if(!emailValid(email))throw new HttpsError('invalid-argument','Ongeldig e-mailadres.');
 const ref=db.collection('users').doc(uid);
 const result=await db.runTransaction(async tx=>{
  const owner=email===OWNER;
  const inviteRef=db.collection('invites').doc(email);
  // All reads precede transaction writes.
  const current=await tx.get(ref);
  const invite=owner?null:await tx.get(inviteRef);
  if(current.exists){const v=current.data();if(v.status==='banned'||v.status==='removed')return {status:v.status};tx.update(ref,{lastSeen:admin.firestore.FieldValue.serverTimestamp()});return {status:v.status};}
  if(!owner&&(!invite.exists||invite.data().status!=='invited'))return {status:'not-invited'};
  tx.create(ref,{email,role:owner?'admin':'user',status:'active',createdAt:admin.firestore.FieldValue.serverTimestamp(),lastSeen:admin.firestore.FieldValue.serverTimestamp()});
  if(!owner)tx.update(inviteRef,{status:'accepted',uid});
  return {status:'active',role:owner?'admin':'user'};
 });return result;
});
exports.adminUsers=onCall(async(request)=>{
 checkAdmin(request);const snap=await db.collection('users').limit(500).get();
 const users=snap.docs.map(d=>({uid:d.id,email:d.data().email,status:d.data().status,role:d.data().role,lastSeen:d.data().lastSeen?.toDate()?.toISOString()||null}));
 const invites=await db.collection('invites').limit(500).get();
 return {users,invites:invites.docs.map(d=>({email:d.id,status:d.data().status}))};
});
exports.adminInvite=onCall(async(request)=>{
 checkAdmin(request);const email=norm(request.data?.email);if(!emailValid(email)||email===OWNER)throw new HttpsError('invalid-argument','Ongeldig adres.');
 const existing=await db.collection('users').where('email','==',email).limit(1).get();if(!existing.empty)throw new HttpsError('already-exists','Deze gebruiker heeft al een profiel.');await db.collection('invites').doc(email).set({status:'invited',updatedAt:admin.firestore.FieldValue.serverTimestamp()});return {ok:true};
});
exports.adminBan=onCall(async(request)=>{
 checkAdmin(request);const uid=String(request.data?.uid||'');if(!uid||uid===request.auth.uid)throw new HttpsError('invalid-argument','Ongeldige gebruiker.');
 const ref=db.collection('users').doc(uid),doc=await ref.get();if(!doc.exists)throw new HttpsError('not-found','Gebruiker niet gevonden.');if(doc.data().role==='admin')throw new HttpsError('permission-denied','Admin kan niet worden geblokkeerd.');
 await ref.update({status:'banned'});await admin.auth().revokeRefreshTokens(uid);return {ok:true};
});
exports.adminUnban=onCall(async(request)=>{
 checkAdmin(request);const uid=String(request.data?.uid||'');const ref=db.collection('users').doc(uid),doc=await ref.get();if(!doc.exists||doc.data().role==='admin')throw new HttpsError('invalid-argument','Ongeldige gebruiker.');
 await ref.update({status:'active'});await db.collection('invites').doc(norm(doc.data().email)).set({status:'accepted',uid});return {ok:true};
});
exports.adminRemove=onCall(async(request)=>{
 checkAdmin(request);const uid=String(request.data?.uid||'');if(!uid||uid===request.auth.uid)throw new HttpsError('invalid-argument','Ongeldige gebruiker.');
 const ref=db.collection('users').doc(uid),doc=await ref.get();if(!doc.exists||doc.data().role==='admin')throw new HttpsError('invalid-argument','Ongeldige gebruiker.');
 const batch=db.batch();batch.update(ref,{status:'removed'});const scores=await ref.collection('scores').get();for(const x of scores.docs)batch.delete(x.ref);await batch.commit();
 await db.collection('invites').doc(norm(doc.data().email)).set({status:'removed'});await admin.auth().deleteUser(uid);return {ok:true};
});
