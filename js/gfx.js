// ===== กราฟิกเพิ่มเติม (ท้องฟ้าไล่สี เงา แสงฟ้า) + เต็มจอ =====
sc.add(new T.HemisphereLight(0xbfd8ff,0x4a5a3a,.3));
const sg=new T.SphereGeometry(3000,24,16),sgc=[],spa=sg.attributes.position;for(let i=0;i<spa.count;i++){const t=Math.max(0,spa.getY(i)/3000);sgc.push(1-t*.35,1-t*.28,1-t*.12)}
sg.setAttribute('color',new T.Float32BufferAttribute(sgc,3));const dome=new T.Mesh(sg,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false}));dome.renderOrder=-1;sc.add(dome);
let SHON=0;
function initShadows(){if(mobile||QLOW||SHON)return;rd.shadowMap.enabled=true;sun.castShadow=true;const c=sun.shadow.camera;c.left=c.bottom=-70;c.right=c.top=70;c.near=10;c.far=400;c.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;sc.add(sun.target);
 sc.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material&&!o.material.length)o.material.needsUpdate=true}});gr.castShadow=false;dome.castShadow=false;SHON=1}
(function L(){requestAnimationFrame(L);dome.position.copy(cam.position);if(sc.background&&sc.background.isColor)dome.material.color.copy(sc.background);
 if(SHON){sun.position.set(cam.position.x+90,170,cam.position.z+60);sun.target.position.set(cam.position.x,0,cam.position.z);sun.target.updateMatrixWorld()}})();
const _g3=$('go').onclick;$('go').onclick=()=>{if(mobile)goFS();_g3();initShadows()};
function goFS(){const d=document,e=d.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;if(d.fullscreenElement||d.webkitFullscreenElement)return;
 if(f){try{const p=f.call(e);p&&p.catch&&p.catch(()=>{})}catch(x){}try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(x){}}else if(mobile)msg('iPhone: กดปุ่มแชร์ แล้วเลือก เพิ่มไปยังหน้าจอโฮม เพื่อเล่นเต็มจอ')}
function outFS(){const d=document;(d.exitFullscreen||d.webkitExitFullscreen||(()=>{})).call(d)}
document.body.insertAdjacentHTML('beforeend','<button id="fsb" title="เต็มจอ"><i class="ic i-full"></i></button><div id="rot">หมุนจอเป็นแนวนอนเพื่อเล่น</div>');
$('fsb').onclick=()=>{document.fullscreenElement||document.webkitFullscreenElement?outFS():goFS()};
