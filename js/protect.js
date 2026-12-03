// ===== กัน F12 / DevTools เบื้องต้น (กันคนทั่วไป ไม่ใช่กันของจริง 100%) =====
// หมายเหตุ: นี่คือเว็บเกม ไฟล์ HTML/JS/รูป/เสียงต้องถูกส่งไปที่เครื่องผู้เล่นครบถึงจะเล่นได้
// จึงกัน "การดึงไฟล์แบบตรงๆ" (เช่น curl, เปิดไฟล์ด้วยโปรแกรมข้อความ) ไม่ได้ 100%
// สิ่งที่ทำได้คือ: บล็อกปุ่มลัดเปิด DevTools/คลิกขวา และถ้าตรวจพบว่า DevTools เปิดอยู่จริง
// ให้ล้างหน้าเว็บทิ้งทันที (ไม่เหลือ DOM/โค้ดให้ดูในหน้าจอ)
(function(){
'use strict';
try{document.addEventListener('contextmenu',e=>e.preventDefault());}catch(e){}
try{
document.addEventListener('keydown',function(e){
 const k=(e.key||'').toUpperCase(),ctrl=e.ctrlKey||e.metaKey;
 const blocked=k=='F12'||(ctrl&&e.shiftKey&&(k=='I'||k=='J'||k=='C'||k=='K'))||(ctrl&&(k=='U'||k=='S'));
 if(blocked){e.preventDefault();e.stopPropagation();return false}
},true);
}catch(e){}

let wiped=false;
function wipe(){
 if(wiped)return;wiped=true;
 try{window.__stop=1;}catch(e){}
 try{document.querySelectorAll('audio,video').forEach(a=>{try{a.pause();a.src=''}catch(e){}})}catch(e){}
 // ล้างตัวแปรรูป/เสียงที่ฝังเป็น base64 ไว้ในหน่วยความจำ ไม่ให้เหลือให้ดึงออกไปได้ง่ายๆ
 try{for(const k of ['A','TX','SM','SH','SK','SM5','SSG','Z','I','HZ','HL'])if(window[k])try{if(Array.isArray(window[k]))window[k].length=0;else for(const kk in window[k])delete window[k][kk]}catch(e){}}catch(e){}
 const blank=()=>{try{
  document.documentElement.innerHTML='<head><meta charset="utf-8"></head><body style="margin:0;background:#000;height:100vh"></body>';
  document.title='';
 }catch(e){}};
 blank();setInterval(blank,200);
}
window.__dvProtect=wipe;

// หมายเหตุ: ตั้งใจไม่ใช้มุก "debugger;" จับเวลา เพราะเครื่องมือตรวจเว็บ/ระบบอัตโนมัติบางตัว
// (ที่คุมเบราว์เซอร์ผ่าน DevTools protocol) จะค้างหรือพังได้เวลาเจอ debugger; ซ้ำๆ
function mkBump(){let s=0;return hit=>{s=hit?Math.min(s+1,12):Math.max(s-1,0);if(s>=4)wipe()}}
const bSize=mkBump(),bConsole=mkBump();
function sizeCheck(){
 const dw=window.outerWidth-window.innerWidth,dh=window.outerHeight-window.innerHeight;
 bSize(dw>180||dh>180)
}
function consoleCheck(){
 let hit=false;const p={get id(){hit=true;return 'x'}};
 try{console.log('%c',p);}catch(e){}
 bConsole(hit)
}
setInterval(sizeCheck,900);
setInterval(consoleCheck,1600);
addEventListener('resize',sizeCheck);
})();
try{document.addEventListener('dragstart',e=>e.preventDefault());}catch(e){}
