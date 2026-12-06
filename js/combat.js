// ===== หมัด / ภาพยิงมีแฟลช / แดชบอร์ดรถ =====
let FT=0,PT=0;
function gunImg(aim,rl){const g=$('gun'),fl=performance.now()<FT&&!rl,gk=P.gun+(rl?'r':aim?'a':'h')+(fl?'f':'');if(g.dataset.i==gk)return;g.dataset.i=gk;const m5=P.gun=='mp5';
 const im=rl?A[P.gun+'_rel']:fl?A[P.gun+(aim?'_aim':'')+'_fire']:aim?A[P.gun+'_aim']:A[P.gun=='rifle'?'fp':P.gun+'_fp'];g.style.backgroundImage='url('+im.src+')';g.style.setProperty('--gk',im.k||1)}
P.have.fist=1;P.mags.fist='';
const _eq=equip;equip=function(t){if(t=='fist'){if(P.gun)P.mags[P.gun]=P.mag;P.gun=null;P.rel=0;$('gun').dataset.i='';return}_eq(t)};
once.Digit3=()=>equip('fist');
const _sh2=shoot;shoot=function(){if(!P.gun&&!P.car){punch();return}const m0=P.mag;_sh2();if(P.gun&&P.mag<m0){FT=performance.now()+(P.gun=='mp5'?55:P.gun=='shotgun'?150:85);if(P.gun=='shotgun')setTimeout(()=>{if(P.gun=='shotgun'&&P.rel<=0)sfx('shotgun_pump')},420)}};
function meleeHit(ox,oz,dx,dz){let b=null,bd=2.7;
 Z.forEach(q=>{const vx=q.x-ox,vz=q.z-oz,d=Math.hypot(vx,vz);if(d<bd&&(vx*dx+vz*dz)/(d||1)>.55){bd=d;b=q}});
 if(b){b.hp-=1;b.hit=.4;b.ph=.4;b.aw=1;b.wt=6;b.wx=ox;b.wz=oz;b.x+=dx*.9;b.z+=dz*.9;if(b.hp<=0){kills++;kill(Z.indexOf(b))}}}
function punch(){if(fcd>0||busy)return;fcd=.5;PT=performance.now()+260;noiseT=1;cam.getWorldDirection(dv);sfx('punch',1,.95+R()*.12);
 if(netSendPunch)netSendPunch(cam.position.x,cam.position.z,dv.x,dv.z);
 if(netIsClient)return;
 meleeHit(cam.position.x,cam.position.z,dv.x,dv.z)}
const fs=document.createElement('div');fs.className='ws';fs.dataset.g='fist';fs.innerHTML='<img src="'+A.fist.src+'"><b>3</b><small></small>';$('wbar').insertBefore(fs,$('wbg'));fs.onclick=()=>equip('fist');
document.body.insertAdjacentHTML('beforeend','<div id="dash"><div class="dg"><b id="dsp">0</b><small>KM/H</small></div><div id="dgr">P</div><div class="df"><i id="dfl"></i></div></div>');
const CORP=[];function corpse(q){if(!q||Math.hypot(q.x-P.x,q.z-P.z)>100)return;const s=new T.Sprite(SM.zdead),h=1.15*(q.k||1);s.center.set(.5,0);s.scale.set(h*TX.zdead.asp,h,1);s.position.set(q.x,0,q.z);sc.add(s);CORP.push({s,t:performance.now()});if(CORP.length>30)sc.remove(CORP.shift().s)}
function combatTick(){const g=$('gun');while(CORP.length&&performance.now()-CORP[0].t>35000)sc.remove(CORP.shift().s);fs.classList.toggle('on',!P.gun);document.body.classList.toggle('incar',!!P.car);
 $('dash').style.display=P.car?'flex':'none';if(P.car){$('dsp').textContent=Math.round(Math.abs(C.v)*5);$('dgr').textContent=!C.on?'P':C.v<-.5?'R':Math.abs(C.v)<.5?'N':'D';$('dfl').style.width=C.fuel+'%'}
 if(!P.gun&&!P.car&&started){g.style.display='block';const pn=performance.now()<PT,gk='fist'+(pn?'p':'');if(g.dataset.i!=gk){g.dataset.i=gk;g.style.backgroundImage='url('+(pn?A.punch:A.fist).src+')';g.style.setProperty('--gk',1)}g.classList.remove('a')}}
