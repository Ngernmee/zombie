// ===== ปืนกลมือ MP5 (ช่อง 4) =====
const mps=document.createElement('div');mps.className='ws';mps.dataset.g='mp5';mps.innerHTML='<img src="'+A.mp5.src+'"><b>4</b><small></small>';$('wbar').insertBefore(mps,$('wbg'));mps.onclick=()=>equip('mp5');
['mp5_rel','mp5_fp','mp5_fire','mp5_aim','mp5_aim_fire'].forEach(k=>{new Image().src=A[k].src});
