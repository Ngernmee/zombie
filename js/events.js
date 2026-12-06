// ===== ความหลากหลาย: ซอมบี้หลายแบบ / ชุดปฐมพยาบาล / ค่ายพัก / เสบียงตกจากฟ้า / ฝน / เป้าหมาย =====
let kills=0,rainT=70,rain=0,dropT=60,won=0;
ITM.push(['med','ปฐมพยาบาล',A.med.src]);
function mkZ(s,x,z){const r=R(),t=r<.15?'run':r<.25?'tank':'z',k=t=='tank'?1.45:t=='run'?.92:1,hp=Math.max(1,Math.round((t=='tank'?9:t=='run'?2:3)*HPM));s.scale.set(2.4*TX.zombie.asp*k,2.4*k,1);return{s,x,z,hp,max:hp,aw:0,wt:0,ty:t,k,spd:t=='tank'?1.9:t=='run'?4.6:2.8}}
// ค่ายพักตามชนบท + ของเก็บเพิ่ม
const campMat=c=>new T.MeshLambertMaterial({color:c});
function genEvents(){
 rainT=70+R()*50;
 for(let i=0,n=0;n<14&&i<600;i++){const x=(R()-.5)*2500,z=(R()-.5)*2300;if(!free(x,z,10)||roadBand(x,z)||(Math.abs(x)<300&&Math.abs(z)<300)||Math.abs(z+450)<80||x>930||z>1030)continue;n++;
  const t=new T.Mesh(new T.ConeGeometry(2.4,2.6,4),campMat([0x8a4b2a,0x2e6b4a,0x55608a][n%3]));t.position.set(x-3,1.3,z);t.rotation.y=.8;sc.add(t);
  const fb=new T.Mesh(new T.CylinderGeometry(.7,.9,.35,8),campMat(0x2a2a2a));fb.position.set(x+2,.17,z);sc.add(fb);const fl=new T.Mesh(new T.ConeGeometry(.5,1.3,6),new T.MeshBasicMaterial({color:0xff8a1f}));fl.position.set(x+2,.9,z);sc.add(fl);
  const cr=box(x+1,z+4,1.8,1.8,1.4,campMat(0x6b4a2a));WF.push({c:'#e0902a',x,z,r:9});
  scatter('food',2,x,z,16);scatter('ammo',2,x,z,16);scatter('wood',1,x,z,16);if(R()<.7)scatter('med',1,x,z,16);if(R()<.35)scatter(['pistol','rifle','mp5','shotgun'][R()*4|0],1,x,z,16);if(R()<.6)spawnSV(x+5,z-4)}
 scatter('med',25,0,0,500);scatter('med',20,0,0,2600);villages.forEach(v=>scatter('med',3,v[0],v[1],140));
 scatter('food',70,0,0,2600);scatter('ammo',45,0,0,2600);scatter('pistol',8,0,0,2600);scatter('rifle',8,0,0,2600);scatter('mp5',5,0,0,2600);scatter('shotgun',4,0,0,2600);scatter('wood',25,0,0,2600);
 HAM.forEach(h=>{if(R()<.6)spawnSV(h.x+4,h.z+3)});
}
// UI: ฝน + เป้าหมาย
document.body.insertAdjacentHTML('beforeend','<div id="rain"></div><div id="obj" class="gl"></div>');
function win(){dead=1;document.exitPointerLock&&document.exitPointerLock();document.body.classList.remove('playing');const s=$('story');s.className='dead';s.style.display='flex';$('sb').innerHTML='<div class="skull" style="color:#5be36f">SURVIVED</div><h1>คุณรอดชีวิตครบ 7 วัน!</h1><p>เพื่อนที่รอด <b>'+SV.filter(o=>o.fr).length+'</b> คน · ฆ่าซอมบี้ <b>'+kills+'</b> ตัว</p><button onclick="location.reload()">เล่นอีกครั้ง</button>'}
function airdrop(){let x,z;for(let i=0;i<30;i++){const a=R()*6.28,r=120+R()*220;x=cl(P.x+Math.cos(a)*r,-1300,1300);z=cl(P.z+Math.sin(a)*r,-1300,1300);if(free(x,z,8)&&!roadBand(x,z))break}
 boxes.push({x1:x-1.2,z1:z-1.2,x2:x+1.2,z2:z+1.2,hide:1});{const cs=new T.Sprite(SM.crate);cs.center.set(.5,0);cs.scale.set(2.6*TX.crate.asp,2.6,1);cs.position.set(x,0,z);sc.add(cs)}const p=new T.Mesh(new T.CylinderGeometry(.6,2.4,70,10),new T.MeshBasicMaterial({color:0xff4a3a,transparent:true,opacity:.4}));p.position.set(x,35,z);sc.add(p);setTimeout(()=>sc.remove(p),150000);
 ['rifle','pistol','mp5','shotgun','ammo','ammo','ammo','food','food','med','med'].forEach(t=>addItem(t,x+(R()-.5)*9,z+(R()-.5)*9));WP.x=x;WP.z=z;WP.on=1;msg('<i class="ic i-box"></i> เครื่องบินทิ้งเสบียง! ดูควันแดงและหมุดบนแผนที่')}
