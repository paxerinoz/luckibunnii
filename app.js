'use strict';
function drawPanel(keep=false){
 const p=panel(), y=keep?dialog.scrollTop:(p.scroll||0);
 dialog.className='modal '+p.type;
 dialog.innerHTML=panelContent(p);
 if(!dialog.open){dialog.showModal();document.body.classList.add('modal-open')}
 dialog.scrollTop=y;tick();monitorScreen();
}
function openPanel(p){
 clearNotice();if(panel())panel().scroll=dialog.scrollTop;
 panels.push(p);drawPanel();
}
function closeAll(){
 panels=[];restTimer=null;monitorScreen();dialog.close();dialog.innerHTML='';
 document.body.classList.remove('modal-open');if(window.pendingRender)render();
}
function back(){
 if(panels.length<=1)return closeAll();
 panels.pop();drawPanel();
}
function ask(title,text,button,action){
 openPanel({type:'confirm',title,text,button,action});
}
function navigate(n,keepDate=true){
 closeAll();clearNotice();tab=n;if(!keepDate)selected=today;
 render();window.scrollTo(0,0);
}
function chooseMeal(id,i,d){
 const key=mealKey(d,i),was=state[key]??null;
 save(key,id===programmed(d)[i]?null:id);
 selected=d;navigate(0);
 notice(`${types[i]} · ${totals(menu(d))[0]} kcal za dan`,()=>{save(key,was);render()});
}
function searchUpdate(v){
 const p=panel();
 if(p?.type==='swap'){p.q=v;$('#options').innerHTML=swapList(p)}
 else{query=v;$('#results').innerHTML=libraryList()}
}
function changeFilter(c,all=false){
 const p=panel();
 if(all){const s=(p?dialog:main).querySelector('#search');s.value=''}
 if(p?.type==='swap'){p.cat=c;searchUpdate(all?'':p.q)}
 else{cat=c;searchUpdate(all?'':query)}
 (p?dialog:main).querySelectorAll('[data-action="filter"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===c)));
}
function displayTime(n){return pad(Math.floor(n/60))+':'+pad(n%60)}
// En kratek signal ob zamenjavi vaje. Zvok se vključi samo na izrecen dotik.
let clockAudio=null, screenLock=null;
function chime(){
 if(clockAudio?.state!=='running')return;
 const o=clockAudio.createOscillator(),g=clockAudio.createGain(),t=clockAudio.currentTime;
 o.frequency.value=740;g.gain.setValueAtTime(0,t);
 g.gain.linearRampToValueAtTime(.13,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.22);
 o.connect(g);g.connect(clockAudio.destination);o.start(t);o.stop(t+.23);
}
async function allowSound(p){
 if(p.audible){p.audible=false;drawPanel(true);return}
 try{
   clockAudio??=new (window.AudioContext||window.webkitAudioContext)();
   await clockAudio.resume();
   if(panel()!==p)return;
   p.audible=clockAudio.state==='running';
   if(!p.audible)throw Error();
   chime();
 }catch{p.noAudio=true}
 if(panel()===p)drawPanel(true);
}
function monitorScreen(){
 const playing=()=>panel()?.type==='planks'&&!!panel().end&&!document.hidden;
 if(!playing()){
  if(screenLock)screenLock.release().catch(()=>{});
  screenLock=null;return;
 }
 if(screenLock||!navigator.wakeLock)return;
 navigator.wakeLock.request('screen').then(lock=>{
   if(!playing()||screenLock){lock.release().catch(()=>{});return}
   screenLock=lock;lock.addEventListener('release',()=>{if(screenLock===lock)screenLock=null});
 }).catch(()=>{});
}

// Časovnik uporablja dejanski pretečeni čas. Premor in preskok nikoli ne dodata kljukice.
function plankStep(index, date, runAt=0){
 const left=(EX[PLANKS[index]]?.seconds||0)*1000;
 return {type:'planks',index,date,left,end:runAt&&left?runAt+left:0};
}
function tickPlanks(p,now){
 const changes={};
 while(p.end && now>=p.end && p.index<PLANKS.length){
  changes['set_'+p.date+'_'+PLANKS[p.index]]=1;
  Object.assign(p,plankStep(p.index+1,p.date,p.end));
 }
 if(Object.keys(changes).length){
  if(p.audible)chime();
  patch(changes);render();drawPanel();return;
 }
 if($('#plank-clock'))$('#plank-clock').textContent=displayTime(Math.max(0,Math.ceil((p.end?p.end-now:p.left)/1000)));
}
function tick(){
 if(panel()?.type==='planks'){tickPlanks(panel(),Date.now());return}
 if(panel()?.type!=='exercise'||!$('#seconds'))return;
 const t=restTimer;
 if(!t)return;
 const left=t.end?Math.max(0,Math.ceil((t.end-Date.now())/1000)):t.left;
 if(left===0){t.left=0;t.end=0}
 $('#seconds').textContent=left?displayTime(left):'Konec';
 const label=EX[panel().k].seconds||EX[panel().k].hold?'Začni':'Začni počitek';
 $('#timer-btn').textContent=t.end?'Premor':!left?'Ponovi':t.left===t.full?label:'Nadaljuj';
}
function resetTimer(k,seconds){const sec=seconds||EX[k].seconds||EX[k].rest;restTimer={left:sec,full:sec,end:0};tick()}
function checkDay(){
 const next=todayLocal();
 if(next===today||dialog.open)return;
 if(selected===today)selected=next;
 today=next;render();
}
function updateBasket(k,checked){
 const r=shopRows(selected,shoppingDays).flatMap(g=>g.rows).find(t=>t.k===k);
 if(!r)return;
 patch(Object.fromEntries(r.checks.map(([key,n])=>[key,checked?n:null])));
 const y=window.scrollY;render();window.scrollTo(0,y);
}
function changeShift(week,name){
 const shift=week===weekIdx(selected)?!!state.shift:!state.shift;
 patch({name,shift});closeAll();render();notice('Nastavitve so shranjene.');
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-action]');
 if(!b||b.disabled)return;
 const {action,id,date,key,v,mode}=b.dataset,i=Number(b.dataset.slot),n=Number(b.dataset.n),p=panel();
 switch(action){
 case 'home':navigate(0,false);break;
 case 'tab':navigate(n);break;
 case 'prev':case 'next':selected=add(selected,(action==='prev'?-1:1)*(tab===2?shoppingDays:7));render();break;
 case 'today':today=todayLocal();selected=today;render();break;
 case 'select':selected=date;render();if(tab===3)window.scrollTo(0,0);break;
 case 'close':closeAll();break;
 case 'back':back();break;
 case 'confirm':closeAll();p.action();break;
 case 'undo':{const undo=undoAction;clearNotice();undo?.();break}
 case 'nutrition':case 'guide':case 'account':case 'install':openPanel({type:action});break;
 case 'prompt':if(installEvent){const ev=installEvent;installEvent=null;await ev.prompt();closeAll()}break;
 case 'recipe':openPanel({type:'recipe',id,slot:i,n:id[0]==='J'?3:1});break;
 case 'inspect':openPanel({type:'recipe',id,slot:p.i,n:id[0]==='J'?3:1,swapMode:true});break;
 case 'increase':case 'decrease':p.n=Math.min(6,Math.max(1,p.n+(action==='increase'?1:-1)));drawPanel(true);break;
 case 'swap':openPanel({type:'swap',i,cat:['Zajtrki','Glavne jedi','Malice','Glavne jedi'][i],q:''});break;
 case 'schedule':openPanel({type:'schedule',id,d:selected,i:slotOf(id)});break;
 case 'use':chooseMeal(id,i,selected);break;
 case 'filter':changeFilter(v);break;
 case 'all':changeFilter('Vse',true);break;
 case 'favorite':save('fav_'+id,!state['fav_'+id]);if(p)drawPanel(true);if(tab===1)searchUpdate(query);break;
 case 'reset-menu':{
  const day=selected;
  ask('Prvotni jedilnik','Povrnem vse štiri obroke za izbrani dan?','Povrni',()=>{
   patch(Object.fromEntries(types.map((_,x)=>[mealKey(day,x),null])));render();
  });break}
 case 'duration':shoppingDays=n;render();break;
 case 'remove-item':save(key,null);render();break;
 case 'clear-basket':ask('Počistim kljukice?',`Izdelki ostanejo na seznamu za ${range(selected,shoppingDays)}.`,'Počisti',()=>{
  const delta={};
  shopRows(selected,shoppingDays).flatMap(r=>r.rows).forEach(x=>x.checks.forEach(([key])=>{if(state[key])delta[key]=null}));
  patch(delta);render();
 });break;
 case 'core':if(dow(selected)===1&&(v==='coreA'||v==='coreB')){save('abs_'+selected,v);render()}break;
 case 'rounds':if(n===2||n===3){save('rounds_'+selected,n);render()}break;
 case 'set-volume':if(upperMove(id)&&(n===3||n===4)){
   save('four_'+selected+'_'+id,n===4);
   drawPanel(true);render();
 }break;
 case 'planks':{
   const first=PLANKS.findIndex(k=>!isDone(selected,k));
   openPanel(plankStep(Math.max(0,first),selected));break}
 case 'sound':await allowSound(p);break;
 case 'plank-toggle':{
   const now=Date.now();
   if(p.end){if(p.end<=now){tickPlanks(p,now);break}p.left=p.end-now;p.end=0}
   else p.end=now+p.left;
   drawPanel(true);break}
 case 'step-jump':{
   const running=p.end?Date.now():0;
   Object.assign(p,plankStep(Math.max(0,Math.min(n,PLANKS.length)),p.date,running));drawPanel();break}
 case 'floor':closeAll();$('.move-row [data-id="pulses"]')?.scrollIntoView({block:'center'});break;
 case 'timer-type':p.seconds=n;resetTimer(p.k,n);drawPanel(true);break;
 case 'mini':save('mini_'+selected,!state['mini_'+selected]);render();break;
 case 'finish':save('finish_'+selected+'_'+kind(selected),!isWorkoutDone(selected));render();break;
 case 'exercise':resetTimer(id);openPanel({type:'exercise',k:id});break;
 case 'zoom':openPanel({type:'zoom',k:id,n,mode});break;
 case 'set':save('set_'+selected+'_'+id,fromSet(selected,id)^(1<<n));drawPanel(true);render();break;
 case 'timer':{
  const t=restTimer;if(t.end){t.left=Math.max(0,Math.ceil((t.end-Date.now())/1000));t.end=0}
  else t.end=Date.now()+(t.left||t.full)*1000;tick();break}
 case 'reset-timer':resetTimer(p.k,p.seconds);break;
 case 'auth-mode':p.mode=mode;drawPanel(true);break;
 case 'import-guest':if(account&&firstSnapshot){
  ask('Prenesem lokalne vnose?','Dodani bodo samo podatki, ki jih še ni v računu. Lokalna kopija ostane na napravi.','Prenesi',()=>{
   const fresh=Object.entries(safeState(localRead(storageKey+'guest').data)).filter(([k,val])=>val!=null&&!Object.hasOwn(state,k));
   if(fresh.length)patch(Object.fromEntries(fresh));render();notice(fresh.length?'Vnosi so preneseni.':'Ni novih vnosov.');
  })
 }else{b.textContent='Počakaj na povezavo s podatki.'}break;
 case 'logout':if(Object.keys(dirty).length)ask('Odjava','Nekaj vnosov čaka na povezavo. Shranjeni bodo na napravi za naslednjo prijavo v ta račun.','Odjavi me',()=>fb.a.signOut(fb.auth));else await fb.a.signOut(fb.auth);break;
 }
});
document.addEventListener('input',e=>{if(e.target.id==='search')searchUpdate(e.target.value)});
document.addEventListener('change',e=>{
 const b=e.target,p=panel();
 if(b.id==='day-picker'&&validDate(b.value)){selected=b.value;render()}
 else if(b.id==='hidebought'){onlyNeeded=b.checked;render()}
 else if(b.dataset.shop)updateBasket(b.dataset.shop,b.checked);
 else if(b.dataset.move){
  const k=b.dataset.move;
  save('set_'+selected+'_'+k,b.checked?fromSet(selected,k)|setMask(selected,k):0);render();
  if(isWorkoutDone(selected))notice('Vadba je opravljena!');
 }
 else if(b.closest('#plan')){
  if(b.name==='slot')p.i=+b.value;
  if(b.name==='date'&&validDate(b.value))p.d=b.value;
  $('#plan-preview').innerHTML=addPreview(p);
 }
});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,data=new FormData(f),p=panel();
 if(f.id==='extra'){
  const extra=data.get('extra').trim();if(!extra)return;
  save('extra_'+monday(selected)+'_'+Date.now(),extra);render();$('#extra input').focus({preventScroll:true});
 }
 if(f.id==='personalize')changeShift(Number(data.get('week')),data.get('name').trim().slice(0,24));
 if(f.id==='auth')authenticate(f,f.dataset.mode);
 if(f.id==='plan'&&validDate(data.get('date')))chooseMeal(p.id,Number(data.get('slot')),data.get('date'));
});
document.addEventListener('error',e=>{
 const t=e.target;if(t.tagName!=='IMG')return;
 if(t.dataset.backup){const src=t.dataset.backup;delete t.dataset.backup;t.src=src}
 else if(t.closest('.gym-pic'))t.closest('.gym-pic').innerHTML='<span class="pic-error">Za sliko preveri povezavo.</span>';
},true);
dialog.addEventListener('cancel',e=>{e.preventDefault();back()});
dialog.addEventListener('click',e=>{const box=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))closeAll()});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
window.addEventListener('appinstalled',()=>{installEvent=null;closeAll();notice('Aplikacija je nameščena.')});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){checkDay();tick()}monitorScreen()});
window.addEventListener('pageshow',checkDay);
setInterval(checkDay,30000);setInterval(tick,400);
// Bližnjice vedno odprejo ustrezni dan tekočega tedna, ne spreminjajo shranjenih izbir.
function openShortcut(){
 const anchor=location.hash.slice(1);
 const days={noge:0,trebuh:1,nogeB:3,roke:4,vadba:dow(todayLocal())};
 if(!Object.hasOwn(days,anchor))return false;
 today=todayLocal();selected=add(monday(today),days[anchor]);
 navigate(3);return true;
}
window.addEventListener('hashchange',openShortcut);
if(!openShortcut())render();
initCloud();
if('serviceWorker' in navigator&&window.isSecureContext&&location.protocol!=='file:'&&location.hostname!=='127.0.0.1')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>console.warn('Delovanje brez povezave ni na voljo.'));

