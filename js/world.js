// ===== โลกเพิ่มเติม: ทะเล แม่น้ำ สะพาน ภูเขา ทางด่วน สะพานลอย ท่าเรือ ฯลฯ + เสียงปืน =====
const WF=[],OV=[],NAMES=[['ทะเลตะวันออก',1210,-250],['ทะเลใต้',-300,1260],['เทือกเขาเหนือ',-250,-1290],['เทือกเขาตะวันตก',-1300,-120],['แม่น้ำ',-560,-450],['ท่าเรือ',960,-40],['เขตอุตสาหกรรม',830,290],['ทะเลสาบ',-850,300]];
const SH=[],SK=[],SM5=[],SSG=[];for(let i=0;i<4;i++){const m=new Audio('assets/audio/shotgun_shoot.mp3');m.preload='auto';m.volume=.9;SSG.push(m)}for(let i=0;i<8;i++){const m=new Audio('assets/audio/mp5_shoot.mp3');m.preload='auto';m.volume=.8;SM5.push(m)}for(let i=0;i<6;i++){const a=new Audio('assets/audio/shot.mp3');a.preload='auto';a.volume=.75;SH.push(a);const k=new Audio('assets/audio/ak_shoot.mp3');k.preload='auto';k.volume=.85;SK.push(k)}let shi=0;
function shotSnd(g){try{const pl=g=='mp5'?SM5:g=='shotgun'?SSG:(g=='rifle'||g===true)?SK:SH,a=pl[shi++%pl.length];a.currentTime=0;a.play().catch(()=>{})}catch(e){}}
function roadBand(x,z){return Math.abs(x)<14||(Math.abs(z)<14&&x<990)||(Math.abs(x+700)<430&&Math.abs(z+950)<150)}
function hgt(x,z){let h=0;for(const o of OV){const u=o.a?x-o.x:z-o.z,v=o.a?z-o.z:x-o.x;if(Math.abs(v)<1.9){const a=Math.abs(u);if(a<=12)h=Math.max(h,5.8);else if(a<=24)h=Math.max(h,5.8*(24-a)/12)}}return h}
function drawWF(x){for(const f of WF){x.fillStyle=f.c;if(f.r){x.beginPath();x.arc(f.x,f.z,f.r,0,7);x.fill()}else x.fillRect(f.x1,f.z1,f.x2-f.x1,f.z2-f.z1)}}
function buildWorld(){
 const wall=(a,b,c,d)=>boxes.push({x1:a,z1:b,x2:c,z2:d,hide:1}),solid=(x,z,w,d)=>wall(x-w/2,z-d/2,x+w/2,z+d/2);
 const pl=(a,b,c,d,y,col,mat)=>{const m=new T.Mesh(new T.PlaneGeometry(c-a,d-b),mat||Mt(col));m.rotation.x=-PI/2;m.position.set((a+c)/2,y,(b+d)/2);sc.add(m);return m};
 const bx=(x,y,z,w,h,d,col)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),Mt(col));m.position.set(x,y,z);sc.add(m);return m};
 const cyl=(x,z,r,h,col,s)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,h,s||14),Mt(col));m.position.set(x,h/2,z);sc.add(m);return m};
 const W=new T.MeshLambertMaterial({color:0x2f86d6,emissive:0x0b2a52}),F=(c,a,b,d,e)=>WF.push({c,x1:a,z1:b,x2:d,z2:e}),FC=(c,x,z,r)=>WF.push({c,x,z,r});
 const mount=(x,z,r,h,col,snow)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,6),new T.MeshLambertMaterial({color:col}));m.position.set(x,h/2,z);m.rotation.y=R()*3;sc.add(m);
  if(snow){const hc=h*.32,c=new T.Mesh(new T.ConeGeometry(r*.32,hc,6),new T.MeshLambertMaterial({color:0xf2f5fa}));c.position.set(x,h-hc/2,z);c.rotation.y=m.rotation.y;sc.add(c)}};
 const cab=(x1,y1,z1,x2,y2,z2)=>{const m=new T.Mesh(new T.BoxGeometry(.25,.25,Math.hypot(x2-x1,y2-y1,z2-z1)),Mt(0xd0d3da));m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);sc.add(m)};
 pl(-3200,-3200,3200,3200,-.12,0x486b3a);
 // ทะเล + ชายหาด
 pl(955,-1400,1010,1110,.03,0xe8d9a4);pl(-1400,1055,955,1110,.03,0xe8d9a4);F('#efe2b3',955,-1400,1010,1110);F('#efe2b3',-1400,1055,955,1110);
 pl(1010,-1700,1700,1700,.05,0,W);pl(-1700,1110,1010,1700,.05,0,W);F('#8ec5ea',1010,-1700,1700,1700);F('#8ec5ea',-1700,1110,1010,1700);
 wall(1010,-1500,1500,-16);wall(1010,-2,1500,1500);wall(1195,-16,1500,-2);wall(-1500,1110,1010,1500);
 // ทางด่วน เหนือ-ใต้ / ตะวันออก-ตะวันตก
 pl(-7,-1400,7,1110,.025,0x2b2b30);pl(-1400,-7,985,7,.026,0x2b2b30);F('#cfd3da',-7,-1400,7,1110);F('#cfd3da',-1400,-7,985,7);
 pl(-.25,-1400,.25,1110,.04,0xf2c200);pl(-1400,-.25,985,.25,.041,0xf2c200);
 // แม่น้ำ + สะพาน
 pl(-1400,-475,1010,-425,.06,0,W);pl(-1400,-483,1010,-417,.035,0xcdbb86);F('#d8c892',-1400,-483,1010,-417);F('#8ec5ea',-1400,-475,1010,-425);
 const gaps=[[-708,-692],[-10,10],[412,428]];let sx=-1400;gaps.forEach(g=>{wall(sx,-470,g[0],-430);sx=g[1]});wall(sx,-470,1010,-430);
 [[-700,16],[0,20],[420,16]].forEach(([cx,gp])=>{bx(cx,.15,-450,gp,.3,80,0x35353b);bx(cx,.32,-450,.5,.05,80,0xf2c200);
  [-1,1].forEach(s=>{boxes.push({x1:cx+s*(gp/2-.2)-.2,z1:-490,x2:cx+s*(gp/2-.2)+.2,z2:-410,m:bx(cx+s*(gp/2-.2),.85,-450,.4,1.1,80,0xb0b4bb)})});
  F('#e9ebf0',cx-gp/2,-490,cx+gp/2,-410);if(cx){pl(cx-6,-640,cx+6,-290,.027,0x35353b);F('#cfd3da',cx-6,-640,cx+6,-290)}});
 [-1,1].forEach(s=>{bx(s*13,14,-450,2,28,2,0xb8bcc4);solid(s*13,-450,3,3);[-490,-475,-460,-440,-425,-410].forEach(z=>cab(s*13,28,-450,s*9.5,.6,z))});
 // ท่าเรือ ประภาคาร ตู้คอนเทนเนอร์ เรือ
 bx(1075,.25,-9,230,.5,10,0x7a5530);for(let i=0;i<10;i++)bx(965+i*24,-.8,-3.5,.8,2.4,.8,0x4a3320);F('#8a6a40',955,-14,1195,-4);
 [[1080,-30,0xe8e8ee],[1130,-34,0xc0392b],[1055,16,0x2c6fb0]].forEach(([x,z,c])=>{bx(x,.6,z,5,1.4,12,0x6b4a2a);bx(x,1.9,z+1,3,1.4,4,c);bx(x,5,z-1,.3,7,.3,0xdddddd)});
 cyl(975,-60,4,26,0xf2f2f2);cyl(975,-60,4.1,5,0xc0392b).position.y=9;cyl(975,-60,4.1,5,0xc0392b).position.y=18;
 const lt=new T.Mesh(new T.CylinderGeometry(3,3,3,10),new T.MeshBasicMaterial({color:0xffe08a}));lt.position.set(975,27.5,-60);sc.add(lt);solid(975,-60,9,9);F('#c0392b',971,-64,979,-56);
 // เขตอุตสาหกรรม
 for(let i=0;i<5;i++)box(780+i*36,330,30,26,12+R()*6,Mt(new T.Color().setHSL(.6,.08,.45+R()*.2),TX.wall));
 for(let i=0;i<4;i++){cyl(740+i*14,420,5,22,0xd9dde3);solid(740+i*14,420,10,10)}cyl(900,430,2.5,45,0x888b92);solid(900,430,5,5);
 for(let i=0;i<18;i++){const x=880+(i%6)*14,z=130+Math.floor(i/6)*7,c=[0xc0392b,0x2c6fb0,0xd4a017,0x2e8b57][i%4];box(x,z,12,2.6,2.5,Mt(c));}

 // ภูเขา
 const MC=[0x7d7f86,0x8a7f72,0x6f7a6b,0x777c88];
 for(let x=-1400;x<1000;x+=105){if(Math.abs(x)<90)continue;const r=90+R()*90,h=160+R()*260,px=x+R()*40,pz=-1300-R()*70;mount(px,pz,r,h,MC[R()*4|0],h>260);solid(px,pz,r*1.1,r*1.1);FC('#9aa1ab',px,pz,r*.85)}
 for(let z=-1250;z<1100;z+=110){if(Math.abs(z)<90)continue;const r=90+R()*90,h=160+R()*260,pz=z+R()*40,px=-1310-R()*70;mount(px,pz,r,h,MC[R()*4|0],h>260);solid(px,pz,r*1.1,r*1.1);FC('#9aa1ab',px,pz,r*.85)}
 for(let x=-1700;x<1100;x+=170)mount(x,-1580-R()*60,200,380+R()*220,0x6c7482,1);for(let z=-1500;z<1200;z+=170)mount(-1600-R()*60,z,200,380+R()*220,0x6c7482,1);
 // เนินเขา ทะเลสาบ ทุ่งนา โรงนา
 const okp=(x,z,r)=>free(x,z,r+4)&&!roadBand(x,z)&&!(Math.abs(x)<300&&Math.abs(z)<300)&&Math.abs(z+450)>70&&x<940&&z<1040;
 for(let i=0;i<26;){const x=(R()-.5)*2500,z=(R()-.5)*2400,r=30+R()*40;if(!okp(x,z,r))continue;const h=10+R()*18,m=new T.Mesh(new T.ConeGeometry(r,h,7),new T.MeshLambertMaterial({color:0x5f8a4a}));m.position.set(x,h/2,z);sc.add(m);solid(x,z,r*.9,r*.9);FC('#6b9556',x,z,r*.6);i++}
 [[-850,300,45],[-250,-880,55],[650,-1000,40],[-650,800,60],[300,650,35]].forEach(([x,z,r])=>{const s=new T.Mesh(new T.CircleGeometry(r+8,24),Mt(0xcdbb86)),w=new T.Mesh(new T.CircleGeometry(r,24),W);[s,w].forEach((m,k)=>{m.rotation.x=-PI/2;m.position.set(x,.03+k*.03,z);sc.add(m)});solid(x,z,r*1.5,r*1.5);FC('#d8c892',x,z,r+8);FC('#8ec5ea',x,z,r)});
 villages.forEach(v=>{for(let i=0;i<5;i++){const a=R()*6.28,d=120+R()*110,x=v[0]+Math.cos(a)*d,z=v[1]+Math.sin(a)*d;if(!okp(x,z,30))continue;pl(x-35,z-25,x+35,z+25,.02,[0xb8a64a,0x6b4a2a,0x5a9a3a][i%3])}
  for(let i=0;i<2;i++){const x=v[0]+(R()-.5)*260,z=v[1]+(R()-.5)*260;if(okp(x,z,10))box(x,z,12,9,6,Mt(0xa83a2a))}});
 // สะพานลอยคนเดิน (เดินขึ้นได้)
 const ov=(cx,cz,ax)=>{OV.push({x:cx,z:cz,a:ax});const H=5.8,Lr=Math.hypot(12,H),an=Math.atan2(H,12),Q=(u,v)=>ax?[cx+u,cz+v]:[cx+v,cz+u];
  const part=(u,v,y,len,w,h,col,rot)=>{const[x,z]=Q(u,v),m=bx(x,y,z,ax?len:w,h,ax?w:len,col);if(rot)ax?m.rotation.z=rot:m.rotation.x=rot};
  part(0,0,H-.25,24,3.6,.5,0x8f949c);part(0,1.75,H+.55,24,.15,1.1,0xe0b020);part(0,-1.75,H+.55,24,.15,1.1,0xe0b020);
  [-1,1].forEach(s=>{part(s*18,0,H/2,Lr,3.6,.4,0x7d828a,ax?-s*an:s*an);part(s*18,1.75,H/2+.6,Lr,.15,1.1,0xe0b020,ax?-s*an:s*an);part(s*18,-1.75,H/2+.6,Lr,.15,1.1,0xe0b020,ax?-s*an:s*an);const[x,z]=Q(s*8.8,0);box(x,z,1.1,1.1,H-.5,Mt(0x777b82))})};
 ov(350,0,0);ov(-350,0,0);ov(0,350,1);ov(0,-300,1);ov(700,0,0);
 // รถพัง หิน พุ่มไม้
 const wreck=(x,z,az)=>{const g=new T.Group(),c=[0x8a2a2a,0x2a4a8a,0x555a60,0x7a6a2a,0x1a1a1a][R()*5|0],b=new T.Mesh(new T.BoxGeometry(2.2,.9,4.4),Mt(c)),k=new T.Mesh(new T.BoxGeometry(1.9,.7,2.2),Mt(0x222a33));b.position.y=.7;k.position.set(0,1.4,.3);g.add(b,k);g.position.set(x,0,z);g.rotation.y=az?(R()-.5)*.35:PI/2+(R()-.5)*.35;sc.add(g);az?solid(x,z,2.6,5):solid(x,z,5,2.6)};
 for(let i=0;i<34;i++){const az=R()<.5,t=-1300+R()*2350,l=(R()<.5?-3.5:3.5);const x=az?l:t,z=az?t:l;if(az&&Math.abs(z+450)<60||!az&&x>980)continue;wreck(x,z,az)}
 for(let i=0;i<22;i++){const k=((R()*7|0)-3)*60;if(!k)continue;R()<.5?wreck(k+(R()<.5?-3:3),(R()-.5)*380,1):wreck((R()-.5)*380,k+(R()<.5?-3:3),0)}
 for(let i=0;i<80;){const x=(R()-.5)*2700,z=(R()-.5)*2400,r=1+R()*3;if(!okp(x,z,r))continue;const m=new T.Mesh(new T.DodecahedronGeometry(r,0),new T.MeshLambertMaterial({color:0x8a8d92}));m.position.set(x,r*.5,z);m.rotation.set(R(),R(),R());sc.add(m);if(r>2)solid(x,z,r*1.4,r*1.4);i++}
 for(let i=0;i<240;){const x=(R()-.5)*2700,z=(R()-.5)*2400;if(!okp(x,z,2))continue;const s=new T.Sprite(SM.tree),h=1.6+R()*1.4;s.center.set(.5,0);s.scale.set(h*TX.tree.asp,h,1);s.position.set(x,0,z);sc.add(s);i++}
 buildExtra();}
