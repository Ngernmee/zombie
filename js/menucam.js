// ===== พื้นหลังเมนู: บินกล้องผ่านโลกจริงของเกม (เมือง ทางด่วน สนามบิน ทะเล หมู่บ้าน) =====
document.body.insertAdjacentHTML('beforeend','<div id="mfade"></div>');
const SHOTS=[{a:[-140,70,200],b:[170,80,-140],l:[30,8,30],d:11},{a:[-450,9,5],b:[260,10,5],l:'f',d:11},{a:[-1000,45,-820],b:[-560,70,-1060],l:[-700,8,-950],d:12},{a:[860,22,-190],b:[990,30,90],l:[975,14,-60],d:10},{a:[330,14,-70],b:[262,9,-76],l:[300,3,-26],d:8},{a:[330,60,420],b:[470,45,230],l:[480,5,300],d:10},{a:[-80,260,500],b:[40,220,-300],l:[30,0,0],d:11}];
let mcI=0,mcT=0,mcLast=performance.now();cam.fov=62;cam.updateProjectionMatrix();
(function mloop(now){requestAnimationFrame(mloop);if(started){$('mfade').style.opacity=0;return}const dt=Math.min(.1,(now-mcLast)/1000);mcLast=now;mcT+=dt;const s=SHOTS[mcI],u=Math.min(1,mcT/s.d),e=u*u*(3-2*u),p=[0,1,2].map(i=>s.a[i]+(s.b[i]-s.a[i])*e);
 cam.position.set(p[0],p[1],p[2]);if(s.l=='f')cam.lookAt(p[0]+40,p[1]-2,p[2]);else cam.lookAt(s.l[0],s.l[1],s.l[2]);
 $('mfade').style.opacity=mcT<.7?1-mcT/.7:mcT>s.d-.7?1-(s.d-mcT)/.7:0;if(mcT>=s.d){mcI=(mcI+1)%SHOTS.length;mcT=0}})(performance.now());
