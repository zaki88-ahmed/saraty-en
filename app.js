'use strict';
const KEY='saraty.en.v1';
const LK='saraty.lang';try{const q=new URLSearchParams(location.search);if(q.get('from')==='old'){if(!localStorage.getItem(LK)&&!localStorage.getItem('saraty.mig'))localStorage.setItem(LK,'ar');q.delete('from');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q.toString():'')+location.hash)}}catch(e){}let L=localStorage.getItem(LK)||((navigator.language||'en').toLowerCase().startsWith('ar')?'ar':'en');
const AR=L==='ar';document.documentElement.lang=L;document.documentElement.dir=AR?'rtl':'ltr';
const DICT={"Breakfast": "الفطار", "Lunch": "الغدا", "Dinner": "العشا", "Snacks": "سناكس", "Today": "النهارده", "Yesterday": "إمبارح", "Add": "أضف", "Weight": "الوزن", "Settings": "إعدادات", "Saraty": "سعراتي", "Previous day": "اليوم اللي قبله", "Next day": "اليوم اللي بعده", "You haven't set a calorie goal yet. Go to": "لسه ما حددتش هدف السعرات. روح", "and set it.": "وحدده.", "Remaining today": "باقي النهارده", "kcal over goal": "سعرة زيادة عن الهدف", "kcal": "سعرة", "Goal": "الهدف", "Eaten": "اللي أكلته", "Protein": "بروتين", "Carbs": "كربوهيدرات", "Fat": "دهون", "Macros": "المكوّنات الغذائية", "grams": "جرام", "g": "جم", "Add to": "أضف في", "Delete": "احذف", "Add food": "أضف أكلة", "dishes and counting. Search by name, Arabic or English.": "أكلة وأكتر. اكتب الاسم زي ما بتقوله.", "Search: koshari, molokhia, chicken...": "دوّر: كشري، ملوخية، فراخ...", "Adds to:": "هتتضاف في:", "Can't find a dish? Add your own": "أكلة مش لاقيها؟ أضفها بنفسك", "Recently added": "آخر حاجات أضفتها", "All dishes": "كل الأكلات", "No results for": "ما لقيناش", "Try another name or add it yourself.": "جرّب اسم تاني أو أضفها بنفسك.", "Serving:": "الحصة:", "Your own food": "أكلة من عندك", "Name": "الاسم", "Serving (e.g. plate, piece)": "الحصة (مثال: طبق، قطعة)", "serving": "حصة", "Calories": "سعرات", "Protein (g)": "بروتين (جم)", "Carbs (g)": "كارب (جم)", "Fat (g)": "دهون (جم)", "Save": "احفظ", "Enter a name and calories": "اكتب الاسم والسعرات", "Today's weight (kg)": "وزنك النهارده (كجم)", "e.g. 84.5": "مثال: ٨٤٫٥", "Log": "سجّل", "Start": "البداية", "Now": "دلوقتي", "Change (kg)": "التغيير (كجم)", "History": "السجل", "kg": "كجم", "Log your first weight to start the chart.": "سجّل أول وزن عشان الرسم يبدأ.", "Enter a valid weight in kg": "اكتب وزن صحيح بالكيلو", "Daily calorie goal": "هدف السعرات اليومي", "Goal (kcal per day)": "الهدف (سعرة في اليوم)", "e.g. 1800": "مثال: ١٨٠٠", "Save goal": "احفظ الهدف", "Work out your goal": "احسب هدفك", "Estimate using the Mifflin-St Jeor equation. Just a starting point.": "تقدير بمعادلة ميفلين سانت جيور. مجرد نقطة بداية.", "Sex": "النوع", "Male": "راجل", "Female": "ست", "Age": "السن", "Height (cm)": "الطول (سم)", "Weight (kg)": "الوزن (كجم)", "Activity": "نشاطك", "Mostly sitting": "قاعد أغلب اليوم", "Light (walking or exercise 1-3 times a week)": "حركة خفيفة (مشي أو تمرين ١-٣ مرات)", "Active (exercise 3-5 times a week)": "نشيط (تمرين ٣-٥ مرات)", "Very active": "نشيط جدًا", "Your aim?": "عايز إيه؟", "Lose weight": "أخس", "Maintain weight": "أثبّت وزني", "Gain weight": "أزوّد", "Calculate": "احسب", "Your data": "بياناتك", "Everything is stored on your phone only. No account, no internet needed.": "كل حاجة متخزنة على موبايلك بس. مفيش حساب ولا إنترنت.", "Export backup": "نزّل نسخة", "Erase everything": "امسح كل حاجة", "Nutrition sources": "مصادر القيم الغذائية", "Ingredient values come from the": "قيم المكوّنات من قاعدة", "Each dish is calculated from its ingredient weights in an average home recipe and an estimated Egyptian serving. So the numbers are": "سعرات كل أكلة محسوبة من وزن مكوّناتها في وصفة بيتي متوسطة وحصة مصرية تقديرية. يعني الأرقام", "estimates": "تقديرية", "Recipes and portions vary between homes and restaurants. For accuracy, weigh your food or add a food with your own values. You can cross-check Egyptian food composition tables from": "الوصفات والأحجام بتختلف من بيت لمطعم. لو عايز دقة اوزن أكلك، أو أضف أكلة بقيمك. تقدر تراجع أرقام جداول الغذاء المصرية من", "Sugarcane juice is approximated from sugar.": "عصير القصب تقدير بالسكر.", "This app is for awareness only and is not a substitute for a doctor or dietitian. If you have diabetes, high blood pressure, are pregnant or under treatment, talk to a doctor before any diet.": "التطبيق ده للتوعية بس وماهوش بديل عن الدكتور أو أخصائي التغذية. لو عندك سكر أو ضغط أو حامل أو بتتعالج من حاجة، استشير دكتور قبل أي دايت.", "Saraty 0.1": "سعراتي ١٫١", "You burn about": "حرقك اليومي حوالي", "kcal a day. Suggested goal:": "سعرة في اليوم. الهدف المقترح", "kcal a day.": "سعرة في اليوم.", "Use this goal": "استخدم الهدف ده", "Fill in age, height and weight.": "كمّل السن والطول والوزن.", "This erases all your data. Sure?": "هتمسح كل بياناتك ومش هتقدر ترجّعها إلا من نسخة احتياطية. متأكد؟", "All": "الكل"};
const t=(e,a)=>AR?(a||DICT[e]||e):e;
const AD='٠١٢٣٤٥٦٧٨٩';
const nu=n=>AR?String(n).replace(/[0-9]/g,d=>AD[d]):String(n);
const LOC=AR?'ar-EG':'en-US';
const dn=x=>{const f=byId(x.id);return f&&f.na?(AR?f.na:f.n):(AR&&x.na?x.na:x.n)};
const ds=x=>{const f=byId(x.id);return f&&f.sa?(AR?f.sa:f.s):(AR&&x.sa?x.sa:x.s)};
const MEALS=[['b',t("Breakfast"),'🌅'],['l',t("Lunch"),'☀️'],['d',t("Dinner"),'🌙'],['s',t("Snacks"),'🍎']];
const CATMAP={};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>nu(Math.round(n*10)/10);
function sane(o){const D={goal:0,profile:null,log:{},weights:[],recent:[],custom:[],fav:[],plan:{},checked:{}};if(!o||typeof o!=='object'||Array.isArray(o))o={};const r=Object.assign(D,o);const isO=x=>x&&typeof x==='object'&&!Array.isArray(x);r.goal=isFinite(+r.goal)&&+r.goal>0?+r.goal:0;['recent','custom','fav'].forEach(k=>{if(!Array.isArray(r[k]))r[k]=[]});['log','plan','checked'].forEach(k=>{if(!isO(r[k]))r[k]={}});for(const d in r.log){if(!Array.isArray(r.log[d]))r.log[d]=[];else r.log[d]=r.log[d].filter(x=>isO(x)&&isFinite(parseFloat(x.k))).map(x=>Object.assign({},x,{n:String(x.n==null?'?':x.n),s:String(x.s==null?'':x.s),k:+x.k,p:+x.p||0,cb:+x.cb||0,f:+x.f||0,q:isFinite(+x.q)&&+x.q>0?+x.q:1}))}if(!Array.isArray(r.weights))r.weights=[];r.weights=r.weights.filter(x=>isO(x)&&typeof x.d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.d)&&isFinite(parseFloat(x.v))).map(x=>Object.assign({},x,{v:parseFloat(x.v)}));if(r.water!==undefined){if(!isO(r.water))delete r.water;else for(const d in r.water){const v=+r.water[d];if(!isFinite(v)||v<0)delete r.water[d];else r.water[d]=Math.min(40,Math.floor(v))}}if(r.wcup!==undefined&&!(isFinite(+r.wcup)&&+r.wcup>0))delete r.wcup;return r}function load(){try{return sane(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){return{goal:0,profile:null,log:{},weights:[],recent:[],custom:[],fav:[],plan:{},checked:{}}}}
let S=load();const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dkey(new Date());
let state={target:null,pv:'plan',pw:null,tab:'day',date:today(),cat:'*',q:'',meal:'b'};
/* Midnight rollover: each day is keyed by date, so a fresh open starts at zero. If the app is left open past midnight while viewing the current day, follow the new day (and log to it). A user browsing a past day keeps that view. */
let dayT=today();
function rollCheck(){const t2=today();if(t2===dayT)return;const prev=dayT;dayT=t2;if(state.date===prev){state.date=t2;render()}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)rollCheck()});
setInterval(rollCheck,60000);
function normAr(s){return String(s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[٠-٩]/g,d=>AD.indexOf(d)).replace(/\s+/g,' ').trim()}
const ALL=()=>FOODS.concat(S.custom);
const byId=id=>ALL().find(f=>f.id===id);
// category mapping from dataset categories
function allCats(){const set=[...new Set(FOODS.map(f=>f.c))];return ['*','★',...set]}
function dayItems(d){return S.log[d]||[]}
function totals(d){const t={k:0,p:0,cb:0,f:0};dayItems(d).forEach(i=>{t.k+=i.k*i.q;t.p+=i.p*i.q;t.cb+=i.cb*i.q;t.f+=i.f*i.q});return t}
function dateLabel(d){const tdy=today();if(d===tdy)return t("Today");const y=new Date();y.setDate(y.getDate()-1);if(d===dkey(y))return t("Yesterday");
 return new Date(d+'T12:00:00').toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long'})}
function shift(n){const x=new Date(state.date+'T12:00:00');x.setDate(x.getDate()+n);const k=dkey(x);if(k>today())return;state.date=k;render()}
const ICONS={day:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',add:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',plan:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',weight:'<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'};
const TABS=[['day',t('Today','اليوم')],['add',t("Add")],['plan',t('Plan','الخطة')],['weight',t("Weight")],['set',t("Settings")],['more',t('More','المزيد')]];
function tabs(){$('#tabs').innerHTML=(window.TABX?TABX(TABS):TABS).map(([k,n])=>`<button class="${state.tab===k?'on':''}" data-t="${k}"><svg viewBox="0 0 24 24">${ICONS[k]}</svg>${n}</button>`).join('');
 $('#tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{state.tab=b.dataset.t;render();scrollTo(0,0)})}
function render(){SXD();tabs();({day:vDay,add:vAdd,plan:vPlan,weight:vWeight,set:vSet,more:vMore,...(window.TABV||{})})[state.tab]()}
function ring(pct,over){const r=44,c=2*Math.PI*r,p=Math.min(1,pct);return `<svg class="ring" width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" fill="none" style="stroke:var(--b)" stroke-width="11"/><circle cx="55" cy="55" r="${r}" fill="none" stroke="${over?'#dc2626':'#14b8a6'}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${c*p} ${c}" transform="rotate(-90 55 55)"/></svg>`}
function vDay(){const T0=totals(state.date),g=S.goal,rem=g-T0.k;
 let h=`<h1>${t("Saraty")}</h1><div class="dn"><button class="icon" id="pv" aria-label="${t("Previous day")}">${AR?'›':'‹'}</button><b>${dateLabel(state.date)}</b><button class="icon" id="nx" aria-label="${t("Next day")}">${AR?'‹':'›'}</button></div>`;
 if(!g)h+=`<div class="msg warn">${t("You haven't set a calorie goal yet. Go to")} <a href="#" id="gs">${t('Settings','الإعدادات')}</a> ${t("and set it.")}</div>`;
 else h+=`<div class="card"><div class="sum">${ring(T0.k/g,rem<0)}<div><div class="small">${t("Remaining today")}</div><div class="big" style="color:${rem<0?'#dc2626':'inherit'}">${nu(Math.abs(Math.round(rem)))}</div><div class="small">${rem<0?t("kcal over goal"):t('kcal','سعرة حرارية')}</div></div></div>
 <div class="stats"><button type="button" id="ged" title="${t("Edit goal","تعديل الهدف")}" style="background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-align:start"><b>${nu(Math.round(g))}</b><span class="small">${t("Goal")} ✎</span></button><div><b>${nu(Math.round(T0.k))}</b><span class="small">${t("Eaten")}</span></div></div></div>`;

 h+=dayExtras();
 const mc=[[t("Protein"),T0.p,'#14b8a6'],[t("Carbs"),T0.cb,'#f59e0b'],[t("Fat"),T0.f,'#dc2626']],tot=(T0.p*4+T0.cb*4+T0.f*9)||1,sh=[T0.p*4,T0.cb*4,T0.f*9];
 h+=`<div class="card"><div class="row"><b>${t("Macros")}</b><span class="small">${t("grams")}</span></div><div class="mac">${mc.map((m,i)=>`<div class="m"><div class="row"><span>${m[0]}</span><b>${fmt(m[1])} ${t("g")}</b></div><div class="bar"><i style="width:${Math.round(sh[i]/tot*100)}%;background:${m[2]}"></i></div></div>`).join('')}</div></div>`;
 MEALS.forEach(([k,n,e])=>{const its=dayItems(state.date).map((x,i)=>({...x,i})).filter(x=>x.m===k);const mk=its.reduce((a,x)=>a+x.k*x.q,0);
  h+=`<div class="card meal"><div class="row"><h3>${e} ${n}</h3><span><b>${nu(Math.round(mk))}</b> <span class="small">${t("kcal")}</span> <button class="icon" data-add="${k}" aria-label="${t("Add to")} ${n}">+</button></span></div>`;
  its.forEach(x=>{h+=`<div class="it">${x.ph?'<img class="th" src="'+x.ph+'" alt="">':''}<div class="n">${esc(dn(x))}<small>${fmt(x.q)} × ${esc(ds(x))}</small></div><div class="k">${nu(Math.round(x.k*x.q))}</div><button class="x" data-del="${x.i}" aria-label="${t("Delete")}">✕</button></div>`});
  h+=`</div>`});
 $('#app').innerHTML=h;bindDayExtras();
 $('#pv').onclick=()=>shift(-1);$('#nx').onclick=()=>shift(1);const gs=$('#gs');if(gs)gs.onclick=e=>{e.preventDefault();state.tab='set';render()};const ged=$('#ged');if(ged)ged.onclick=()=>window.GOAL_EDIT&&GOAL_EDIT();
 document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{state.meal=b.dataset.add;state.tab='add';render()});
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{S.log[state.date].splice(+b.dataset.del,1);save();render()})}
function vAdd(){const cats=allCats();
 $('#app').innerHTML=`<h1>${t("Add food")}</h1><p class="sub">${nu(ALL().length)} ${t("dishes and counting. Search by name, Arabic or English.")}</p>
 <input id="q" type="search" placeholder="${t("Search: koshari, molokhia, chicken...")}" value="${esc(state.q)}" autocomplete="off">
 ${toolsRow()}<div class="row" style="margin:10px 0 0"><span class="small">${t("Add to meal:","أضف على وجبة:")}</span><select id="ml" style="width:auto">${MEALS.map(m=>`<option value="${m[0]}" ${state.meal===m[0]?'selected':''}>${m[1]}</option>`).join('')}</select></div>
 ${state.target?`<div class="msg">${t('Adding to plan:','بتضيف للخطة:')} <b>${dayLbl(state.target.date)} · ${MEALS.find(m=>m[0]===state.target.meal)[1]}</b> <a href="#" id="tc">${t('Cancel','إلغاء')}</a></div>`:''}<div class="chips" id="cc">${cats.map(c=>`<button class="chip ${state.cat===c?'on':''}" data-c="${c}">${c==='*'?t('All'):c==='★'?'★ '+t('Favorites','المفضلة'):(AR?CATAR[c]||c:(c==='Breakfast'?'Breakfast dishes':c))}</button>`).join('')}</div><div id="rs"></div>
 <button class="btn ghost" id="cu" style="margin-top:12px">+ ${t("Can't find a dish? Add your own")}</button>`;
 bindTools();$('#q').oninput=e=>{state.q=e.target.value;list()};$('#ml').onchange=e=>state.meal=e.target.value;
 document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{state.cat=b.dataset.c;vAdd()});$('#cu').onclick=customSheet;const tc=$('#tc');if(tc)tc.onclick=e=>{e.preventDefault();state.target=null;state.tab='plan';render()};list()}
function list(){const q=normAr(state.q);let r=ALL().filter(f=>state.cat==='*'||(state.cat==='★'?S.fav.includes(f.id):f.c===state.cat));let head='';
 if(q){const w=q.split(' ');r=r.map(f=>{const n1=normAr(f.n),n2=normAr(f.na||''),a=normAr(f.a||'');let s=0;const nn=n1+' '+n2;
   if(n1===q||n2===q)s=100;else if(n1.startsWith(q)||n2.startsWith(q))s=80;else if(w.every(x=>nn.includes(x)))s=60;else if(w.every(x=>(nn+' '+a).includes(x)))s=40;return[f,s]}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
 else if(state.cat==='*'&&S.recent.length){const rc=S.recent.map(byId).filter(Boolean).slice(0,6);if(rc.length){head=`<h2>${t("Recently added")}</h2>`+rc.map(row).join('')+`<h2>${t("All dishes")}</h2>`}}
 $('#rs').innerHTML=head+(r.length?r.map(row).join(''):`<div class="empty">${t("No results for")} "${esc(state.q)}"<br>${t("Try another name or add it yourself.")}</div>`);
 document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>pick(+b.dataset.f))}
const row=f=>`<button class="res" data-f="${f.id}"><div class="n">${esc(dn(f))}<small>${esc(ds(f))}</small></div><b>${nu(f.k)} ${t("kcal")}</b></button>`;
function pick(id){const f=byId(id);let q=1;const sh=$('#sheet');sh.hidden=false;
 const draw=()=>{sh.innerHTML=`<div class="in"><div class="row"><h2 style="margin:0;color:inherit;font-size:20px">${esc(dn(f))}</h2><span><button class="x" id="fv" aria-label="Favorite" style="font-size:24px;color:#f59e0b">${S.fav.includes(f.id)?'★':'☆'}</button><button class="x" id="cl">✕</button></span></div><div class="small">${t("Serving:")} ${esc(ds(f))}</div>
 <div class="q"><button class="icon" id="mn">−</button><b>${fmt(q)}</b><button class="icon" id="pl">+</button></div>
 <div class="mm"><div><b>${nu(Math.round(f.k*q))}</b><span class="small">${t("kcal")}</span></div><div><b>${fmt(f.p*q)}</b><span class="small">${t("Protein")}</span></div><div><b>${fmt(f.cb*q)}</b><span class="small">${t("Carbs")}</span></div><div><b>${fmt(f.f*q)}</b><span class="small">${t("Fat")}</span></div></div>
 ${f.i?`<div class="rec"><b>${t('Ingredients (approx. per serving)','المكوّنات (تقريبًا للحصة)')}</b><br>${f.i.map(x=>ingName(x[0])+' '+amt(x[0],x[1]*q)).join(' · ')}</div>`:''}
 <button class="btn" id="ok">${state.target?t('Add to plan','أضف للخطة')+' ('+dayLbl(state.target.date)+', '+MEALS.find(m=>m[0]===state.target.meal)[1]+')':t("Add to")+' '+MEALS.find(m=>m[0]===state.meal)[1]}</button>
 ${state.target?'':`<div class="row" style="margin-top:10px;gap:8px"><select id="pd">${planDaysOk().map(d=>`<option value="${d}">${dayLbl(d)}</option>`).join('')}</select><button class="btn ghost sm" id="pa" style="white-space:nowrap">${t('Add to plan','أضف للخطة')}</button></div>`}</div>`;
 $('#cl').onclick=()=>sh.hidden=true;$('#fv').onclick=()=>{S.fav=S.fav.includes(f.id)?S.fav.filter(x=>x!==f.id):[...S.fav,f.id];save();draw()};const pa=$('#pa');if(pa)pa.onclick=()=>{if(!planAdd($('#pd').value,state.meal,f.id,q))return;sh.hidden=true;state.pw=planStart($('#pd').value);state.tab='plan';state.pv='plan';render()};$('#mn').onclick=()=>{q=Math.max(.5,q-.5);draw()};$('#pl').onclick=()=>{q=Math.min(20,q+.5);draw()};
 $('#ok').onclick=()=>{if(state.target){if(!planAdd(state.target.date,state.target.meal,f.id,q)){state.target=null;sh.hidden=true;render();return}state.pw=planStart(state.target.date);state.target=null;sh.hidden=true;state.tab='plan';state.pv='plan';render();return}(S.log[state.date]=S.log[state.date]||[]).push({id:f.id,n:f.n,s:f.s,k:f.k,p:f.p,cb:f.cb,f:f.f,q,m:state.meal,t:Date.now()});S.recent=[f.id,...S.recent.filter(x=>x!==f.id)].slice(0,12);save();sh.hidden=true;state.tab='day';state.q='';render()}};
 draw()}
function customSheet(o){const BC=o&&typeof o.bc==='string'?o.bc.replace(/\D/g,'').slice(0,14):'',PN=o&&typeof o.n==='string'?o.n.slice(0,60):'';const sh=$('#sheet');sh.hidden=false;sh.innerHTML=`<div class="in"><div class="row"><h2 style="margin:0;color:inherit;font-size:20px">${t("Your own food")}</h2><button class="x" id="cl">✕</button></div>
 ${BC?`<div class="msg">${t("Barcode","الباركود")} ${BC}. ${t("Type the values exactly as printed on the package (per serving or per 100 g).","اكتب القيم زي المكتوب على العبوة بالظبط (للحصة أو لكل ١٠٠ جم).")}</div>`:''}<label class="f">${t("Name")}</label><input id="cn" value="${esc(PN)}"><label class="f">${t("Serving (e.g. plate, piece)")}</label><input id="cs" value="${t("serving")}">
 <div class="two"><div><label class="f">${t("Calories")}</label><input id="ck" type="number" inputmode="decimal"></div><div><label class="f">${t("Protein (g)")}</label><input id="cp" type="number" inputmode="decimal"></div><div><label class="f">${t("Carbs (g)")}</label><input id="cb" type="number" inputmode="decimal"></div><div><label class="f">${t("Fat (g)")}</label><input id="cf" type="number" inputmode="decimal"></div></div>
 <button class="btn" id="sv" style="margin-top:14px">${t("Save")}</button></div>`;
 $('#cl').onclick=()=>sh.hidden=true;$('#sv').onclick=()=>{const n=$('#cn').value.trim(),k=+$('#ck').value;const mx=(id,hi)=>{const v=$(id).value;return v===''?0:(+v>=0&&+v<=hi?+v:NaN)};const pp=mx('#cp',500),cc=mx('#cb',500),ff=mx('#cf',500);if(!n||!(k>=0)||k>5000||$('#ck').value===''||isNaN(pp)||isNaN(cc)||isNaN(ff)){alert(t('Enter a name and calories (0 to 5000). Protein, carbs and fat must be 0 to 500 g.','اكتب الاسم والسعرات (من ٠ لـ ٥٠٠٠). البروتين والكارب والدهون من ٠ لـ ٥٠٠ جم.'));return}
  const id=1000+Date.now()%1e9;S.custom.push({id,n:n.slice(0,60),a:'',c:'My foods',s:($('#cs').value||t("serving")).slice(0,40),k:Math.round(k),p:pp,cb:cc,f:ff,...(BC?{bc:BC}:{})});save();sh.hidden=true;if(BC)toast(t('Saved. Scanning this barcode will find it.','اتحفظ. لما تمسح الباركود ده هيلاقيه.'));state.q=n;vAdd()}}
function vWeight(){const w=[...S.weights].sort((a,b)=>a.d<b.d?-1:1);const cur=w.length?w[w.length-1].v:null,st=w.length?w[0].v:null;
 let h=`<h1>${t("Weight")}</h1><div class="card"><label class="f" style="margin-top:0">${t("Today's weight (kg)")}</label><div class="row"><input id="wv" type="number" step="0.1" inputmode="decimal" placeholder="${t("e.g. 84.5")}" value="${cur||''}"><button class="btn sm" id="wa">${t("Log")}</button></div></div>`;
 h+=wCard();
 if(w.length){const ch=cur-st;h+=`<div class="card"><div class="stats" style="margin:0"><div><b>${fmt(st)}</b><span class="small">${t("Start")}</span></div><div><b>${fmt(cur)}</b><span class="small">${t("Now")}</span></div><div><b dir="ltr" style="color:${ch<0?'#14b8a6':ch>0?'#dc2626':'inherit'}">${ch>0?'+':ch<0?'−':''}${fmt(Math.abs(ch))}</b><span class="small">${t("Change (kg)")}</span></div></div></div>`;
  h+=`<div class="card">${chart(w)}</div><h2>${t("History")}</h2><div class="card">`+[...w].reverse().map(e=>`<div class="it"><div class="n">${dateLabel(e.d)}</div><div class="k">${fmt(e.v)} ${t("kg")}</div><button class="x" data-wd="${e.d}">✕</button></div>`).join('')+`</div>`}
 else h+=`<div class="empty">${t("Log your first weight to start the chart.")}</div>`;
 $('#app').innerHTML=h;bindW();$('#wa').onclick=()=>{const v=parseFloat($('#wv').value);if(!(v>=10&&v<=400)){alert(t('Enter a valid weight in kg','اكتب وزن صحيح بالكيلو (من ١٠ لـ ٤٠٠)'));return}
  S.weights=S.weights.filter(e=>e.d!==today());S.weights.push({d:today(),v:Math.round(v*10)/10});save();vWeight()};
 document.querySelectorAll('[data-wd]').forEach(b=>b.onclick=()=>{S.weights=S.weights.filter(e=>e.d!==b.dataset.wd);save();vWeight()})}
function suggest(p){if(!p||!p.w||!p.h||!p.a)return null;const bmr=10*p.w+6.25*p.h-5*p.a+(p.sex==='m'?5:-161);const tdee=bmr*p.act;
 let g=tdee+({lose:-500,keep:0,gain:300}[p.goal]||0);const floor=p.sex==='m'?1500:1200;return{tdee:Math.round(tdee),goal:Math.round(Math.max(g,floor)/10)*10}}
function vSet(){const p=S.profile||{sex:'m',a:'',h:'',w:'',act:1.375,goal:'lose'};
 $('#app').innerHTML=`<h1>${t("Settings")}</h1><div class="card"><b>${t("Daily calorie goal")}</b><label class="f">${t("Goal (kcal per day)")}</label><input id="g" type="number" inputmode="numeric" value="${S.goal||''}" placeholder="${t("e.g. 1800")}"><button class="btn sm" id="gsv" style="margin-top:10px">${t("Save goal")}</button></div>
 <div class="card"><b>${t("Work out your goal")}</b><p class="small">${t("Estimate using the Mifflin-St Jeor equation. Just a starting point.")}</p>
 <div class="two"><div><label class="f">${t("Sex")}</label><select id="ps"><option value="m" ${p.sex==='m'?'selected':''}>${t("Male")}</option><option value="f" ${p.sex==='f'?'selected':''}>${t("Female")}</option></select></div><div><label class="f">${t("Age")}</label><input id="pa" type="number" value="${p.a}"></div><div><label class="f">${t("Height (cm)")}</label><input id="ph" type="number" value="${p.h}"></div><div><label class="f">${t("Weight (kg)")}</label><input id="pw" type="number" step="0.1" value="${p.w}"></div></div>
 <label class="f">${t("Activity")}</label><select id="pc">${[[1.2,t("Mostly sitting")],[1.375,t("Light (walking or exercise 1-3 times a week)")],[1.55,t("Active (exercise 3-5 times a week)")],[1.725,t("Very active")]].map(a=>`<option value="${a[0]}" ${+p.act===a[0]?'selected':''}>${a[1]}</option>`).join('')}</select>
 <label class="f">${t("Your aim?")}</label><select id="pg"><option value="lose" ${p.goal==='lose'?'selected':''}>${t("Lose weight")}</option><option value="keep" ${p.goal==='keep'?'selected':''}>${t("Maintain weight")}</option><option value="gain" ${p.goal==='gain'?'selected':''}>${t("Gain weight")}</option></select>
 <button class="btn" id="pcb" style="margin-top:12px">${t("Calculate")}</button><div id="pr"></div></div>
 <div class="card"><b>${t("Your data")}</b><p class="small">${t("Everything is stored on your phone only. No account, no internet needed.")}</p><div class="two"><button class="btn ghost sm" id="ex">${t("Export backup")}</button><button class="btn red sm" id="rs">${t("Erase everything")}</button></div></div>
 <div class="card"><button class="btn ghost" id="bkp">💾 ${t("Backup & restore","نسخة احتياطية واستعادة")}</button></div>
 <div class="card"><b>${t("Nutrition sources")}</b><p class="small">${t("Ingredient values come from the")} USDA FoodData Central (SR Legacy). ${t("Each dish is calculated from its ingredient weights in an average home recipe and an estimated Egyptian serving. So the numbers are")} <b>${t("estimates")}</b>: ${t("Recipes and portions vary between homes and restaurants. For accuracy, weigh your food or add a food with your own values. You can cross-check Egyptian food composition tables from")} FAO/INFOODS. ${t("Sugarcane juice is approximated from sugar.")}</p></div>
 <div class="msg warn">${t("This app is for awareness only and is not a substitute for a doctor or dietitian. If you have diabetes, high blood pressure, are pregnant or under treatment, talk to a doctor before any diet.")}</div><p class="small" style="text-align:center">${t('Saraty 1.3.0','سعراتي ١٫٣٫٠')}</p>`;
 $('#bkp').onclick=()=>{state.tab='more';state.sub='backup';render()};
 $('#gsv').onclick=()=>{S.goal=Math.max(0,Math.round(+$('#g').value||0));save();state.tab='day';render()};
 $('#pcb').onclick=()=>{const q={sex:$('#ps').value,a:+$('#pa').value,h:+$('#ph').value,w:+$('#pw').value,act:+$('#pc').value,goal:$('#pg').value};const okp=q.a>=5&&q.a<=120&&q.h>=50&&q.h<=280&&q.w>=10&&q.w<=400;if(okp){S.profile=q;save()}const s=okp?suggest(q):null;
  $('#pr').innerHTML=s?`<div class="msg">${t("You burn about")} <b>${nu(s.tdee)}</b> ${t("kcal a day. Suggested goal:")} <b>${nu(s.goal)}</b> ${t("kcal a day.")}</div><p class="small">${t('This is a rough estimate for adults. It is not for children or very small people. Ask a doctor.','ده تقدير تقريبي للكبار. مش مناسب للأطفال أو للأشخاص قصار القامة جدًا. اسأل دكتور.')}</p><button class="btn sm" id="us">${t("Use this goal")}</button>`:`<div class="msg bad">${t("Fill in age, height and weight.")+' '+t('Age 5 to 120, height 50 to 280 cm, weight 10 to 400 kg.','العمر من ٥ لـ ١٢٠، الطول من ٥٠ لـ ٢٨٠ سم، الوزن من ١٠ لـ ٤٠٠ كجم.')}</div>`;
  const u=$('#us');if(u)u.onclick=()=>{S.goal=s.goal;save();state.tab='day';render()}};
 $('#ex').onclick=exportFile;
 $('#rs').onclick=()=>{if(confirm(t("This erases all your data. Sure?"))){localStorage.removeItem(KEY);S=load();state.tab='day';render()}}}
/* ===== v1.1: plan, shopping list, favorites ===== */
const dayLbl=d=>new Date(d+'T12:00:00').toLocaleDateString(LOC,{weekday:'short',day:'numeric',month:'short'});
const ingName=n=>AR&&ING[n]?ING[n][0]:n;
function amt(n,g){if(n==='Eggs'||n==='بيض')return nu(Math.max(1,Math.round(g/50)))+' '+t('pcs','حبة');
 if(g>=1000)return nu(Math.round(g/100)/10)+' '+t('kg');
 const r=g>=50?Math.round(g/10)*10:Math.max(1,Math.round(g));return nu(r)+' '+t('g');}
function planStart(d){const x=new Date(d+'T12:00:00');x.setDate(x.getDate()-((x.getDay()+1)%7));return dkey(x)}
function weekDays(){const s=state.pw||planStart(today());return [...Array(7)].map((_,i)=>{const x=new Date(s+'T12:00:00');x.setDate(x.getDate()+i);return dkey(x)})}
const PASTMSG=()=>t('You can only plan for today or a future day.','تقدر تخطط لليوم أو لأيام جاية بس.');
function planDaysOk(){const x=new Date(today()+'T12:00:00');return [...Array(14)].map((_,i)=>{const y=new Date(x);y.setDate(y.getDate()+i);return dkey(y)})}
function planAdd(d,m,id,q){if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||d<today()){alert(PASTMSG());return false}if(d===today()){const f=byId(id);if(!f)return false;(S.log[d]=S.log[d]||[]).push({id:f.id,n:f.n,s:f.s,k:f.k,p:f.p,cb:f.cb,f:f.f,q,m,t:Date.now()});save();return true}S.plan[d]=S.plan[d]||{};(S.plan[d][m]=S.plan[d][m]||[]).push({id,q});save();return true}
function planItems(d){const o=[];if(d===today()){(S.log[d]||[]).forEach((x,i)=>o.push({m:x.m||'s',i,d,id:x.id,q:x.q}));return o}const p=S.plan[d]||{};MEALS.forEach(([m])=>(p[m]||[]).forEach((x,i)=>o.push({m,i,d,...x})));return o}
function planMergeToday(){const d=today(),p=S.plan&&S.plan[d];if(!p||!Object.keys(p).length)return;MEALS.forEach(([m])=>(p[m]||[]).forEach(x=>{const f=byId(x.id);if(f)(S.log[d]=S.log[d]||[]).push({id:f.id,n:f.n,s:f.s,k:f.k,p:f.p,cb:f.cb,f:f.f,q:x.q,m,t:Date.now()})}));delete S.plan[d];save()}
function shiftWeek(n){const x=new Date((state.pw||planStart(today()))+'T12:00:00');x.setDate(x.getDate()+7*n);state.pw=dkey(x);render()}
const GRP=[['veg','Vegetables','الخضار'],['fruit','Fruit','الفاكهة'],['meat','Meat, poultry & fish','لحوم وفراخ وسمك'],['dairy','Dairy & eggs','ألبان وبيض'],['grain','Bread, rice & pasta','عيش ورز ومكرونة'],['pantry','Pantry','بقالة']];
function groceries(){const agg={};weekDays().forEach(d=>{const p=S.plan[d]||{};MEALS.forEach(([m])=>(p[m]||[]).forEach(x=>{const f=byId(x.id);if(!f||!f.i)return;f.i.forEach(([n,g])=>{agg[n]=(agg[n]||0)+g*x.q})}))});return agg}
function vPlan(){planMergeToday();if(!state.pw)state.pw=planStart(today());const days=weekDays();const e=new Date(days[6]+'T12:00:00'),s=new Date(days[0]+'T12:00:00');
 const rng=s.toLocaleDateString(LOC,{day:'numeric',month:'short'})+' - '+e.toLocaleDateString(LOC,{day:'numeric',month:'short'});
 let h=`<h1>${state.pv==='plan'?t('Meal plan','خطة الأسبوع'):t('Shopping list','قايمة المشتريات')}</h1>
 <div class="seg"><button data-pv="plan" class="${state.pv==='plan'?'on':''}">${t('Plan','الخطة')}</button><button data-pv="shop" class="${state.pv==='shop'?'on':''}">${t('Shopping list','قايمة المشتريات')}</button></div>
 <div class="dn"><button class="icon" id="wp" aria-label="${t('Previous week','الأسبوع اللي فات')}">${AR?'›':'‹'}</button><b>${rng}</b><button class="icon" id="wn" aria-label="${t('Next week','الأسبوع الجاي')}">${AR?'‹':'›'}</button></div>`;
 if(state.pv==='plan'){
  days.forEach(d=>{const its=planItems(d);const tk=its.reduce((a,x)=>{const f=byId(x.id);return a+(f?f.k*x.q:0)},0);
   h+=`<div class="card"><div class="row"><b>${d===today()?t('Today')+' · ':''}${dayLbl(d)}</b><span class="small">${d<today()?t('Past day','يوم فات')+(its.length?' · ':''):''}${its.length?nu(Math.round(tk))+' '+t('kcal'):''}</span></div>`;
   MEALS.forEach(([m,n,em])=>{const mi=its.filter(x=>x.m===m);
    h+=`<div class="row" style="margin-top:8px"><span class="small">${em} ${n}</span>${d<today()?'':`<button class="icon" style="width:30px;height:30px;font-size:17px" data-pa="${d}|${m}" aria-label="${t('Add to plan','أضف للخطة')}">+</button>`}</div>`;
    mi.forEach(x=>{const f=byId(x.id);if(!f)return;h+=`<div class="it"><div class="n">${esc(dn(f))}<small>${fmt(x.q)} × ${esc(ds(f))}</small></div><div class="k">${nu(Math.round(f.k*x.q))}</div><button class="x" data-pd="${d}|${m}|${x.i}" aria-label="${t('Delete')}">✕</button></div>`})});
   h+=`</div>`});
  h+=`<p class="small" style="text-align:center">${t('Tip: star dishes in Add, then tap the Favorites chip to build your week fast.','نصيحة: حط نجمة على الأكلات في صفحة أضف، وبعدين افتح المفضلة وابني أسبوعك بسرعة.')}</p>`;
 }else{
  const agg=groceries();const keys=Object.keys(agg);
  if(!keys.length)h+=`<div class="empty">${t('Plan some meals first and your shopping list will appear here.','حط وجبات في الخطة الأول وقايمة المشتريات هتظهر هنا.')}</div>`;
  else{GRP.forEach(([g,en,ar])=>{const ks=keys.filter(k=>(ING[k]||['','pantry'])[1]===g).sort((a,b)=>ingName(a).localeCompare(ingName(b),LOC));if(!ks.length)return;
    const ck=k=>!!S.checked[state.pw+'|'+k];ks.sort((a,b)=>ck(a)-ck(b));
    h+=`<h2>${t(en,ar)}</h2><div class="card">`+ks.map(k=>`<label class="chk ${ck(k)?'done':''}"><input type="checkbox" data-ck="${esc(k)}" ${ck(k)?'checked':''}><span class="n">${esc(ingName(k))}</span><span class="k">${amt(k,agg[k])}</span></label>`).join('')+`</div>`});
   h+=`<div class="two"><button class="btn" id="sh">${t('Share list','شارك القايمة')}</button><button class="btn ghost" id="cc2">${t('Clear ticks','امسح العلامات')}</button></div><p class="small" style="text-align:center">${t('Amounts are estimates from the recipes, rounded.','الكميات تقديرية من الوصفات ومقرّبة.')}</p>`}
 }
 $('#app').innerHTML=h;
 document.querySelectorAll('[data-pv]').forEach(b=>b.onclick=()=>{state.pv=b.dataset.pv;vPlan()});
 $('#wp').onclick=()=>shiftWeek(-1);$('#wn').onclick=()=>shiftWeek(1);
 document.querySelectorAll('[data-pa]').forEach(b=>b.onclick=()=>{const[d,m]=b.dataset.pa.split('|');if(d<today()){alert(PASTMSG());return}state.target={date:d,meal:m};state.tab='add';render();scrollTo(0,0)});
 document.querySelectorAll('[data-pd]').forEach(b=>b.onclick=()=>{const[d,m,i]=b.dataset.pd.split('|');if(d===today()){S.log[d].splice(+i,1)}else{S.plan[d][m].splice(+i,1)}save();vPlan()});
 document.querySelectorAll('[data-ck]').forEach(c=>c.onchange=()=>{const k=state.pw+'|'+c.dataset.ck;if(c.checked)S.checked[k]=1;else delete S.checked[k];save();const y=scrollY;vPlan();scrollTo(0,y)});
 const sh=$('#sh');if(sh)sh.onclick=()=>{const agg=groceries();let txt=t('Shopping list','قايمة المشتريات')+'\n';GRP.forEach(([g,en,ar])=>{const ks=Object.keys(agg).filter(k=>(ING[k]||['','pantry'])[1]===g);if(ks.length)txt+='\n'+t(en,ar)+'\n'+ks.map(k=>'- '+ingName(k)+': '+amt(k,agg[k])).join('\n')+'\n'});
  if(navigator.share)navigator.share({text:txt}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>alert(t('Copied','اتنسخت')))};
 const c2=$('#cc2');if(c2)c2.onclick=()=>{Object.keys(S.checked).filter(k=>k.startsWith(state.pw+'|')).forEach(k=>delete S.checked[k]);save();vPlan()};
}
const _vSet=vSet;vSet=function(){_vSet();const m=localStorage.getItem('saraty.theme')||'system';const c=document.createElement('div');c.className='card';
 c.innerHTML=`<b>${t('Theme','المظهر')}</b><div class="seg">${[['system',t('System','تلقائي (النظام)')],['light',t('Light','فاتح')],['dark',t('Dark','داكن')]].map(([k,n])=>`<button data-th="${k}" class="${m===k?'on':''}">${n}</button>`).join('')}</div>`;
 $('#app').insertBefore(c,$('#app').children[1]);c.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{localStorage.setItem('saraty.theme',b.dataset.th);applyTheme();vSet()})};
function applyTheme(){const m=localStorage.getItem('saraty.theme')||'system';const d=m==='dark'||(m==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';const c=document.querySelector('meta[name=theme-color]');if(c)c.content=d?'#0b1a17':'#0f766e'}
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme)}catch(e){}
const lb=document.getElementById('lang');if(lb){lb.textContent=AR?'English':'العربية';lb.onclick=()=>{localStorage.setItem(LK,AR?'en':'ar');location.reload()}}

try{migrateOld()}catch(e){}
try{planMergeToday()}catch(e){}
render();initExtras();
if('serviceWorker'in navigator){
 let refreshing=false;const wasControlled=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(wasControlled)window.__updPending=true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&window.__updPending&&!refreshing){try{if((window.ACCT_BUSY&&window.ACCT_BUSY())||document.getElementById('welcome'))return}catch(e){}refreshing=true;location.reload()}});
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{}));
}
