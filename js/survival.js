// ===== เลือกอาวุธ / กระเป๋า / คนรอดชีวิต / AI ซอมบี้ / หลอดเลือด =====
let noiseT=0,arrT=0,bagT=0;const SV=[],NAMEL=['สมชาย','สมหญิง','ลุงแดง','ป้าน้อย','น้องบอล','พี่ต้น','ครูมาลี','หมอเก่ง'];
['man','woman'].forEach(g=>['walk','run','idle'].forEach(k=>{const a=A[g+'_'+k],t=new THREE.Texture(),im=new Image();t.asp=a.w/a.h;t.magFilter=t.minFilter=THREE.LinearFilter;im.onload=()=>{t.image=im;t.needsUpdate=true};im.src=a.src;TX[g+'_'+k]=t;SM[g+'_'+k]=new T.SpriteMaterial({map:t,fog:true,alphaTest:.4})}));
function spawnSV(x,z){const g=R()<.5?'man':'woman',s=new T.Sprite(SM[g+'_idle']);s.center.set(.5,0);s.position.set(x,0,z);sc.add(s);SV.push({s,x,z,g,st:'idle',fl:1,hurt:0,hp:3,max:3,m:'w',tx:x,tz:z,t:0,fed:0,fr:0,spot:null,nm:NAMEL[R()*8|0]})}
function genSurvivors(){for(let i=0,n=0;n<30&&i<500;i++){const c=R();let x,z;if(c<.4){const k=((R()*7|0)-3)*60;if(R()<.5){x=k+(R()-.5)*8;z=(R()-.5)*400}else{x=(R()-.5)*400;z=k+(R()-.5)*8}}else if(c<.8){const v=villages[R()*3|0];x=v[0]+(R()-.5)*140;z=v[1]+(R()-.5)*140}else{x=(R()-.5)*1900;z=4}if(free(x,z,1.5)){spawnSV(x,z);n++}}}
// ---- อาวุธ ----
function equip(t){if(!P.have[t]||P.gun==t)return;if(P.gun)P.mags[P.gun]=P.mag;P.gun=t;P.mag=P.mags[t];P.rel=0;$('gun').style.display=P.car?'none':'block';snd(300,.08,'square',.05)}
function pickGun(t){const f=!P.have[t];P.have[t]=1;if(f){P.mags[t]=GUN[t].n;P.res+=t=='mp5'?30:12}else P.bag.ammo=Math.min(30,P.bag.ammo+1);if(!P.gun)equip(t)}
once.Digit1=()=>equip('pistol');once.Digit2=()=>equip('rifle');once.Digit4=()=>equip('mp5');const gunCycle=()=>{const l=[...P.lg,...(P.have.pistol?['pistol']:[])];if(l.length<2)return;const i=l.indexOf(P.gun);equip(l[(i+1)%l.length])};
addEventListener('wheel',e=>{if(started&&!busy&&!P.car)gunCycle()});
// ---- UI ----
document.body.insertAdjacentHTML('beforeend',`<div id="tags"></div><div id="wbar" class="gl"><div class="ws" data-g="pistol"><img src="${A.pistol.src}"><b>1</b><small></small></div><div class="ws" data-g="rifle"><img src="${A.rifle.src}"><b>2</b><small></small></div><div class="ws" id="wbg"><span><i class="ic i-bag"></i></span><b>I</b></div></div>
<div id="bag"><div class="bh"><h2><i class="ic i-bag"></i> กระเป๋า</h2><button id="bx"><i class="ic i-close"></i></button></div><div id="bg"></div><div class="bf">คลิกเลือกไอเทม · <b>คลิกขวา</b> = ใช้ / ให้ของ · I ปิด</div></div><div id="cm"><button data-a="use"><i class="ic i-hand"></i> ใช้</button><button data-a="give"><i class="ic i-gift"></i> ให้ของ</button></div>`);
$('hint').insertAdjacentHTML('beforeend','<div><kbd>I</kbd> กระเป๋า <kbd>1</kbd>-<kbd>4</kbd> สลับอาวุธ <kbd>G</kbd> ให้อาหาร</div>');
document.querySelectorAll('#wbar .ws[data-g]').forEach(e=>e.onclick=()=>equip(e.dataset.g));$('wbg').onclick=()=>bagOpen()?closeBag():openBag();
const bagOpen=()=>$('bag').style.display=='block',ITM=[['food','อาหาร',A.food.src],['ammo','กระสุน',A.ammo.src],['wood','ไม้',A.wood.src]],cnt=k=>k=='wood'?P.wood:P.bag[k];let selK=null;
function renderBag(){let h='';const it=ITM.filter(i=>cnt(i[0])>0);for(let i=0;i<12;i++){const t=it[i];h+=t?`<div class="sl${selK==t[0]?' sel':''}" data-k="${t[0]}" title="${t[1]}"><img src="${t[2]}"><b>${cnt(t[0])}</b><small>${t[1]}</small></div>`:'<div class="sl em"></div>'}$('bg').innerHTML=h}
function openBag(){if(dead||!started||P.car||busy)return;document.exitPointerLock&&document.exitPointerLock();busy=1;bagT=performance.now();selK=null;renderBag();$('bag').style.display='block'}
function closeBag(){$('bag').style.display='none';$('cm').style.display='none';busy=0}
once.KeyI=once.Tab=openBag;$('bx').onclick=closeBag;
addEventListener('keydown',e=>{if(e.code=='Tab'&&started)e.preventDefault();if(bagOpen()&&performance.now()-bagT>80&&(e.code=='KeyI'||e.code=='Tab'||e.code=='Escape'))closeBag()});
function menuAt(k,x,y){selK=k;renderBag();const c=$('cm');c.style.left=Math.min(x,innerWidth-150)+'px';c.style.top=Math.min(y,innerHeight-110)+'px';c.style.display='block'}
$('bg').onclick=e=>{const s=e.target.closest('.sl:not(.em)');$('cm').style.display='none';if(!s)return;selK=s.dataset.k;renderBag();if(mobile)menuAt(selK,e.clientX,e.clientY)};
$('bg').oncontextmenu=e=>{e.preventDefault();const s=e.target.closest('.sl:not(.em)');if(s)menuAt(s.dataset.k,e.clientX,e.clientY)};
addEventListener('click',e=>{if(!e.target.closest('#cm,#bg'))$('cm').style.display='none'});
const nearSV=r=>{let b=null,bd=r;SV.forEach(s=>{const d=dist(P,s);if(d<bd){bd=d;b=s}});return b};
function feed(s){P.bag.food--;s.fed=1;s.fr=1;s.hp=s.max;msg('<i class="ic i-friend"></i> '+s.nm+' ขอบคุณ! เขาจะติดตามคุณไป');if(R()<.6){P.bag.ammo++;setTimeout(()=>msg('<i class="ic i-gift"></i> '+s.nm+' ให้กล่องกระสุนคุณ'),1800)}snd(700,.15,'sine')}
$('cm').onclick=e=>{const a=e.target.dataset.a,k=selK;$('cm').style.display='none';if(!a||!k)return;
 if(a=='use'){if(k=='food'){P.food=Math.min(100,P.food+35);P.bag.food--;msg('<i class="ic i-food"></i> กินอาหาร +35')}else if(k=='ammo'){P.res+=24;P.bag.ammo--;msg('<i class="ic i-gun"></i> เติมกระสุนสำรอง +24')}else if(k=='med'){if(P.hp>=100)msg('เลือดเต็มอยู่แล้ว');else{P.bag.med--;P.hp=Math.min(100,P.hp+45);msg('<i class="ic i-med"></i> ใช้ชุดปฐมพยาบาล +45')}}else if(k=='key')msg('กุญแจเครื่องบิน ไปที่เครื่องบินที่สนามบิน แล้วกดใช้');else msg('<i class="ic i-wood"></i> ไม้ใช้ขวางประตูบ้าน (กด B ที่ประตู)')}
 else{const s=nearSV(6);if(!s)msg('ไม่มีใครอยู่ใกล้ๆ ให้เดินเข้าไปหาคนรอดชีวิต');else if(k=='food'){if(s.fed)msg(s.nm+' อิ่มแล้ว');else feed(s)}else if(k=='med'){if(s.hp>=s.max)msg(s.nm+' ไม่ได้บาดเจ็บ');else{P.bag.med--;s.hp=s.max;msg('<i class="ic i-med"></i> รักษา '+s.nm+' แล้ว')}}else msg(s.nm+' ไม่ต้องการของชิ้นนี้')}
 selK=null;renderBag()};