function evUpdate(dt,night){zSnd(dt);rainT-=dt;if(rainT<=0){rain=!rain;rainT=rain?50+R()*40:90+R()*90;$('rain').style.opacity=rain?.6:0;if(rain)msg('<i class="ic i-rain"></i> ฝนเริ่มตก ทัศนวิสัยแย่ลง')}
 sc.fog.far+=((rain?330:FOGF)-sc.fog.far)*Math.min(1,dt*.5);dropT-=dt;if(dropT<=0&&!night){dropT=150+R()*60;airdrop()}
 const day=1+Math.floor(tm/288);if(day>=8&&!won)giveKey();
 $('obj').innerHTML=won?OBJW:'<i class="ic i-target"></i> รอดให้ครบ 7 วัน · วันที่ <b>'+Math.min(day,7)+'</b>/7 · <i class="ic i-friend"></i> <b>'+SV.filter(o=>o.fr).length+'</b> · <i class="ic i-skull"></i> <b>'+kills+'</b>'}
// ===== ปุ่มมือถือแบบจอยสติ๊ก / สลับปืน / ปุ่มใช้ / เป้าเล็ง / คนในหมู่บ้านเล็ก =====
document.body.insertAdjacentHTML('beforeend','<div id="xa"></div>');
once.KeyX=()=>{gunCycle()};
const _use=once.KeyF;once.KeyF=once.KeyE=()=>{if(!P.car&&dist(P,{x:30,z:37})<6&&dist(P,C)>5&&!pumps.some(g=>dist(P,g)<4)){once.KeyB();return}_use()};
(function(){const st=$('stick'),kn=$('knob'),R0=50;let id=null,cx=0,cy=0;
 const set=(dx,dy)=>{const d=Math.hypot(dx,dy),m=Math.min(d,R0),a=Math.atan2(dy,dx);kn.style.transform='translate('+Math.cos(a)*m+'px,'+Math.sin(a)*m+'px)';const t=14;press('KeyW',dy<-t);press('KeyS',dy>t);press('KeyA',dx<-t);press('KeyD',dx>t);press('ShiftLeft',d>R0*1.2)};
 st.addEventListener('touchstart',e=>{e.preventDefault();const t=e.changedTouches[0];id=t.identifier;const r=st.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;set(t.clientX-cx,t.clientY-cy)},{passive:false});
 st.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier==id)set(t.clientX-cx,t.clientY-cy)},{passive:false});
 const end=e=>{for(const t of e.changedTouches)if(t.identifier==id){id=null;kn.style.transform='';['KeyW','KeyA','KeyS','KeyD','ShiftLeft'].forEach(k=>press(k,0))}};st.addEventListener('touchend',end);st.addEventListener('touchcancel',end)})();
