// ===== เชื่อม UI หน้าตั้งชื่อ/เลือกโหมดเข้ากับ net.js =====
(function(){
const pname=$('pname');pname.value=netName;
pname.addEventListener('input',()=>{netName=pname.value.slice(0,16);localStorage.setItem('pname',netName)});
function getName(){if(!netName)netName='ผู้เล่น'+(1+Math.random()*98|0);pname.value=netName;localStorage.setItem('pname',netName);return netName}
function toStory(){$('onl').style.display='none';$('story').style.display='flex'}

document.querySelectorAll('#onlStep1 [data-om]').forEach(b=>{b.onclick=()=>{getName();
 if(b.dataset.om=='solo'){startWorldGen((Math.random()*4294967295)>>>0);toStory();return}
 $('onlStep1').style.display='none';$('onlStep2').style.display='block'}});

$('onlBack').onclick=()=>{$('hostPanel').style.display='none';$('joinPanel').style.display='none';
 $('onlStep2').querySelector('.mcs').style.display='flex';$('onlStep2').style.display='none';$('onlStep1').style.display='flex'};

document.querySelectorAll('[data-cp]').forEach(b=>{b.onclick=async()=>{const ta=$(b.dataset.cp);ta.select();
 try{await navigator.clipboard.writeText(ta.value)}catch(e){try{document.execCommand('copy')}catch(e2){}}
 const t=b.textContent;b.textContent='คัดลอกแล้ว ✓';setTimeout(()=>b.textContent=t,1400)}});

// ---------- โฮสต์ ----------
let curSlot=null;
async function makeSlot(){
 const{slot,code}=await hostCreateSlot();curSlot=slot;$('hostCode').value=code;$('hostAnsIn').value='';
 $('hostMoreBtn').style.display=hostConns.length>=3?'none':'block'}
$('onlHostBtn').onclick=async()=>{getName();await hostInit();
 $('onlStep2').querySelector('.mcs').style.display='none';$('hostPanel').style.display='block';
 await makeSlot();refreshHostList()};
$('hostMoreBtn').onclick=makeSlot;
$('hostConnectBtn').onclick=async()=>{const v=$('hostAnsIn').value.trim();if(!v||!curSlot)return;
 try{await hostAcceptAnswer(curSlot,v);msg('<i class="ic i-friend"></i> กำลังเชื่อมต่อ...')}catch(e){msg('รหัสไม่ถูกต้อง ลองใหม่')}};
$('hostGoBtn').onclick=toStory;

// ---------- ผู้เข้าร่วม ----------
$('onlJoinBtn').onclick=()=>{getName();$('onlStep2').querySelector('.mcs').style.display='none';$('joinPanel').style.display='block'};
$('joinGenBtn').onclick=async()=>{const v=$('joinCodeIn').value.trim();if(!v)return;
 try{const ans=await clientJoin(v);$('joinAnsOut').value=ans;$('joinAnsWrap').style.display='block';
  cliOnConnected=()=>{$('joinStatus').innerHTML='<i class="ic i-friend"></i> เชื่อมต่อแล้ว! กำลังเข้าเกม...';setTimeout(toStory,900)}}
 catch(e){$('joinStatus')&&($('joinStatus').textContent='');alert('รหัสห้องไม่ถูกต้อง ลองคัดลอกใหม่อีกครั้ง')}};
})();