once.KeyG=()=>{const s=nearSV(6);if(!s)return msg('ไม่มีคนรอดชีวิตอยู่ใกล้ๆ');if(s.fed)return msg(s.nm+' อิ่มแล้ว');if(P.bag.food<1)return msg('ไม่มีอาหารในกระเป๋า');feed(s)};
// ---- ตรวจสายตา / ซอมบี้ ----
function los(ax,az,bx,bz){const d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d/3);for(let i=1;i<n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;for(const b of boxes){if(!b.m)continue;if(b.tall===undefined)b.tall=b.m.geometry.parameters.height>2.5;if(b.tall&&x>b.x1&&x<b.x2&&z>b.z1&&z<b.z2)return false}}return true}
function zombiesUpdate(dt,night){noiseT-=dt;const tg=P.car?C:P,mv=keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD,rd=P.car?34+Math.abs(C.v):20*DET*(P.st==1?.55:P.st==2?.3:1)*(keys.ShiftLeft&&P.st==0&&mv?1.7:1);
 for(let i=Z.length-1;i>=0;i--){const q=Z[i],dx=tg.x-q.x,dz=tg.z-q.z,dd=Math.hypot(dx,dz)||1;
  if(!night){q.hp-=dt*.8;if(q.hp<=0){kill(i);continue}}if(dd>110){kill(i);continue}
  if(P.car&&Math.abs(C.v)>6&&dd<2.5){kill(i);snd(70,.2,'sawtooth',.15);continue}
  const heard=noiseT>0&&dd<60;if((dd<rd||heard)&&(heard||los(q.x,q.z,tg.x,tg.z))){q.aw=1;q.wt=5;q.wx=tg.x;q.wz=tg.z}else if(q.aw&&(q.wt-=dt)<=0)q.aw=0;
  let gx=q.x,gz=q.z,sp=0;
  if(q.aw){gx=q.wx;gz=q.wz;if(Math.hypot(gx-q.x,gz-q.z)>1.2)sp=q.spd||2.8}
  else{let b=null,bd=14;SV.forEach(s=>{const d=Math.hypot(s.x-q.x,s.z-q.z);if(d<(s.m=='h'?6:bd)&&d<bd&&los(q.x,q.z,s.x,s.z)){bd=d;b=s}});
   if(b){gx=b.x;gz=b.z;sp=2.6;if(bd<1.4)b.hp-=1.2*dt}else{q.t=(q.t||0)-dt;if(q.t<=0){q.t=3+R()*5;q.gx=q.x+(R()-.5)*24;q.gz=q.z+(R()-.5)*24;q.idle=R()<.4}if(!q.idle&&q.gx!=null&&Math.hypot(q.gx-q.x,q.gz-q.z)>1){gx=q.gx;gz=q.gz;sp=.8}}}
  if(sp){const mx=gx-q.x,mz=gz-q.z,md=Math.hypot(mx,mz)||1;q.x+=mx/md*sp*dt;q.z+=mz/md*sp*dt;push(q,.5)}
  if(q.aw&&dd<(P.car?2.6:1.4))P.hp-=(P.car?6:14)*(q.ty=='tank'?1.7:1)*DM*dt;
  if(q.hit>0){q.hit-=dt;if(q.ph>0)q.ph-=dt;q.s.material=q.ph>0?SM.zombie_punch:SM.zombie_hit}else if(q.s.material!==SM.zombie)q.s.material=SM.zombie;q.s.position.set(q.x,sp?Math.abs(Math.sin(tm*8+i))*.12:0,q.z)}}
