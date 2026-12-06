const $=i=>document.getElementById(i),T=THREE,PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
let R=Math.random;
function mulberry32(a){a=a>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const keys={},once={};let busy=0,started=0,dead=0,iv,tm=0,fcd=0,sw=0,spT=0,mt,mapOpen=0;
let mobile='ontouchstart' in window;if(mobile)document.body.classList.add('mobile');
function press(k,d){keys[k]=d;if(d&&once[k]&&started&&!busy&&!dead&&(!mapOpen||k=='KeyM'))once[k]()}
addEventListener('keydown',e=>{if(!e.repeat)press(e.code,1);if(e.code=='Space')e.preventDefault()});addEventListener('keyup',e=>press(e.code,0));
document.querySelectorAll('#touch button').forEach(b=>{const k=b.dataset.k;b.addEventListener('touchstart',e=>{e.preventDefault();press(k,1)},{passive:false});b.addEventListener('touchend',e=>{e.preventDefault();press(k,0)});b.addEventListener('touchcancel',()=>press(k,0))});
function msg(t){const m=$('msg');m.innerHTML=t;m.classList.remove('show');void m.offsetWidth;m.classList.add('show');clearTimeout(mt);mt=setTimeout(()=>m.classList.remove('show'),3000)}
let AC;function snd(f,d,ty='square',v=.08){try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.value=v;g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
// ---------- scene ----------
const sc=new T.Scene(),cam=new T.PerspectiveCamera(75,innerWidth/innerHeight,.1,3500),rd=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
cam.rotation.order='YXZ';rd.setSize(innerWidth,innerHeight);rd.setPixelRatio(Math.min(devicePixelRatio||1,mobile?1.5:2));rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.15;rd.shadowMap.type=T.PCFSoftShadowMap;$('game').appendChild(rd.domElement);
const amb=new T.AmbientLight(0xffffff,1),sun=new T.DirectionalLight(0xffffff,.5);sun.position.set(1,2,1);sc.add(amb,sun);
sc.fog=new T.Fog(0x87ceeb,40,780);sc.background=new T.Color(0x87ceeb);
addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();rd.setSize(innerWidth,innerHeight)});
const Mt=(c,m)=>new T.MeshLambertMaterial(m?{color:c,map:m}:{color:c});
const boxes=[],Z=[],I=[],pumps=[],TREES=[],villages=[[480,300],[-520,-380],[200,-700]];
function box(x,z,w,d,h,mat){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,h/2,z);sc.add(m);const b={x1:x-w/2,z1:z-d/2,x2:x+w/2,z2:z+d/2,m};boxes.push(b);return b}
const free=(x,z,r)=>!boxes.some(b=>x>b.x1-r&&x<b.x2+r&&z>b.z1-r&&z<b.z2+r)&&!HZ.some(b=>x>b.x1-r&&x<b.x2+r&&z>b.z1-r&&z<b.z2+r);
// ===== บ้านที่เข้าได้ + ของในบ้าน =====
const HZ=[],HL=[],HWM={},HRM=[0x6b2a2a,0x3d4a5c,0x4f5d3a,0x6a5a3a].map(c=>Mt(c)),HFM=Mt(0x6b5236);
TX.wall.wrapS=TX.wall.wrapT=T.RepeatWrapping;TX.wall.needsUpdate=true;
function mergeHouse(list,mat){const pos=[],nor=[],uv=[],ix=[];let o=0;for(const a of list){const g=new T.BoxGeometry(a[3],a[4],a[5]);g.translate(a[0],a[1],a[2]);const p=g.attributes.position.array,n=g.attributes.normal.array,u=g.attributes.uv.array,i=g.index.array;for(let k=0;k<p.length;k++){pos.push(p[k]);nor.push(n[k])}const fs=[[a[5],a[4]],[a[5],a[4]],[a[3],a[5]],[a[3],a[5]],[a[3],a[4]],[a[3],a[4]]];for(let k=0;k<u.length;k++){const f=k>>3;uv.push(u[k]*Math.max(1,Math.round(fs[f][k&1]/3)))}for(let k=0;k<i.length;k++)ix.push(i[k]+o);o+=p.length/3;g.dispose()}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('normal',new T.Float32BufferAttribute(nor,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(ix);return new T.Mesh(G,mat)}
function house(x,z,w,d,col){
 w=Math.round(w*2)/2;d=Math.round(d*2)/2;
 const h=4,t=.6,dw=3.4,side=R()*4|0,hw=w/2,hd=d/2,L=[],F=[],key=col.getHex(),wm=HWM[key]||(HWM[key]=Mt(col,TX.wall));let dc=[x,z],px=null;
 const add=(cx,cz,bw,bd,hh,tall)=>{L.push([cx,hh/2,cz,bw,hh,bd]);boxes.push({x1:cx-bw/2,z1:cz-bd/2,x2:cx+bw/2,z2:cz+bd/2,m:{},tall:tall})};
 const seg=(ax,f,a,b)=>{if(b-a<.05)return;ax?add((a+b)/2,f,b-a,t,h,true):add(f,(a+b)/2,t,b-a,h,true)};
 const wall=(s,ax,f,a,b)=>{if(s!==side){seg(ax,f,a,b);return}const c=(a+b)/2+(R()-.5)*((b-a)-dw-3);seg(ax,f,a,c-dw/2);seg(ax,f,c+dw/2,b);dc=ax?[c,f]:[f,c];L.push(ax?[c,h-.4,f,dw,.8,t]:[f,h-.4,c,t,.8,dw])};
 wall(1,1,z-hd+t/2,x-hw,x+hw);wall(0,1,z+hd-t/2,x-hw,x+hw);wall(2,0,x+hw-t/2,z-hd+t,z+hd-t);wall(3,0,x-hw+t/2,z-hd+t,z+hd-t);
 const i1=x-hw+t,i2=x+hw-t,j1=z-hd+t,j2=z+hd-t;
 if(side<2&&w>=11.5){px=x+(R()-.5)*2;const gc=j1+2+R()*(j2-j1-4);seg(0,px,j1,gc-1.4);seg(0,px,gc+1.4,j2)}
 const cs=[[i1+1,j1+.8],[i2-1,j1+.8],[i1+1,j2-.8],[i2-1,j2-.8]].filter(c=>px===null||Math.abs(c[0]-px)>2.2).sort((a,b)=>Math.hypot(b[0]-dc[0],b[1]-dc[1])-Math.hypot(a[0]-dc[0],a[1]-dc[1])).slice(0,2);
 cs.forEach((c,k)=>{k?add(c[0],c[1],.8,1.8,1.7,false):add(c[0],c[1],1.8,.9,1,false);F.push(c)});
 sc.add(mergeHouse(L,wm));
 const roof=new T.Mesh(new T.BoxGeometry(w+.8,.3,d+.8),HRM[R()*4|0]);roof.position.set(x,h+.15,z);sc.add(roof);
 const fl=new T.Mesh(new T.PlaneGeometry(w-.4,d-.4),HFM);fl.rotation.x=-PI/2;fl.position.set(x,.04,z);sc.add(fl);
 HZ.push({x1:x-hw-1,z1:z-hd-1,x2:x+hw+1,z2:z+hd+1,dc,cx:x,cz:z});
 const n=2+(R()<.5)+(R()<.25);
 for(let k=0;k<n;k++){let lx=0,lz=0,ok=0;for(let q=0;q<14&&!ok;q++){lx=i1+1+R()*(i2-i1-2);lz=j1+1+R()*(j2-j1-2);ok=Math.hypot(lx-dc[0],lz-dc[1])>2.4&&F.every(f=>Math.hypot(lx-f[0],lz-f[1])>1.8)&&(px===null||Math.abs(lx-px)>1.3)}
  if(!ok)continue;const r=R(),g=R();HL.push([r<.32?'food':r<.62?'ammo':r<.74?'wood':r<.92?'med':g<.42?'pistol':g<.62?'rifle':g<.8?'mp5':'shotgun',lx,lz])}
}
function push(o,r){for(const b of boxes){const cx=cl(o.x,b.x1,b.x2),cz=cl(o.z,b.z1,b.z2),dx=o.x-cx,dz=o.z-cz,d=Math.hypot(dx,dz);if(d<r){if(d<1e-4){o.x+=r;return 1}o.x+=dx/d*(r-d);o.z+=dz/d*(r-d);return 1}}return 0}
TX.grass.repeat.set(700,700);const gr=new T.Mesh(new T.PlaneGeometry(2800,2800),Mt(0xffffff,TX.grass));gr.rotation.x=-PI/2;sc.add(gr);
const rtex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=32;const x=c.getContext('2d');x.fillStyle='#303236';x.fillRect(0,0,128,32);for(let i=0;i<500;i++){x.fillStyle=R()<.5?'#3a3c41':'#25272a';x.fillRect(R()*128|0,R()*32|0,2,1)}
x.fillStyle='#e8e8e0';x.fillRect(0,2,128,1.5);x.fillRect(0,28.5,128,1.5);x.fillStyle='#f0c43a';x.fillRect(0,14,128,1.2);x.fillRect(0,16.8,128,1.2);
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(420/16,1);t.anisotropy=8;return t})();
const rm=new T.MeshLambertMaterial({map:rtex}),im=Mt(0x303236),swm=Mt(0x9b9a95),pg=new T.BoxGeometry(.25,7,.25),hg=new T.BoxGeometry(1.4,.25,.5),pm=Mt(0x4a4d52),lm=new T.MeshBasicMaterial({color:0xffe8a8});
for(let k=-4;k<=4;k++){[[0,k*60,0],[k*60,0,1]].forEach(a=>{const p=new T.Mesh(new T.PlaneGeometry(420,12),rm);p.rotation.x=-PI/2;if(a[2])p.rotation.z=PI/2;p.position.set(a[0],.03,a[1]);sc.add(p)});
 for(let j=-4;j<=4;j++){const q=new T.Mesh(new T.PlaneGeometry(12,12),im);q.rotation.x=-PI/2;q.position.set(k*60,.045,j*60);sc.add(q);
  const p=new T.Mesh(pg,pm),l=new T.Mesh(hg,lm);p.position.set(k*60+9.5,3.5,j*60+9.5);l.position.set(k*60+8.9,7,j*60+9.5);sc.add(p,l)}}
