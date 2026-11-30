// ================= UI layer: cockpit / HUD / minimap / full map =================
const DEG=PI/180,CK={};
let clockStr='07:00';
// ---------------- cockpit (SVG, arms follow the wheel) ----------------
(function(){
const tk=(n,mj,a0,a1)=>{let s='';for(let i=0;i<=n;i++){const a=(a0+i*(a1-a0)/n)*DEG,m=i%mj==0,r1=m?30:34;s+=`<line x1="${(Math.sin(a)*r1).toFixed(1)}" y1="${(-Math.cos(a)*r1).toFixed(1)}" x2="${(Math.sin(a)*40).toFixed(1)}" y2="${(-Math.cos(a)*40).toFixed(1)}" stroke="${m?'#ffb347':'#6f7681'}" stroke-width="${m?2.2:1.2}" stroke-linecap="round"/>`}return s};
const dial=(x,y,inner)=>`<g transform="translate(${x} ${y})"><circle r="48" fill="#050607" stroke="#3b3e46" stroke-width="3"/><circle r="45" fill="url(#gDial)"/>${inner}</g>`;
const finger=(cx,len)=>`<rect x="${cx-5}" y="${-42-len}" width="10" height="${len+6}" rx="5" fill="url(#gFing)" stroke="#6b3f25" stroke-opacity=".45" stroke-width=".8"/><path d="M${cx-4} ${-42-len*.5} Q${cx} ${-40-len*.5} ${cx+4} ${-42-len*.5}" stroke="#6b3f25" stroke-opacity=".4" fill="none"/><ellipse cx="${cx}" cy="${-42-len+4}" rx="3.6" ry="3" fill="#000" opacity=".16"/>`;
const F4=[-15,-5,5,15],FL=[18,23,25,21];
const hand=`<ellipse cx="2" cy="-30" rx="34" ry="40" fill="url(#gSh)"/>
${F4.map((c,i)=>finger(c,FL[i])).join('')}
<path d="M-19 5 C-23 -10 -27 -26 -25 -42 Q0 -49 25 -42 C27 -26 23 -10 19 5 Z" fill="url(#gSkin)" stroke="#6b3f25" stroke-opacity=".35" stroke-width="1"/>
<path d="M-9 -2 L-10 -38 M0 0 L0 -40 M9 -2 L10 -38" stroke="#7a4a2c" stroke-opacity=".22" stroke-width="1.4" fill="none" stroke-linecap="round"/>
${F4.map(c=>`<circle cx="${c}" cy="-40" r="4.4" fill="#fff" opacity=".13"/>`).join('')}
<g transform="translate(19 -10) rotate(26)"><rect x="-5.8" y="-34" width="11.6" height="38" rx="5.8" fill="url(#gFing)" stroke="#6b3f25" stroke-opacity=".45" stroke-width=".8"/><ellipse cx="0" cy="-29" rx="3.9" ry="4.6" fill="#f2cfb3" stroke="#a9704c" stroke-opacity=".6" stroke-width=".8"/><path d="M-4 -14 Q0 -12 4 -14" stroke="#6b3f25" stroke-opacity=".4" fill="none"/></g>`;
const fore=`<path d="M-18 8 L-17 -10 L17 -10 L18 8Z" fill="url(#gSkin)"/>
<path d="M-28 12 L28 12 C34 200 48 420 66 720 L-66 720 C-48 420 -34 200 -28 12Z" fill="url(#gSleeve)" stroke="#0a0e16" stroke-width="2"/>
<path d="M-18 70 Q-4 82 12 76 M-22 120 Q-6 134 16 126 M-26 180 Q-8 196 20 186" stroke="#000" stroke-opacity=".3" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-14 66 Q0 76 14 70 M-18 116 Q0 128 20 120" stroke="#fff" stroke-opacity=".12" stroke-width="2" fill="none"/>
<rect x="-31" y="6" width="62" height="34" rx="9" fill="url(#gCuff)" stroke="#080b12" stroke-width="2"/>
${[14,20,26,32].map(y=>`<line x1="-29" x2="29" y1="${y}" y2="${y}" stroke="#fff" stroke-opacity=".08" stroke-width="1.5"/>`).join('')}`;
$('cockpit').innerHTML=`<svg id="cks" viewBox="0 0 800 420" preserveAspectRatio="xMidYMax meet"><defs>
<radialGradient id="gDial"><stop offset="0" stop-color="#1a1d22"/><stop offset="1" stop-color="#07080a"/></radialGradient>
<radialGradient id="gSh"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="gSleeve" x1="0" x2="1"><stop offset="0" stop-color="#18202e"/><stop offset=".32" stop-color="#4a6590"/><stop offset=".62" stop-color="#33486b"/><stop offset="1" stop-color="#121926"/></linearGradient>
<linearGradient id="gCuff" x1="0" x2="1"><stop offset="0" stop-color="#141b28"/><stop offset=".4" stop-color="#2d3d58"/><stop offset="1" stop-color="#0f1520"/></linearGradient>
<linearGradient id="gSkin" x1="0" x2="1"><stop offset="0" stop-color="#b57d57"/><stop offset=".4" stop-color="#efc09b"/><stop offset=".75" stop-color="#dba57e"/><stop offset="1" stop-color="#a56c49"/></linearGradient>
<linearGradient id="gFing" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e4b08a"/><stop offset=".7" stop-color="#d9a47c"/><stop offset="1" stop-color="#b57d57"/></linearGradient>
<radialGradient id="gHub"><stop offset="0" stop-color="#2a2c32"/><stop offset="1" stop-color="#141518"/></radialGradient>
</defs>
<ellipse cx="400" cy="262" rx="112" ry="64" fill="#000" opacity=".55"/>
${dial(345,268,`${tk(14,2,-120,120)}<line id="nSpd" x1="0" y1="8" x2="0" y2="-36" stroke="#ff3b30" stroke-width="2.6" stroke-linecap="round"/><circle r="5" fill="#20242b" stroke="#555"/><text id="spd" y="27" text-anchor="middle" font-family="Oswald,sans-serif" font-size="15" fill="#e8f1ff">0</text><text y="37" text-anchor="middle" font-family="Oswald,sans-serif" font-size="6.5" fill="#7f8895">KM/H</text>`)}
${dial(455,268,`${tk(4,2,-65,65)}<text x="-30" y="26" font-size="9" fill="#ff5a4d" font-family="Oswald,sans-serif" text-anchor="middle">E</text><text x="30" y="26" font-size="9" fill="#7be07b" font-family="Oswald,sans-serif" text-anchor="middle">F</text><text y="-12" text-anchor="middle" font-size="12"><i class="ic i-fuel"></i></text><line id="nFuel" x1="0" y1="8" x2="0" y2="-36" stroke="#ff3b30" stroke-width="2.6" stroke-linecap="round"/><circle r="5" fill="#20242b" stroke="#555"/>`)}
<g transform="translate(400 222)"><rect x="-15" y="-13" width="30" height="26" rx="6" fill="#0a0b0d" stroke="#3b3e46" stroke-width="2"/><text id="gear" y="7" text-anchor="middle" font-family="Oswald,sans-serif" font-size="19" font-weight="700" fill="#ffb347">P</text></g>
<g id="wheel" transform="rotate(0 400 330)">
<circle cx="400" cy="330" r="160" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="44"/>
<circle cx="400" cy="330" r="158" fill="none" stroke="#18191c" stroke-width="34"/>
<circle cx="400" cy="330" r="174.5" fill="none" stroke="#3a3d44" stroke-opacity=".85" stroke-width="2"/>
<circle cx="400" cy="330" r="141.5" fill="none" stroke="#2b2d33" stroke-width="1.5"/>
<circle cx="400" cy="330" r="158" fill="none" stroke="#7b808a" stroke-opacity=".45" stroke-width="1" stroke-dasharray="3 5"/>
<path d="M265.7 235.9 A164 164 0 0 1 377.2 167.6" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="6" stroke-linecap="round"/>
<rect x="397" y="155" width="6" height="34" rx="2" fill="#c92a2a" opacity=".9"/>
<path d="M258 318 Q330 308 400 308 Q470 308 542 318 L542 344 Q470 352 400 352 Q330 352 258 344Z" fill="#1a1b1f" stroke="#2c2e33" stroke-width="2"/>
<path d="M376 340 L424 340 L434 450 L366 450Z" fill="#1a1b1f" stroke="#2c2e33" stroke-width="2"/>
<circle cx="400" cy="330" r="40" fill="url(#gHub)" stroke="#34363c" stroke-width="3"/><circle cx="400" cy="330" r="17" fill="none" stroke="#6b7078" stroke-width="2"/><circle cx="400" cy="330" r="6" fill="#6b7078"/>
</g>
<g class="hands"><g id="faL">${fore}</g><g id="faR">${fore}</g><g id="haL">${hand}</g><g id="haR">${hand}</g></g></svg>`;
['wheel','nSpd','spd','nFuel','gear','faL','faR','haL','haR'].forEach(k=>CK[k]=$(k));
})();
function placeArm(fa,ha,S,th,extra,sx){
 const Gx=400+158*Math.sin(th*DEG),Gy=330-158*Math.cos(th*DEG);
 let rf=Math.atan2(Gx-S.x,S.y-Gy)/DEG;const rh=rf+extra,Wx=Gx-50*Math.sin(rh*DEG),Wy=Gy+50*Math.cos(rh*DEG);
 rf=Math.atan2(Wx-S.x,S.y-Wy)/DEG;
 fa.setAttribute('transform',`translate(${Wx.toFixed(1)} ${Wy.toFixed(1)}) rotate(${rf.toFixed(2)})`);
 ha.setAttribute('transform',`translate(${Wx.toFixed(1)} ${Wy.toFixed(1)}) rotate(${rh.toFixed(2)}) scale(${sx} 1)`)}
