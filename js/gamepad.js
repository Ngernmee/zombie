// ===== รองรับจอย Xbox / Gamepad =====
var GPS=0;const GPK={},GPB={};let gpLast=performance.now(),gpOn=0;
const gpKey=(c,v)=>{if(GPK[c]!==v){GPK[c]=v;press(c,v)}},gpTap=c=>{press(c,1);press(c,0)};
function gpCycle(d){const o=[...P.lg,...(P.have.pistol?['pistol']:[]),'fist'].filter(k=>k=='fist'||P.have[k]),cur=P.gun||'fist';equip(o[(o.indexOf(cur)+d+o.length)%o.length])}
(function gp(now){requestAnimationFrame(gp);const g=[...(navigator.getGamepads?navigator.getGamepads():[])].find(p=>p&&p.connected);if(!g)return;
 if(!gpOn){gpOn=1;if(started)msg('<i class="ic i-gamepad"></i> เชื่อมต่อจอยแล้ว')}
 const dt=Math.min(.05,(now-gpLast)/1000);gpLast=now;const ax=i=>Math.abs(g.axes[i]||0)>.18?g.axes[i]:0,bd=i=>!!(g.buttons[i]&&g.buttons[i].pressed),bv=i=>g.buttons[i]?g.buttons[i].value:0,ed=i=>{const k='b'+i,v=bd(i),r=v&&!GPB[k];GPB[k]=v;return r};
 const eA=ed(0),eB=ed(1),eX=ed(2),eY=ed(3),eLB=ed(4),eRB=ed(5),eBack=ed(8),eStart=ed(9),dU=ed(12),dD=ed(13),dL=ed(14),dR=ed(15);
 if(!started){if(eA){if(getComputedStyle($('mode')).display!='none')$('mode').querySelector('[data-m=pad]').click();else if($('menu').style.display!='none')$('play').click();else if($('story').style.display!='none')$('go').click()}return}
 if(dead||ending)return;
 if(busy){if((eStart||eB)&&bagOpen())closeBag();return}
 const lx=ax(0),ly=ax(1),rx=ax(2),ry=ax(3);
 if(P.car){GPS=-lx;gpKey('KeyW',bv(7)>.3);gpKey('KeyS',bv(6)>.3);gpKey('KeyA',false);gpKey('KeyD',false);gpKey('Mouse0',false);gpKey('Mouse2',false);gpKey('ShiftLeft',false)}
 else{GPS=0;gpKey('KeyW',ly<-.3);gpKey('KeyS',ly>.3);gpKey('KeyA',lx<-.3);gpKey('KeyD',lx>.3);gpKey('Mouse0',bv(7)>.4);gpKey('Mouse2',bv(6)>.4);gpKey('ShiftLeft',bd(10)||Math.hypot(lx,ly)>.95);P.yaw-=rx*dt*2.8;P.pit=cl(P.pit-ry*dt*2,-1.4,1.4)}
 if(eA&&!P.car)gpTap('Space');if(eB)gpTap('KeyC');if(eX)gpTap('KeyR');if(eY)gpTap('KeyF');if(eLB)gpCycle(-1);if(eRB)gpCycle(1);if(eBack)gpTap('KeyM');if(eStart)gpTap('KeyI');
 if(dU)gpTap('Digit1');if(dR)gpTap('Digit2');if(dD)gpTap('Digit3');if(dL)gpTap('KeyG')})(performance.now());