function facade(kind){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
 x.fillStyle=['#9aa3ad','#b8ad98','#8a5a48','#5c6672','#d8d6cf','#6f8aa0'][kind];x.fillRect(0,0,64,64);const gl=kind==5||kind==0?['#7fb3d6','#3d5f7d']:['#6b8396','#2a3a4a'];
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){const wx=6+b*32,wy=6+a*32,gr=x.createLinearGradient(0,wy,0,wy+22);gr.addColorStop(0,gl[0]);gr.addColorStop(1,gl[1]);x.fillStyle=R()<.2?'#ffd98a':gr;x.fillRect(wx,wy,20,22);x.fillStyle='#0004';x.fillRect(wx,wy+22,20,2);x.fillStyle='#fff3';x.fillRect(wx,wy,20,2)}
 x.fillStyle='#0003';x.fillRect(0,31,64,2);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
const FAC=[0,1,2,3,4,5].map(facade),roofM=Mt(0x55585c);
function bmat(w,d,h){const k=R()*6|0,s=r=>{const t=FAC[k].clone();t.needsUpdate=true;t.repeat.set(Math.max(1,Math.round(r/8)),Math.max(1,Math.round(h/8)));return new T.MeshLambertMaterial({map:t})},sx=s(d),sz=s(w);return[sx,sx,roofM,roofM,sz,sz]}
const WM=Mt(0xc9b27c,TX.wall),PM=Mt(0xffffff,TX.plank);
box(30,23,14,1,4,WM);box(23,30,1,14,4,WM);box(37,30,1,14,4,WM);box(25.75,37,5.5,1,4,WM);box(34.25,37,5.5,1,4,WM);
const roof=new T.Mesh(new T.BoxGeometry(14.4,.3,14.4),Mt(0x6b2a2a));roof.position.set(30,4.15,30);sc.add(roof);
let bar=null;
function pump(){}
const IT={pistol:.55,rifle:.5,mp5:.55,shotgun:.42,ammo:.7,food:.6,wood:.5,med:.6};
function addItem(t,x,z){const s=new T.Sprite(SM[t]);s.center.set(.5,0);s.scale.set(IT[t]*TX[t].asp,IT[t],1);s.position.set(x,.3,z);sc.add(s);I.push({t,s,x,z,uid:nextUid++})}
function scatter(t,n,cx,cz,rg){for(let i=0;i<n;){const x=cx+(R()-.5)*rg,z=cz+(R()-.5)*rg;if(!free(x,z,1.5))continue;addItem(t,x,z);i++}}
let nextUid=1,worldReady=0;
// ===== สร้างโลก: เรียกครั้งเดียวตอนเริ่มเกม ใส่ seed เดียวกันทุกเครื่อง = แผนที่/ของ/บ้านเหมือนกันทุกคน =====
function startWorldGen(seed){
 if(worldReady)return;worldReady=1;
 if(seed!=null)R=mulberry32(seed);
 for(let i=-4;i<4;i++)for(let j=-4;j<4;j++){const q=new T.Mesh(new T.PlaneGeometry(42,42),swm);q.rotation.x=-PI/2;q.position.set(i*60+30,.02,j*60+30);sc.add(q)}
 for(let i=-4;i<4;i++)for(let j=-4;j<4;j++){if(!i&&!j)continue;{const hh=8+R()*22;box(i*60+30,j*60+30,34,34,hh,bmat(34,34,hh))}}
 villages.forEach(v=>{for(let i=0;i<12;i++){const x=v[0]+(R()-.5)*120,z=v[1]+(R()-.5)*120;if(free(x,z,9))house(x,z,9+R()*4,8+R()*3,new T.Color().setHSL(.08,.4,.4+R()*.2))}});
 buildWorld();for(let i=0;i<650;i++){const x=(R()-.5)*2700,z=(R()-.5)*2700;if(Math.abs(x)<230&&Math.abs(z)<230||!free(x,z,3)||roadBand(x,z))continue;const s=new T.Sprite(SM.tree);s.center.set(.5,0);s.scale.set(7.5*TX.tree.asp,7.5,1);s.position.set(x,0,z);sc.add(s);TREES.push(x,z)}
 scatter('pistol',8,0,0,420);scatter('rifle',5,0,0,420);scatter('ammo',25,0,0,420);scatter('food',30,0,0,420);scatter('wood',8,0,0,420);
 villages.forEach(v=>{scatter('pistol',3,v[0],v[1],140);scatter('rifle',2,v[0],v[1],140);scatter('ammo',8,v[0],v[1],140);scatter('food',10,v[0],v[1],140);scatter('wood',3,v[0],v[1],140)});
 scatter('food',60,0,0,2600);scatter('ammo',30,0,0,2600);scatter('pistol',10,0,0,2600);scatter('wood',10,0,0,2600);worldItems();
 HL.forEach(l=>addItem(l[0],l[1],l[2]));scatter('shotgun',4,0,0,420);villages.forEach(v=>scatter('shotgun',1,v[0],v[1],140));scatter('shotgun',6,0,0,2600);scatter('mp5',4,0,0,420);villages.forEach(v=>scatter('mp5',1,v[0],v[1],140));scatter('mp5',6,0,0,2600);addItem('wood',27,27);addItem('wood',33,27);addItem('food',27,33);addItem('pistol',33,33);
 genEvents();genSurvivors();
}
const C={x:30,z:48,rot:PI,v:0,fuel:25,on:0},car=new T.Group();
[[2.2,.9,4.4,0,.7,0,0xc0392b],[1.9,.7,2.2,0,1.5,.3,0x2c3e50]].forEach(a=>{const m=new T.Mesh(new T.BoxGeometry(a[0],a[1],a[2]),Mt(a[6]));m.position.set(a[3],a[4],a[5]);car.add(m)});
[[-1.1,-1.5],[1.1,-1.5],[-1.1,1.5],[1.1,1.5]].forEach(a=>{const w=new T.Mesh(new T.CylinderGeometry(.45,.45,.4,8),Mt(0x111));w.rotation.z=PI/2;w.position.set(a[0],.45,a[1]);car.add(w)});
buildCarModel(car);sc.add(car);
// ---------- ผู้เล่น ----------
const P={x:30,z:30,yaw:PI,pit:0,j:0,vy:0,y:1.7,st:0,hp:100,food:100,gun:null,mag:0,res:0,wood:0,car:0,rel:0,bag:{food:1,ammo:0},have:{pistol:0,rifle:0,mp5:0,shotgun:0},mags:{pistol:0,rifle:0,mp5:0,shotgun:0},lg:[]};
const GUN={pistol:{n:12,dmg:1,cd:.35},rifle:{n:30,dmg:2,cd:.12},mp5:{n:30,dmg:1,cd:.085,rl:1.8},shotgun:{n:6,dmg:1,cd:.95,rl:2.1,pel:8,spr:.075,rng:32}};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
addEventListener('mousemove',e=>{if(document.pointerLockElement&&!busy&&!P.car){P.yaw-=e.movementX*.0022;P.pit=cl(P.pit-e.movementY*.0022,-1.4,1.4)}});
addEventListener('mousedown',e=>{if(!started||dead||mobile||busy||mapOpen)return;if(!document.pointerLockElement)rd.domElement.requestPointerLock();else press('Mouse'+e.button,1)});
addEventListener('mouseup',e=>press('Mouse'+e.button,0));addEventListener('contextmenu',e=>e.preventDefault());
let lt=null;const cv=rd.domElement;
cv.addEventListener('touchstart',e=>{const t=e.changedTouches[0];lt={id:t.identifier,x:t.clientX,y:t.clientY}});
cv.addEventListener('touchmove',e=>{for(const t of e.changedTouches)if(lt&&t.identifier==lt.id&&!busy&&!P.car){P.yaw-=(t.clientX-lt.x)*.006;P.pit=cl(P.pit-(t.clientY-lt.y)*.006,-1.4,1.4);lt.x=t.clientX;lt.y=t.clientY}});
once.Space=()=>{if(!P.car&&P.j==0&&P.st==0)P.vy=6};once.KeyC=()=>{P.st=P.st==1?0:1};once.KeyZ=()=>{P.st=P.st==2?0:2};
once.KeyR=()=>{if(P.gun&&P.rel<=0&&P.res>0&&P.mag<GUN[P.gun].n){P.rel=GUN[P.gun].rl||1.2;msg('<i class="ic i-reload"></i> กำลังรีโหลด...');(P.gun=='shotgun'?shotReload():sfx(({rifle:'reload_ak',mp5:'reload_mp5'})[P.gun]||'reload_pistol'))}};
once.KeyB=()=>{if(dist(P,{x:30,z:37})>6){msg('ไปที่ประตูบ้านก่อน');return}
 if(bar){boxes.splice(boxes.indexOf(bar),1);sc.remove(bar.m);bar=null;P.wood+=2;msg('เอาไม้ที่ขวางออกแล้ว')}
 else if(P.wood>=2){P.wood-=2;bar=box(30,37,3.4,1.2,3,PM);msg('<i class="ic i-wood"></i> ขวางประตูแล้ว ซอมบี้เข้ามาไม่ได้!')}else msg('ต้องมีไม้ 2 ชิ้น')};