function cockpitUpdate(){
 const d=sw*-40;CK.wheel.setAttribute('transform',`rotate(${d.toFixed(2)} 400 330)`);
 placeArm(CK.faL,CK.haL,{x:110,y:600},-68+d,40,1);placeArm(CK.faR,CK.haR,{x:690,y:600},68+d,-40,-1);
 const kmh=Math.abs(C.v)*4.6;CK.nSpd.setAttribute('transform',`rotate(${-120+Math.min(kmh,140)/140*240})`);CK.spd.textContent=Math.round(kmh);
 CK.nFuel.setAttribute('transform',`rotate(${-65+C.fuel*1.3})`);
 const g=!C.on?'P':C.v<-.5?'R':Math.abs(C.v)<.5?'N':'D';CK.gear.textContent=g;CK.gear.setAttribute('fill',g=='P'?'#ff5a4d':'#ffb347')}
cockpitUpdate();

// ---------------- HUD ----------------
const H={};['hpb','hpv','fdb','fdv','gname','gammo','iwood','ifuel','ctm','cic','cdy','prompt','xh','hurt','rlab','minf','mtm'].forEach(k=>H[k]=$(k));
let hLast=100,hurtV=0;
const dayLight=()=>{const h=(7+tm/12)%24;return cl(.5+.9*Math.cos((h-13)/24*2*PI),0,1)};
const VN=['บ้านทุ่งแดง','บ้านป่าหมอก','บ้านเนินสน'];
function zoneName(){if(dist(P,{x:30,z:30})<14)return'บ้านพัก';for(let i=0;i<3;i++)if(dist(P,{x:villages[i][0],z:villages[i][1]})<95)return VN[i];return Math.abs(P.x)<250&&Math.abs(P.z)<250?'ใจกลางเมือง':'ทุ่งรกร้าง'}
function hudUpdate(dt){
 const h=(7+tm/12)%24,night=h>=19||h<5.5;
 clockStr=String(h|0).padStart(2,'0')+':'+String((h%1)*60|0).padStart(2,'0');
 H.ctm.innerHTML=clockStr;H.cic.innerHTML=night?'<i class="ic i-moon"></i>':'<i class="ic i-sun"></i>';H.cdy.innerHTML='วันที่ '+(1+Math.floor(tm/288));
 H.hpb.style.width=cl(P.hp,0,100)+'%';H.hpv.innerHTML='<i class="ic i-heart"></i> '+Math.ceil(P.hp);H.hpb.parentNode.classList.toggle('low',P.hp<30);
 H.fdb.style.width=cl(P.food,0,100)+'%';H.fdv.innerHTML='<i class="ic i-food"></i> '+Math.ceil(P.food);H.fdb.parentNode.classList.toggle('low',P.food<20);
 H.iwood.textContent=P.wood;H.ifuel.textContent=Math.ceil(C.fuel)+'%';
 const gk=P.gun?P.gun+P.mag+'/'+P.res+(P.rel>0?'r':''):'-';
 if(gk!==H.gk){H.gk=gk;if(P.gun){H.gname.textContent=({rifle:'ปืนไรเฟิล',mp5:'ปืนกลมือ MP5'})[P.gun]||'ปืนพก';H.gammo.innerHTML=P.rel>0?'<small>กำลังรีโหลด…</small>':P.mag+'<small>/ '+P.res+'</small>'}else{H.gname.textContent='มือเปล่า';H.gammo.innerHTML='<small>—</small>'}}
 let pr='';
 if(P.car){if(Math.abs(C.v)<3)pr='<kbd>F</kbd> ลงรถ'}
 else if(dist(P,C)<5)pr='<kbd>F</kbd> ขึ้นรถ';
 else if(pumps.some(g=>dist(P,g)<4))pr='<kbd>E</kbd> แฮ็กตู้น้ำมัน';
 else if(dist(P,{x:30,z:37})<6)pr=bar?'<kbd>B</kbd> เอาไม้ออก':'<kbd>B</kbd> ขวางประตู';
 if(pr!==H.pk){H.pk=pr;H.prompt.innerHTML=pr;H.prompt.style.display=pr?'block':'none'}
 H.xh.style.display=(!P.car&&!keys.Mouse2)?'block':'none';
 if(P.hp<hLast-.02)hurtV=Math.min(1,hurtV+(hLast-P.hp)*.05+.1);hLast=P.hp;hurtV*=Math.pow(.2,dt);
 H.hurt.style.opacity=Math.min(1,hurtV+(P.hp<30?.22+.14*Math.sin(tm*6):0));
 const z=zoneName();if(z!==H.zk){H.zk=z;H.rlab.textContent=z}}

