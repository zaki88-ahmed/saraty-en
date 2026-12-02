/* Notifications tab (bell, next to Profile). In-app list only. It records things the app noticed while it was open: missed reminders, streak milestones, backup due. It is not a push service: nothing arrives while Saraty is closed. Stored on this device only (saraty.nt), never synced. */
(window.INIT=window.INIT||[]).push(function(){
const KEY='saraty.nt',MAX=30;
const ld=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');return{items:Array.isArray(o.items)?o.items.filter(x=>x&&typeof x.id==='string').slice(0,MAX):[]}}catch(e){return{items:[]}}};
let N=ld();const sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(N))}catch(e){}};
const has=id=>N.items.some(x=>x.id===id);
const add=(id,type,d)=>{if(has(id))return false;N.items.unshift({id,type,ts:Date.now(),r:0,d:d||{}});N.items=N.items.slice(0,MAX);return true};
const unread=()=>N.items.filter(x=>!x.r).length;
function collect(){let ch=false;
 try{if(typeof missedList!=='undefined'&&Array.isArray(missedList))missedList.forEach(e=>{if(e&&e.k&&RLBL[e.k])ch=add('rem:'+e.ts,'rem',{k:e.k,ts:e.ts})||ch})}catch(e){}
 try{const MIL=[3,7,14,30,60,100,200,365];const ls=stats().ls;if(MIL.includes(ls))ch=add('st:'+ls,'st',{n:ls})||ch}catch(e){}
 try{if(hasData()&&backupAge()>=7){const wk=Math.floor(Date.now()/6048e5);ch=add('bk:'+wk,'bk',{})||ch}}catch(e){}
 if(ch){sv();badge()}return ch}
function badge(){const b=document.querySelector('#tabs [data-t="nt"]');if(!b)return;let s=b.querySelector('.bdg');const n=unread();
 if(!n){if(s)s.remove();return}if(!s){s=document.createElement('span');s.className='bdg';b.appendChild(s)}s.textContent=n>9?'9+':String(n);b.setAttribute('aria-label',X('إشعارات','Notifications')+' ('+n+')')}