once.KeyF=once.KeyE=()=>{
 if(P.car){if(Math.abs(C.v)>3){msg('จอดรถก่อน');return}P.car=0;P.x=C.x-Math.cos(C.rot)*2.6;P.z=C.z+Math.sin(C.rot)*2.6;$('cockpit').style.display='none';if(P.gun)$('gun').style.display='block';return}
 if(dist(P,C)<5){P.car=1;$('cockpit').style.display='block';$('gun').style.display='none';if(!C.on){busy=1;wireGame(()=>{C.on=1;msg('<i class="ic i-key"></i> สตาร์ทติดแล้ว! W เร่ง · A/D เลี้ยว');snd(90,.6,'sawtooth')})}return}
 const p=pumps.find(g=>dist(P,g)<4);
 if(p){if(dist(C,p)>14){msg('ขับรถมาจอดใกล้ตู้น้ำมันก่อน');return}busy=1;hackGame(()=>{C.fuel=100;msg('<i class="ic i-fuel"></i> แฮ็กสำเร็จ! เติมน้ำมันฟรีเต็มถัง')});return}
 msg('ไม่มีอะไรให้ใช้ตรงนี้')};
// ---------- มินิเกม ----------
const mg=$('mg')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'mg'}));function closeMg(){mg.style.display='none';mg.className='';$('cockpit').classList.remove('wiring');mg.innerHTML='';busy=0;clearInterval(iv)}
function wireGame(done){
 document.exitPointerLock&&document.exitPointerLock();
 const cols=['#e33','#3b3','#39f','#fd0'],rs=[...cols].sort(()=>R()-.5),y=i=>34+i*54;let sel=null,ok=0;
 $('cockpit').classList.add('wiring');mg.style.display='block';mg.className='wire';
 mg.innerHTML='<h3><i class="ic i-bolt"></i> ENGINE WIRING</h3><p>แตะสายสีทางซ้าย แล้วแตะช่องสีเดียวกันทางขวา</p><div class=leds><b></b><b></b><b></b><b></b></div><div class=wb><svg viewBox="0 0 320 230"><g id=wl></g></svg></div><button id=cx>ปิด</button>';
 const wb=mg.querySelector('.wb'),wl=$('wl'),leds=mg.querySelectorAll('.leds b'),stub=()=>{const e=$('stub');e&&e.remove()};
 const wire=(a,b,c)=>{const d=`M40 ${y(a)} C 140 ${y(a)},180 ${y(b)},280 ${y(b)}`;wl.insertAdjacentHTML('beforeend',`<path class=wp d="${d}" stroke="#000a" stroke-width="13"/><path class=wp d="${d}" stroke="${c}" stroke-width="7"/>`)};
 const sk=(x,i,c)=>{const d=document.createElement('div');d.className='sk';d.style.cssText=`left:${x-20}px;top:${y(i)-20}px;--c:${c}`;wb.appendChild(d);return d};
 const Ls=cols.map((c,i)=>{const d=sk(40,i,c);d.onclick=()=>{if(d.classList.contains('on'))return;Ls.forEach(e=>e.classList.remove('sel'));stub();sel={d,c,i};d.classList.add('sel');wl.insertAdjacentHTML('beforeend',`<path id=stub class=stub d="M40 ${y(i)} C 75 ${y(i)},90 ${y(i)+14},115 ${y(i)+8}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`);snd(300,.06,'sine')};return d});
 rs.forEach((c,i)=>{const d=sk(280,i,c);d.onclick=()=>{if(!sel||d.classList.contains('on'))return;
  if(sel.c==c){stub();wire(sel.i,i,c);sel.d.classList.remove('sel');sel.d.classList.add('on');d.classList.add('on');leds[ok++].classList.add('g');sel=null;snd(450+ok*120,.12,'sine');
   if(ok==4){mg.classList.add('win');snd(90,.8,'sawtooth',.12);msg('<i class="ic i-key"></i> ต่อสายครบ! กำลังสตาร์ท...');setTimeout(()=>{closeMg();done()},1000)}}
  else{sel.d.classList.remove('sel');stub();sel=null;mg.classList.add('bad');setTimeout(()=>mg.classList.remove('bad'),400);snd(120,.25,'sawtooth');msg('<i class="ic i-close"></i> ต่อผิดสี เกิดประกายไฟ!')}}});
 $('cx').onclick=closeMg}
