'use strict';
/* Saraty f4: "Reset day" button on the Today screen. Clears the shown day's food entries after a confirm, with a 6 second Undo. On-device only. */
(function(){
const ar=()=>document.documentElement.lang==='ar'||document.documentElement.dir==='rtl';
const L=(a,e)=>ar()?a:e;
let undo=null,tm=null;
function bar(msg,withUndo){let b=document.getElementById('rstbar');if(!b){b=document.createElement('div');b.id='rstbar';b.setAttribute('role','status');document.body.appendChild(b)}
 b.innerHTML='';const s=document.createElement('span');s.textContent=msg;b.appendChild(s);
 if(withUndo){const u=document.createElement('button');u.textContent=L('تراجع','Undo');u.onclick=doUndo;b.appendChild(u)}
 b.className='show';clearTimeout(tm);tm=setTimeout(()=>{b.className='';undo=null},6000)}
function doUndo(){if(!undo)return;S.log[undo.d]=undo.items.concat(S.log[undo.d]||[]);if(undo.w){S.water=S.water||{};S.water[undo.d]=undo.w}if(undo.p){S.plan=S.plan||{};S.plan[undo.d]=undo.p}if(undo.sf)S.streakFrom=undo.sf;else delete S.streakFrom;undo=null;save();render();bar(L('رجعنا اليوم كله','Day fully restored'),false)}
function hasDay(d){return (S.log[d]||[]).length||((S.water&&S.water[d])||0)||(S.plan&&S.plan[d]&&Object.keys(S.plan[d]).length)}
function reset(){const d=state.date,items=(S.log[d]||[]).slice(),w=(S.water&&S.water[d])||0,p=(S.plan&&S.plan[d])||null;if(!hasDay(d)){bar(L('مفيش حاجة متسجلة لليوم ده','Nothing logged for this day'),false);return}
 if(!confirm(L('يمسح كل حاجة متسجلة لليوم ده: الأكل والمية والوجبات المخططة، والستريك بيترجع صفر من النهاردة. الهدف اليومي بيفضل زي ما هو. تقدر تتراجع لمدة ٦ ثواني.','Clear everything logged for this day: food, water and planned meals, and reset the streak to 0 from today. Your daily goal stays. You can undo for 6 seconds.')))return;
 undo={d:d,items:items,w:w,p:p?JSON.parse(JSON.stringify(p)):null,sf:S.streakFrom||null};delete S.log[d];if(S.water)delete S.water[d];if(S.plan)delete S.plan[d];if(d===today())S.streakFrom=d;save();render();bar(L('اتمسح اليوم كله والستريك اترجع صفر','Day fully cleared and streak reset to 0'),true)}
function wrap(){const r=window.render;if(typeof r!=='function')return;
 window.render=function(){const out=r.apply(this,arguments);
  try{if(state.tab==='day'){const a=document.getElementById('app');
    if(a&&!a.querySelector('#rstday')){const w=document.createElement('div');w.style.cssText='text-align:center;margin:14px 0 96px';
     const b=document.createElement('button');b.id='rstday';b.className='btn ghost sm';b.textContent=L('صفّر اليوم','Reset today');b.onclick=reset;w.appendChild(b);a.appendChild(w)}}}catch(e){}
  return out}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wrap);else wrap();
})();
