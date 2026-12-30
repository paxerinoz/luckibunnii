'use strict';
// Mirujoče sheme gibov. Koordinate opisujejo sklepe v posameznem položaju.
// Različna odtenka ločita bližnjo in oddaljeno nogo.
function movementDiagram(key,step,alt){
 const pink='#cc426a',skin='#c07b5b',dark='#8f523e',hair='#452d40',pants='#604580',far='#9676af',sole='#4c355e',ink='#a51e47';
 const path=(d,c,w,fill='none',attr='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" '+attr+'/>';
 const line=(pts,c,w)=>path('M'+pts.map(p=>p.join(' ')).join('L'),c,w);
 const dot=([x,y],r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const rect=(x,y,w,h,fill,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
 const mid=(p,q,r=.5)=>[p[0]+(q[0]-p[0])*r,p[1]+(q[1]-p[1])*r];
 const arm=(s,e,w,c=skin)=>line([s,e],c,13)+line([e,w],c,10)+dot(w,5.5,c);
 const leg=(h,k,a,toe,c=pants)=>line([h,k],c,24)+line([mid(h,k,.45),k],c,19)+line([k,a],c,15)+line([mid(k,a,.23),mid(k,a,.53)],c,17)+line([a,toe],sole,13)+line([a,toe],'#fffdfa',10)+dot(a,5,pink);
 const head=(s,h,rot)=>line([s,h],skin,13)+'<g transform="translate('+h.join(' ')+') rotate('+rot+')">'+
   path('M-9 -6 Q-25 -22 -23 -6 Q-19 0 -29 8 Q-9 13 -9 -6',hair,1,hair)+dot([-14,-6],4,pink)+
   dot([0,-1],16,hair)+path('M-4 -5 Q6 -4 10 -11 L14 -3 17 2 14 3 Q13 14 7 14 Q-6 13 -7 2Z',skin,1,skin)+dot([10,-2],1.2,hair)+dot([-3,1],3,'#da9a7a')+'</g>';
 const torso=(s,h,f,rot)=>line([s,h],skin,27)+line([s,mid(s,h,.57)],pink,32)+line([mid(s,h,.49),mid(s,h,.53)],ink,31)+line([mid(s,h,.83),h],pants,32)+head(s,f,rot);
 const arrow=(d,tip)=>path(d,ink,3.8,'none','stroke-dasharray="4 5"')+path(tip,ink,3.5);
 const mat=rect(21,184,318,7,'#cdabcd')+rect(30,184,290,3,'#e1cce3');
 let art='',flip=false;
 if(['plank','sideR','sideL','liftR','liftL','up','rotate'].includes(key)){
  const side=key.startsWith('side'),lift=key.startsWith('lift')&&step,up=key==='up'&&step;
  flip=key.endsWith('L');
  const s=up?[107,85]:[107,121], h=up?[182,114]:side&&!step?[182,164]:[184,136], a=[304,159];
  const k=mid(h,a),toe=[298,178],el=up?[108,131]:[107,178],wr=up?[111,178]:[52,178];
  if(side){
   art=arm(s,el,wr,dark)+leg(h,k,a,[320,177])+torso(s,h,[75,115],13)+arm([111,110],[147,91],[180,h[1]-11]);
   if(!step)art+=arrow('M203 131V87','M196 94L203 85 210 94');
  }else{
   const move=lift?[306,121]:[301,154];
   art=arm([115,s[1]-3],[el[0]+11,el[1]-6],[wr[0]+12,wr[1]-6],dark)+
   leg(h,mid(h,move),move,lift?[308,142]:[309,173],far)+leg(h,k,a,toe)+torso(s,h,up?[80,73]:[77,114],68)+arm(s,el,wr);
   if(up)art+=line([wr,[93,178]],skin,10);
   if(key==='up'&&!step)art+=arrow('M124 92 V53','M117 60L124 51 131 60');
   if(lift)art+=arrow('M276 101V73','M269 80L276 71 283 80');
   if(key==='rotate'&&step){
    art+=path('M171 133 Q188 114 199 143',far,14)+arrow('M156 85C186 60 238 78 215 122','M211 109L214 124 228 121');
   }
  }
  if(key==='plank'&&step)art+=path('M95 91L312 133',ink,2,'none','stroke-dasharray="5 6"');
 }else if(key==='smith'){
  const s=[91,113],h=step?[174,111]:[174,146],k=step?[243,110]:[231,110];
  art=rect(167,20,14,164,'#95869e')+rect(171,22,4,162,'#c7bdce')+rect(150,178,48,7,sole)+rect(29,125,81,14,sole)+rect(41,137,9,47,'#79678a')+rect(94,137,9,47,'#79678a');
  art+=leg(h,k,[250,174],[275,177])+torso(s,h,[59,104],-43)+arm(s,[122,100],[162,h[1]-13])+dot(h,30,sole)+dot(h,24,pants)+dot(h,12,'#b3a0c9')+dot(h,7,'white');
  if(!step)art+=arrow('M173 94V55','M165 61L173 53 181 61');
  else art+=path('M87 71H246',ink,2,'none','stroke-dasharray="5 6"');
 }else if(key==='hang'){
  const s=[129,94],h=[130,168],a=step?[253,168]:[131,290];
  art='<g transform="translate(48 -1) scale(.61)">'+rect(94,6,9,298,sole)+Array.from({length:11},(_,i)=>rect(96,10+27*i,17,8,'#97664b')).join('')+leg(h,mid(h,a),a,step?[255,147]:[154,294])+torso(s,h,[130,64],2)+arm(s,[122,56],[107,15]);
  if(!step)art+=arrow('M183 275Q224 260 233 207','M222 217L234 204 241 219');
  art+='</g>';
 }else{
  const lower=key==='lower',straight=key==='toes',double=key==='double',hollow=key==='hollow',slide=key==='slide';
  const h=[170,168],s=lower?[104,118]:hollow?[94,144]:double?[94,165]:[94,step?(straight?132:142):key==='pulse'?152:165];
  const f=lower?[76,100]:[s[0]-30,s[1]-((step&&!double)||hollow?16:6)];
  let k=[215,113],a=[259,174],t=[278,178],e=[137,172],w=[183,173];
  if(straight||lower){
   a=lower&&step?[287,139]:[184,43];k=mid(h,a);t=[a[0]+(lower&&step?1:-21),a[1]-6];
   if(lower){e=[101,178];w=[50,178]}else{e=[s[0]+(step?25:3),s[1]-40];w=[s[0]+(step?56:5),s[1]-83]}
  }else if(double||hollow){
   a=double?[278,107]:[285,126];k=mid(h,a);t=[a[0]+11,a[1]-16];
   if(double){e=[96,121];w=[98,76]}else{e=[133,137];w=[178,134]}
  }else if(slide){
   e=step?[140,126]:[132,149];w=step?[190,119]:[177,142];
  }else{e=[135,s[1]+3];w=[184,s[1]+2]}
  art=leg(h,k,a,t)+torso(s,h,f,lower?-35:-59)+arm(s,e,w);
  if(lower&&!step)art+=arrow('M219 50Q282 76 286 113','M276 103L287 116 294 101');
  if((straight||slide||key==='pulse')&&!step)art+=arrow('M55 115Q56 92 74 78','M61 78L76 76 75 90');
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" class="pose" role="img" aria-label="'+esc(alt)+'" viewBox="0 0 360 214" stroke-linecap="round" stroke-linejoin="round"><rect width="360" height="214" fill="#fbf4f3"/>'+mat+(flip?'<g transform="translate(360 0) scale(-1 1)">'+art+'</g>':art)+'</svg>';
}