function worldItems(){scatter('mp5',2,-640,-870,140);scatter('shotgun',2,500,-300,160);scatter('shotgun',1,-300,600,160);scatter('mp5',2,830,300,200);scatter('rifle',2,-640,-870,140);scatter('pistol',3,-640,-870,140);scatter('ammo',6,-640,-870,140);scatter('med',3,-640,-870,140);scatter('food',3,-640,-870,140);HAM.forEach(h=>{if(R()<.7)scatter('food',2,h.x,h.z,60);scatter('ammo',2,h.x,h.z,60);if(R()<.4)scatter('med',1,h.x,h.z,60)});scatter('pistol',3,830,300,200);scatter('rifle',3,830,300,200);scatter('ammo',8,830,300,200);scatter('food',6,830,300,200);scatter('wood',3,830,300,200)}
// ===== ปั๊มน้ำมันสไตล์ปั๊มจริง (หลังคาขาว-น้ำเงินแถบแดง เสาขาว ตู้จ่ายน้ำมัน ร้านสะดวกซื้อ) =====
const HAM=[],STN=[];
let PTX=null;function pumpTex(){if(!PTX){const c=document.createElement('canvas');c.width=256;c.height=160;const x=c.getContext('2d');x.fillStyle='#050a0e';x.fillRect(0,0,256,160);x.fillStyle='#0b1a12';x.fillRect(10,10,236,140);x.fillStyle='#3dff8a';x.font='bold 22px monospace';x.fillText('GASOHOL 95',20,38);x.font='bold 66px monospace';x.fillText('38.50',20,100);x.font='bold 20px monospace';x.fillText('THB / LITRE',20,134);x.fillStyle='#ffd23d';x.font='bold 18px monospace';x.fillText('0.00 L',170,134);PTX=new T.CanvasTexture(c)}return PTX}
let STX=null;function stationTex(){if(!STX)STX=tex(128,160,x=>{x.fillStyle='#1d4ec2';x.fillRect(0,0,128,160);x.fillStyle='#d8202a';x.fillRect(0,0,128,34);x.fillStyle='#fff';x.font='bold 22px sans-serif';x.textAlign='center';x.fillText('ULTRA',64,25);x.fillStyle='#0b2a7a';x.fillRect(8,42,112,106);
 [['95','38.45'],['91','37.95'],['E20','36.80'],['DIESEL','33.99']].forEach((q,i)=>{x.fillStyle='#fff';x.font='bold 14px sans-serif';x.textAlign='left';x.fillText(q[0],14,66+i*26);x.fillStyle='#ffd21f';x.font='bold 18px monospace';x.textAlign='right';x.fillText(q[1],114,66+i*26)});x.fillStyle='#fff';x.font='bold 11px sans-serif';x.textAlign='center';x.fillText('24 HR',64,156)});return STX}
