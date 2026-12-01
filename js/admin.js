// ===== เมนูแอดมิน (ต้องใส่คีย์ก่อนเข้า) · เปิด: ปุ่ม ` หรือ F9 หรือปุ่ม ⚙ ด้านบนกลางจอ =====
(()=>{const KEY='devboss',S={god:0,ammo:0,fuel:0,nz:0},g=id=>document.getElementById(id);let ok=0,open=0,pb=0;
document.head.insertAdjacentHTML('beforeend','<style>#adO{position:fixed;top:8px;left:50%;margin-left:-15px;width:30px;height:30px;border-radius:50%;border:1px solid #fff3;background:#0008;color:#fff;font-size:15px;opacity:.16;z-index:99998;cursor:pointer}#adO:hover{opacity:.8}#adm{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#000a;z-index:99999;font-family:Kanit,sans-serif;color:#e8ecf5}#adm .ap{width:min(560px,94vw);max-height:92vh;overflow:auto;background:linear-gradient(#141a28,#0c1019);border:1px solid #ff4d4d66;border-radius:14px;padding:18px;box-shadow:0 0 40px #ff2a2a33}#adm h2{margin:0 0 4px;font:700 22px Oswald,Kanit;letter-spacing:2px;color:#ff5a4d}#adm small{color:#8d98b3}#adm .rw{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:8px 0 14px}#adm button,#adm input{font:500 14px Kanit;border-radius:8px;border:1px solid #ffffff26;background:#1d2538;color:#fff;padding:9px 10px}#adm button{cursor:pointer}#adm button:hover{background:#2a3552}#adm button.on{background:#1f8f4a;border-color:#5dff9a}#adm button.rd{background:#7a1c1c;border-color:#ff6b6b}#adm h3{margin:12px 0 0;font:600 13px Kanit;color:#9fb0d6;letter-spacing:1px}#adm .x{float:right;padding:3px 10px}#adt{min-height:20px;margin-top:6px;color:#7dffb0;font-size:13px}#adk{width:100%;box-sizing:border-box;margin:10px 0}.sh{animation:sh .3s}@keyframes sh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}</style>');
document.body.insertAdjacentHTML('beforeend','<button id="adO">⚙</button><div id="adm"><div class="ap"><button class="x" id="adx">✕</button><h2>ADMIN PANEL</h2><div id="adg"><small>ใส่คีย์เพื่อเข้าเมนูแอดมิน</small><input id="adk" type="password" placeholder="คีย์" autocomplete="off"><button id="adb" style="width:100%">ปลดล็อก</button></div><div id="adc" style="display:none"></div><div id="adt"></div></div></div>');
const P_=g('adm'),T_=m=>{g('adt').textContent=m},ready=()=>started&&!dead||(T_('⚠ เริ่มเกมก่อน'),0);
const fr=()=>{const v=new T.Vector3();cam.getWorldDirection(v);return[P.x+v.x*1.2,P.z+v.z*1.2]};
const give=(t,n)=>{if(!ready())return;for(let i=0;i<n;i++){const[x,z]=fr();addItem(t,x+(R()-.5)*.5,z+(R()-.5)*.5)}T_('เสก '+t+' ×'+n+' ✔ (ลงจากรถก่อนถึงจะเก็บได้)')};
const tp=(x,z)=>{if(!ready())return;P.x=x;P.z=z;if(P.car){C.x=x;C.z=z}T_('วาร์ปแล้ว ✔')};
const near=()=>STN.slice().sort((a,b)=>Math.hypot(a[0]-P.x,a[1]-P.z)-Math.hypot(b[0]-P.x,b[1]-P.z))[0];
const qty=()=>Math.max(1,Math.min(50,+g('adq').value||5));
const tg=(k,l)=>`<button data-t="${k}" class="${S[k]?'on':''}">${l}: ${S[k]?'เปิด':'ปิด'}</button>`;
const act={
 heal:()=>{if(ready()){P.hp=100;P.food=100;T_('เติมเลือด/อาหารเต็ม ✔')}},fuel:()=>{if(ready()){C.fuel=100;T_('เติมน้ำมันเต็ม ✔')}},
 wood:()=>give('wood',qty()),food:()=>give('food',qty()),ammo:()=>give('ammo',qty()),med:()=>give('med',qty()),pistol:()=>give('pistol',1),rifle:()=>give('rifle',1),mp5:()=>give('mp5',1),shotgun:()=>give('shotgun',1),
 key:()=>{if(ready()){P.bag.key=1;T_('ได้กุญแจเครื่องบิน ✔')}},
 clear:()=>{if(ready()){for(let i=Z.length-1;i>=0;i--)kill(i);T_('ฆ่าซอมบี้หมดแล้ว ✔')}},
 day:()=>{if(ready()){tm=Math.ceil(tm/288)*288;T_('ตั้งเวลาเป็นเช้า 07:00 ✔')}},night:()=>{if(ready()){tm=Math.floor(tm/288)*288+156;T_('ตั้งเวลาเป็นกลางคืน 20:00 ✔')}},
 home:()=>tp(30,30),stn:()=>{const s=near();s&&tp(s[0],s[1])},jet:()=>tp(JET.x+40,JET.z),
 win:()=>{if(ready()){close();startEnding()}},die:()=>{if(ready()){close();die()}}};
function render(){const c=g('adc');c.innerHTML=`<h3>โหมดโกง</h3><div class="rw">${tg('god','อมตะ / เลือดไม่จำกัด')}${tg('ammo','กระสุนไม่จำกัด')}${tg('fuel','น้ำมันไม่จำกัด')}${tg('nz','ซอมบี้ไม่เกิดเพิ่ม')}</div>
<h3>เสกของ · จำนวน <input id="adq" type="number" value="${g('adq')?qty():5}" min="1" max="50" style="width:64px"></h3><div class="rw"><button data-a="wood">ไม้</button><button data-a="food">อาหาร</button><button data-a="ammo">กระสุน</button><button data-a="med">ชุดปฐมพยาบาล</button><button data-a="pistol">ปืนพก</button><button data-a="rifle">ปืนไรเฟิล</button><button data-a="mp5">MP5</button><button data-a="shotgun">ลูกซอง</button><button data-a="key">กุญแจเครื่องบิน</button></div>
<h3>ตัวละคร / โลก</h3><div class="rw"><button data-a="heal">เติมเลือด+อาหาร</button><button data-a="fuel">เติมน้ำมันรถ</button><button data-a="clear">ฆ่าซอมบี้ทั้งหมด</button><button data-a="day">ตั้งเป็นเช้า</button><button data-a="night">ตั้งเป็นกลางคืน</button></div>
<h3>วาร์ป</h3><div class="rw"><button data-a="home">บ้านพัก</button><button data-a="stn">ปั๊มที่ใกล้สุด</button><button data-a="jet">สนามบิน</button></div>
<h3>เกม</h3><div class="rw"><button data-a="win">จบเกม (ชนะทันที)</button><button data-a="die" class="rd">ตายทันที</button></div>`;
 c.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{S[b.dataset.t]^=1;render()});c.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>act[b.dataset.a]())}