function hackGame(done){document.exitPointerLock&&document.exitPointerLock();let n=0,t=0,m=.5,zn=.3+R()*.4;mg.style.display='block';mg.className='';
 mg.innerHTML='<h3><i class="ic i-laptop"></i> แฮ็กตู้น้ำมัน</h3><p id=hs>กด “หยุด!” ตอนแถบขาวอยู่ในโซนเขียว</p><div id=pips><i></i><i></i><i></i></div><div id=bar><i id=zn></i><b id=mk2></b></div><div class=mgb><button id=st>หยุด!</button><button id=cx>ปิด</button></div>';
 const set=()=>$('zn').style.left=(zn*100-8)+'%',pp=()=>mg.querySelectorAll('#pips i').forEach((e,i)=>e.classList.toggle('on',i<n));set();
 iv=setInterval(()=>{t+=.03;m=.5+.48*Math.sin(t*(2+n));$('mk2').style.left=m*100+'%'},30);
 $('st').onclick=()=>{if(Math.abs(m-zn)<.08){n++;pp();snd(500+n*150,.1,'sine');$('hs').innerHTML='สำเร็จ '+n+'/3';zn=.15+R()*.7;set();if(n==3){closeMg();done()}}else{n=0;pp();snd(120,.25,'sawtooth');$('hs').innerHTML='<i class="ic i-close"></i> พลาด! เริ่มใหม่';mg.classList.add('bad');setTimeout(()=>mg.classList.remove('bad'),400)}};
 $('cx').onclick=closeMg}
