(function(){
let h='<svg id="sky" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice">';
[['#1a1f3d',150],['#090b15',250]].forEach((a,l)=>{for(let x=-20;x<1220;){const w=40+R()*60,ht=60+R()*a[1];h+=`<rect x="${x}" y="${320-ht}" width="${w}" height="${ht}" fill="${a[0]}"/>`;
 if(l)for(let i=0;i<ht/22;i++)if(R()<.35)h+=`<rect class="${R()<.15?'wf':''}" x="${(x+6+R()*(w-16))|0}" y="${320-ht+8+i*20}" width="5" height="7" fill="#ffd36b" opacity=".8"/>`;x+=w+R()*6}});
$('menu').insertAdjacentHTML('afterbegin',h+'</svg>');
for(let i=0;i<70;i++){const d=document.createElement('i');d.className='star';d.style.cssText=`left:${R()*100}%;top:${R()*55}%;animation-delay:${R()*4}s`;$('mn').appendChild(d)}
const hz=$('hordes');
for(let i=0;i<9;i++){const t=new Image();t.src=A.tree.src;t.className='mt';t.style.cssText=`left:${i*12-4+R()*4}%;height:${24+R()*14}vh`;hz.appendChild(t)}
for(let i=0;i<6;i++){const z=new Image();z.src=A.zombie.src;z.className='mz';z.style.cssText=`height:${14+R()*10}vh;bottom:${R()*7}vh;animation-duration:${32+R()*28}s,${.7+R()*.4}s;animation-delay:${-R()*50}s,0s`;hz.appendChild(z)}
$('play').onclick=()=>{$('mode').style.display='flex'};
document.querySelectorAll('#mode [data-m]').forEach(b=>{if((b.dataset.m=='mobile')==('ontouchstart' in window))b.classList.add('rec');b.onclick=()=>{mobile=b.dataset.m=='mobile';document.body.classList.toggle('mobile',mobile);$('mode').style.display='none';$('menu').classList.add('out');setTimeout(()=>{$('menu').style.display='none';$('story').style.display='flex'},700)}});
const mc=document.createElement('canvas');mc.id='mbg';$('menu').insertAdjacentElement('afterbegin',mc);const mx=mc.getContext('2d');let mt0=0;const mres=()=>{mc.width=Math.ceil(innerWidth/2);mc.height=Math.ceil(innerHeight/2)};mres();addEventListener('resize',mres);
setInterval(()=>{if($('menu').style.display=='none'||typeof drawWorld!='function')return;mt0+=.066;try{drawWorld(mx,mc.width,mc.height,-800+(mt0*22)%1700,Math.sin(mt0*.07)*180,.5,Math.sin(mt0*.05)*.35,true)}catch(e){}},66);
$('how').onclick=()=>$('howto').style.display='flex';$('hx').onclick=()=>$('howto').style.display='none';
setInterval(()=>{if(R()<.5){$('menu').classList.add('fl');setTimeout(()=>$('menu').classList.remove('fl'),120)}},5000);
})();