function mergeBoxes(items,basic){const pos=[],nor=[],col=[],idx=[];let off=0;const m=new T.Matrix4(),m2=new T.Matrix4(),cl=new T.Color();
 items.forEach(it=>{const g=it.g;m.makeRotationY(it.ry||0);if(it.rz){m2.makeRotationZ(it.rz);m.multiply(m2)}m.setPosition(it.x,it.y,it.z);g.applyMatrix4(m);cl.set(it.c);const p=g.attributes.position.array,n=g.attributes.normal.array,ix=g.index.array;
  for(let i=0;i<p.length;i+=3){pos.push(p[i],p[i+1],p[i+2]);nor.push(n[i],n[i+1],n[i+2]);col.push(cl.r,cl.g,cl.b)}for(let i=0;i<ix.length;i++)idx.push(ix[i]+off);off+=p.length/3;g.dispose()});
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('normal',new T.Float32BufferAttribute(nor,3));G.setAttribute('color',new T.Float32BufferAttribute(col,3));G.setIndex(idx);
 return new T.Mesh(G,basic?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true}))}
function station(x,z,r){const rot=r?PI/2:0,c=Math.cos(rot),s=Math.sin(rot);STN.push([x,z]);
 const W2=(lx,lz)=>[x+lx*c-lz*s,z+lx*s+lz*c],L=[],E=[],BL=0x1d4ec2,RD=0xd8202a,WH=0xf6f7f9,GR=0x2b2e35;
 // ad(รายการ, ตำแหน่ง lx,lz, กว้าง w, สูง h, ลึก d, ความสูงศูนย์กลาง y, สี, ชน?)
 const ad=(arr,lx,lz,w,h,d,y,col,sol)=>{const p=W2(lx,lz);arr.push({g:new T.BoxGeometry(w,h,d),x:p[0],y,z:p[1],ry:-rot,c:col});if(sol){const a=r?d:w,b=r?w:d;boxes.push({x1:p[0]-a/2,z1:p[1]-b/2,x2:p[0]+a/2,z2:p[1]+b/2,hide:1})}};
 const cy=(lx,lz,rd,h,y,col)=>{const p=W2(lx,lz);L.push({g:new T.CylinderGeometry(rd,rd,h,12),x:p[0],y,z:p[1],ry:0,c:col})};
 ad(L,0,0,40,.08,30,.04,0x8d9096);for(let lx=-12;lx<=12;lx+=4)ad(L,lx,-11.2,.2,.03,3.2,.06,0xffffff);
 // หลังคา: แผ่นขาวบาง + ขอบฟาสเซียสีน้ำเงิน + แถบแดงเรืองแสง + แถบไฟ LED ใต้ขอบ
 ad(L,0,0,30,.5,18,6.4,WH);
 [-9,9].forEach(k=>{ad(L,0,k,30.4,1.7,.6,6.9,BL);ad(E,0,k*1.03,30.6,.3,.22,7.3,0xff3030);ad(E,0,k*.97,29.6,.1,.15,6.05,0xffffff)});
 [-15.2,15.2].forEach(k=>{ad(L,k,0,.6,1.7,18.4,6.9,BL);ad(E,k*1.01,0,.22,.3,18.6,7.3,0xff3030)});
 [-10,-5,0,5,10].forEach(lx=>[-4,4].forEach(lz=>ad(E,lx,lz,2.6,.06,1.1,6.12,0xfff6d8)));
 [-4,4].forEach(lz=>{ad(L,0,lz,26,.25,2.2,.12,0xb9bcc2);ad(L,0,lz+(lz>0?1.15:-1.15),26,.18,.12,.2,RD);
  [-9,0,9].forEach(lx=>{ad(L,lx,lz,1.2,2.2,1.2,1.1,BL,1);cy(lx,lz,.55,4.1,4.25,WH)});
  [-13.6,13.6].forEach(lx=>{ad(L,lx,lz,.35,1,.35,.5,0xf2c200,1);ad(L,lx,lz,.37,.2,.37,.75,0x111)});
  [-5,5].forEach(lx=>{
   ad(L,lx,lz,1.3,.22,1,.11,0x70747c);ad(L,lx,lz,1.1,.14,.86,.29,0x3a3d45);ad(L,lx,lz,1,1.3,.7,.9,BL,1);ad(L,lx,lz,1.02,1,.72,1.93,0xf3f5f8);ad(L,lx,lz,1.07,.13,.77,1.47,RD);ad(L,lx,lz,1.1,.1,.8,2.45,BL);ad(L,lx,lz,1.12,.04,.82,2.51,RD);ad(E,lx,lz,.8,.05,.5,2.57,0xffffff);
   [-1,1].forEach(f=>{const dz=lz+f*.37,p=W2(lx,dz+f*.012),sm=new T.Mesh(new T.PlaneGeometry(.72,.46),new T.MeshBasicMaterial({map:pumpTex()}));sm.position.set(p[0],1.98,p[1]);sm.rotation.y=-rot+(f<0?PI:0);sc.add(sm);
    ad(L,lx,dz-f*.01,.78,.52,.03,1.98,GR);ad(L,lx,dz,.5,.3,.05,1.28,GR);ad(L,lx-.13,dz+f*.03,.12,.07,.03,1.3,0x9aa0aa);ad(E,lx+.13,dz+f*.03,.12,.07,.03,1.3,0x2fd06a);ad(E,lx,dz,.34,.34,.03,1.62,0xd8202a);ad(L,lx,dz+f*.02,.2,.2,.04,1.62,0xffffff)});
   [-1,1].forEach(f=>{ad(L,lx+f*.58,lz,.14,.55,.3,1.15,GR);ad(L,lx+f*.62,lz,.08,.34,.12,1.28,0x111317);ad(E,lx+f*.62,lz,.1,.1,.2,1.1,0x3dff8a);const p=W2(lx+f*.6,lz);L.push({g:new T.TorusGeometry(.32,.03,6,16,PI),x:p[0],y:1.05,z:p[1],ry:-rot,rz:PI,c:0x15171b});ad(L,lx+f*.75,lz+(lz>0?1.1:-1.1),.18,.9,.18,.45,0xf2c200,1)});
   const p=W2(lx,lz);pumps.push({x:p[0],z:p[1]})})});
 // ร้านสะดวกซื้อ + หลังคากันสาดแดง + ถังขยะ/ตู้ลม
 ad(L,0,-17,12,4.5,7,2.25,0xf4f4f6,1);ad(L,0,-17,12.6,.6,7.6,4.7,BL);ad(E,0,-13.4,10,2.2,.1,2.1,0x9fd4ff);ad(E,-4.6,-13.3,1.8,.5,.1,3.6,0xff3030);ad(L,0,-12.3,12,.25,2.2,3.9,RD);ad(L,7.5,-11.6,.7,1,.7,.5,0x2e7d4f);ad(L,-7.5,-11.6,.6,1.6,.6,.8,BL);
 ad(L,-19,10,.7,13,.7,6.5,0x9a9ea6,1);ad(L,-19,10,3.8,4.8,.5,11,BL);
 sc.add(mergeBoxes(L),mergeBoxes(E,true));
 [[10.28,0],[9.72,PI]].forEach(a=>{const p=W2(-19,a[0]),m=new T.Mesh(new T.PlaneGeometry(3.4,4.3),new T.MeshBasicMaterial({map:stationTex()}));m.position.set(p[0],11,p[1]);m.rotation.y=-rot+a[1];sc.add(m)})}