// ---------- ยิง ----------
const dv=new T.Vector3();
function hitscan(g,ox,oy,oz,dx,dy,dz){let best=null,bt=80;
 Z.forEach(q=>{const vx=q.x-ox,vy=1.2-oy,vz=q.z-oz,t=vx*dx+vy*dy+vz*dz;if(t<0||t>=bt)return;const a=vx-dx*t,b=vy-dy*t,c=vz-dz*t;if(Math.hypot(a,b*.6,c)<.8){best=q;bt=t}});
 const sv=svRay({x:dx,y:dy,z:dz},best?bt:80,ox,oy,oz);if(sv){hurtSV(sv.s,g.dmg);best=null}if(best&&free(ox+dx*bt*.5,oz+dz*bt*.5,0)){best.hp-=g.dmg;best.hit=.25;best.aw=1;best.wt=6;best.wx=ox;best.wz=oz;best.x+=dx*.5;best.z+=dz*.5;if(best.hp<=0){kills++;kill(Z.indexOf(best))}}}
function shoot(){if(!P.gun||P.car||P.rel>0||fcd>0)return;const g=GUN[P.gun];if(P.mag<=0){msg('กระสุนหมด กด R');fcd=.4;return}
 P.mag--;fcd=g.cd;noiseT=3;shotSnd(P.gun);const gu=$('gun');gu.classList.add('k');setTimeout(()=>gu.classList.remove('k'),80);
 cam.getWorldDirection(dv);
 if(netSendShot)netSendShot(P.gun,cam.position.x,cam.position.y,cam.position.z,dv.x,dv.y,dv.z);
 if(netIsClient){return}
 if(P.gun=='shotgun'){shotgunBlast(g,cam.position.x,cam.position.y,cam.position.z,dv.x,dv.y,dv.z);return}
 hitscan(g,cam.position.x,cam.position.y,cam.position.z,dv.x,dv.y,dv.z)}
