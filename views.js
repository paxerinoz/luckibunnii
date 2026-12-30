'use strict';
function drawHeader(){
 const name=nameShown();
 $('#site-header').innerHTML=`<div class="container topbar">
  <button class="brand" data-action="home"><img src="./assets/cherries.svg" width="42" height="42" alt="">Češnjica</button>
  <nav aria-label="Glavni meni">${tabs.map((t,i)=>`<button data-action="tab" data-n="${i}" ${tab===i?'aria-current="page"':''}>${icon(tabIcons[i],21,i===3?'tilt':'')}${t}</button>`).join('')}</nav>
  <div class="user-buttons"><button data-action="install" class="install" aria-label="Dodaj na telefon">${icon('phone',19)}<span>Na telefon</span></button>
  <button data-action="account" class="avatar" aria-label="Moj račun in nastavitve" title="Moj račun in nastavitve">${name?esc(name[0].toUpperCase()):icon('user',23)}</button></div></div>`;
}
function dateNav(n){
 return `<div class="date-tools">
  <button class="today-btn" data-action="today">Danes</button>
  <div class="date-nav">${control('prev','left','Prejšnji teden')}
  <label class="picker">${icon('calendar',18)}${range(selected,n)}<input type="date" aria-label="Izberi datum" id="day-picker" value="${selected}" min="1901-01-01" max="9998-12-01"></label>
  ${control('next','right','Naslednji teden')}</div></div>`;
}
function weekRow(){
 return `<div class="days" role="group" aria-label="Izberi dan">${abbr.map((a,i)=>{
 const d=add(monday(selected),i);
 return `<button data-action="select" data-date="${d}" aria-label="${niceDay(d)}" class="day ${selected===d?'active':''} ${today===d?'now':''}" aria-pressed="${selected===d}">
 <span>${a}</span><b>${dayNum(d)}</b>${tab===3&&isWorkoutDone(d)?icon('check',16,'daycheck'):''}</button>`}).join('')}</div>`;
}
function heading(title,calendar=true){
 return `<div class="heading"><h1>${title} ${sketch}</h1>${calendar?dateNav(tab===2?shoppingDays:7):''}</div>${calendar&&tab!==2?weekRow():''}`;
}
function foodCard(id,i=-1){
 const entry=MEALS[id],hasSlot=i>=0;
 return `<article class="food-card">
 <button class="food-open" data-action="recipe" ${mealAttr(id,i)}>
 ${picture(id)}
 ${hasSlot?`<span class="meal-type t${i}">${icon(typeIcons[i],17)}${types[i]}</span>`:''}
 <span class="food-copy"><strong>${hasSlot?entry.short:entry.title}</strong>${meta(id)}</span></button>
 ${hasSlot?control('swap','swap','Zamenjaj obrok · '+types[i],mealAttr(id,i),'overlay'):favoriteButton(id,'overlay')}
 </article>`;
}
function favoriteButton(id,cls=''){
 const yes=!!state['fav_'+id];
 return control('favorite','heart',yes?'Odstrani iz priljubljenih':'Shrani med priljubljene',`data-id="${id}" aria-pressed="${yes}"`,cls+' like'+(yes?' liked':''));
}
function nutrition(){
 const sum=totals(menu(selected));
 const entries=[sum[1]*4,sum[2]*4,sum[3]*9],total=entries.reduce((a,b)=>a+b,0);
 let start=0;
 const arcs=entries.map((x,i)=>{const span=x/total*100;const part=`<circle cx="60" cy="60" r="52" pathLength="100" stroke="var(--mac${i+1})" stroke-width="11" fill="none" stroke-dasharray="${span-1.6} ${101.6-span}" stroke-dashoffset="${-start}" transform="rotate(-88 60 60)"/>`;start+=span;return part}).join('');
 return `<section class="summary box">
 <div class="box-title"><h2>Dnevni seštevek</h2>${control('nutrition','info','Kako so izračunane vrednosti?')}</div>
 <div class="nutri-body"><div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true">${arcs}</svg><div><b>${sum[0]}</b><span>kcal</span></div></div>
 <div class="macro-rows">${[1,2,3].map(i=>`<div><em style="background:var(--mac${i})"></em>${macroNames[i]}<strong>${sum[i]} g</strong></div>`).join('')}</div></div>
 </section>`;
}
function dailyWorkout(){
 const w=workout(selected);
 return `<div class="fitness-banner"><div class="label">${icon('dumb',21,'tilt')}${selected===today?'Današnja vadba':'Vadba dneva'}</div>
 <h2>${w.title}</h2><p>${sessionLength(w)}</p>
 <img src="./assets/fitness.svg" alt="">
 <button class="small-btn" data-action="tab" data-n="3">${isWorkoutDone(selected)?icon('check',16)+' Opravljeno':'Odpri vadbo'}</button></div>`;
}
function home(){
 const meals=menu(selected),changed=meals.some((id,i)=>programmed(selected)[i]!==id);
 return heading(nameShown()?'Živjo, '+esc(nameShown())+'!':'Moj jedilnik')+`<div class="dashboard">
 <div class="food-grid">${meals.map((id,i)=>foodCard(id,i)).join('')}</div>
 ${nutrition()}${dailyWorkout()}</div>
 <div class="after"><span>${niceDay(selected)} · ${1+weekIdx(selected)}. teden</span>${changed?`<button class="text-btn" data-action="reset-menu">${icon('undo',17)} Povrni prvotni dan</button>`:''}
 <button data-action="tab" data-n="2" class="text-btn">${icon('bag',18)} Nakupovalni seznam</button></div>`;
}
function matches(c,q){
 return order.filter(id=>{
 const g=mealGroup(id);
 return (c==='Vse'||c===g||c==='Priljubljene'&&state['fav_'+id]||c==='Ribe'&&id[0]==='R'||c==='Brez mesa'&&!['P','R'].includes(id[0])||c==='Juhe'&&id[0]==='J')&&searchKey(q).split(/\s+/).every(t=>indexMeals[id].includes(t))});
}
function filters(c,q){
 return `<label class="search">${icon('search')}<input type="search" autocomplete="off" id="search" aria-label="Iskanje receptov" placeholder="Išči jed ali sestavino" value="${esc(q)}"></label>
 <div class="pills">${['Vse','Zajtrki','Glavne jedi','Malice','Ribe','Brez mesa','Juhe','Priljubljene'].map(x=>`<button data-action="filter" class="pill" data-v="${x}" aria-pressed="${c===x}">${x==='Priljubljene'?icon('heart',15):''}${x}</button>`).join('')}</div>`;
}
function noMatches(c){
 return `<div class="empty"><img src="./assets/cherries.svg" alt=""><h3>${c==='Priljubljene'?'Tukaj bodo tvoje najljubše jedi':'Ni zadetkov'}</h3>
 <p>${c==='Priljubljene'?'Dotakni se srčka ob receptu.':'Poskusi z drugo sestavino ali kategorijo.'}</p><button class="lite" data-action="all">Pokaži vse recepte</button></div>`;
}
function libraryList(){
 const ids=matches(cat,query);return ids.length?ids.map(id=>foodCard(id)).join(''):noMatches(cat);
}
function library(){return heading('Moji recepti',false)+`<div class="filter-wrap">${filters(cat,query)}</div><div class="library-grid" id="results">${libraryList()}</div>`}
function swapList(p){
 const src=menu(selected)[p.i],m=matches(p.cat,p.q).filter(id=>id!==src);
 const sum=totals(menu(selected))[0];
 m.sort((a,b)=>Math.abs(energy(a)-energy(src))-Math.abs(energy(b)-energy(src)));
 return m.length?m.map(id=>{
 const v=newPlan(selected,p.i,id),delta=v[0]-sum;
 return `<div class="choice"><button data-action="inspect" data-id="${id}">${picture(id)}
 <span><strong>${MEALS[id].short}</strong>${meta(id)}<small>Dan skupaj <b>${v[0]} kcal</b> (${delta>0?'+':''}${delta})</small></span></button>
 <button data-action="use" class="lite" data-id="${id}" data-slot="${p.i}">Izberi</button></div>`}).join(''):noMatches(p.cat);
}
function shopping(){
 const data=shopRows(selected,shoppingDays),rows=data.flatMap(g=>g.rows),done=rows.filter(x=>x.done).length;
 return heading('Nakupovalni seznam')+`<div class="shopbar"><div class="segmented">${[7,14].map(n=>`<button data-action="duration" data-n="${n}" aria-pressed="${n===shoppingDays}">${n} dni</button>`).join('')}</div>
 <span>Za eno osebo · ${range(selected,shoppingDays)}</span>
 <button class="text-btn" data-action="clear-basket" ${done?'':'disabled'}>${icon('undo',17)} Počisti kljukice</button></div>
 <div class="shop-top box">
  <div class="progress"><div><strong>Kupljeno</strong> ${done} / ${rows.length}</div><progress value="${done}" max="${rows.length}"></progress></div>
  <label class="check-switch"><input type="checkbox" id="hidebought" ${onlyNeeded?'checked':''}> Skrij kupljeno</label>
  <form id="extra"><input type="text" name="extra" placeholder="Dopiši na seznam" aria-label="Dodaten izdelek" required maxlength="70"><button class="primary" aria-label="Dodaj izdelek">${icon('plus')}</button></form>
 </div>
 <div class="shop-grid">${data.map(({label,rows})=>{
 const visible=rows.filter(x=>!onlyNeeded||!x.done);
 return !visible.length?'':`<section class="box goods"><h2>${label}</h2>${visible.map(r=>`<div class="shop-row"><label class="checkitem">
 <input type="checkbox" data-shop="${r.k}" ${r.done?'checked':''}><span>${esc(r.name)}</span>${r.spice||r.custom?'':`<strong>${r.left&&r.left<r.sum?'še '+qtyText(r.k,r.left):qtyText(r.k,r.sum)}</strong>`}</label>
 ${r.custom?control('remove-item','x','Odstrani izdelek',`data-key="${r.k}"`):''}</div>`).join('')}</section>`}).join('')}
 ${done===rows.length&&onlyNeeded?`<div class="empty"><img src="./assets/cherries.svg" alt=""><h2>Vse je v košarici!</h2><p>Izklopi »Skrij kupljeno« za celoten seznam.</p></div>`:''}</div>
 <p class="footnote">Količine sledijo jedilniku. Če jih z menjavo povečaš, se izdelek spet prikaže med potrebnimi. Gramature veljajo za užitni del živil. Pri sadju z olupki kupi malo več. Jagodičevje, grah in špinačo lahko kupiš zamrznjene.</p>`;
}
function gymPhoto(k,slot,style='',follow=false){
 const e=EX[k],src=follow?e.follow[0]:e.source;
 const label=follow?e.follow[1]:e.title+' · '+(slot?'izvedba':'začetek');
 if(src.startsWith('@'))return `<span class="gym-pic ${style}">${movementDiagram(src.slice(1),slot,label)}</span>`;
 const file=`${src}/${follow?slot:e.order[slot]}.jpg`;
 return `<span class="gym-pic ${style}"><img loading="lazy" alt="${esc(label)}" referrerpolicy="no-referrer" src="https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/${file}" data-backup="https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/${file}"></span>`;
}
function repsLabel(k){
 const n=setCount(selected,k),r=EX[k].reps;
 return n===1?r:`${n} × ${r.includes('+')?'('+r+')':r}`;
}
function moveButton(k,warm=false){
 const e=EX[k],done=isDone(selected,k),reps=setCount(selected,k);
 const partial=Array.from({length:reps},(_,i)=>(fromSet(selected,k)>>i)&1).reduce((a,b)=>a+b,0);
 return `<div class="move-row"><button data-action="exercise" data-id="${k}">${gymPhoto(k,1)}
 <span><strong>${e.title}</strong><small>${repsLabel(k)}${e.rest?' · '+e.rest+' s počitka':''}</small>${partial&&!done?`<small class="set-progress">Serije · ${partial} / ${reps}</small>`:''}</span></button>
 ${warm?control('exercise','right','Oglej si ogrevanje','data-id="'+k+'"'):`<label class="hit"><input type="checkbox" aria-label="${e.title} opravljeno" data-move="${k}" ${done?'checked':''}></label>`}</div>`;
}
function trainingList(w,day){
 const rows=arr=>arr.map(k=>moveButton(k)).join('');
 const group=(title,keys)=>`<div class="section-title"><span>${title}</span><strong>${keys.filter(k=>isDone(selected,k)).length} / ${keys.length}</strong></div>${rows(keys)}`;
 const warm=`<div class="section-title">Ogrevanje</div>${moveButton(w.warm,true)}`;
 const end=`<p class="hint">Odpri vajo za prikaz izvedbe in beleženje serij. S kljukico na seznamu označiš celo vajo.</p>`;
 if(day!=='coreA'&&day!=='coreB')return warm+group('Vaje',w.moves)+end;
 const starter=day==='coreA'?`<div class="rounds"><strong>Serije na vajo</strong><div class="segmented" role="group" aria-label="Serije na vajo">${[2,3].map(n=>`<button data-action="rounds" data-n="${n}" aria-pressed="${coreRounds(selected)===n}">${n} ${n===2?'seriji':'serije'}</button>`).join('')}</div></div>`:'';
 let body;
 if(day==='coreA')body=group('Trebuh · A',A_CORE);
 else{
  const c=PLANKS.filter(k=>isDone(selected,k)).length;
  body=`<div class="plank-card">
   <div><div class="label">${icon('clock',16)} 5 min 30 s</div><h3>Devet plankov</h3></div>
   <button class="small-btn" data-action="planks">${icon('play',17)}Časovnik</button>
   <div class="ticks" aria-label="Končani intervali · ${c} od 9">${PLANKS.map(k=>`<i class="${isDone(selected,k)?'checked':''}" style="flex:${EX[k].seconds}"></i>`).join('')}</div>
  </div>`+group('Planki',PLANKS)+group('Na podlogi',B_FLOOR);
 }
 return starter+warm+body+group('Kardio',['cycle'])+end;
}
function gym(){
 const w=workout(selected),day=kind(selected),done=isWorkoutDone(selected);
 const selectCore=dow(selected)===1?`<div class="core-chooser" role="group" aria-label="Različica treninga za trebuh">
 ${[['coreA','Trebuh A','Knjige in dvigi'],['coreB','Trebuh B','Planki in pulzi']].map(([key,title,desc])=>`<button data-action="core" data-v="${key}" aria-pressed="${day===key}"><strong>${title} ${day===key?icon('check',15):''}</strong><span>${desc}</span></button>`).join('')}</div>`:'';
 return heading('Moja vadba')+`<div class="gym-layout">
 <div class="box routine"><div class="routine-info"><div class="label">${niceDay(selected)}</div><h2>${w.title}</h2>
 <span class="meta">${icon('clock',17)}${sessionLength(w)}</span><img src="./assets/fitness.svg" alt=""></div>
 <div class="pad">
 ${selectCore}
 <p>${w.tip}</p>
 ${dow(selected)===5?`<button class="lite choice-rest" data-action="mini">${day==='rest'?'Izberi lažjo vadbo':'Danes bom počivala'}</button>`:''}
 ${w.moves.length?trainingList(w,day):`<button class="primary" data-action="finish">${icon('check',18)} ${done?'Opravljeno · razveljavi':day==='rest'?'Označi dan počitka':'Označi opravljen trening'}</button>`}
 </div></div>
 <aside class="box week-card"><h2>Tedenski razpored</h2>${abbr.map((a,i)=>{
 const d=add(monday(selected),i);return `<button class="weekline ${d===selected?'current':''}" data-action="select" data-date="${d}"><b>${a}</b><span>${workout(d).title}</span>${icon(isWorkoutDone(d)?'check':'right',17)}</button>`}).join('')}
 ${dow(selected)!==1?`<button class="text-btn" data-action="select" data-date="${add(monday(selected),1)}">${icon('swap',17)} Izberi trebuh A ali B</button>`:''}
 <button class="text-btn" data-action="guide">${icon('info',17)} Kako prilagodim vadbo?</button></aside></div>`;
}
function render(){
 drawHeader();document.title='Češnjica · '+tabs[tab];
 main.innerHTML=[home,library,shopping,gym][tab]();
 window.pendingRender=false;
}
function head(title,action=''){
 return `<div class="modal-head">${panels.length>1?control('back','left','Nazaj'):''}<h2 id="modal-heading">${title}</h2>${action}${control('close','x','Zapri')}</div>`;
}
const stats=list=>`<div class="stats">${list.map((v,i)=>`<div><b>${v} ${i?'g':'kcal'}</b><span>${['Energija','Beljakovine','OH','Maščobe','Vlaknine'][i]}</span></div>`).join('')}</div>`;
const recipeTips={
 P1:'Če imaš naslednji dan piščančji sendvič, speci še drugo porcijo mesa brez dodatnega olja. Ohladi jo in shrani pokrito v hladilniku.',
 P2:'Gramatura prsi velja za surovo meso. Če nimaš že pečenega piščanca, prištej približno 10 minut.',
 R3:'Za eno porcijo porabiš 75 g mocarele. Preostalih 50 g iz 125-gramskega zavitka lahko uporabiš za njoke.',
 V3:'Kroglico burrate razdeli med špagete in bruskete. Drugi del takoj shrani na hladno in upoštevaj rok po odprtju.',
 V4:'Za špagete z burrato ti iz 125-gramskega zavitka ostane še 60 g. Upoštevaj rok uporabe po odprtju.',
 V7:'Za bruskete z bufalo lahko uporabiš preostalih 65 g iz istega zavitka.',
 V8:'Preostalih 60 g bufale lahko uporabiš za špagete v bučkini kremi.'
};
function recipeBody(p){
 const m=MEALS[p.id],soup=p.id[0]==='J',n=p.n;
 const grams={...m.grams};if(m.water)grams.wat=m.water;
 const notes=[soup?'Juho enakomerno razdeli. Porcijo za pozneje ohladi v plitvi posodi v največ dveh urah, shrani pri največ 5 °C in porabi v dveh dneh ali zamrzni. Pred jedjo jo pogrej do 74 °C za vsaj 15 sekund.':'',grams.ber?'Zamrznjeno jagodičevje naj vre vsaj minuto oziroma dlje po navodilih na embalaži. Za hladne jedi ga nato ohladi.':'',recipeTips[p.id]].filter(Boolean);
 return `${head(types[p.slot]||mealGroup(p.id),favoriteButton(p.id))}${picture(p.id,'hero')}
 <div class="modal-body"><h2>${m.title}</h2><p class="meta">${icon('clock',17)}${m.time} <i></i>vrednosti na porcijo</p>
 ${stats(totals([p.id]))}
 <div class="ing-title"><h3>Sestavine</h3><div class="stepper">${control('decrease','minus','Manj porcij',n<=1?'disabled':'')}<b>${n} ${['','porcija','porciji','porcije','porcije','porcij','porcij'][n]}</b>${control('increase','plus','Več porcij',n>=6?'disabled':'')}</div></div>
 <ul class="ingredients">${Object.entries(grams).map(([k,v])=>`<li>${ITEMS[k]} <b>${k==='egg'?qtyText(k,n*v)+' · ':''}${rounded(v*n)} g</b></li>`).join('')}</ul>
 ${m.spices.length?`<p class="hint">Po okusu dodaj ${m.spices.map(k=>ITEMS[k].toLowerCase()).join(', ')}.</p>`:''}
 <h3>Priprava</h3><ol class="steps">${m.steps.map(step=>`<li>${step}</li>`).join('')}</ol>
 ${notes.map(t=>`<p class="tip">${t}</p>`).join('')}
 <p class="hint">Tehtaj surova živila, suhe testenine, lečo in kuskus ter odcejen fižol, sir in tunino. Slika je ilustrativna.</p></div>
 <div class="modal-foot">${p.swapMode?`<button class="primary" data-action="use" ${mealAttr(p.id,p.slot)}>Izberi · ${newPlan(selected,p.slot,p.id)[0]} kcal za dan</button>`:p.slot>=0?`<button class="primary" data-action="swap" ${mealAttr(p.id,p.slot)}>${icon('swap')} Zamenjaj obrok</button>`:`<button class="primary" data-action="schedule" data-id="${p.id}">${icon('calendar')} Dodaj na jedilnik</button>`}</div>`;
}
function addPreview(p){
 const old=menu(p.d)[p.i],ids=menu(p.d);ids[p.i]=p.id;
 return `<p>${niceDay(p.d)}</p><div class="replace-old">Namesto jedi <b>${MEALS[old].short}</b></div>
 <h3>Nov dnevni seštevek</h3>${stats(totals(ids))}`;
}
const warmUp=k=>k==='walk'||k==='warm10';
function moveDetail(p){
 const k=p.k,e=EX[k],mask=fromSet(selected,k),n=setCount(selected,k);
 const photoSources=[e.source,e.follow?.[0]].filter(v=>v&&!v.startsWith('@'));
 const clock=e.seconds||e.rest;
 const maxSets=upperMove(k)?`<div class="rounds"><strong>Število serij</strong><div class="segmented" role="group" aria-label="Število serij">${[3,4].map(t=>`<button data-action="set-volume" data-id="${k}" aria-pressed="${t===n}" data-n="${t}">${t}</button>`).join('')}</div></div>`:'';
 const pic=(x,follow=false)=>`<button data-action="zoom" data-id="${k}" data-n="${x}" data-mode="${follow?'follow':'move'}" aria-label="Povečaj prikaz">${gymPhoto(k,x,'',follow)}${icon('zoom',22)}</button>`;
 return head(warmUp(k)?'Ogrevanje':'Izvedba vaje')+`<div class="modal-body move-detail">
 <h2>${e.title}</h2><p class="meta">${e.target}</p>
 <div class="tags"><span>${repsLabel(k)}</span>${e.rest?`<span>Počitek ${e.rest} s</span>`:''}</div>${maxSets}
 ${[0,1].map(x=>`<section class="motion"><h3>${x===0?'Začetni položaj':'Izvedba'}</h3>
 ${pic(x)}<p>${x?e.second:e.first}</p></section>`).join('')}
 ${e.follow?`<section class="motion"><h3>${e.follow[1]}</h3>${pic(1,true)}<p>${e.follow[2]}</p></section>`:''}
 <p class="tip">${e.warning}</p>
 ${photoSources.map(src=>`<p class="hint">${safeLink('https://github.com/yuhonas/free-exercise-db/tree/main/exercises/'+src,'Free Exercise DB · '+src.replaceAll('_',' '))}</p>`).join('')}
 </div>
 ${warmUp(k)?'':`<div class="modal-foot training-controls">
 ${e.hold?`<div class="clock-modes segmented" role="group" aria-label="Način časovnika">${[e.hold,e.rest].map((v,i)=>`<button data-action="timer-type" data-n="${v}" aria-pressed="${(p.seconds||e.rest)===v}">${i?'Počitek':'Zadržek'} · ${v} s</button>`).join('')}</div>`:''}
 ${clock?`<div class="timer"><span id="seconds">${displayTime(clock)}</span><button class="lite" id="timer-btn" data-action="timer">Začni</button>${control('reset-timer','undo','Ponastavi časovnik')}</div>`:''}
 <div class="sets">${Array.from({length:n},(_,i)=>`<button data-action="set" aria-label="${n>1?(i+1)+'. serija':'Opravljeno'}" aria-pressed="${!!(mask&(1<<i))}" data-id="${k}" data-n="${i}">${icon('check',16)}${n>1?i+1+'. serija':'Opravljeno'}</button>`).join('')}</div></div>`}`;
}
function plankView(p){
 if(p.index>=PLANKS.length){
  const n=PLANKS.filter(k=>isDone(p.date,k)).length;
  return head('Planki')+`<div class="modal-body sequence finish-seq"><img src="./assets/cherries.svg" alt=""><h2>${n===9?'Planki so za tabo!':n+' od 9 intervalov'}</h2>
  <p>${n===9?'Sledijo pulzi, dead bug, dotiki prstov in izmenični zamahi.':'Preskočeni intervali so ostali brez kljukice. Lahko jih opraviš pozneje.'}</p>
  <button class="primary" data-action="floor">Nadaljuj na podlogi</button>
  <button class="text-btn" data-action="step-jump" data-n="0">Ponovi od začetka</button></div>`;
 }
 const k=PLANKS[p.index],e=EX[k],after=EX[PLANKS[p.index+1]];
 return head('Trebuh B · planki')+`<div class="modal-body sequence">
 <div class="ticks" aria-hidden="true">${PLANKS.map((id,j)=>`<i class="${j===p.index?'now':isDone(p.date,id)?'checked':''}" style="flex:${EX[id].seconds}"></i>`).join('')}</div>
 <div class="label">Interval ${p.index+1} / 9</div>
 <h2 aria-live="polite">${e.title}</h2>
 ${gymPhoto(k,1)}
 <div class="big-clock" id="plank-clock" role="timer">${displayTime(e.seconds)}</div>
 <p class="then">Sledi <b>${after?after.title+' · '+after.seconds+' s':'vadba na podlogi'}</b></p>
 <p>${e.second}</p>
 <button class="cue" data-action="sound" aria-pressed="${!!p.audible}" ${p.noAudio?'disabled':''}>${p.noAudio?'Zvok ni na voljo':p.audible?'Zvok ob menjavi vklopljen':'Vklopi zvok ob menjavi'}</button>
 <p class="hint">Vaje se menjajo samodejno. Za odmor tapni Premor. Preskočeni intervali ostanejo brez kljukice.</p>
 </div><div class="modal-foot seq-nav">
 ${control('step-jump','left','Nazaj za en interval',`data-n="${p.index-1}" ${p.index?'':'disabled'}`)}
 <button class="primary" data-action="plank-toggle" id="plank-control">${p.end?'Premor':p.left===e.seconds*1000?'Začni':'Nadaljuj'}</button>
 ${control('step-jump','right','Preskoči interval',`data-n="${p.index+1}"`)}
 ${control('step-jump','undo','Ponastavi interval',`data-n="${p.index}"`)}
 </div>`;
}
function guide(){
 return head('Kako prilagodim vadbo?')+`<div class="modal-body prose">
 <h3>Noge in zadnjica</h3><p>V ponedeljek po desetih minutah kardia sledijo tri vaje na Smithovi napravi, izteg trupa in odmik kolkov. Četrtek je namenjen zadnji strani stegen, potisku z nogami in mečem. Sobota je privzeto prosta. Če te noge še bolijo, preskoči dodatno vadbo.</p>
 <h3>Trebuh A ali B</h3><p>Ob torkih se tedensko izmenjujeta A in B. Izbiro lahko spremeniš za en datum. Pri A izberi dve ali tri serije. Dvojici vaj izvedi povezano. Pri B uporabi časovnik za devet zaporednih intervalov, nato naredi še štiri vaje na podlogi. Pri obeh različicah zaključi z 20–30 minutami kolesa.</p>
 <h3>Roke in zgornji del</h3><p>Med sredinim in nedeljskim treningom imaš v petek tri serije na vajo. V podrobnostih vsake vaje lahko izbereš četrto. Dodaj jo le tam, kjer po treh še vedno ohranjaš dobro izvedbo. Če ramena ali komolci niso spočiti, skrajšaj trening ali počivaj.</p>
 <h3>Kako težko?</h3><p>Po ogrevanju preizkusi prvi težji gib z lažjim bremenom. Izberi težo, s katero bi ob koncu serije zmogla še približno dve pravilni ponovitvi. Pri povezanih serijah uporabi toliko manjšo težo, da nadzoruješ tudi zadnji del.</p>
 <p>Ko s pravilno tehniko zmoreš zgornje število ponovitev v vseh serijah dvakrat zapored, naslednjič dodaj najmanjši razpoložljiv korak teže. Med serijami počivaj dlje, če to potrebuješ.</p>
 <p>Ob ostri bolečini, omotici ali izgubi nadzora prekini. Pri neznanih vajah naj ti trener v živo preveri položaj in nastavitev naprave. Ob poškodbi vadbo uskladi s fizioterapevtom.</p>
 <p class="tip">Jedilnik je ocena. Pri več intenzivnih treningih je lahko 1600 kcal premalo. Ob vztrajni utrujenosti, slabši regeneraciji ali spremembah cikla se posvetuj z zdravnikom ali športnim dietetikom.</p>
 <h3>Viri za vadbo</h3>
 <div class="sources">${safeLink('https://acsm.org/resistance-training-guidelines-update-2026/','ACSM · vadba za moč, 2026')}${safeLink('https://pubmed.ncbi.nlm.nih.gov/40276368/','Pregled raziskav o vadbi zadnjice, 2025')}${safeLink('https://www.cdc.gov/physical-activity-basics/measuring/index.html','CDC · intenzivnost vadbe')}${safeLink('https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/weight-training/art-20045842','Mayo Clinic · varna izvedba')}${safeLink('https://bjsm.bmj.com/content/57/17/1073','MOK · energijska razpoložljivost')}${safeLink('https://www.acefitness.org/resources/everyone/exercise-library/366/bulgarian-split-squat/','ACE · bolgarski počep')}${safeLink('https://www.acefitness.org/resources/everyone/blog/6327/plank-variations-5-plank-variations-to-strengthen-your-core/','ACE · izvedbe planka')}${safeLink('https://repfitness.com/blogs/guides/smith-machine-hip-thrust','Dvig bokov na Smithu')}${safeLink('https://github.com/yuhonas/free-exercise-db','Free Exercise DB · viri fotografij')}</div></div>`;
}
function nutritionGuide(){
 return head('Dnevni seštevek')+`<div class="modal-body prose"><h3>${niceDay(selected)}</h3>${stats(totals(menu(selected)))}
 <p>Prikaz vključuje vse štiri načrtovane obroke. Krog prikazuje deleže energije iz beljakovin, ogljikovih hidratov in maščob po približku 4, 4 in 9 kcal na gram. Vlaknine so prikazane posebej.</p>
 <p>Izhodišče jedilnika je okoli 1600 kcal, 90 g beljakovin, 180 g ogljikovih hidratov in 50 g maščob. Potrebe so individualne, ob intenzivni vadbi pa so lahko višje.</p>
 <p>Všteti so tudi olje, namazi in čokolada. Voda, ščep začimb in dodatne pijače niso všteti. Seštevki so zaokroženi na koncu, zato lahko odstopajo od vsote prikazanih številk. Vrednosti preveri na embalaži izbranih izdelkov.</p>
 <h3>Viri</h3><div class="sources">${safeLink('https://fdc.nal.usda.gov/','USDA · vrednosti živil')}${safeLink('https://www.prehrana.si/sestavine-zivil/energijska-vrednost','Prehrana.si · energijska vrednost')}${safeLink(FOODLINKS.nijz1,'NIJZ · ohlajanje')}${safeLink(FOODLINKS.nijz2,'NIJZ · pogrevanje')}${safeLink(FOODLINKS.berry,'FSAI · zamrznjeno jagodičevje')}${safeLink(FOODLINKS.temp,'FoodSafety.gov · temperature')}</div></div>`;
}
function accountPanel(p){
 const mode=p.mode||'login',guest=localRead(storageKey+'guest').data||{};
 return head('Moj profil')+`<div class="modal-body prose">
 <form id="personalize"><label>Kako naj te kličem?<input name="name" maxlength="24" placeholder="Tvoje ime" autocomplete="given-name" value="${esc(nameShown())}"></label>
 <label>Jedilnik za teden ${range(selected)}<select name="week">
 ${[0,1].map(n=>`<option value="${n}" ${weekIdx(selected)===n?'selected':''}>${n+1}. teden</option>`).join('')}</select></label>
 <p class="hint">Tedna se izmenjujeta ob ponedeljkih. Tvoje menjave veljajo za izbrani datum.</p>
 <button class="lite">Shrani nastavitve</button></form>
 <hr><h3>${account?'Moj račun':'Shranjevanje'}</h3>
 <p id="sync-state">${syncStatus()}</p>
 ${account?`<p>${esc(account.email)}</p>${Object.keys(guest).some(k=>guest[k]!=null)?'<button class="text-btn" data-action="import-guest">Prenesi lokalne vnose v račun</button>':''}
 <button class="lite" data-action="logout">Odjava</button>`:configured?`<p class="hint">Uporabi isti račun Češnjice na telefonu in računalniku. Lokalni vnosi so ločeni, po prijavi jih lahko preneseš v račun.</p>
 <div class="segmented">${[['login','Prijava'],['register','Nov račun'],['reset','Novo geslo']].map(([key,t])=>`<button data-action="auth-mode" data-mode="${key}" aria-pressed="${mode===key}">${t}</button>`).join('')}</div>
 <form id="auth" data-mode="${mode}"><label>E-naslov<input type="email" name="email" required autocomplete="email"></label>
 ${mode==='reset'?'':`<label>Geslo${mode==='register'?' · vsaj 8 znakov':''}<input type="password"  name="password" required ${mode==='register'?'minlength="8"':''} autocomplete="${mode==='register'?'new-password':'current-password'}"></label>`}
 <p id="auth-status" role="status"></p><button class="primary" type="submit">${mode==='login'?'Prijavi se':mode==='register'?'Ustvari račun':'Pošlji povezavo'}</button></form>`:`<p>Vnosi se shranjujejo v tem brskalniku. Prijava in povezava med napravami bosta na voljo po nastavitvi Firebase.</p>`}
 <hr><button class="text-btn" data-action="install">${icon('phone',18)} Namestitev na telefon</button></div>`;
}
function installPanel(){
 const installed=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 return head('Češnjica na telefonu')+`<div class="modal-body prose"><img class="appicon" alt="" src="./assets/icon-180.png">
 ${installed?'<h3>Aplikacija je že odprta z začetnega zaslona.</h3>':`${installEvent?'<button class="primary" data-action="prompt">Namesti aplikacijo</button>':''}
 <h3>iPhone · Safari</h3><p>Odpri stran v Safariju in tapni <b>Deli</b> ${icon('share',18)}. Izberi <b>Dodaj na začetni zaslon</b>. Če se prikaže izbira, omogoči odpiranje kot spletno aplikacijo in tapni <b>Dodaj</b>.</p>
 <h3>Android · Chrome</h3><p>Odpri stran v Chromu. V meniju <b>⋮</b> izberi <b>Dodaj na začetni zaslon</b> ali <b>Namesti aplikacijo</b> in potrdi.</p>`}
 <p class="tip">Prvič jo odpri s povezavo v internet. Slike vaj se shranijo sproti. Če uporabljaš lokalno shranjevanje, začni z vnosom podatkov v nameščeni aplikaciji.</p>
 <div class="sources">${safeLink('https://support.apple.com/guide/iphone/iphea86e5236/ios','Apple · Safari')}${safeLink('https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=sl','Google · Chrome')}</div></div>`;
}
function panelContent(p){
 switch(p.type){
 case 'recipe':return recipeBody(p);
 case 'swap':return head('Zamenjaj obrok')+`<div class="modal-body swap-list"><p>${types[p.i]} · <b>${esc(MEALS[menu(selected)[p.i]].short)}</b></p>${filters(p.cat,p.q)}<div id="options">${swapList(p)}</div></div>`;
 case 'schedule':return head('Dodaj na jedilnik')+`<form id="plan"><div class="modal-body"><h3>${MEALS[p.id].title}</h3>
 <div class="fields"><label>Datum<input name="date" type="date" min="1901-01-01" max="9998-12-01" value="${p.d}" required></label>
 <label>Obrok<select name="slot">${types.map((s,i)=>`<option value="${i}" ${p.i===i?'selected':''}>${s}</option>`).join('')}</select></label></div>
 <div id="plan-preview">${addPreview(p)}</div></div><div class="modal-foot"><button class="primary" type="submit">Potrdi zamenjavo</button></div></form>`;
 case 'exercise':return moveDetail(p);
 case 'planks':return plankView(p);
 case 'zoom':{
  const e=EX[p.k],follow=p.mode==='follow';
  return head(follow?e.follow[1]:e.title)+`<div class="full-photo">${gymPhoto(p.k,p.n,'',follow)}<p>${follow?e.follow[2]:p.n?e.second:e.first}</p></div>`;
 }
 case 'guide':return guide();
 case 'nutrition':return nutritionGuide();
 case 'install':return installPanel();
 case 'account':return accountPanel(p);
 case 'confirm':return head(p.title)+`<div class="modal-body"><p>${p.text}</p><div class="confirm"><button class="lite" data-action="back">Prekliči</button><button class="primary" data-action="confirm">${p.button}</button></div></div>`;
 }
}