// ===== เพิ่มความหนาแน่นของโลก: ปั๊มหลายแห่ง ถนนชนบท หมู่บ้านเล็ก ชานเมือง เสาไฟ หอคอย =====
function buildExtra(){
 const okp=(x,z,r)=>free(x,z,r+4)&&!roadBand(x,z)&&!(Math.abs(x)<300&&Math.abs(z)<300)&&Math.abs(z+450)>70&&x<940&&z<1040;
 [[300,-26,0],[-300,26,0],[26,300,1],[-26,-340,1],[-700,26,0],[640,-26,0],[26,800,1],[-26,-800,1],[395,310,0],[-435,-370,0],[280,-690,0],[790,60,0],[-26,1000,1]].forEach(a=>station(a[0],a[1],a[2]));
 const rd=(a,b,c,d)=>{const m=new T.Mesh(new T.PlaneGeometry(c-a,d-b),Mt(0x34353a));m.rotation.x=-PI/2;m.position.set((a+c)/2,.027,(b+d)/2);sc.add(m);WF.push({c:'#cfd3da',x1:a,z1:b,x2:c,z2:d})};
 rd(476,7,484,300);rd(-524,-380,-516,-7);rd(-520,-384,-7,-376);rd(7,-704,200,-696);
 const hn=[0xc9b27c,0xb9855a,0x9aa7b5,0xd4c4a0];
 for(let h=0,n=0;n<10&&h<400;h++){const cx=(R()-.5)*2400,cz=(R()-.5)*2200;if(!okp(cx,cz,50))continue;n++;HAM.push({x:cx,z:cz});WF.push({c:'#b3a47d',x:cx,z:cz,r:34});
  for(let i=0,k=4+R()*4|0;i<k;i++){const x=cx+(R()-.5)*70,z=cz+(R()-.5)*70;if(free(x,z,9))house(x,z,9+R()*3,8+R()*3,new T.Color(hn[R()*4|0]))}}
 for(let i=0,n=0;n<50&&i<500;i++){const a=R()*6.28,d=270+R()*150,x=Math.cos(a)*d,z=Math.sin(a)*d;if(!free(x,z,9)||roadBand(x,z)||Math.abs(z+450)<70)continue;n++;house(x,z,9+R()*4,8+R()*3,new T.Color(hn[R()*4|0]))}
 const dm=new T.Object3D(),pts=[];for(let t=-1250;t<=1050;t+=50)[-9,9].forEach(s=>{pts.push([s,t,0]);if(t<950)pts.push([t,s,1])});
 const ok=pts.filter(p=>!(p[2]==0&&Math.abs(p[1]+450)<60)&&!OV.some(o=>Math.hypot(o.x-p[0],o.z-p[1])<16)&&!STN.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<24)),
  P1=new T.InstancedMesh(new T.BoxGeometry(.3,7,.3),Mt(0x555a62),ok.length),P2=new T.InstancedMesh(new T.BoxGeometry(1.6,.25,.6),new T.MeshBasicMaterial({color:0xfff0c0}),ok.length);
 ok.forEach((p,i)=>{dm.position.set(p[0],3.5,p[1]);dm.updateMatrix();P1.setMatrixAt(i,dm.matrix);dm.position.set(p[2]?p[0]:p[0]-Math.sign(p[0])*.8,7,p[2]?p[1]-Math.sign(p[1])*.8:p[1]);dm.updateMatrix();P2.setMatrixAt(i,dm.matrix)});P1.frustumCulled=P2.frustumCulled=false;sc.add(P1,P2);
 const bx2=(x,y,z,w,h,d,col,em)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),em?new T.MeshBasicMaterial({color:col}):Mt(col));m.position.set(x,y,z);sc.add(m)};
 for(let h=0,n=0;n<11&&h<400;h++){const x=(R()-.5)*2500,z=(R()-.5)*2300;if(!okp(x,z,6))continue;n++;
  if(n%2){bx2(x,22,z,1.2,44,1.2,0xb8bcc4);[8,20,32].forEach(y=>bx2(x,y,z,8-y*.12,.3,.3,0xb8bcc4));bx2(x,44.5,z,1,1,1,0xff2020,1);boxes.push({x1:x-1.5,z1:z-1.5,x2:x+1.5,z2:z+1.5,hide:1})}
  else{[[-2.2,-2.2],[2.2,-2.2],[-2.2,2.2],[2.2,2.2]].forEach(o=>bx2(x+o[0],7,z+o[1],.5,14,.5,0x777b82));const t=new T.Mesh(new T.CylinderGeometry(4,4,5,14),Mt(0x9fb4c7));t.position.set(x,16.5,z);sc.add(t);boxes.push({x1:x-3,z1:z-3,x2:x+3,z2:z+3,hide:1})}
  WF.push({c:'#ff6b6b',x,z,r:6})}buildAirport();}
