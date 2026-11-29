// สร้างพิกเซลอาร์ตด้วย canvas (ไม่ต้องโหลดไฟล์ จึงเปิดจาก file:// ได้)
function tex(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function imgTex(k){const t=new THREE.Texture(),i=new Image();t.asp=A[k].w/A[k].h;t.magFilter=t.minFilter=THREE.LinearFilter;i.onload=()=>{t.image=i;t.needsUpdate=true};i.src=A[k].src;return t}
const px=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const TX={
grass:tex(16,16,x=>{px(x,'#3d7a2f',0,0,16,16);for(let i=0;i<40;i++)px(x,i%2?'#2f6624':'#4a8c38',Math.random()*16|0,Math.random()*16|0,1,1)},1),
wall:tex(8,16,x=>{px(x,'#8a8a92',0,0,8,16);for(let r=1;r<16;r+=3)for(let c=1;c<8;c+=3)px(x,Math.random()<.3?'#ffe27a':'#2b3a55',c,r,2,2)}),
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
