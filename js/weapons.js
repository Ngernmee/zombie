// ===== ระบบช่องอาวุธ: ปืนไกล 2 / ปืนพก 1 / หมัด · UI มุมขวาบน · ปืนลูกซอง =====
const GN={pistol:'ปืนพก',rifle:'ปืนไรเฟิล',mp5:'MP5',shotgun:'ลูกซอง'};
let SW=null;

// ---------- ลูกซอง ----------
function shotReload(){setTimeout(()=>{if(P.gun=='shotgun'&&P.rel>0)sfx('shotgun_pump')},Math.max(0,(GUN.shotgun.rl-.75)*1000))}
function shotgunBlast(g,ox,oy,oz,bx,by,bz){
 const cx=ox==null?cam.position.x:ox,cy=oy==null?cam.position.y:oy,cz=oz==null?cam.position.z:oz,b=new T.Vector3();
 if(bx==null)cam.getWorldDirection(b);else b.set(bx,by,bz);
 const rt=new T.Vector3().crossVectors(b,new T.Vector3(0,1,0)).normalize(),up=new T.Vector3().crossVectors(rt,b).normalize();
 const hits=new Map(),svh=new Map();
 for(let k=0;k<g.pel;k++){
  const a=Math.random()*6.2832,r=Math.sqrt(Math.random())*g.spr,d=b.clone().addScaledVector(rt,Math.cos(a)*r).addScaledVector(up,Math.sin(a)*r).normalize();
  let best=null,bt=g.rng;
  Z.forEach(q=>{const vx=q.x-cx,vy=1.2-cy,vz=q.z-cz,t=vx*d.x+vy*d.y+vz*d.z;if(t<0||t>=bt)return;const u=vx-d.x*t,v=vy-d.y*t,w=vz-d.z*t;if(Math.hypot(u,v*.6,w)<.8){best=q;bt=t}});
  const sv=svRay(d,best?bt:g.rng,cx,cy,cz);if(sv){svh.set(sv.s,(svh.get(sv.s)||0)+1);continue}
  if(best&&free(cx+d.x*bt*.5,cz+d.z*bt*.5,0))hits.set(best,(hits.get(best)||0)+1)}
 svh.forEach((n,s)=>hurtSV(s,g.dmg*n));
 hits.forEach((n,q)=>{q.hp-=g.dmg*n;q.hit=.3;q.aw=1;q.wt=6;q.wx=P.x;q.wz=P.z;const kb=Math.min(1.6,.4*n);q.x+=b.x*kb;q.z+=b.z*kb;if(q.hp<=0){kills++;const i=Z.indexOf(q);if(i>=0)kill(i)}})}

// ---------- เก็บ / ทิ้ง / เปลี่ยนปืน ----------
function addGun(t,o,at){const f=o&&o.mag!==undefined;P.have[t]=1;P.mags[t]=f?o.mag:GUN[t].n;if(!f)P.res+=t=='mp5'?30:t=='shotgun'?16:12;
 if(t!='pistol'){if(at===undefined)P.lg.push(t);else P.lg.splice(at,0,t)}if(!P.gun)equip(t)}
function dropGun(t){const mag=P.gun==t?P.mag:P.mags[t];if(P.gun==t){P.gun=null;P.rel=0;$('gun').dataset.i=''}
 P.have[t]=0;P.mags[t]=0;P.lg=P.lg.filter(k=>k!=t);
 let x=P.x,z=P.z;for(let i=0;i<10;i++){const a=R()*6.283,xx=P.x+Math.cos(a)*2.5,zz=P.z+Math.sin(a)*2.5;if(free(xx,zz,.3)){x=xx;z=zz;break}}
 addItem(t,x,z);const o=I[I.length-1];o.mag=mag;o.decl=1}
function applyPickupEffect(o){const t=o.t;
 if(t=='pistol'||t=='rifle'||t=='mp5'||t=='shotgun'){if(!pickGun(t,o))return null;return'<i class="ic i-gun"></i> เก็บปืน'}
 if(t=='ammo'){P.bag.ammo++;return'<i class="ic i-box"></i> เก็บกระสุนเข้ากระเป๋า (กด I)'}
 if(t=='food'){P.bag.food++;return'<i class="ic i-food"></i> เก็บอาหารเข้ากระเป๋า (กด I)'}
 if(t=='med'){P.bag.med=(P.bag.med||0)+1;return'<i class="ic i-med"></i> เก็บชุดปฐมพยาบาล (กด I)'}
 P.wood++;return'<i class="ic i-wood"></i> เก็บไม้'}
function pickGun(t,o){
 if(P.have[t]){P.bag.ammo=Math.min(30,P.bag.ammo+1);return true}
 if(t!='pistol'&&P.lg.length>=2){if(!SW)askSwap(t,o);return false}
 addGun(t,o);return true}