const _tx=window.TABX;
window.TABX=T=>{let o=_tx?_tx(T):T;ICONS.nt='<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.7 1.7 0 0 0 3.4 0"/>';const it=['nt',X('إشعارات','Alerts')];const i=o.findIndex(x=>x[0]==='prof');if(i<0){o.push(it)}else if(AR)o.splice(i+1,0,it);else o.splice(i,0,it);return o};
const when=ts=>{try{return new Date(ts).toLocaleString(LOC,{weekday:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return''}};
function txt(it){const d=it.d||{};
 if(it.type==='rem'){const l=RLBL[d.k];return l?X('فاتك: ','You missed: ')+X(l[0][0],l[0][1]):''}
 if(it.type==='st')return'🔥 '+X(nu(d.n)+' يوم تسجيل ورا بعض! كمّل.',nu(d.n)+'-day logging streak! Keep going.');
 if(it.type==='rep')return'📊 '+X('تقرير ','Report: ')+dateLabel(it.d.d)+': '+nu(it.d.k)+' / '+nu(it.d.g)+' '+X('سعرة','kcal');return''}
function live(){const o=[];
 try{if(window.nudgeTest){const p=nudgeTest.pending();if(p)o.push({i:'🍽️',t:p.today?X('لسه ما سجّلتش وجبة النهارده.','A meal today is not logged yet.'):X('عشا إمبارح فاضي.','Yesterday\'s dinner is empty.'),go:()=>{state.tab='day';state.date=p.d;render()},b:X('افتح اليوم','Open Today')})}}catch(e){}
 return o}
function view(){const L=live();
 const rem=!!(S.rem&&S.rem.on);
 let h=`<h1>🔔 ${X('الإشعارات','Notifications')}</h1><div class="msg warn" role="note">${X('التنبيهات هنا بتتسجّل وسعراتي مفتوح بس. التطبيق مش بيبعت إشعارات وهو مقفول. اللي فاتك بيظهر هنا أول ما تفتح التطبيق.','These are recorded while Saraty is open. The app cannot send notifications while it is closed. Anything you missed shows here the next time you open the app.')}</div>`;
 h+=L.map((x,i)=>`<div class="card nt"><div class="row"><b>${x.i} ${esc(x.t)}</b></div><button class="btn sm" data-ntl="${i}" style="margin-top:8px">${esc(x.b)}</button></div>`).join('');
 if(N.items.length){h+=[...N.items].sort((a,b)=>String((b.d&&b.d.d)||'').localeCompare(String((a.d&&a.d.d)||''))||b.ts-a.ts).map(it=>`<div class="card nt${it.r?' rd':' nw'}" data-id="${esc(it.id)}"${it.type==='rep'?` data-ntc="rep" data-d="${esc(it.d.d)}" style="cursor:pointer"`:''}><div class="row"><b>${esc(txt(it))}</b></div><div class="small">${esc(when(it.ts))}</div>${it.type==='bk'?`<button class="btn sm" data-nto="bk" style="margin-top:8px">${X('افتح النسخ الاحتياطي','Open Backup')}</button>`:''}${it.type==='rep'?`<button class="btn sm" data-nto="rep" style="margin-top:8px">${X('افتح التقرير','Open report')}</button>`:''}</div>`).join('');
  h+=`<button class="btn ghost sm" id="ntc" style="margin-top:8px">${X('امسح الكل','Clear all')}</button>`}
 else if(!L.length)h+=`<div class="card nt"><b>${X('مفيش إشعارات','No notifications')}</b><p class="small">${X('لما تفوتك تذكيرة أو توصل لإنجاز جديد أو يحل ميعاد نسخة احتياطية هتلاقيه هنا.','Missed reminders, new streak milestones and backup reminders will show up here.')}</p></div>`;
 h+=`<div class="card"><div class="row"><span class="small">${rem?X('التذكيرات شغّالة (وسعراتي مفتوح بس).','Reminders are on (only while Saraty is open).'):X('التذكيرات مقفولة.','Reminders are off.')}</span></div><button class="btn ghost sm" id="ntr" style="margin-top:8px">${X('إعدادات التذكيرات','Reminder settings')}</button></div>`;
 $('#app').innerHTML=h;
 document.querySelectorAll('[data-ntl]').forEach(b=>b.onclick=()=>L[+b.dataset.ntl].go());
 const goRep=c=>{window.REP_FOCUS=c.dataset.d||'';state.tab='more';state.sub='reports';render()};
 document.querySelectorAll('[data-nto]').forEach(b=>b.onclick=()=>{if(b.dataset.nto==='rep'){goRep(b.closest('[data-d]'));return}state.tab='more';state.sub='backup';render()});
 document.querySelectorAll('[data-ntc="rep"]').forEach(c=>c.onclick=ev=>{if(ev.target&&ev.target.closest&&ev.target.closest('button'))return;goRep(c)});
 const c=$('#ntc');if(c)c.onclick=()=>{N.items=[];sv();view();badge()};
 $('#ntr').onclick=()=>{state.tab='more';state.sub='rem';render()};
 if(unread()){N.items.forEach(x=>{x.r=1});sv();setTimeout(badge,0)}}
window.ntAddReport=(d,x)=>{if(!x)return false;const ok=add('rep:'+d,'rep',{d,k:x.k,g:x.g});if(ok){sv();badge();if(state.tab==='nt')view()}return ok};
window.TABV=window.TABV||{};window.TABV.nt=view;
const r0=window.render;
window.render=function(){collect();const out=r0.apply(this,arguments);try{badge()}catch(e){}return out};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{if(collect()&&state.tab==='nt')view()},300)});
window.ntTest={collect,N:()=>N,unread};
try{render()}catch(e){}
});
