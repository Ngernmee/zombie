// ===== ตอนจบ: กุญแจเครื่องบิน → สนามบิน → ขึ้นเครื่อง → คัตซีน =====
const OBJW='<i class="ic i-plane"></i> ไปสนามบิน แล้วขึ้นเครื่องบินเพื่อหนีออกจากเมือง';let ending=0,hinted=0;
ITM.push(['key','กุญแจเครื่องบิน',A.key.src]);
document.body.insertAdjacentHTML('beforeend','<div id="fade"></div><div id="lbt"></div><div id="lbb"></div><div id="cap"></div><button id="skipc">ข้าม</button><div id="endc"><div class="big">SURVIVED</div><h1>คุณหนีออกจากเมืองซอมบี้ได้สำเร็จ</h1><p id="endp"></p><button id="endb">เล่นอีกครั้ง</button></div>');
$('endb').onclick=()=>location.reload();
function giveKey(){won=1;P.bag.key=1;WP.x=JET.x;WP.z=JET.z;WP.on=1;sfx('pick');msg('<i class="ic i-key"></i> รอดครบ 7 วัน! ได้กุญแจเครื่องบิน ไปที่สนามบินแล้วขึ้นเครื่อง (ปักหมุดบนแผนที่ให้แล้ว)');
 const b=new T.Mesh(new T.CylinderGeometry(1.2,1.2,120,10),new T.MeshBasicMaterial({color:0x5ad2ff,transparent:true,opacity:.35}));b.position.set(JET.x,60,JET.z);sc.add(b)}
const _u2=once.KeyF;once.KeyF=once.KeyE=()=>{if(!P.car&&dist(P,JET)<JET.r){if(P.bag.key)startEnding();else msg('ต้องมีกุญแจเครื่องบินก่อน (รอดให้ครบ 7 วัน)');return}_u2()};
setInterval(()=>{if(!won||ending||!P.bag.key)return;const d=dist(P,JET);if(d<JET.r+6&&!hinted){hinted=1;msg('กด <b>F / E</b> หรือปุ่มใช้ เพื่อขึ้นเครื่องบิน')}else if(d>JET.r+14)hinted=0},500);
const capEl=$('cap');function setCap(t){capEl.style.opacity=0;setTimeout(()=>{capEl.textContent=t;capEl.style.opacity=1},500)}
function endCard(){setTimeout(()=>{(AUD.plane||[]).forEach(a=>a.pause())},1300);$('fade').style.transition='opacity 1.2s';$('fade').style.opacity=1;setTimeout(()=>{$('skipc').style.display='none';capEl.style.opacity=0;$('endp').innerHTML='รอดชีวิต 7 วัน · เพื่อน <b>'+SV.filter(o=>o.fr).length+'</b> คน · ฆ่าซอมบี้ <b>'+kills+'</b> ตัว';$('endc').style.display='flex'},1300)}
function startEnding(){if(ending)return;ending=1;busy=1;document.exitPointerLock&&document.exitPointerLock();aunloop('amb');sfx('start');
 const f=$('fade');f.style.transition='opacity .8s';f.style.opacity=1;
 setTimeout(()=>{document.body.classList.add('cine');Z.forEach(q=>q.s.visible=false);SV.forEach(s=>s.s.visible=false);
  const sky=new T.Color(0xf6b87c);sc.background=sky;sc.fog.color=sky;sc.fog.near=80;sc.fog.far=1700;amb.intensity=.95;sun.intensity=.9;for(const k in SM)SM[k].color.setScalar(1);cam.fov=52;cam.updateProjectionMatrix();
  const RZ=-980,X0=-1030;JETG.position.set(X0,0,RZ);JETG.rotation.set(0,0,0);JETG.scale.set(1.1,1.1,1.1);JETG.userData.gear.visible=true;
  AV.plane=.9;sfx('plane',1);
  const caps=[[1.5,'เจ็ดวันแห่งการเอาชีวิตรอด'],[8.5,'ทิ้งเมืองซอมบี้ไว้เบื้องหลัง'],[15.5,'คุณทำได้แล้ว']];let ci=0,over=0;
  f.style.transition='opacity 1.8s';f.style.opacity=0;$('skipc').style.display='block';$('skipc').onclick=()=>{over=1;endCard()};
  const t0=performance.now();
  (function fr(now){if(over)return;const t=(now-t0)/1000;if(ci<caps.length&&t>caps[ci][0]){setCap(caps[ci][1]);ci++}
   let x,y=0,pitch=0;if(t<11){x=X0+3.5*t*t;pitch=t>9?Math.min(.05,(t-9)*.03):0}else{const u=t-11;x=X0+3.5*121+77*u+3*u*u;y=u*u*5.5;pitch=Math.min(.3,u*.09);if(u>2)JETG.userData.gear.visible=false}
   JETG.position.set(x,y,RZ);JETG.rotation.set(0,0,pitch);
   const u2=Math.max(0,t-11);cam.position.set(-730,3.2+u2*u2*1.1+Math.sin(t*40)*.02*(t<11?1:0),-932+u2*3);cam.lookAt(x,y+5,RZ);
   if(t>25.5){over=1;endCard();return}requestAnimationFrame(fr)})(performance.now())},1500)}
