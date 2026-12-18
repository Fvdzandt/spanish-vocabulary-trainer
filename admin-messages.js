import {getApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,collection,addDoc,query,where,onSnapshot,doc,updateDoc,deleteDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

// v8.28. The Firebase rules, not the UI, enforce access control.
const db=getFirestore(getApp()),auth=getAuth(getApp());
const OWNER='frank.van.der.zandt@gmail.com';
const $=id=>document.getElementById(id);
const locale=()=>['nl','en','es'].includes(localStorage.getItem('spaans-a1-ui-language'))?localStorage.getItem('spaans-a1-ui-language'):'nl';
const L={
 nl:{answerUser:'Beantwoord gebruiker',replySent:'Antwoord opgeslagen en zichtbaar voor de gebruiker.',contact:'Contact met beheerder',mine:'Mijn berichten',inbox:'Berichten van gebruikers',kind:'Soort bericht',subject:'Onderwerp',message:'Bericht',send:'Verzenden',reply:'Antwoord',save:'Antwoord opslaan',close:'Sluiten',new:'Nieuw',progress:'In behandeling',answered:'Beantwoord',closed:'Afgesloten',archive:'Archiveren',remove:'Verwijderen',question:'Vraag',bug:'Fout in app',word:'Fout in woord',idea:'Verbeteridee',other:'Overig',empty:'Nog geen berichten.',required:'Vul een onderwerp en bericht in.',signin:'Log in om een bericht te sturen.',sent:'Bericht verzonden.',failed:'Actie mislukt: ',report:'Meld fout bij deze vraag',context:'Oefenvraag',loading:'Berichten laden…',tooSoon:'Wacht een minuut voor een volgend bericht.',status:'Status'},
 en:{answerUser:'Reply to user',replySent:'Reply saved and visible to the user.',contact:'Contact administrator',mine:'My messages',inbox:'User messages',kind:'Message type',subject:'Subject',message:'Message',send:'Send',reply:'Reply',save:'Save reply',close:'Close',new:'New',progress:'In progress',answered:'Answered',closed:'Closed',archive:'Archive',remove:'Delete',question:'Question',bug:'App error',word:'Vocabulary error',idea:'Improvement idea',other:'Other',empty:'No messages yet.',required:'Enter a subject and message.',signin:'Sign in to send a message.',sent:'Message sent.',failed:'Action failed: ',report:'Report this question',context:'Practice question',loading:'Loading messages…',tooSoon:'Wait one minute before sending another message.',status:'Status'},
 es:{answerUser:'Responder al usuario',replySent:'Respuesta guardada y visible para el usuario.',contact:'Contactar con administración',mine:'Mis mensajes',inbox:'Mensajes de usuarios',kind:'Tipo de mensaje',subject:'Asunto',message:'Mensaje',send:'Enviar',reply:'Respuesta',save:'Guardar respuesta',close:'Cerrar',new:'Nuevo',progress:'En proceso',answered:'Respondido',closed:'Cerrado',archive:'Archivar',remove:'Eliminar',question:'Pregunta',bug:'Error de la aplicación',word:'Error de vocabulario',idea:'Idea de mejora',other:'Otro',empty:'Todavía no hay mensajes.',required:'Introduce asunto y mensaje.',signin:'Inicia sesión para enviar un mensaje.',sent:'Mensaje enviado.',failed:'Error: ',report:'Informar de esta pregunta',context:'Pregunta del ejercicio',loading:'Cargando mensajes…',tooSoon:'Espera un minuto antes de enviar otro mensaje.',status:'Estado'}
};
const t=k=>L[locale()][k]||k;
const statusName=k=>t(k);
const types=['bug','word','idea','question','other'];
let me=null,isAdmin=false,myItems=[],adminItems=[],unsubMine=null,unsubAdmin=null,context=null;
const style=document.createElement('style');style.textContent=`
#messageDialog{width:min(95vw,700px);max-height:88dvh;overflow:auto;border:1px solid #6b8dab;border-radius:16px;background:#182b40;color:#f3f7ff;padding:20px;box-sizing:border-box}
#messageDialog::backdrop{background:#061629bd}
#messageDialog button,#messageDialog select,#messageDialog input,#messageDialog textarea{font:inherit;box-sizing:border-box;border-radius:9px;min-height:43px}
#messageDialog input,#messageDialog textarea,#messageDialog select{background:#f8fbff;color:#17324d;border:1px solid #9cb7d0;padding:9px;width:100%}
#messageDialog textarea{min-height:105px;resize:vertical}
#messageDialog label{display:block;margin:12px 0;font-weight:650}
#messageDialog button{padding:9px 14px;cursor:pointer;border:1px solid #9cb7d0;background:#236aa1;color:white}
#messageDialog button:focus-visible,#messageContactOpen:focus-visible,#messageAdminOpen:focus-visible,#messageReportQuestion:focus-visible{outline:3px solid #ffcc52;outline-offset:2px}
#messageDialog .message-top{display:flex;justify-content:space-between;align-items:center;gap:15px}
#messageDialog .message-item{border:1px solid #526c84;border-radius:12px;margin:12px 0;padding:12px;overflow-wrap:anywhere}
#messageDialog .message-meta{font-size:.86rem;opacity:.9}
#messageDialog .message-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
#messageDialog .message-actions button{flex:1 1 120px}
#messageDialog [hidden]{display:none!important}
#messageContactOpen,#messageAdminOpen,#messageReportQuestion{min-height:44px;padding:10px 14px;border-radius:10px;cursor:pointer}
#messageReportQuestion{margin:8px 0;background:#225d88;color:white;border:1px solid #b2d4ef}
`;document.head.append(style);
const dialog=document.createElement('dialog');dialog.id='messageDialog';dialog.innerHTML=`<div class="message-top"><h2 id="messageTitle"></h2><button id="messageClose" type="button" aria-label="Close">×</button></div>
<p id="messageNotice" role="status" aria-live="polite"></p>
<form id="messageForm"><label><span id="messageKindLabel"></span><select id="messageKind"></select></label><label><span id="messageSubjectLabel"></span><input id="messageSubject" maxlength="120" required></label><label><span id="messageBodyLabel"></span><textarea id="messageBody" maxlength="1000" required></textarea></label><button type="submit" id="messageSend"></button></form>
<h3 id="messageListTitle"></h3><div id="messageList"></div>`;document.body.append(dialog);
const notice=x=>{$('messageNotice').textContent=x;};
$('messageClose').addEventListener('click',()=>dialog.close());
const contact=document.createElement('button');contact.type='button';contact.id='messageContactOpen';
const admin=document.createElement('button');admin.type='button';admin.id='messageAdminOpen';admin.hidden=true;
const messageGroup=document.getElementById('adminMessagesGroup'),messageBadge=document.getElementById('adminMessagesBadge');if(messageGroup)messageGroup.hidden=true;
const report=document.createElement('button');report.type='button';report.id='messageReportQuestion';report.hidden=true;
// Keep all new controls within existing dialogs/sections, without moving original nodes.
const settings=$('settingsDialog');const adminDialog=$('adminDialog');
if(settings){const host=settings.querySelector('#settingsCategory2 .settings-category-body')||settings;host.append(contact);}
if(adminDialog){const host=document.getElementById('adminMessagesMenuBody')||adminDialog;host.append(admin);}
const exercise=$('activeExercise');if(exercise)exercise.append(report);
function refreshLabels(){contact.textContent='✉ '+t('contact');admin.textContent='✉ '+t('inbox')+(Number(admin.dataset.unread||0)?' ('+admin.dataset.unread+')':'');report.textContent='✉ '+t('report');$('messageKindLabel').textContent=t('kind');$('messageSubjectLabel').textContent=t('subject');$('messageBodyLabel').textContent=t('message');$('messageSend').textContent=t('send');$('messageListTitle').textContent=isAdmin&&view==='admin'?t('inbox'):t('mine');const selected=$('messageKind').value;$('messageKind').replaceChildren();for(const key of types){const opt=new Option(t(key),key);$('messageKind').append(opt);}$('messageKind').value=selected||'other';if(dialog.open)render();}
let view='mine';
function open(which){view=which;context=which==='report'?context:null;$('messageForm').hidden=which==='admin';$('messageTitle').textContent=which==='admin'?t('inbox'):t('contact');$('messageListTitle').textContent=which==='admin'?t('inbox'):t('mine');notice('');if(which==='report'){$('messageKind').value='word';$('messageSubject').value=t('context');$('messageBody').value=context?context.question:'';}dialog.showModal();refreshLabels();render();}
contact.addEventListener('click',()=>open('mine'));admin.addEventListener('click',()=>open('admin'));report.addEventListener('click',()=>open('report'));
window.addEventListener('spanishQuestionChanged',e=>{const category=String(e.detail?.category||'').slice(0,80);queueMicrotask(()=>{context={category,question:String($('question')?.textContent||'').slice(0,180)};report.hidden=false;});});
window.addEventListener('spanishQuestionStopped',()=>{context=null;report.hidden=true;});
$('messageForm').addEventListener('submit',async e=>{e.preventDefault();if(!me){notice(t('signin'));return;}const subject=$('messageSubject').value.trim(),body=$('messageBody').value.trim();if(!subject||!body){notice(t('required'));return;}const last=Number(sessionStorage.getItem('message-last-sent')||0);if(Date.now()-last<60000){notice(t('tooSoon'));return;}const send=$('messageSend');send.disabled=true;try{await addDoc(collection(db,'adminMessages'),{uid:me.uid,email:me.email||'',type:$('messageKind').value,subject,body,category:context?.category||'',question:context?.question||'',status:'new',reply:'',createdAt:serverTimestamp(),updatedAt:serverTimestamp(),appVersion:'8.39'});sessionStorage.setItem('message-last-sent',String(Date.now()));$('messageForm').reset();context=null;notice(t('sent'));}catch(err){notice(t('failed')+err.message);}finally{send.disabled=false;}});
function paragraph(parent,text,cls){const el=document.createElement('p');el.textContent=text;if(cls)el.className=cls;parent.append(el);}
function render(){const list=$('messageList');list.replaceChildren();const items=view==='admin'?adminItems:myItems;if(!items.length){paragraph(list,t('empty'));return;}for(const item of items.slice(0,100)){const d=item.data,card=document.createElement('article');card.className='message-item';const h=document.createElement('h4');h.textContent=d.subject;card.append(h);paragraph(card,(d.email||'')+' · '+t(d.type||'other')+' · '+statusName(d.status||'new'),'message-meta');paragraph(card,d.body);if(d.question)paragraph(card,t('context')+': '+(d.category||'')+' · '+d.question,'message-meta');if(d.reply)paragraph(card,t('reply')+': '+d.reply);if(view==='admin'){
 const label=document.createElement('label');label.textContent=t('status');const select=document.createElement('select');for(const state of ['new','progress','answered','closed'])select.add(new Option(t(state),state));select.value=d.status||'new';label.append(select);card.append(label);
 const reply=document.createElement('textarea');reply.maxLength=2000;reply.value=d.reply||'';reply.setAttribute('aria-label',t('reply'));card.append(reply);
 const actions=document.createElement('div');actions.className='message-actions';const save=document.createElement('button');save.textContent=t('save');save.type='button';save.onclick=async()=>{try{await updateDoc(doc(db,'adminMessages',item.id),{reply:reply.value.trim(),status:reply.value.trim()&&select.value==='new'?'answered':select.value,updatedAt:serverTimestamp()});notice('');}catch(e){notice(t('failed')+e.message);}};
 const archive=document.createElement('button');archive.type='button';archive.textContent=t('archive');archive.onclick=async()=>{try{await updateDoc(doc(db,'adminMessages',item.id),{status:'closed',updatedAt:serverTimestamp()});}catch(e){notice(t('failed')+e.message);}};
 const remove=document.createElement('button');remove.type='button';remove.textContent=t('remove');remove.onclick=async()=>{if(!confirm(t('remove')+'?'))return;try{await deleteDoc(doc(db,'adminMessages',item.id));}catch(e){notice(t('failed')+e.message);}};
 const answer=document.createElement('button');answer.type='button';answer.className='message-answer-user';answer.textContent=t('answerUser');answer.onclick=async()=>{const text=reply.value.trim();if(!text){notice(t('required'));reply.focus();return;}answer.disabled=true;try{await updateDoc(doc(db,'adminMessages',item.id),{reply:text,status:'answered',updatedAt:serverTimestamp()});notice(t('replySent'));}catch(e){notice(t('failed')+e.message);}finally{answer.disabled=false;}};
 actions.append(answer,save,archive,remove);card.append(actions);
 }list.append(card);}}
function subscribe(user){unsubMine?.();unsubAdmin?.();unsubMine=unsubAdmin=null;myItems=adminItems=[];me=user;isAdmin=!!user&&user.email?.toLowerCase()===OWNER;admin.hidden=!isAdmin;if(messageGroup)messageGroup.hidden=!isAdmin;if(!user){refreshLabels();return;}unsubMine=onSnapshot(query(collection(db,'adminMessages'),where('uid','==',user.uid)),snapshot=>{myItems=snapshot.docs.map(d=>({id:d.id,data:d.data()})).sort((a,b)=>(b.data.createdAt?.seconds||0)-(a.data.createdAt?.seconds||0));if(dialog.open&&view!=='admin')render();},e=>notice(t('failed')+e.message));if(isAdmin)unsubAdmin=onSnapshot(collection(db,'adminMessages'),snapshot=>{adminItems=snapshot.docs.map(d=>({id:d.id,data:d.data()})).sort((a,b)=>(b.data.createdAt?.seconds||0)-(a.data.createdAt?.seconds||0));const unread=adminItems.filter(m=>m.data.status==='new').length;admin.dataset.unread=String(unread);if(messageBadge){messageBadge.hidden=unread===0;messageBadge.textContent=String(unread);}admin.textContent='✉ '+t('inbox')+(unread?' ('+unread+')':'');if(dialog.open&&view==='admin')render();},e=>notice(t('failed')+e.message));refreshLabels();}
onAuthStateChanged(auth,subscribe);window.addEventListener('spanishLanguageChanged',refreshLabels);refreshLabels();