// ===== โมเดลรถ =====
function buildCarModel(g){g.clear();const m=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e||0}),a=(x,y,z,w,h,d,c,e)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m(c,e));o.position.set(x,y,z);g.add(o)};
 const B=0xb3121b,D=0x14161a,GL=0x2a4a66;
 a(0,.3,0,2,.1,4.2,0x050505);a(0,.62,0,2.1,.55,4.5,B);a(0,.95,-1.55,1.9,.1,1.3,B);a(0,.95,1.6,1.9,.12,1,B);
 a(0,1.22,.3,1.7,.52,1.9,GL,0x0b1826);[[-.86,-.62],[.86,-.62],[-.86,1.22],[.86,1.22]].forEach(p=>a(p[0],1.22,p[1],.12,.54,.12,B));a(0,1.5,.3,1.9,.1,2.1,0x8f0e16);
 [-1,1].forEach(s=>{a(s*1.07,.62,-.4,.03,.55,.03,D);a(s*1.07,.62,.9,.03,.55,.03,D);a(s*1.08,.42,.1,.06,.16,2.5,D);a(s*1.1,1.1,-.4,.2,.14,.3,B);a(s*.72,.74,-2.27,.42,.18,.08,0xfff2b0,0xfff2b0);a(s*.72,.74,2.27,.5,.14,.08,0xff2020,0xc00000)});
 a(0,.46,-2.3,2.2,.3,.3,D);a(0,.46,2.3,2.2,.3,.3,D);a(0,.68,-2.27,1.05,.22,.05,D);a(0,.5,2.3,.5,.18,.03,0xf2f2f2);
 const wh=new T.CylinderGeometry(.42,.42,.32,18),rm=new T.CylinderGeometry(.26,.26,.34,6),hb=new T.CylinderGeometry(.08,.08,.36,8);
 [[-1.05,-1.45],[1.05,-1.45],[-1.05,1.45],[1.05,1.45]].forEach(p=>{[[wh,m(0x0e0e0f)],[rm,m(0xc9ccd4,0x333640)],[hb,m(0x222)]].forEach(q=>{const o=new T.Mesh(q[0],q[1]);o.rotation.z=PI/2;o.position.set(p[0],.42,p[1]);g.add(o)})})}