// ---------------- GTA-style map ----------------
const MC={sea:'#5e9fd0',shal:'#8cc3e3',sand:'#ecdfb4',land:'#ddd7c5',grass:'#c5d8a8',city:'#cfcabb',cas:'#a8a291',road:'#f7f4ec',bld:'#bdb8aa',bld2:'#c8c3b6',bs:'#8e8979',tree:'#92b57a',home:'#a9cdea'};
const BLOBS=(()=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647,a=[];for(let i=0;i<60;i++)a.push([(r()-.5)*2600,(r()-.5)*2600,60+r()*180,40+r()*120,r()*PI]);return a})();
const WP={x:0,z:0,on:0},MV={x:0,z:0,s:.45};let mmS=1.5,mmF=0;
function drawWorld(x,w,h,cx,cz,s,rot,full){
 x.fillStyle=MC.sea;x.fillRect(0,0,w,h);
 x.save();x.translate(w/2,h/2);x.rotate(rot);x.scale(s,s);x.translate(-cx,-cz);
 const rr=Math.hypot(w,h)/2/s+40,vis=(a,b,m=0)=>Math.abs(a-cx)<rr+m&&Math.abs(b-cz)<rr+m;
 x.fillStyle=MC.shal;x.fillRect(-1450,-1450,2900,2900);
 x.fillStyle=MC.sand;x.fillRect(-1416,-1416,2832,2832);
 x.fillStyle=MC.land;x.fillRect(-1400,-1400,2800,2800);
 x.fillStyle=MC.grass;
 for(const b of BLOBS){if(!vis(b[0],b[1],b[2]))continue;x.beginPath();x.ellipse(b[0],b[1],b[2],b[3],b[4],0,7);x.fill()}
 x.fillStyle=MC.city;x.fillRect(-250,-250,500,500);
 villages.forEach(v=>{x.beginPath();x.arc(v[0],v[1],88,0,7);x.fill()});drawWF(x);
 const road=(c,wd)=>{x.fillStyle=c;for(let k=-4;k<=4;k++){x.fillRect(-210,k*60-wd/2,420,wd);x.fillRect(k*60-wd/2,-210,wd,420)}};
 road(MC.cas,15);road(MC.road,12);
 x.fillStyle=MC.home;x.fillRect(23,23,14,14);
 x.lineWidth=Math.max(.8,1.2/s);x.strokeStyle=MC.bs;
 let i=0;for(const b of boxes){const bw=b.x2-b.x1,bd=b.z2-b.z1;if(b.hide||(bw<2&&bd<2)||!vis(b.x1,b.z1,40)){i++;continue}x.fillStyle=i++%2?MC.bld:MC.bld2;x.fillRect(b.x1,b.z1,bw,bd);x.strokeRect(b.x1,b.z1,bw,bd)}
 if(s>.3||!full){x.fillStyle=MC.tree;x.beginPath();for(let k=0;k<TREES.length;k+=2){const tx=TREES[k],tz=TREES[k+1];if(!vis(tx,tz))continue;x.moveTo(tx+2.6,tz);x.arc(tx,tz,2.6,0,7)}x.fill()}
 x.restore();
 const nt=(1-dayLight())*.5;if(nt>.02){x.fillStyle=`rgba(8,16,48,${nt})`;x.fillRect(0,0,w,h)}}
