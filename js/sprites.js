// สร้างพิกเซลอาร์ตด้วย canvas (ไม่ต้องโหลดไฟล์ จึงเปิดจาก file:// ได้)
function tex(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function imgTex(k){const t=new THREE.Texture(),i=new Image();t.asp=A[k].w/A[k].h;t.magFilter=t.minFilter=THREE.LinearFilter;i.onload=()=>{t.image=i;t.needsUpdate=true};i.src=A[k].src;return t}
function texS(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
const px=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const TX={
grass:texS(128,128,x=>{x.fillStyle='#437f33';x.fillRect(0,0,128,128);for(let i=0;i<700;i++){const r=1+Math.random()*5;x.fillStyle=['#2f6a26','#4f9a3c','#3a7a2c','#5aa646','#2c5f22'][i%5]+'55';x.beginPath();x.arc(Math.random()*128,Math.random()*128,r,0,7);x.fill()}for(let i=0;i<500;i++){x.fillStyle=Math.random()<.5?'#6dbb55':'#245a1c';x.fillRect(Math.random()*128,Math.random()*128,1,3)}},1),
wall:texS(64,128,x=>{const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#a3a9b1');g.addColorStop(1,'#7a8089');x.fillStyle=g;x.fillRect(0,0,64,128);for(let r=0;r<8;r++)for(let c=0;c<4;c++){const X=5+c*15,Y=6+r*15,lit=Math.random()<.28;x.fillStyle='#252c3a';x.fillRect(X-1,Y-1,12,12);const q=x.createLinearGradient(X,Y,X,Y+10);if(lit){q.addColorStop(0,'#ffe9a8');q.addColorStop(1,'#f0b860')}else{q.addColorStop(0,'#6a8fb8');q.addColorStop(1,'#243a58')}x.fillStyle=q;x.fillRect(X,Y,10,10);x.fillStyle='#ffffff30';x.fillRect(X,Y,10,2)}}),
plank:tex(8,8,x=>{px(x,'#8b5a2b',0,0,8,8);for(let i=0;i<8;i+=2)px(x,'#5e3a18',0,i,8,1)}),
zombie:imgTex('zombie'),
tree:imgTex('tree'),
pistol:imgTex('pistol'),
rifle:imgTex('rifle'),
ammo:imgTex('ammo'),
food:imgTex('food'),
wood:imgTex('wood')
};
const SM={};['zombie','tree','pistol','rifle','ammo','food','wood'].forEach(k=>SM[k]=new THREE.SpriteMaterial({map:TX[k],fog:true,alphaTest:.4}));
TX.med=imgTex('med');SM.med=new THREE.SpriteMaterial({map:TX.med,fog:true,alphaTest:.4});
TX.zombie_hit=imgTex('zombie_hit');SM.zombie_hit=new THREE.SpriteMaterial({map:TX.zombie_hit,fog:true,alphaTest:.4});
TX.crate=imgTex('crate');SM.crate=new THREE.SpriteMaterial({map:TX.crate,fog:true,alphaTest:.4});
TX.zdead=imgTex('zdead');SM.zdead=new THREE.SpriteMaterial({map:TX.zdead,fog:true,alphaTest:.4});
TX.zombie_punch=imgTex('zombie_punch');SM.zombie_punch=new THREE.SpriteMaterial({map:TX.zombie_punch,fog:true,alphaTest:.4});
TX.mp5=imgTex('mp5');SM.mp5=new THREE.SpriteMaterial({map:TX.mp5,fog:true,alphaTest:.4});
TX.shotgun=imgTex('shotgun');SM.shotgun=new THREE.SpriteMaterial({map:TX.shotgun,fog:true,alphaTest:.4});
