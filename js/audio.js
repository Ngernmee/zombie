// ===== เสียง: เมนู / เริ่มเกม / บรรยากาศ / ซอมบี้ / เก็บของ / รีโหลด / ตาย / กดปุ่ม =====
const AUD={},AV={punch:.9,click:.5,pick:.7,start:.8,death:.9,zombie:.8,reload_ak:.85,reload_pistol:.85,reload_mp5:.9,shotgun_pump:.9,menu:.5,amb:.22};
function sfx(n,v,rate){try{const pool=AUD[n]||(AUD[n]=[]);let a=pool.find(x=>x.paused||x.ended);if(!a&&pool.length<4){a=new Audio('assets/audio/'+n+'.mp3');pool.push(a)}if(!a)return;a.volume=Math.min(1,(v==null?1:v)*(AV[n]||1));a.playbackRate=rate||1;a.currentTime=0;a.play().catch(()=>{})}catch(e){}}
function aloop(n){try{const a=AUD['L'+n]||(AUD['L'+n]=Object.assign(new Audio('assets/audio/'+n+'.mp3'),{loop:true}));a.volume=AV[n]||.5;a.play().catch(()=>{})}catch(e){}}
function aunloop(n){const a=AUD['L'+n];if(a){a.pause();a.currentTime=0}}
function onDie(){sfx('death');aunloop('amb')}
let zst=2;function zSnd(dt){zst-=dt;if(zst>0)return;let b=null,bd=50;Z.forEach(q=>{const d=Math.hypot(q.x-P.x,q.z-P.z);if(d<bd){bd=d;b=q}});if(!b){zst=2;return}sfx('zombie',Math.max(.12,1-bd/50),.85+R()*.3);zst=(b.aw?1.6:3.5)+R()*3}
let menuOn=0;const startMenu=()=>{if(!menuOn&&$('menu').style.display!='none'){menuOn=1;aloop('menu')}};['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,startMenu,{passive:true}));
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button,.ws,.sl'))sfx('click')},true);
const _go=$('go').onclick;$('go').onclick=()=>{aunloop('menu');sfx('start');aloop('amb');_go()};