const pjf=(w,h,cx,cz,s,rot)=>{const co=Math.cos(rot),si=Math.sin(rot);return(a,b)=>[w/2+((a-cx)*co-(b-cz)*si)*s,h/2+((a-cx)*si+(b-cz)*co)*s]};
function clampE(p,w,h,m){let dx=p[0]-w/2,dy=p[1]-h/2;const ex=w/2-m,ey=h/2-m;let out=0;if(Math.abs(dx)>ex||Math.abs(dy)>ey){const f=Math.min(ex/Math.abs(dx||1e-6),ey/Math.abs(dy||1e-6));dx*=f;dy*=f;out=1}return[w/2+dx,h/2+dy,out]}
function blip(x,sx,sy,col,g,r){x.save();x.translate(sx,sy);x.fillStyle='#0006';x.beginPath();x.arc(1,2,r+1.5,0,7);x.fill();x.fillStyle=col;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.lineWidth=2;x.strokeStyle='#fff';x.stroke();x.fillStyle='#fff';x.beginPath();const k=r/8;x.scale(k,k);
 if(g=='home'){x.moveTo(-4.5,0);x.lineTo(0,-4.5);x.lineTo(4.5,0);x.lineTo(3.2,0);x.lineTo(3.2,4);x.lineTo(-3.2,4);x.lineTo(-3.2,0);x.closePath()}
 else if(g=='fuel'){x.moveTo(0,-5);x.quadraticCurveTo(5,1,0,5);x.quadraticCurveTo(-5,1,0,-5)}
 else x.rect(-5,-2.8,10,5.6);
 x.fill();x.restore()}