function kill(i){corpse(Z[i]);sc.remove(Z[i].s);Z.splice(i,1)}
function die(){onDie();dead=1;document.exitPointerLock&&document.exitPointerLock();document.body.classList.remove('playing');const s=$('story');s.className='dead';s.style.display='flex';$('sb').innerHTML='<div class=skull>YOU DIED</div><h1>คุณตายแล้ว</h1><p>รอดชีวิตมาได้ <b>'+Math.floor(tm/288)+'</b> วัน</p><button onclick="location.reload()">เริ่มใหม่</button>'}
// ---------- เกมลูป ----------
function update(dt){tm+=dt;fcd-=dt;const h=(7+tm/12)%24,d=cl(.5+.9*Math.cos((h-13)/24*2*PI),0,1),night=h>=19||h<5.5;
 const sky=new T.Color(0x050818).lerp(new T.Color(0x87ceeb),d);sc.background=sky;sc.fog.color=sky;amb.intensity=.3+.5*d;sun.intensity=1.0*d;
 for(const k in SM)SM[k].color.setScalar(.3+.7*d);
 P.food-=dt*.3*HGM;if(P.food<=0){P.food=0;P.hp-=dt*2}if(P.hp<=0)die();
 if(P.rel>0){P.rel-=dt;if(P.rel<=0){const g=GUN[P.gun],n=Math.min(P.res,g.n-P.mag);P.mag+=n;P.res-=n}}
 if(P.car)drive(dt);else walk(dt);
 car.position.set(C.x,0,C.z);car.rotation.y=C.rot;car.visible=true;
 if(keys.Mouse0)shoot();const aim=keys.Mouse2&&!P.car;cam.fov+=((aim?45:75)-cam.fov)*.2;cam.updateProjectionMatrix();const rl=P.rel>0;$('gun').classList.toggle('a',!!aim&&!rl);if(P.gun)gunImg(aim,rl);
 if(!P.car)for(let i=I.length-1;i>=0;i--){const o=I[i];if(dist(P,o)>1.8){if(o.decl&&dist(P,o)>3)o.decl=0;continue}if(o.decl)continue;
  if(netIsClient){o.decl=1;netSendPickup(o.uid);continue}
  const m=applyPickupEffect(o);if(m==null){o.decl=1;continue}
  msg(m);sfx('pick');sc.remove(o.s);I.splice(i,1);if(netIsHost)netItemRemoved(o.uid)}
 if(!netIsClient){
  spT-=dt;if(night&&Z.length<ZCAP&&spT<=0){spT=ZINT;const a=R()*PI*2,r=25+R()*20,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;if(free(x,z,1)){const s=new T.Sprite(SM.zombie);s.center.set(.5,0);s.scale.set(2.4*TX.zombie.asp,2.4,1);sc.add(s);const q=mkZ(s,x,z);if(netIsHost)q.nid=zNextId++;Z.push(q)}}
  zombiesUpdate(dt,night);svUpdate(dt,night);evUpdate(dt,night);
 }
 tagsUpdate();if(netActive)netTick(dt);
 }
