// ===== ระบบช่วยเล็ง (Aim Assist) =====
// พอเป้าเข้าใกล้ซอมบี้ เป้าจะดูดเข้าหาตัวมันเอง (ไม่ต้องกดยิง/เล็ง)
// เปิด/ปิดได้: ปุ่ม T, ปุ่มมุมจอ, หรือในเมนูหลัก (จำค่าไว้)
let AIM=ls('za')=='0'?0:1;
function setAim(v,save,toast){AIM=v?1:0;if(save!==false)ls('za',AIM?'1':'0');
 document.querySelectorAll('#opts [data-a]').forEach(b=>b.classList.toggle('on',b.dataset.a==String(AIM)));
 const ab=$('ab');if(ab)ab.textContent='ช่วยเล็ง: '+(AIM?'เปิด':'ปิด');if(ab)ab.classList.toggle('off',!AIM);
 if(toast)msg('<i class="ic i-target"></i> ช่วยเล็ง: '+(AIM?'เปิด':'ปิด'))}
$('opts').insertAdjacentHTML('beforeend','<div class="og"><span>ช่วยเล็ง</span><button data-a="1">เปิด</button><button data-a="0">ปิด</button></div>');
document.body.insertAdjacentHTML('beforeend','<button id="ab"></button>');
$('opts').addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b)setAim(+b.dataset.a)});
$('ab').onclick=()=>setAim(!AIM);
once.KeyT=()=>setAim(!AIM,true,true);
setAim(AIM,false);

const AA={cone:.07,pull:6,pullAim:9,range:45,meleeRange:3.2};
const aaWrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
function aimAssist(dt){
 if(!AIM||!started||dead||busy||mapOpen||P.car||!Z.length)return;
 const aiming=keys.Mouse2;
 const ox=P.x,oz=P.z,oy=cam.position.y,rng=P.gun?AA.range:AA.meleeRange;
 let best=null,bs=1e9,bey=0,bep=0;
 for(const q of Z){
  const dx=q.x-ox,dz=q.z-oz,d=Math.hypot(dx,dz);if(d<.6||d>rng)continue;
  const ty=1.2*(q.k||1),ey=aaWrap(Math.atan2(-dx,-dz)-P.yaw),ep=Math.atan2(ty-oy,d)-P.pit;
  // โซนที่ช่วย = ความกว้างตัวซอมบี้ที่ระยะนั้น + ขอบนิดหน่อย (ต้องเล็งใกล้ๆ อยู่แล้วถึงจะดึง)
  const lim=Math.atan(.9*(q.k||1)/d)+AA.cone,e=Math.hypot(ey,ep*.7);
  if(e<lim&&e<bs&&los(ox,oz,q.x,q.z)){bs=e;best=q;bey=ey;bep=ep}
 }
 if(!best)return;
 const k=Math.min(1,(aiming?AA.pullAim:AA.pull)*dt);
 P.yaw+=bey*k;P.pit=cl(P.pit+bep*k*.6,-1.4,1.4)}
const _walkAA=walk;walk=function(dt){aimAssist(dt);_walkAA(dt)};
