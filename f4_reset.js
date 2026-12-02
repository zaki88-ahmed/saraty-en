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
function doUndo(){if(!undo)return;S.log[undo.d]=undo.items.concat(S.log[undo.d]||[]);if(undo.w){S.water=S.water||{};S.water[undo.d]=undo.w}if(undo.p){S.plan=S.plan||{};S.plan[undo.d]=undo.p}undo=null;save();render();bar(L('رجعنا اليوم كله','Day fully restored'),false)}
function hasDay(d){return (S.log[d]||[]).length||((S.water&&S.water[d])||0)||(S.plan&&S.plan[d]&&Object.keys(S.plan[d]).length)}
function reset(){const d=state.date,items=(S.log[d]||[]).slice(),w=(S.water&&S.water[d])||0,p=(S.plan&&S.plan[d])||null;if(!hasDay(d))return;
 if(!confirm(L('يمسح كل حاجة متسجلة لليوم ده: الأكل والمية والوجبات المخططة. الهدف اليومي بيفضل زي ما هو. تقدر تتراجع لمدة ٦ ثواني.','Clear everything logged for this day: food, water and planned meals. Your daily goal stays. You can undo for 6 seconds.')))return;
 undo={d:d,items:items,w:w,p:p?JSON.parse(JSON.stringify(p)):null};delete S.log[d];if(S.water)delete S.water[d];if(S.plan)delete S.plan[d];save();render();bar(L('اتمسح اليوم كله','Day fully cleared'),true)}
function wrap(){const r=window.render;if(typeof r!=='function')return;
 window.render=function(){const out=r.apply(this,arguments);
  try{if(state.tab==='day'&&hasDay(state.date)){const a=document.getElementById('app');
    if(a&&!a.querySelector('#rstday')){const w=document.createElement('div');w.style.cssText='text-align:center;margin:14px 0 96px';
     const b=document.createElement('button');b.id='rstday';b.className='btn red';b.style.cssText='width:100%;padding:14px;font-size:16px';b.textContent=L('🗑 صفّر اليوم: أكل + مية + خطة','🗑 Reset today: food + water + plan');b.onclick=reset;w.appendChild(b);a.appendChild(w)}}}catch(e){}
  return out}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wrap);else wrap();
})();
