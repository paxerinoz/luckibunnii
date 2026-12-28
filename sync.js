'use strict';
// A separate guest notebook and a separate pending-write journal for each signed-in user.
const cfg=window.CESNJICA_FIREBASE;
const configured=!!(cfg?.apiKey&&cfg?.appId&&cfg?.projectId&&cfg?.authDomain);
const storageKey='cesnjica-v1:'+location.pathname.replace(/index\.html$/,'')+':';
let fb, account=null, stopWatching, activeKey=storageKey+'guest',dirty={},busy=false,session=0,errorSync='',firstSnapshot=false;
function localRead(key){
 try{return JSON.parse(localStorage.getItem(key)||'null')||{}}catch{return {}}
}
let state=localRead(activeKey).data||{};
function safeState(data){
 return Object.fromEntries(Object.entries(data||{}).filter(([k,v])=>/^[a-zA-Z][a-zA-Z0-9_-]{0,88}$/.test(k)&&
 (v===null||typeof v==='boolean'||Number.isFinite(v)||typeof v==='string'&&v.length<=120)));
}
function persist(){
 try{localStorage.setItem(activeKey,JSON.stringify({data:state,pending:dirty}))}
 catch{$('#storage-alert').hidden=false}
}
function patch(changes){
 Object.assign(state,changes);
 if(account)Object.assign(dirty,changes);
 persist();flushChanges();syncLabel();
}
function save(k,v){patch({[k]:v})}
function syncStatus(){
 if(!account)return 'Na tej napravi';
 if(errorSync)return errorSync;
 if(!navigator.onLine)return 'Brez povezave';
 if(!firstSnapshot||busy||Object.keys(dirty).length)return 'Čakam na sinhronizacijo';
 return 'Sinhronizirano';
}
function syncLabel(){if($('#sync-state'))$('#sync-state').textContent=syncStatus()}
async function flushChanges(){
 if(!account||!fb||busy||!firstSnapshot||!Object.keys(dirty).length)return;
 const s=session,changes={...dirty};busy=true;
 try{
  await fb.dbApi.setDoc(fb.ref,{state:changes},{merge:true});
  if(s!==session)return;
  for(const [k,v] of Object.entries(changes))if(dirty[k]===v)delete dirty[k];
  errorSync='';persist();
 }catch(e){if(s===session)errorSync='Shranjeno samo na napravi. Preveri pravila Firestore.'}
 finally{if(s===session){busy=false;syncLabel();if(!errorSync)flushChanges()}}
}
function updateAccount(user){
 const prev=account, previous=activeKey,s=++session;
 stopWatching?.();account=user;busy=false;firstSnapshot=false;errorSync='';
 if(prev&&prev.uid!==user?.uid&&!Object.keys(dirty).length)try{localStorage.removeItem(previous)}catch{}
 activeKey=storageKey+(user?cfg.projectId+':'+user.uid:'guest');
 const snapshot=localRead(activeKey);
 state=safeState(snapshot.data);dirty=user?safeState(snapshot.pending):{};
 clearNotice();
 if(user||prev){closeAll();render()}
 if(!user)return;
 fb.ref=fb.dbApi.doc(fb.db,'planners',user.uid);
 stopWatching=fb.dbApi.onSnapshot(fb.ref,{includeMetadataChanges:true},snap=>{
  if(s!==session||snap.metadata.hasPendingWrites||snap.metadata.fromCache)return;
  const remote=safeState(snap.data()?.state);
  const merged={...remote,...dirty};
  const changed=JSON.stringify(merged)!==JSON.stringify(state);
  state=merged;firstSnapshot=true;errorSync='';persist();flushChanges();syncLabel();
  if(changed)refreshRemote();
 },()=>{if(s===session){errorSync='Sinhronizacija ni uspela. Preveri Firestore.';syncLabel();notice(errorSync)}});
}
function refreshRemote(){
 if(!dialog.open&&!['INPUT','TEXTAREA'].includes(document.activeElement?.tagName))render();
 else {window.pendingRender=true;syncLabel()}
}
window.addEventListener('storage',e=>{
 if(e.key!==activeKey||!e.newValue)return;
 const obj=localRead(activeKey);state={...safeState(obj.data),...dirty};
 if(account)dirty={...safeState(obj.pending),...dirty};
 refreshRemote();
});
window.addEventListener('online',()=>{syncLabel();if(configured&&!fb)initCloud();else if(errorSync&&account)updateAccount(account);else flushChanges()});
window.addEventListener('offline',syncLabel);
async function initCloud(){
 if(!configured)return;
 try{
   const url='https://www.gstatic.com/firebasejs/13.5.1/firebase-';
   const [base,a,f]=await Promise.all(['app','auth','firestore'].map(k=>import(url+k+'.js')));
   const inst=base.initializeApp(cfg);
   fb={auth:a.getAuth(inst),a,db:f.getFirestore(inst),dbApi:f};
   a.onAuthStateChanged(fb.auth,updateAccount,()=>{errorSync='Preveri nastavitve prijave.'});
 }catch{errorSync='Povezava s Firebase ni uspela.'}
}
async function authenticate(form,mode){
 const status=$('#auth-status'),btn=form.querySelector('button[type="submit"]');
 if(!fb){status.textContent='Za prijavo preveri internetno povezavo in nastavitve Firebase.';return}
 btn.disabled=true;const values=new FormData(form),email=values.get('email').trim(),password=values.get('password');
 try{
  if(mode==='reset'){await fb.a.sendPasswordResetEmail(fb.auth,email);status.textContent='Če je e-naslov registriran, preveri poštni predal.'}
  else if(mode==='register'){await fb.a.createUserWithEmailAndPassword(fb.auth,email,password);notice('Račun je ustvarjen.')}
  else{await fb.a.signInWithEmailAndPassword(fb.auth,email,password);notice('Prijava je uspela.')}
 }catch(e){status.textContent=({'auth/email-already-in-use':'Račun že obstaja. Izberi prijavo.','auth/weak-password':'Uporabi močnejše geslo.','auth/invalid-email':'Preveri e-naslov.','auth/network-request-failed':'Preveri internetno povezavo.','auth/operation-not-allowed':'V Firebase omogoči prijavo z e-naslovom in geslom.','auth/too-many-requests':'Poskusi spet nekoliko pozneje.'})[e.code]||'Prijava ni uspela. Preveri e-naslov in geslo.'}
 finally{btn.disabled=false}
}