// ===== เครื่องบินเจ็ท + สนามบิน =====
let JETG=null;const JET={x:-740,z:-900,r:28};
function buildJet(){const g=new T.Group(),M=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e||0}),WH=M(0xf3f5f8),GR=M(0x8b9098),BL=M(0x1d4ec2),DK=M(0x1b2a3a,0x0a1626),OR=new T.MeshBasicMaterial({color:0xff9a3a});
 const ad=(geo,mat,x,y,z,rx,ry,rz)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;g.add(o);return o};
 ad(new T.CylinderGeometry(2.3,2.3,30,16),WH,0,4.2,0,0,0,PI/2);ad(new T.ConeGeometry(2.3,8,16),WH,19,4.2,0,0,0,-PI/2);ad(new T.ConeGeometry(2.3,12,16),WH,-21,4.4,0,0,0,PI/2);
 [-1,1].forEach(s=>{ad(new T.BoxGeometry(9,.45,17),WH,-2,3.4,s*9.5,0,-s*.5);ad(new T.CylinderGeometry(1,1,5,12),GR,1,2.3,s*7.5,0,0,PI/2);ad(new T.CylinderGeometry(.95,.95,.2,12),M(0x050505),3.6,2.3,s*7.5,0,0,PI/2);ad(new T.CylinderGeometry(.8,.8,.2,12),OR,-1.6,2.3,s*7.5,0,0,PI/2);
  ad(new T.BoxGeometry(5,.35,9),WH,-23,5.4,s*4.5,0,-s*.45);ad(new T.BoxGeometry(20,.55,.08),DK,1,4.9,s*2.31);ad(new T.BoxGeometry(26,.4,.08),BL,-2,3.7,s*2.32);ad(new T.BoxGeometry(6,.5,.08),BL,-2,3.4,s*9.5*.9)});
 ad(new T.BoxGeometry(8,10,.7),WH,-21,9.5,0,0,0,.45);ad(new T.BoxGeometry(4,5,.75),BL,-22.5,11.5,0,0,0,.45);ad(new T.BoxGeometry(3,.9,3.4),DK,16.5,5.3,0);
 const gr=new T.Group();[[14,0],[-3,1.8],[-3,-1.8]].forEach(p=>{const w=new T.Mesh(new T.CylinderGeometry(.55,.55,.5,12),M(0x111111));w.rotation.x=PI/2;w.position.set(p[0],.6,p[1]);gr.add(w);const s=new T.Mesh(new T.BoxGeometry(.2,1.8,.2),GR);s.position.set(p[0],1.5,p[1]);gr.add(s)});g.add(gr);g.userData.gear=gr;return g}
