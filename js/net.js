// ===== ออนไลน์ P2P ด้วยรหัสห้อง (WebRTC, ไม่มีเซิร์ฟเวอร์เกมของตัวเอง) =====
// หมายเหตุ: ยังต้องพึ่งเซิร์ฟเวอร์ STUN สาธารณะของ Google เพื่อช่วยหาทางเชื่อมต่อ (มาตรฐาน WebRTC ทุกเจ้า หลีกเลี่ยงไม่ได้)
let netActive=false,netIsHost=false,netIsClient=false,netSeed=null;
let netName=(localStorage.getItem('pname')||'').slice(0,16);
let hostConns=[],cliPC=null,cliDC=null,myId=null;
const remoteP={};
const ICE=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}];

function b64e(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
function b64d(s){return JSON.parse(decodeURIComponent(escape(atob(s.trim()))))}
function waitIce(pc){return new Promise(res=>{if(pc.iceGatheringState==='complete')return res();
 const f=()=>{if(pc.iceGatheringState==='complete'){pc.removeEventListener('icegatheringstatechange',f);res()}};
 pc.addEventListener('icegatheringstatechange',f);setTimeout(res,3500)})}

// ---------- ภาพตัวแทนผู้เล่นคนอื่น (สไปรต์ธรรมดา ไม่ใช่โมเดล 3D) ----------
const PCOLORS=['#3fa9f5','#f5533f','#39c06a','#f5b63f','#b03ff5','#3fd4c0'];
let pcol=0;
function mkAvatarTex(color,letter){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
 x.fillStyle=color;x.beginPath();x.arc(32,42,20,0,7);x.fill();
 x.fillStyle='#fff';x.beginPath();x.arc(32,17,13,0,7);x.fill();
 x.strokeStyle='#00000066';x.lineWidth=3;x.beginPath();x.arc(32,42,20,0,7);x.stroke();
 x.fillStyle='#14161a';x.font='bold 22px Kanit,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(letter,32,44);
 return new T.CanvasTexture(c)}
function spawnAvatar(id,name){
 const col=PCOLORS[pcol++%PCOLORS.length],tex=mkAvatarTex(col,(name||'?').trim()[0]?.toUpperCase()||'?');
 const s=new T.Sprite(new T.SpriteMaterial({map:tex}));s.center.set(.5,0);s.scale.set(1.5,1.9,1);s.position.set(P.x,0,P.z);sc.add(s);
 const tagEl=document.createElement('div');tagEl.className='tg';tagEl.innerHTML='<div class="ti"></div>';$('tags').appendChild(tagEl);
 return remoteP[id]={id,name:(name||'ผู้เล่น').slice(0,16),x:P.x,z:P.z,tx:P.x,tz:P.z,yaw:0,gun:null,hp:100,s,tagEl}}
function removeAvatar(id){const r=remoteP[id];if(r){sc.remove(r.s);r.tagEl&&r.tagEl.remove();delete remoteP[id]}}

// ---------- ฝั่งโฮสต์ ----------
async function hostInit(){netActive=true;netIsHost=true;netSeed=(Math.random()*4294967295)>>>0;startWorldGen(netSeed)}
async function hostCreateSlot(){
 const pc=new RTCPeerConnection({iceServers:ICE}),dc=pc.createDataChannel('g',{ordered:true});
 const slot={pc,dc,id:'p'+(hostConns.length+1),name:null,x:P.x,z:P.z,ready:false};
 dc.onopen=()=>{slot.ready=true;try{dc.send(JSON.stringify({t:'welcome',id:slot.id}))}catch(e){}};
 dc.onclose=()=>{slot.ready=false;removeAvatar(slot.id)};
 dc.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(err){return}hostOnMsg(slot,m)};
 hostConns.push(slot);
 const offer=await pc.createOffer();await pc.setLocalDescription(offer);await waitIce(pc);
 return{slot,code:b64e({seed:netSeed,sdp:pc.localDescription})}}
