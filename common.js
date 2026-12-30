'use strict';
const $=q=>document.querySelector(q);
const esc=v=>String(v??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svgPaths={
 menu:'M3 3v5a3 3 0 0 0 6 0V3M6 3v18M20 21V3c-3 1-5 5-5 10h5',
 book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14m-7-11 4 .5M5 13l4 .5',
 bag:'M3 10h18l-2 9a2 2 0 0 1-2 1H7a2 2 0 0 1-2-1zM2 10h20M6 10l4-7m8 7-4-7m-5 11 .4 2.5m5.6-2.5-.4 2.5',
 gym:'M6 4 4 6a1 1 0 0 0 0 1.4l3 3a1 1 0 0 0 1.4 0l2-2a1 1 0 0 0 0-1.4l-3-3A1 1 0 0 0 6 4ZM15.6 13.6l-2 2a1 1 0 0 0 0 1.4l3 3a1 1 0 0 0 1.4 0l2-2a1 1 0 0 0 0-1.4l-3-3a1 1 0 0 0-1.4 0ZM2 7l5-5m10 20 5-5M9.5 9.5l5 5M7 10l3-3m4 10 3-3',
 dumb:'M2 10V7h3V4h3v16H5v-3H2v-3m20-4V7h-3V4h-3v16h3v-3h3v-3M8 10.5h8M8 13.5h8M5 7v10M19 7v10M2 10v4m20-4v4',
 phone:'M7 2h10a1.5 1.5 0 0 1 1.5 1.5v17A1.5 1.5 0 0 1 17 22H7a1.5 1.5 0 0 1-1.5-1.5v-17A1.5 1.5 0 0 1 7 2Zm4 16.5h2',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4.5 21c0-9 15-9 15 0',
 clock:'M12 2a10 10 0 1 0 .01 0M12 6.5V12l3.5 2',
 kcal:'M13 2C14 9 6 9 8 14c-2-1-2.5-3-2-5C1 15 5 22 12 22c8 0 11-9 5-15 .5 2-.2 3.5-1.4 4C17 6 13 2 13 2Z',
 swap:'M3 10a9 9 0 0 1 15.5-4L21 8.5M21 3v5.5h-5.5M21 14a9 9 0 0 1-15.5 4L3 15.5M3 21v-5.5h5.5',
 heart:'M20 5c-2-2-5.6-2.2-8 1.2C9.6 2.8 6 3 4 5 .8 8.2 2 12.1 4.7 14.8L12 21l7.3-6.2C22 12.1 23.2 8.2 20 5z',
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7', down:'M5 9l7 7 7-7',x:'M5 5l14 14m0-14L5 19',
 calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3-3v6m8-6v6M3 11h18',
 plus:'M4 12h16M12 4v16',minus:'M5 12h14',check:'M4 12.2l5 5L20 6',
 close:'M6 6l12 12M6 18 18 6',info:'M12 2a10 10 0 1 0 .01 0M12 16v-5m0-3.5v.1',
 morning:'M2 17h20M6 21h12m-5-15V2m-4 3 3-3 3 3M5 10 3 8m16 2 2-2M6.5 17a5.5 5.5 0 1 1 11 0',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Zm-5-10v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 apple:'M12 8C4 3 1 13 7 20c1.6 2 3 .3 5 .3s3.4 1.7 5-.3c6-7 3-17-5-12Zm0 0q1-4-2-6m3 3q4 .5 5-3-4-.5-5 3Z',
 moon:'M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14ZM17 2v6m-3-3h6',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2.2 5.3L21 21',
 share:'M12 15V2M8 6l4-4 4 4M7 10H4v11h16V10h-3',zoom:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0Zm-2 5 6 6M7 10h6m-3-3v6',
 list:'m3 6 1.5 1.5L7 4M10 6h11M3 12l1.5 1.5L7 10m3 2h11M3 18l1.5 1.5L7 16m3 2h11',
 play:'M7 4v16l13-8z',pause:'M8 5v14m8-14v14',undo:'M4 5v6h6M4 11a9 9 0 1 1 1 6'
};
const icon=(name,size=20,cls='')=>`<svg class="icon ${cls}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${svgPaths[name]}"/></svg>`;
const sketch=`<svg class="sketch" aria-hidden="true" viewBox="0 0 64 54" fill="none" stroke="currentColor" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round"><path d="M26 48C17 42-1 24 6 14c5-7 14-1 18 9C33-6 55 2 44 20 39 29 32 35 26 48Z"/><path d="M50 30l9-4m-9 12 8 3"/></svg>`;
const tabs=['Jedilnik','Recepti','Nakupi','Vadba'],tabIcons=['menu','book','bag','dumb'];
const types=['Zajtrk','Kosilo','Malica','Večerja'],typeIcons=['morning','sun','apple','moon'];
const weekdays=['Ponedeljek','Torek','Sreda','Četrtek','Petek','Sobota','Nedelja'],abbr=['Pon','Tor','Sre','Čet','Pet','Sob','Ned'];
const months=['januar','februar','marec','april','maj','junij','julij','avgust','september','oktober','november','december'];
const shortMonths=['jan.','feb.','mar.','apr.','maj','jun.','jul.','avg.','sep.','okt.','nov.','dec.'];
const macroNames=['Energija','Beljakovine','Ogljikovi hidrati','Maščobe','Vlaknine'];
const screens=['jedilnik','recepti','nakupi','vadba'];
const pad=n=>String(n).padStart(2,'0');
function todayLocal(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`}
const midnight=d=>Date.parse(d+'T00:00:00Z'),asDate=d=>new Date(midnight(d));
const add=(d,days)=>new Date(midnight(d)+86400000*days).toISOString().slice(0,10);
const dow=d=>(asDate(d).getUTCDay()+6)%7, monday=d=>add(d,-dow(d));
const dayNum=d=>Number(d.slice(8)),monthNum=d=>Number(d.slice(5,7))-1;
const niceDay=d=>`${weekdays[dow(d)]}, ${dayNum(d)}. ${months[monthNum(d)]}`;
function range(d,n=7){const a=monday(d),b=add(a,n-1);return `${dayNum(a)}.${monthNum(a)===monthNum(b)?'':' '+shortMonths[monthNum(a)]} – ${dayNum(b)}. ${shortMonths[monthNum(b)]} ${b.slice(0,4)}`}
function validDate(d){return /^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(midnight(d))&&d>'1900-01-01'&&d<'9999-12-01'}
const weekIdx=d=>(((midnight(monday(d))-midnight('2026-12-28'))/604800000+(state.shift?1:0))%2+2)%2;
const programmed=d=>PLAN[weekIdx(d)*7+dow(d)];
const mealKey=(d,i)=>'meal_'+d+'_'+i;
const hasMeal=id=>Object.hasOwn(MEALS,id);
const menu=d=>programmed(d).map((id,i)=>hasMeal(state[mealKey(d,i)])?state[mealKey(d,i)]:id);
const rounded=n=>Math.floor(n+0.50000001);
const totals=ids=>[0,1,2,3,4].map(i=>rounded(ids.reduce((s,id)=>s+MEALS[id].macros[i],0)));
const energy=id=>rounded(MEALS[id].macros[0]);
const slotOf=id=>id.startsWith('Z')?0:id.startsWith('M')?2:1;
const mealGroup=id=>['Zajtrki','Glavne jedi','Malice'][slotOf(id)];
const searchKey=str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const indexMeals=Object.fromEntries(Object.entries(MEALS).map(([id,m])=>[id,searchKey([m.title,m.short,...Object.keys(m.grams).map(k=>ITEMS[k]),id.startsWith('R')?'ribe riba':''].join(' '))]));
const order=['Z3','Z4','Z1','Z2','Z5','Z6','R1','V2','V4','P1','V5','P2','V7','R2','V1','J1','V3','J2','R3','V6','V8','M4','M3','M1','M5','M2','M6'];
const atlas=['Z3','P1','M4','V5','Z4','P2','M2','J1','Z1','R1','M3','Z5','R3','Z6','V2','M1','V4','Z2','V3','M6','R2','V6','M5','V1','V7','V8','J2'];
const groups=[['Sadje in zelenjava','avo appl ban ber zuc tom car lem on gar pot pea spi'],['Kruh, mlečno in jajca','bre skyr egg moz bri bur buf'],['Ribe in meso','sal hak tun chi'],['Za v shrambo','oat noo cou gno len pas bean pb cho oil'],['Začimbe po okusu','salt pep cin oreg pap curry']];
function ingredients(d){
 const result={};
 for(let a=0;a<7;a++)for(const id of menu(add(monday(d),a))){
   const m=MEALS[id];
   for(const [k,v] of Object.entries(m.grams)) result[k]=(result[k]||0)+v;
   for(const k of m.spices)result[k]=1;
 }
 return result;
}
const boughtKey=(d,k)=>'got_'+monday(d)+'_'+k;
function shopRows(d,n){
 const weeks=[monday(d)]; if(n===14)weeks.push(add(monday(d),7));
 const baskets=weeks.map(ingredients);
 const list=groups.map(([label,keys],i)=>({label,rows:keys.split(' ').map(k=>{
    const qty=baskets.map(x=>x[k]||0),sum=qty.reduce((x,y)=>x+y,0);
    if(!sum)return null;
    const checks=weeks.map((w,idx)=>[boughtKey(w,k),qty[idx]]).filter(x=>x[1]>0);
    const missing=checks.filter(([key,v])=>!(state[key]>=v-0.001));
    return {k,name:ITEMS[k],sum,spice:i===4,checks,done:!missing.length,left:missing.reduce((s,x)=>s+x[1],0)};
 }).filter(Boolean)}));
 const extras=Object.keys(state).filter(k=>weeks.some(w=>k.startsWith('extra_'+w+'_'))&&typeof state[k]==='string'&&state[k].length).sort().map(k=>({k,name:state[k],checks:[['ok_'+k,1]],done:!!state['ok_'+k],custom:true}));
 if(extras.length)list.unshift({label:'Moji dodatki',rows:extras});
 return list;
}
const qtyText=(k,v)=>k==='egg'?`${rounded(v/50)} kos`:`${rounded(v)} g`;
function kind(d){
 const base=SPLIT[dow(d)];
 if(base==='core'){
  const opt=state['abs_'+d];
  if(opt==='coreA'||opt==='coreB')return opt;
  return ((midnight(monday(d))-midnight('2026-12-28'))/604800000)%2===0?'coreA':'coreB';
 }
 return base==='rest'&&state['mini_'+d]?'mini':base;
}
const workout=d=>SESSIONS[kind(d)];
const fromSet=(d,k)=>Number(state['set_'+d+'_'+k]||0);
const coreRounds=d=>state['rounds_'+d]===2?2:3;
const upperMove=k=>SESSIONS.upper.moves.includes(k);
const setCount=(d,k)=>A_CORE.includes(k)?coreRounds(d):upperMove(k)&&state['four_'+d+'_'+k]?4:EX[k].sets;
const setMask=(d,k)=>(1<<setCount(d,k))-1;
function isDone(d,k){const required=setMask(d,k);return (fromSet(d,k)&required)===required}
function isWorkoutDone(d){const w=workout(d);return w.moves.length?w.moves.every(k=>isDone(d,k)):!!state['finish_'+d+'_'+kind(d)]}
const sessionLength=s=>s.moves.length?`${s.time} · ${s.moves.length} ${['','vaja','vaji','vaje','vaje'][s.moves.length]||'vaj'}`:s.time;
const safeLink=(url,title)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`;
let today=todayLocal(),selected=today,tab=0,shoppingDays=7,onlyNeeded=false,cat='Vse',query='',panels=[],noticeTimeout,undoAction,installEvent,restTimer=null;
const panel=()=>panels.at(-1),main=$('#main'),dialog=$('#modal');
function picture(id,cls=''){
 const index=atlas.indexOf(id),x=index%3,y=Math.floor((index%9)/3);
 return `<span class="photo ${cls}" role="img" aria-label="${MEALS[id].title}"><span class="crop"><img alt="" src="./assets/jedi-${1+Math.floor(index/9)}.webp" style="--col:${x};--row:${y}"></span></span>`;
}
const control=(cmd,ic,label,more='',cls='')=>`<button class="ic ${cls}" type="button" aria-label="${esc(label)}" title="${esc(label)}" data-action="${cmd}" ${more}>${icon(ic)}</button>`;
const meta=id=>`<span class="meta">${icon('clock',16)}${MEALS[id].mins} min${id==='Z1'?' + noč':''}<i></i>${icon('kcal',16)}${energy(id)} kcal</span>`;
const mealAttr=(id,i=-1)=>`data-id="${id}" data-slot="${i}"`;
function newPlan(d,i,id){let m=menu(d);m[i]=id;return totals(m)}
function notice(msg,undo=null){
 clearTimeout(noticeTimeout);undoAction=undo;const el=$('#notice');
 el.innerHTML=esc(msg)+(undo?' <button data-action="undo">Razveljavi</button>':'');el.classList.add('on');
 noticeTimeout=setTimeout(clearNotice,undo?5500:3000);
}
function clearNotice(){$('#notice').classList.remove('on');undoAction=null}
function nameShown(){return typeof state.name==='string'?state.name.trim().slice(0,26):''}

