/* Profile tab: age, height, weight, aim, calorie goal, account and sync. Offline-first. Replaces the Settings button in the bar; Settings stays reachable from here. */
(window.INIT=window.INIT||[]).push(function(){
const _tx=window.TABX;
window.TABX=T=>{let o=_tx?_tx(T):T;ICONS.prof='<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>';o=o.filter(x=>x[0]!=='set');const it=['prof',X('حسابي','Profile')];if(AR)o.unshift(it);else o.push(it);return o};
window.TABV=window.TABV||{};
const AIMS=[['lose',X('أخس','Lose weight')],['keep',X('أثبّت وزني','Maintain weight')],['gain',X('أزوّد','Gain weight')]];
function view(){
 const p=S.profile||{sex:'m',a:'',h:'',w:'',act:1.375,goal:'lose'};
 const lw=(S.weights||[]).length?S.weights[S.weights.length-1]:null;const wv=p.w||(lw&&(lw.v)||'');
 $('#app').innerHTML=`<h1>${X('حسابي','Profile')}</h1>
 <div class="card" id="acct"></div>
 <div class="card"><b>${X('عنك','About you')}</b><p class="small">${X('بتتحفظ على موبايلك. بنحسب بيها هدفك المقترح.','Saved on your phone. Used to suggest your goal.')}</p>
 <div class="two"><div><label class="f" for="pfs">${X('النوع','Sex')}</label><select id="pfs"><option value="m" ${p.sex!=='f'?'selected':''}>${X('راجل','Male')}</option><option value="f" ${p.sex==='f'?'selected':''}>${X('ست','Female')}</option></select></div>
 <div><label class="f" for="pfa">${X('السن','Age')}</label><input id="pfa" type="number" inputmode="numeric" value="${esc(p.a)}"></div>
 <div><label class="f" for="pfh">${X('الطول (سم)','Height (cm)')}</label><input id="pfh" type="number" inputmode="numeric" value="${esc(p.h)}"></div>
 <div><label class="f" for="pfw">${X('الوزن (كجم)','Weight (kg)')}</label><input id="pfw" type="number" inputmode="decimal" step="0.1" value="${esc(wv)}"></div></div>
 <label class="f" for="pfg">${X('عايز إيه؟','Your aim')}</label><select id="pfg">${AIMS.map(a=>`<option value="${a[0]}" ${p.goal===a[0]?'selected':''}>${a[1]}</option>`).join('')}</select>
 <label class="f" for="pfk">${X('هدف السعرات اليومي (سعرة)','Daily calorie goal (kcal)')}</label><input id="pfk" type="number" inputmode="numeric" value="${S.goal||''}" placeholder="${X('مثال: ١٨٠٠','e.g. 1800')}">
 <button class="btn" id="pfsv" style="margin-top:12px">${X('احفظ','Save')}</button><div id="pfr" aria-live="polite"></div></div>
 <div class="card"><button class="btn ghost" id="pfst">⚙️ ${X('الإعدادات','Settings')}</button></div>`;
 if(window.ACCT_DRAW)window.ACCT_DRAW();
 $('#pfst').onclick=()=>{state.tab='set';render()};
 $('#pfsv').onclick=()=>{
  const q={sex:$('#pfs').value==='f'?'f':'m',a:+$('#pfa').value,h:+$('#pfh').value,w:+$('#pfw').value,goal:$('#pfg').value};
  const k=$('#pfk').value.trim();const kg=k===''?null:Math.round(+k);
  const bad=[];
  if(!(q.a>=5&&q.a<=120))bad.push(X('السن من ٥ لـ ١٢٠','Age 5 to 120'));
  if(!(q.h>=50&&q.h<=280))bad.push(X('الطول من ٥٠ لـ ٢٨٠ سم','Height 50 to 280 cm'));
  if(!(q.w>=10&&q.w<=400))bad.push(X('الوزن من ١٠ لـ ٤٠٠ كجم','Weight 10 to 400 kg'));
  if(kg!==null&&!(kg>=0&&kg<=5000))bad.push(X('السعرات من ٠ لـ ٥٠٠٠','Calories 0 to 5000'));
  if(!['lose','keep','gain'].includes(q.goal))bad.push(X('اختار هدف','Pick an aim'));
  const r=$('#pfr');
  if(bad.length){r.innerHTML=`<div class="msg bad">${esc(bad.join(' · '))}</div>`;return}
  S.profile=Object.assign({act:1.375},S.profile||{},q);if(kg!==null)S.goal=kg;save();
  const s=typeof suggest==='function'?suggest(S.profile):null;
  r.innerHTML=`<div class="msg">${X('اتحفظ. ','Saved. ')}${s?X('حرقك اليومي حوالي ','You burn about ')+'<b>'+nu(s.tdee)+'</b>'+X(' سعرة. الهدف المقترح ',' kcal a day. Suggested goal: ')+'<b>'+nu(s.goal)+'</b>':''}</div>`;
 }
}
window.TABV.prof=view;try{tabs()}catch(e){}
});