async function hostAcceptAnswer(slot,code){const{sdp}=b64d(code);await slot.pc.setRemoteDescription(sdp)}
function hostBroadcast(obj,exceptId){const s=JSON.stringify(obj);hostConns.forEach(c=>{if(c.ready&&c.id!==exceptId)try{c.dc.send(s)}catch(e){}})}
function hostOnMsg(slot,m){
 if(m.t=='hello'){slot.name=(m.name||'ผู้เล่น').slice(0,16);spawnAvatar(slot.id,slot.name);refreshHostList();return}
 if(m.t=='state'){slot.x=m.x;slot.z=m.z;const r=remoteP[slot.id];if(r){r.tx=m.x;r.tz=m.z;r.yaw=m.yaw;r.gun=m.gun;r.hp=m.hp;r.fire=m.fire;r.punch=m.punch}return}
 if(m.t=='shot'){const g=GUN[m.g];if(!g)return;if(m.g=='shotgun')shotgunBlast(g,m.ox,m.oy,m.oz,m.dx,m.dy,m.dz);else hitscan(g,m.ox,m.oy,m.oz,m.dx,m.dy,m.dz);return}
 if(m.t=='punch'){meleeHit(m.ox,m.oz,m.dx,m.dz);return}
 if(m.t=='pickup'){const idx=I.findIndex(o=>o.uid==m.uid);if(idx<0)return;const o=I[idx];
  if(Math.hypot(o.x-m.x,o.z-m.z)>4.5)return;
  sc.remove(o.s);I.splice(idx,1);try{slot.dc.send(JSON.stringify({t:'pok',uid:m.uid}))}catch(e){}hostBroadcast({t:'rm',uid:m.uid},slot.id);return}
}
function netItemRemoved(uid){if(netIsHost)hostBroadcast({t:'rm',uid})}
function refreshHostList(){const el=$('hostPlayers');if(!el)return;
 el.innerHTML='<div class="plrow"><b>'+(netName||'คุณ')+'</b><small>(โฮสต์)</small></div>'+hostConns.filter(c=>c.ready).map(c=>'<div class="plrow"><b>'+c.name+'</b></div>').join('')}

// ---------- ฝั่งผู้เข้าร่วม ----------
async function clientJoin(code){const{seed,sdp}=b64d(code);netSeed=seed;startWorldGen(seed);
 cliPC=new RTCPeerConnection({iceServers:ICE});
 cliPC.ondatachannel=e=>{cliDC=e.channel;wireClientDC()};
 await cliPC.setRemoteDescription(sdp);const ans=await cliPC.createAnswer();await cliPC.setLocalDescription(ans);await waitIce(cliPC);
 return b64e({sdp:cliPC.localDescription})}
function wireClientDC(){
 cliDC.onopen=()=>{netActive=true;netIsClient=true;try{cliDC.send(JSON.stringify({t:'hello',name:netName}))}catch(e){}onClientConnected()};
 cliDC.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(err){return}clientOnMsg(m)};
 cliDC.onclose=()=>{if(started)msg('<i class="ic i-warn"></i> ขาดการเชื่อมต่อกับโฮสต์')};
}
let cliOnConnected=null;function onClientConnected(){if(cliOnConnected)cliOnConnected()}
function clientOnMsg(m){
 if(m.t=='welcome'){myId=m.id;return}
 if(m.t=='snap'){
  const seen={};
  (m.z||[]).forEach(e=>{const[nid,x,z,hp,max,aw,k,ty]=e;seen[nid]=1;let q=null;
   for(const zz of Z)if(zz.nid==nid){q=zz;break}
   if(!q){const s=new T.Sprite(SM.zombie);s.center.set(.5,0);s.scale.set(2.4*TX.zombie.asp*(k||1),2.4*(k||1),1);sc.add(s);q={s,x,z,tx:x,tz:z,hp,max,aw,k,ty,hit:0,ph:0,nid};Z.push(q)}
   else{q.tx=x;q.tz=z;q.max=max;q.aw=aw;if(hp<q.hp){q.hit=.3}q.hp=hp}});
  for(let i=Z.length-1;i>=0;i--){if(Z[i].nid&&!seen[Z[i].nid]){corpse(Z[i]);sc.remove(Z[i].s);Z.splice(i,1)}}
  (m.pl||[]).forEach(p=>{if(p.id==myId)return;let r=remoteP[p.id];if(!r)r=spawnAvatar(p.id,p.name);r.tx=p.x;r.tz=p.z;r.yaw=p.yaw;r.gun=p.gun;r.hp=p.hp;r.name=p.name;r.fire=p.fire;r.punch=p.punch});
  Object.keys(remoteP).forEach(id=>{if(!(m.pl||[]).some(p=>p.id==id))removeAvatar(id)});
  if(typeof kills!='undefined'&&m.k!=null)kills=m.k;
  return}
 if(m.t=='rm'){const idx=I.findIndex(o=>o.uid==m.uid);if(idx>=0){sc.remove(I[idx].s);I.splice(idx,1)}return}
 if(m.t=='pok'){const idx=I.findIndex(o=>o.uid==m.uid);if(idx<0)return;const o=I[idx];const txt=applyPickupEffect(o);if(txt){msg(txt);sfx('pick')}sc.remove(o.s);I.splice(idx,1);return}
}

