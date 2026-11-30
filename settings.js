// ===== ตัวเลือก: ความยาก (ง่าย/ปกติ/ยาก) + คุณภาพภาพ (สวย/กาก) =====
let DM=1,HPM=1,HGM=1,DET=1,ZCAP=14,ZINT=1.5,FOGF=780,QLOW=0;
const DIFF={easy:{DM:.5,HPM:.7,HGM:.6,DET:.7,ZCAP:8,ZINT:2.4},normal:{DM:1,HPM:1,HGM:1,DET:1,ZCAP:14,ZINT:1.5},hard:{DM:1.7,HPM:1.4,HGM:1.5,DET:1.4,ZCAP:22,ZINT:.9}};
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
function setDiff(d,save){const o=DIFF[d]||DIFF.normal;DM=o.DM;HPM=o.HPM;HGM=o.HGM;DET=o.DET;ZCAP=o.ZCAP;ZINT=o.ZINT;if(save!==false)ls('zd',d);document.querySelectorAll('#opts [data-d]').forEach(b=>b.classList.toggle('on',b.dataset.d==d))}
function applyQ(q,save){QLOW=q=='low';rd.setPixelRatio(QLOW?.6:Math.min(devicePixelRatio||1,mobile?1.5:2));rd.setSize(innerWidth,innerHeight);rd.toneMapping=QLOW?T.NoToneMapping:T.ACESFilmicToneMapping;FOGF=QLOW?320:780;sc.fog.far=Math.min(sc.fog.far,FOGF);
 if(QLOW&&SHON){rd.shadowMap.enabled=false;sun.castShadow=false;SHON=0;sc.traverse(o=>{if(o.material&&!o.material.length)o.material.needsUpdate=true})}
 document.body.classList.toggle('lowq',QLOW);if(save!==false)ls('zq',q);document.querySelectorAll('#opts [data-q]').forEach(b=>b.classList.toggle('on',b.dataset.q==q));const qb=$('qb');if(qb)qb.textContent=QLOW?'ภาพกาก':'ภาพสวย'}
$('mb').insertAdjacentHTML('beforebegin','<div id="opts"><div class="og"><span>ความยาก</span><button data-d="easy">ง่าย</button><button data-d="normal">ปกติ</button><button data-d="hard">ยาก</button></div><div class="og"><span>ภาพ</span><button data-q="high">สวย</button><button data-q="low">กาก (เล่นลื่น)</button></div></div>');
document.body.insertAdjacentHTML('beforeend','<button id="qb"></button>');
$('opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d)setDiff(b.dataset.d);if(b.dataset.q)applyQ(b.dataset.q)};
$('qb').onclick=()=>applyQ(QLOW?'high':'low');
setDiff(ls('zd')||'normal',false);applyQ(ls('zq')||'high',false);
document.querySelectorAll('#mode [data-m]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.m=='mobile'&&!ls('zq'))applyQ('low',false)}));