let zNextId=1;
function walk(dt){const sp=[3.2,1.6,.8][P.st]*(keys.ShiftLeft&&P.st==0?1.9:1),f=(keys.KeyW?1:0)-(keys.KeyS?1:0),r=(keys.KeyD?1:0)-(keys.KeyA?1:0),s=Math.sin(P.yaw),c=Math.cos(P.yaw),n=Math.hypot(f,r)||1;
 P.x+=(-s*f+c*r)/n*sp*dt;P.z+=(-c*f-s*r)/n*sp*dt;push(P,.5);P.x=cl(P.x,-1400,1400);P.z=cl(P.z,-1400,1400);
 P.vy-=18*dt;P.j+=P.vy*dt;if(P.j<=0){P.j=0;P.vy=0}P.y+=([1.7,1.1,.5][P.st]-P.y)*Math.min(1,10*dt);
 P.gy=(P.gy||0)+(hgt(P.x,P.z)-(P.gy||0))*Math.min(1,12*dt);const mvb=(f||r)&&P.j==0&&!keys.Mouse2;P.bb=(P.bb||0)+(mvb?sp*dt*2.3:0);P.ba=(P.ba||0)+((mvb?Math.min(.035+sp*.011,.1):0)-(P.ba||0))*Math.min(1,8*dt);const bs=Math.sin(P.bb);cam.position.set(P.x,P.y+P.j+P.gy+Math.abs(bs)*P.ba,P.z);cam.rotation.set(P.pit+Math.abs(Math.cos(P.bb))*P.ba*.12,P.yaw,bs*P.ba*.16);const gn=$('gun');gn.style.marginBottom=(-Math.abs(bs)*P.ba*220)+'px';gn.style.marginRight=(bs*P.ba*260)+'px'}