// ---- คนรอดชีวิต ----
function svUpdate(dt,night){const dusk=night||((7+tm/12)%24)>=18;
 for(let i=SV.length-1;i>=0;i--){const s=SV[i];if(s.hp<=0){sc.remove(s.s);SV.splice(i,1);if(s.fr)msg('<i class="ic i-heart"></i> '+s.nm+' ถูกซอมบี้กัดตาย');continue}
  if(s.lh!=null&&s.hp<s.lh-.001)s.dm=.7;s.lh=s.hp;s.dm=Math.max(0,(s.dm||0)-dt);
  let tz=null,td=14;Z.forEach(q=>{const d=Math.hypot(q.x-s.x,q.z-s.z);if(d<td){td=d;tz=q}});
  let gx=s.x,gz=s.z,sp=0;
  if(tz&&td<(s.m=='h'?6:12)){s.m='f';gx=s.x+(s.x-tz.x);gz=s.z+(s.z-tz.z);sp=3.2}
  else if(s.fr){s.m='o';const d=dist(P,s);if(d>4){gx=P.x;gz=P.z;sp=d>15?4:2.8}}
  else if(dusk){if(!s.spot){let b=null,bd=1e9;for(const o of boxes){if(!o.m||o.hide)continue;const d=Math.hypot((o.x1+o.x2)/2-s.x,(o.z1+o.z2)/2-s.z);if(d<bd){bd=d;b=o}}s.spot=b?[b.x1-1.3,(b.z1+b.z2)/2]:[s.x,s.z]}
   if(Math.hypot(s.spot[0]-s.x,s.spot[1]-s.z)>1.2){gx=s.spot[0];gz=s.spot[1];sp=3.4;s.m='g'}else s.m='h'}
  else{s.m='w';s.spot=null;s.t-=dt;if(s.t<=0){s.t=3+R()*6;s.tx=R()<.35?s.x:s.x+(R()-.5)*30;s.tz=s.z+(R()-.5)*30}if(Math.hypot(s.tx-s.x,s.tz-s.z)>1){gx=s.tx;gz=s.tz;sp=1.3}}
  if(sp){const d=Math.hypot(gx-s.x,gz-s.z)||1;s.x=cl(s.x+(gx-s.x)/d*sp*dt,-1380,1380);s.z=cl(s.z+(gz-s.z)/d*sp*dt,-1380,1380);push(s,.5)}
  const st=sp>2.6?'run':sp>.1?'walk':'idle';if(sp>.1){const cr=Math.cos(cam.rotation.y),sr=-Math.sin(cam.rotation.y);s.face=((gx-s.x)*cr+(gz-s.z)*sr)>=0?1:-1}
  const tk=s.g+'_'+st;if(s.k!==tk){s.k=tk;s.s.material=SM[tk]}const hk=st=='run'?2:2.1;s.s.scale.set(hk*TX[tk].asp*(st=='idle'?1:s.face)*(1+(s.dm>0?.1*Math.sin(tm*60):0)),hk*(s.m=='h'&&st=='idle'?.7:1),1);s.s.position.set(s.x,sp?Math.abs(Math.sin(tm*(st=='run'?12:7)+i))*.12:0,s.z)}
 arrT-=dt;if(!dusk&&SV.length<16&&arrT<=0){arrT=6;const a=R()*6.28,r=80+R()*120,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;if(Math.abs(x)<1380&&Math.abs(z)<1380&&free(x,z,1.5))spawnSV(x,z)}}