function pin(x,sx,sy){x.save();x.translate(sx,sy);x.fillStyle='#0006';x.beginPath();x.ellipse(0,1,6,2.5,0,0,7);x.fill();x.fillStyle='#e04bd8';x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-11,-12,-9,-24,0,-24);x.bezierCurveTo(9,-24,11,-12,0,0);x.fill();x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(0,-15,3.2,0,7);x.fill();x.restore()}
function edgeArrow(x,sx,sy,w,h,col){const a=Math.atan2(sy-h/2,sx-w/2)+PI/2;x.save();x.translate(sx,sy);x.rotate(a);x.fillStyle=col;x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(0,-8);x.lineTo(7,6);x.lineTo(-7,6);x.closePath();x.stroke();x.fill();x.restore()}
function arrow(x,sx,sy,ang,cone){x.save();x.translate(sx,sy);x.rotate(ang);
 if(cone){const g=x.createRadialGradient(0,0,2,0,0,cone);g.addColorStop(0,'rgba(30,110,230,.5)');g.addColorStop(1,'rgba(30,110,230,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.arc(0,0,cone,-PI/2-.65,-PI/2+.65);x.closePath();x.fill()}
 x.fillStyle='#fff';x.strokeStyle='#0b1220';x.lineWidth=2.2;x.lineJoin='round';x.beginPath();x.moveTo(0,-10);x.lineTo(7.5,9);x.lineTo(0,4.5);x.lineTo(-7.5,9);x.closePath();x.stroke();x.fill();x.restore()}
function drawIcons(x,w,h,cx,cz,s,rot,mini){
 const pj=pjf(w,h,cx,cz,s,rot),m=mini?10:-9999,br=mini?7:10;
 pumps.forEach(g=>{const p=pj(g.x,g.z);if(p[0]>6&&p[0]<w-6&&p[1]>6&&p[1]<h-6&&(!mini||dist(P,g)<400))blip(x,p[0],p[1],'#e0442f','fuel',br-1)});
 let p=clampE(pj(30,30),w,h,m);blip(x,p[0],p[1],'#2f8fe0','home',br);
 if(!P.car){p=clampE(pj(C.x,C.z),w,h,m);if(mini||!p[2])blip(x,p[0],p[1],'#f1b81c','car',br-1)}
 if(WP.on){p=pj(WP.x,WP.z);const q=clampE(p,w,h,12);if(mini&&q[2])edgeArrow(x,q[0],q[1],w,h,'#e04bd8');else if(!q[2])pin(x,p[0],p[1])}
 if(mini)Z.forEach(q=>{const p=pj(q.x,q.z);if(Math.abs(p[0]-w/2)<w/2-4&&Math.abs(p[1]-h/2)<h/2-4){x.fillStyle='#e0262b';x.strokeStyle='#000a';x.lineWidth=1.5;x.beginPath();x.arc(p[0],p[1],3.6,0,7);x.fill();x.stroke()}});
 const yaw=P.car?C.rot:P.yaw;p=pj(P.x,P.z);arrow(x,p[0],p[1],rot-yaw,mini?44:cl(s*55,24,90));
 if(mini){const n=clampE([w/2+Math.sin(rot)*1000,h/2-Math.cos(rot)*1000],w,h,12);x.fillStyle='#0b1220cc';x.beginPath();x.arc(n[0],n[1],8,0,7);x.fill();x.fillStyle='#fff';x.font='700 11px Oswald,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('N',n[0],n[1]+.5)}
 return pj}
function renderMini(){
 const c=$('mini'),dpr=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(!w)return;
 if(c.width!==Math.round(w*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}
 const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
 const yaw=P.car?C.rot:P.yaw,tg=P.car?Math.max(.55,1.1-Math.abs(C.v)*.022):1.5;mmS+=(tg-mmS)*.08;
 drawWorld(x,w,h,P.x,P.z,mmS,yaw,0);drawIcons(x,w,h,P.x,P.z,mmS,yaw,1)}
let mapSize=[0,0];
function sizeMap(){const c=$('map'),r=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);if(!r.width)return;c.width=Math.round(r.width*dpr);c.height=Math.round(r.height*dpr);mapSize=[r.width,r.height]}
function renderFull(){
 const c=$('map'),dpr=Math.min(2,devicePixelRatio||1);if(!mapSize[0])sizeMap();const w=mapSize[0],h=mapSize[1];if(!w)return;
 const x=c.getContext('2d');x.setTransform(c.width/w,0,0,c.height/h,0,0);
 const minS=Math.min(w,h)/3000;MV.s=cl(MV.s,minS,4);const s=MV.s;
 drawWorld(x,w,h,MV.x,MV.z,s,0,1);
 const pj=pjf(w,h,MV.x,MV.z,s,0);
 x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
 const lab=(t,a,b,sz,col)=>{const p=pj(a,b);x.font=`600 ${sz}px Kanit,sans-serif`;x.lineWidth=4;x.strokeStyle='rgba(255,255,255,.85)';x.strokeText(t,p[0],p[1]);x.fillStyle=col;x.fillText(t,p[0],p[1])};
 if(s>.14){lab('ใจกลางเมือง',0,-268,cl(s*46,12,28),'#44506a');villages.forEach((v,i)=>lab(VN[i],v[0],v[1]-100,cl(s*20,11,16),'#5b6578'));NAMES.forEach(q=>lab(q[0],q[1],q[2],cl(s*22,11,17),'#3d6fa0'))}
 drawIcons(x,w,h,MV.x,MV.z,s,0,0);
 H.mtm.textContent=clockStr;
 let t='ตำแหน่ง X '+Math.round(P.x)+' · Z '+Math.round(P.z);if(WP.on)t+='   |   <i class="ic i-pin"></i> ระยะถึงหมุด '+Math.round(Math.hypot(WP.x-P.x,WP.z-P.z))+' ม.';H.minf.innerHTML=t}
function toggleMap(){mapOpen=mapOpen?0:1;$('mapw').style.display=mapOpen?'flex':'none';
 if(mapOpen){document.exitPointerLock&&document.exitPointerLock();MV.x=P.x;MV.z=P.z;MV.s=.45;mapSize=[0,0];sizeMap();renderFull()}}
once.KeyM=toggleMap;once.KeyH=()=>$('hint').classList.toggle('off');
addEventListener('keydown',e=>{if(e.code=='Escape'&&mapOpen)toggleMap()});
addEventListener('resize',()=>{if(mapOpen){sizeMap();renderFull()}});
const zoomAt=(f,sx,sy)=>{const w=mapSize[0],h=mapSize[1],wx=MV.x+(sx-w/2)/MV.s,wz=MV.z+(sy-h/2)/MV.s;MV.s=cl(MV.s*f,Math.min(w,h)/3000,4);MV.x=wx-(sx-w/2)/MV.s;MV.z=wz-(sy-h/2)/MV.s};
(function(){
 const mc=$('map');let drag=null;
 mc.addEventListener('pointerdown',e=>{mc.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,mx:MV.x,mz:MV.z,mv:0,b:e.button}});
 mc.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>5)drag.mv=1;if(drag.mv){MV.x=cl(drag.mx-dx/MV.s,-1500,1500);MV.z=cl(drag.mz-dy/MV.s,-1500,1500)}});
 mc.addEventListener('pointerup',e=>{if(drag&&!drag.mv&&drag.b==0){const r=mc.getBoundingClientRect(),wx=MV.x+(e.clientX-r.left-r.width/2)/MV.s,wz=MV.z+(e.clientY-r.top-r.height/2)/MV.s;
  if(WP.on&&Math.hypot(wx-WP.x,wz-WP.z)*MV.s<16){WP.on=0;msg('ลบหมุดแล้ว')}else{WP.x=wx;WP.z=wz;WP.on=1;msg('<i class="ic i-pin"></i> ปักหมุดแล้ว')}}drag=null});
 mc.addEventListener('contextmenu',e=>{e.preventDefault();WP.on=0});
 mc.addEventListener('wheel',e=>{e.preventDefault();const r=mc.getBoundingClientRect();zoomAt(e.deltaY<0?1.25:.8,e.clientX-r.left,e.clientY-r.top)},{passive:false});
 $('mzi').onclick=()=>zoomAt(1.4,mapSize[0]/2,mapSize[1]/2);$('mzo').onclick=()=>zoomAt(1/1.4,mapSize[0]/2,mapSize[1]/2);
 $('mzc').onclick=()=>{MV.x=P.x;MV.z=P.z};$('mzx').onclick=()=>{WP.on=0};$('mapx').onclick=toggleMap})();

// ---------------- per-frame hook ----------------
function uiFrame(dt){hudUpdate(dt);if((mmF++&1)==0)renderMini();if(mapOpen)renderFull()}