function show(){if(open)return;open=1;pb=busy;busy=1;for(const k in keys)keys[k]=0;document.exitPointerLock&&document.exitPointerLock();P_.style.display='flex';g('adg').style.display=ok?'none':'block';g('adc').style.display=ok?'block':'none';if(ok)render();T_('');setTimeout(()=>!ok&&g('adk').focus(),50)}
function close(){if(!open)return;open=0;busy=pb;P_.style.display='none'}
function login(){if(g('adk').value.trim()==KEY){ok=1;g('adk').value='';g('adg').style.display='none';g('adc').style.display='block';render();T_('ปลดล็อกสำเร็จ ✔')}else{T_('✖ คีย์ไม่ถูกต้อง');g('adk').value='';const a=P_.firstChild;a.classList.remove('sh');void a.offsetWidth;a.classList.add('sh')}}
g('adb').onclick=login;g('adx').onclick=close;g('adO').onclick=()=>open?close():show();g('adk').onkeydown=e=>{if(e.key=='Enter')login()};
['keydown','keyup','mousedown','mouseup','click','dblclick','pointerdown','pointerup','touchstart','touchend','wheel','contextmenu'].forEach(ev=>P_.addEventListener(ev,e=>{e.stopPropagation();if(ev=='keydown'&&(e.code=='Escape'||e.code=='F9'))close()}));
addEventListener('keydown',e=>{if(e.code=='Backquote'||e.code=='F9'){e.preventDefault();open?close():show()}});
const _up=update;update=function(dt){_up(dt);if(!started||dead)return;if(S.god){P.hp=100;P.food=100}if(S.ammo&&P.gun){P.mag=GUN[P.gun].n;P.res=Math.max(P.res,60)}if(S.fuel)C.fuel=100;if(S.nz)spT=9};
})();