document.body.insertAdjacentHTML('beforeend','<div id="swp" class="gl"><h3>ช่องปืนไกลเต็มแล้ว (2/2)</h3><p id="swt"></p><div id="swb"></div></div>');
function askSwap(t,o){SW={t,o};busy=1;document.exitPointerLock&&document.exitPointerLock();
 $('swt').innerHTML='จะเก็บ <b>'+GN[t]+'</b> แทนปืนกระบอกไหน?';
 $('swb').innerHTML=P.lg.map((g,i)=>'<button data-i="'+i+'"><img src="'+A[g].src+'"><span>เปลี่ยนแทน '+GN[g]+'</span><kbd>'+(i+1)+'</kbd></button>').join('')+'<button data-i="x" class="no"><span>ไม่เปลี่ยน</span><kbd>Esc</kbd></button>';
 $('swp').style.display='block'}
function closeSwap(){SW=null;$('swp').style.display='none';busy=0}
function chooseSwap(i){if(!SW)return;if(i=='x'){closeSwap();return}
 const t=SW.t,o=SW.o,old=P.lg[+i];if(!old){closeSwap();return}
 const k=I.indexOf(o);if(k>=0){sc.remove(o.s);I.splice(k,1)}
 dropGun(old);addGun(t,o,+i);msg('<i class="ic i-gun"></i> เปลี่ยนเป็น '+GN[t]);sfx('pick');closeSwap()}
$('swb').addEventListener('click',e=>{const b=e.target.closest('button');if(b)chooseSwap(b.dataset.i)});
addEventListener('keydown',e=>{if(!SW)return;const c=e.code;
 if(c=='Digit1'||c=='Digit2'||c=='Escape'||c=='KeyN'){e.preventDefault();e.stopImmediatePropagation();chooseSwap(c=='Digit1'?0:c=='Digit2'?1:'x')}},true);

// ---------- เลือกช่อง 1-4: ปืนไกล, ปืนไกล, ปืนพก, หมัด ----------
const slotGun=i=>i<2?P.lg[i]:i==2?(P.have.pistol?'pistol':null):'fist';
const eqSlot=i=>{if(SW)return;const g=slotGun(i);if(g)equip(g)};
once.Digit1=()=>eqSlot(0);once.Digit2=()=>eqSlot(1);once.Digit3=()=>eqSlot(2);once.Digit4=()=>eqSlot(3);

// ---------- UI มุมขวาบน ----------
const wsel=document.createElement('div');wsel.id='wsel';
wsel.innerHTML='<div id="wbig"><div class="wn"><b id="wmag">∞</b><span id="wres"></span></div><img id="wbi"><span id="wfist">มือเปล่า</span><div class="wbar"><u id="wbu"></u></div></div><div id="wrow">'+
 [0,1,2,3].map(i=>'<div class="wc" data-s="'+i+'"><em>'+(i+1)+'</em><img><b></b><span class="inf">∞</span><div class="wbar"><u></u></div></div>').join('')+'</div>';
$('hud').appendChild(wsel);
wsel.querySelectorAll('.wc').forEach(e=>e.onclick=()=>eqSlot(+e.dataset.s));
let wk='';
function wselUpdate(){const g=P.gun,bi=$('wbi');
 $('wmag').textContent=g?(P.rel>0?'··':P.mag):'∞';$('wres').textContent=g?'/'+P.res:'';
 if(g){if(bi.dataset.g!=g){bi.dataset.g=g;bi.src=A[g].src}bi.style.display='block';$('wfist').style.display='none'}else{bi.style.display='none';$('wfist').style.display='block'}
 const gd=g&&GUN[g];$('wbu').style.width=(g?(P.rel>0?(1-P.rel/(gd.rl||1.2)):P.mag/gd.n):1)*100+'%';
 wsel.querySelectorAll('.wc').forEach((e,i)=>{const n=slotGun(i),on=i==3?!g:n&&n==g,im=e.querySelector('img'),b=e.querySelector('b'),u=e.querySelector('u');
  e.classList.toggle('on',!!on);e.classList.toggle('no',!n);
  if(i==3){im.style.display='none';b.style.display='none';e.querySelector('.wbar').style.display='none';return}
  e.querySelector('.inf').style.display='none';
  if(n){if(im.dataset.g!=n){im.dataset.g=n;im.src=A[n].src}im.style.display='block';const m=on?P.mag:P.mags[n];b.textContent=m;u.style.width=m/GUN[n].n*100+'%'}
  else{im.style.display='none';b.textContent=''}})}
const _ctw=combatTick;combatTick=function(){_ctw();wselUpdate()};