// ---------- ส่งข้อมูลจากผู้เล่นปัจจุบัน (เรียกทุกเฟรมตอนออนไลน์) ----------
let netT=0;
function netSendShot(g,ox,oy,oz,dx,dy,dz){if(!netActive)return;const m={t:'shot',g,ox,oy,oz,dx,dy,dz};if(netIsClient)try{cliDC.send(JSON.stringify(m))}catch(e){}}
function netSendPunch(ox,oz,dx,dz){if(!netActive||!netIsClient)return;try{cliDC.send(JSON.stringify({t:'punch',ox,oz,dx,dz}))}catch(e){}}
function netSendPickup(uid){if(!netActive||!netIsClient)return;try{cliDC.send(JSON.stringify({t:'pickup',uid,x:P.x,z:P.z}))}catch(e){}}
function netTick(dt){
 netT-=dt;
 if(netIsClient){
  for(const q of Z){if(q.nid){q.x+=(q.tx-q.x)*Math.min(1,dt*9);q.z+=(q.tz-q.z)*Math.min(1,dt*9);
   if(q.hit>0){q.hit-=dt;if(q.ph>0)q.ph-=dt;q.s.material=q.ph>0?SM.zombie_punch:SM.zombie_hit}else q.s.material=SM.zombie;
   q.s.position.set(q.x,0,q.z)}}
 }
 for(const id in remoteP){const r=remoteP[id];r.x+=(r.tx-r.x)*Math.min(1,dt*10);r.z+=(r.tz-r.z)*Math.min(1,dt*10);r.s.position.set(r.x,0,r.z)}
 if(netT>0)return;netT=.08;
 if(netIsClient&&cliDC&&cliDC.readyState=='open'){cam.getWorldDirection(dv);
  try{cliDC.send(JSON.stringify({t:'state',x:P.x,z:P.z,yaw:P.yaw,gun:P.gun,hp:P.hp}))}catch(e){}}
 if(netIsHost){
  const zArr=Z.filter(q=>q.nid).map(q=>[q.nid,+q.x.toFixed(2),+q.z.toFixed(2),+q.hp.toFixed(2),q.max,q.aw?1:0,q.k||1,q.ty]);
  const pl=[{id:'host',name:netName||'โฮสต์',x:+P.x.toFixed(2),z:+P.z.toFixed(2),yaw:+P.yaw.toFixed(2),gun:P.gun,hp:P.hp}]
   .concat(hostConns.filter(c=>c.ready).map(c=>({id:c.id,name:c.name,x:c.x,z:c.z,yaw:c.yaw||0,gun:c.gun,hp:c.hp})));
  hostBroadcast({t:'snap',z:zArr,pl,k:typeof kills!='undefined'?kills:0});
 }
 // ป้ายชื่อผู้เล่นคนอื่น (ใช้ div ของตัวเอง แยกจากระบบป้ายซอมบี้/คนรอดชีวิต)
 const cx=cam.position.x,cz=cam.position.z;
 for(const id in remoteP){const r=remoteP[id];const far=Math.hypot(r.x-cx,r.z-cz)>80;
  if(far){r.tagEl.style.display='none';continue}
  V3.set(r.x,2.35,r.z).project(cam);
  if(V3.z>1||Math.abs(V3.x)>1.1||Math.abs(V3.y)>1.1){r.tagEl.style.display='none';continue}
  r.tagEl.style.display='block';
  r.tagEl.style.transform=`translate(${(V3.x*.5+.5)*innerWidth}px,${(-V3.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`;
  r.tagEl.firstChild.innerHTML='<i class="ic i-friend"></i> '+r.name}
}