// ---- หลอดเลือด/ป้ายเหนือหัว + แถบอาวุธ ----
const TG=[],V3=new T.Vector3();
function tag(i,sx,sy,h,hp,col){let e=TG[i];if(!e){e=TG[i]=document.createElement('div');e.className='tg';e.innerHTML='<div class="ti"></div><div class="tb"><i></i></div>';$('tags').appendChild(e)}e.style.display='block';e.style.transform=`translate(${sx}px,${sy}px) translate(-50%,-100%)`;e.firstChild.innerHTML=h;const b=e.lastChild;b.style.display=hp==null?'none':'block';if(hp!=null){b.firstChild.style.width=hp*100+'%';b.firstChild.style.background=col}}
function tagsUpdate(){let k=0;$('xa').style.display=keys.Mouse2&&!P.car?'block':'none';const cx=cam.position.x,cz=cam.position.z,pj=(x,y,z)=>{V3.set(x,y,z).project(cam);return V3.z>1||Math.abs(V3.x)>1.1||Math.abs(V3.y)>1.1?null:[(V3.x*.5+.5)*innerWidth,(-V3.y*.5+.5)*innerHeight]};
 Z.forEach(q=>{if(Math.hypot(q.x-cx,q.z-cz)>45)return;const p=pj(q.x,2.7*(q.k||1),q.z);if(p&&los(cx,cz,q.x,q.z))tag(k++,p[0],p[1],(q.ty=='tank'?'<b class="ty">TANK</b>':q.ty=='run'?'<b class="ty"><i class="ic i-bolt"></i></b>':'')+(q.aw?'<b class="al"><i class="ic i-alert"></i></b>':''),q.hp/q.max,'#e0262b')});
 SV.forEach(s=>{if(Math.hypot(s.x-cx,s.z-cz)>30)return;const p=pj(s.x,s.m=='h'?1.7:2.3,s.z);if(p&&los(cx,cz,s.x,s.z))tag(k++,p[0],p[1],(s.dm>0?'<b class="dm"><i class="ic i-hit"></i></b> ':'')+(((s.dm>0||s.hurt>0)?'<i class="ic i-hit"></i> ':'')+(s.fr?'<i class="ic i-heart"></i> '+s.nm:(s.fed?s.nm:'<i class="ic i-food"></i> '+s.nm+' หิว (G)'))),s.fr||s.hp<s.max?s.hp/s.max:null,'#3ddc84')});
 for(;k<TG.length;k++)TG[k].style.display='none';
 document.querySelectorAll('#wbar .ws[data-g]').forEach(e=>{const g=e.dataset.g;e.classList.toggle('on',P.gun==g);e.classList.toggle('no',!P.have[g]);e.lastChild.textContent=P.have[g]?(P.gun==g?P.mag:P.mags[g]):''});combatTick()}

function svRay(d,maxT,ox,oy,oz){ox=ox==null?cam.position.x:ox;oy=oy==null?cam.position.y:oy;oz=oz==null?cam.position.z:oz;let b=null,bt=maxT;SV.forEach(s=>{const vx=s.x-ox,vy=1.1-oy,vz=s.z-oz,t=vx*d.x+vy*d.y+vz*d.z;if(t<0||t>=bt)return;if(Math.hypot(vx-d.x*t,(vy-d.y*t)*.6,vz-d.z*t)<.7){b=s;bt=t}});return b?{s:b,t:bt}:null}
function hurtSV(s,d){s.hp-=d;s.dm=.7;snd(180,.1,'sawtooth',.08);msg('<i class="ic i-warn"></i> คุณยิงโดน '+s.nm+'!')}