function drive(dt){const go=C.on&&C.fuel>0;if(keys.KeyW&&go)C.v+=12*dt;else if(keys.KeyS)C.v-=(C.v>0?22:8)*dt;else C.v-=Math.sign(C.v)*Math.min(Math.abs(C.v),3*dt);
 C.v=cl(C.v,-8,24);const st=(keys.KeyA?1:0)-(keys.KeyD?1:0)||(window.GPS||0);C.sa=(C.sa||0)+((st*(.62/(1+Math.abs(C.v)*.09)))-(C.sa||0))*Math.min(1,dt*6);C.rot+=C.v/2.7*Math.tan(C.sa)*dt;sw+=(st*1.1-sw)*.15;
 C.x-=Math.sin(C.rot)*C.v*dt;C.z-=Math.cos(C.rot)*C.v*dt;if(push(C,2))C.v*=-.3;
 if(C.on)C.fuel=Math.max(0,C.fuel-(.03+Math.abs(C.v)*.015)*dt);P.x=C.x;P.z=C.z;
 if(C.cy==null)C.cy=C.rot;let dY=C.rot-C.cy;dY=Math.atan2(Math.sin(dY),Math.cos(dY));C.cy+=dY*Math.min(1,dt*3.5);{const bx=Math.sin(C.cy),bz=Math.cos(C.cy),dd=7.5+Math.min(Math.abs(C.v)*.12,2.5);cam.position.set(C.x+bx*dd,3.4+Math.abs(C.v)*.04,C.z+bz*dd);cam.lookAt(C.x-bx*3,1.2,C.z-bz*3)}P.yaw=C.rot;P.pit=0;
 cockpitUpdate()}
let last=performance.now();(function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;if(started&&!dead&&!busy&&!mapOpen)update(dt);rd.render(sc,cam);if(started&&!dead)uiFrame(dt)})(last);
$('go').onclick=()=>{$('story').style.display='none';document.body.classList.add('playing');started=1;if(!mobile)rd.domElement.requestPointerLock();msg('เก็บไม้ในบ้านแล้วออกไปหาปืน!')};
cam.position.set(30,1.7,30);cam.rotation.set(0,PI,0);
