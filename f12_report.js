/* Daily reports: one per day, computed on-device from the log. Past days are final; today's is "so far". Generated at the report time (default 21:00) while Saraty is open, or caught up on next open. Works offline. Synced via S.reports. The alert arrives only while the app is open. */
(function(){
const R=()=>{S.reports=Object.assign({time:'21:00',last:'',days:{}},S.reports||{});if(!S.reports.days||typeof S.reports.days!=='object')S.reports.days={};return S.reports};
function repFor(d){const t=totals(d);return{k:Math.round(t.k),p:Math.round(t.p),cb:Math.round(t.cb),f:Math.round(t.f),w:(S.water&&S.water[d])||0,n:(S.log[d]||[]).length,g:Math.round(S.goal||0),on:S.goal?onGoal(d):null}}
function gen(d){R().days[d]=Object.assign(repFor(d),{ts:Date.now(),sofar:d===today()})}
function alertRep(d){try{if(window.ntAddReport)window.ntAddReport(d,R().days[d])}catch(e){}}
function tick(){const r=R(),t=today();let ch=false;
 const keys=new Set([...Object.keys(S.log||{}),...Object.keys(S.water||{})]);
 keys.forEach(d=>{if(d<t&&(!r.days[d]||r.days[d].sofar)){const nw=!r.days[d];gen(d);ch=true;if(nw&&d>=addDays(t,-7))alertRep(d)}});
 const tm=/^(\d{1,2}):(\d{2})$/.exec(String(r.time||'21:00'))||[0,21,0],now=new Date();
 if(r.last!==t&&(now.getHours()*60+now.getMinutes())>=((+tm[1])*60+(+tm[2]))){
  gen(t);r.last=t;ch=true;alertRep(t);
  try{if(window.Notification&&Notification.permission==='granted'){const x=r.days[t];new Notification('Saraty: '+X('تقرير اليوم','daily report'),{body:nu(x.k)+' / '+nu(x.g)+' '+X('سعرة','kcal')})}}catch(e){}
 }
 if(ch)save()}
function view(){const r=R(),host=$('#sub')||$('#app'),t=today();
 let h=`<h1>📊 ${X('التقارير','Reports')}</h1><p class="sub">${X('ملخص كل يوم قدام هدفك','Each day against your goal')}</p>`;
 h+=`<div class="card"><b>${X('ميعاد تقرير اليوم','Daily report time')}</b><p class="small">${X('التقرير بيتعمل لوحده من سجلك على موبايلك وبيظهر هنا وفي الإشعارات. الإشعار بيوصل في الميعاد ده وسعراتي مفتوح بس.','The report is made automatically from your on-device log and shows here and in Alerts. The alert arrives at this time only while Saraty is open.')}</p><input id="rpt" type="time" value="${esc(r.time||'21:00')}"><button class="btn sm" id="rps" style="margin-top:8px">${X('احفظ الميعاد','Save time')}</button></div>`;
 const list=r.days[t]?Object.keys(r.days).sort().reverse():[t,...Object.keys(r.days).sort().reverse()];
 if(!list.length)h+=`<div class="card"><b>${X('مفيش تقارير لسه','No reports yet')}</b><p class="small">${X('سجّل أكلك وتقرير كل يوم هيظهر هنا.','Log your food and each day\'s report will show here.')}</p></div>`;
 h+=list.map(d=>{const x=r.days[d]||(d===t?Object.assign(repFor(d),{sofar:true}):null);if(!x)return'';
  return`<div class="card" id="repd-${esc(d)}"><div class="row"><b>${esc(dateLabel(d))}</b><span class="small">${x.sofar?X('لحد دلوقتي','so far'):''}</span></div>
  <div class="stats"><div><b>${nu(x.k)}</b><span class="small">${X('اتاكل','Eaten')}</span></div><div><b>${x.g?nu(x.g):'—'}</b><span class="small">${X('الهدف','Goal')}</span></div><div><b>${x.g?nu(x.k-x.g):'—'}</b><span class="small">${X('الفرق','Diff')}</span></div></div>
  <p class="small">${X('بروتين ','Protein ')}${nu(x.p)}${X(' جم',' g')} · ${X('كارب ','Carbs ')}${nu(x.cb)}${X(' جم',' g')} · ${X('دهون ','Fat ')}${nu(x.f)}${X(' جم',' g')} · 💧 ${nu(x.w)}${x.n?' · '+nu(x.n)+' '+X('أكلة','items'):''}${x.on===true?' · 🎯':''}</p></div>`}).join('');
 host.innerHTML=h;
 try{const f=window.REP_FOCUS;window.REP_FOCUS=null;if(f){const el=document.getElementById('repd-'+f);if(el){el.style.boxShadow='0 0 0 2px var(--ac,#2ec4b6)';el.scrollIntoView({block:'center'});setTimeout(()=>{el.style.boxShadow=''},2500)}}}catch(e){}
 const s=$('#rps');if(s)s.onclick=()=>{const v=$('#rpt').value;if(/^\d{1,2}:\d{2}$/.test(v)){const r=R();if(r.time!==v){r.time=v;r.last='';save()}toast(X('اتحفظ الميعاد','Time saved'));tick()}else toast(X('الوقت مش مظبوط','Invalid time'))};
}
window.SUBV=window.SUBV||{};window.SUBV.reports=view;
window.HUBX=window.HUBX||[];window.HUBX.push(['reports','📊',['التقارير','Reports'],['ملخص كل يوم قدام هدفك','Each day vs your goal']]);
window.repTest={tick,R,gen,repFor};
(window.INIT=window.INIT||[]).push(function(){try{tick()}catch(e){}});
setInterval(()=>{try{tick()}catch(e){}},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{try{tick()}catch(e){}},400)});
})();