function buildAirport(){const ax=-700,az=-950,M=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e||0}),dm=new T.Object3D();
 const pl=(a,b,c,d,y,col)=>{const m=new T.Mesh(new T.PlaneGeometry(c-a,d-b),M(col));m.rotation.x=-PI/2;m.position.set((a+c)/2,y,(b+d)/2);sc.add(m)};
 const bx=(x,y,z,w,h,d,col,sol,em)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),M(col,em));m.position.set(x,y,z);sc.add(m);if(sol)boxes.push({x1:x-w/2,z1:z-d/2,x2:x+w/2,z2:z+d/2,hide:1})};
 pl(-900,-940,-540,-840,.044,0x55585e);pl(-1075,-1000,-325,-960,.045,0x2b2c30);pl(-766,-962,-728,-940,.046,0x2b2c30);pl(-706,-900,-694,-640,.027,0x34353a);
 const dash=[];for(let i=0;i<36;i++)dash.push([-1040+i*19.5,-980,12,.9]);for(let k=0;k<2;k++)for(let r=0;r<6;r++)dash.push([k?-345:-1055,-996+r*6.4,10,1.1]);
 const D=new T.InstancedMesh(new T.BoxGeometry(1,.03,1),new T.MeshBasicMaterial({color:0xf4f4f4}),dash.length);dash.forEach((q,i)=>{dm.position.set(q[0],.07,q[1]);dm.scale.set(q[2],1,q[3]);dm.updateMatrix();D.setMatrixAt(i,dm.matrix)});D.frustumCulled=false;sc.add(D);
 const L=[];for(let x=-1070;x<=-330;x+=24)[-1,1].forEach(s=>L.push([x,-980+s*19.6]));const LI=new T.InstancedMesh(new T.BoxGeometry(.7,.7,.7),new T.MeshBasicMaterial({color:0xffe9a0}),L.length);L.forEach((q,i)=>{dm.position.set(q[0],.4,q[1]);dm.scale.set(1,1,1);dm.updateMatrix();LI.setMatrixAt(i,dm.matrix)});LI.frustumCulled=false;sc.add(LI);
 bx(-640,7,-860,90,14,26,0xe4e6ea,1);bx(-640,14.4,-860,94,.8,30,0x1d4ec2);bx(-640,6,-873.2,86,5,.2,0x7fb6e8,0,0x1b3b5c);bx(-640,6,-846.8,86,5,.2,0x7fb6e8,0,0x1b3b5c);
 const tw=new T.Mesh(new T.CylinderGeometry(3.5,3.5,34,14),M(0xf2f2f2));tw.position.set(-560,17,-900);sc.add(tw);bx(-560,36,-900,12,6,12,0x9fc8e8,1,0x2a4a6a);bx(-560,39.5,-900,14,.8,14,0xc0392b);boxes.push({x1:-564,z1:-904,x2:-556,z2:-896,hide:1});
 [[-860,-865],[-560,-850]].forEach(h=>{bx(h[0],8,h[1],50,16,40,0x8a9096,1);bx(h[0],16.4,h[1],52,1,42,0x5a6068);bx(h[0],6,h[1]+20.1,34,12,.2,0x2a2e34)});
 JETG=buildJet();JETG.position.set(JET.x,0,JET.z);JETG.scale.set(1.1,1.1,1.1);sc.add(JETG);boxes.push({x1:JET.x-27,z1:JET.z-8,x2:JET.x+27,z2:JET.z+8,hide:1});
 WF.push({c:'#9a9da3',x1:-900,z1:-940,x2:-540,z2:-840},{c:'#3a3c40',x1:-1075,z1:-1000,x2:-325,z2:-960},{c:'#3a3c40',x1:-766,z1:-962,x2:-728,z2:-940},{c:'#cfd3da',x1:-706,z1:-900,x2:-694,z2:-640},{c:'#e4e6ea',x1:-685,z1:-873,x2:-595,z2:-847},{c:'#4aa3ff',x:JET.x,z:JET.z,r:8});NAMES.push(['สนามบิน',ax,az-170])}
