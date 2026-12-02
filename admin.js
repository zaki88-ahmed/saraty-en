(function(){
const ADMIN='eng.zaky.ahmad.developer@gmail.com';
const FB={apiKey:'AIzaSyA0ngwg2jbDDlxZYry4Zc2jZNuaaT46jUY',authDomain:'saraty-39a17.firebaseapp.com',projectId:'saraty-39a17',appId:'1:175322509775:web:f38c2e4479747e9e7da2ba',messagingSenderId:'175322509775'};
const BASE='https://www.gstatic.com/firebasejs/10.12.5/';
const AR=/^ar/i.test((localStorage.getItem('saraty.lang')||navigator.language||''));
const T=(a,e)=>AR?a:e;
document.documentElement.lang=AR?'ar':'en';document.documentElement.dir=AR?'rtl':'ltr';
const root=document.getElementById('root');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=n=>new Intl.NumberFormat(AR?'ar-EG':'en-GB').format(n);
let sdk=null,msg='',lp=null,busy=false,pend=false;
const G='<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.3 0 11.7-2.1 15.6-5.7l-7.6-5.9c-2.1 1.4-4.8 2.3-8 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
function login(){root.innerHTML=`<div class="box"><div class="brand"><span class="mark">S</span><h1>Saraty</h1><div>${T('لوحة الإدارة','Admin')}</div></div><div class="card"><p style="text-align:center;margin-top:0">${T('سجّل دخول بحساب المدير','Sign in with the admin Google account')}</p><button class="btn" id="g">${G}<span>${T('سجّل بجوجل','Sign in with Google')}</span></button>${msg?`<div class="alert" role="alert">${esc(msg)}</div>`:''}</div></div>`;
 document.getElementById('g').onclick=()=>{if(busy)return;msg='';const ready=!!sdk;busy=true;const b=document.getElementById('g');b.disabled=true;
  const fail=e=>{busy=false;const c=e&&e.code;if(c==='auth/cancelled-popup-request'&&pend){return}
   msg=(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request')?T('اتقفل نافذة جوجل. دوس تاني.','The Google window was closed. Tap Sign in again.'):T('تسجيل الدخول ما تمش: ','Sign-in failed: ')+String(c||e).slice(0,60);login()};
  const go=()=>{pend=true;sdk.au.signInWithPopup(sdk.auth,new sdk.au.GoogleAuthProvider()).then(()=>{pend=false;busy=false},async e=>{pend=false;const c=e&&e.code;
    if(c==='auth/popup-blocked'||c==='auth/operation-not-supported-in-this-environment'){if(!ready){busy=false;msg=T('المتصفح منع النافذة. دوس "سجّل بجوجل" تاني.','The browser blocked the window. Tap Sign in with Google once more.');login();return}
      try{await sdk.au.signInWithRedirect(sdk.auth,new sdk.au.GoogleAuthProvider())}catch(e2){fail(e2)}}else fail(e)})};
  if(sdk)go();else load().then(go,e=>{busy=false;msg=T('مقدرتش أحمّل خدمة جوجل.','Could not load the Google service.');login()})}}
function load(){return lp||(lp=load0().catch(e=>{lp=null;throw e}))}
async function load0(){if(sdk)return sdk;const [a,au,fs]=await Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-auth.js'),import(BASE+'firebase-firestore.js')]);
 const app=a.initializeApp(FB,'admin');const auth=au.getAuth(app);let db;try{db=fs.initializeFirestore(app,{experimentalAutoDetectLongPolling:true})}catch(e){db=fs.getFirestore(app)}
 sdk={a,au,fs,app,auth,db};au.onAuthStateChanged(auth,u=>{if(!u){if(!busy)login()}else if((u.email||'').toLowerCase()!==ADMIN||!u.emailVerified){msg=T('الحساب ده مش مصرح له.','This account is not allowed.');au.signOut(auth)}else dash(u)});try{au.getRedirectResult(auth).catch(e=>{msg=T('تسجيل الدخول ما تمش: ','Sign-in failed: ')+String((e&&e.code)||e).slice(0,60);login()})}catch(e){}return sdk}
function stats(d){let days=0,items=0;const o={days:0,items:0,w:0,cf:0,prof:0,last:''};try{const S=JSON.parse(d);const lg=S.log||{};for(const k in lg){const n=(lg[k]||[]).length;if(n){days++;items+=n;if(k>o.last)o.last=k}}o.days=days;o.items=items;o.w=(S.weights||[]).length;o.cf=(S.custom||[]).length;o.prof=S.profile?1:0}catch(e){}return o}
async function dash(u){root.innerHTML=`<div class="top"><b><span class="mark">S</span>Saraty ${T('الإدارة','admin')}</b><span><span class="muted" dir="ltr">${esc(u.email)}</span> <button class="btn sm" id="so">${T('خروج','Sign out')}</button></span></div><main><div id="c" class="muted">${T('بحمّل...','Loading...')}</div></main>`;
 document.getElementById('so').onclick=()=>sdk.au.signOut(sdk.auth);
 let snap;try{snap=await sdk.fs.getDocs(sdk.fs.collection(sdk.db,'users'))}catch(e){document.getElementById('c').innerHTML=`<div class="alert" role="alert">${T('مقدرتش أقرا البيانات: ','Could not read data: ')}${esc(String((e&&e.code)||e).slice(0,60))}<br><span class="muted">${T('اتأكد إن قواعد Firestore بتسمح للمدير.','Check that the Firestore rules allow the admin.')}</span></div>`;return}
 const rows=[];snap.forEach(x=>{const v=x.data()||{};const s=stats(v.d||'{}');rows.push({id:x.id,em:String(v.em||''),nm:String(v.nm||''),si:+v.si||0,u:+v.u||0,n:+v.n||0,...s})});rows.sort((a,b)=>b.u-a.u);
 const now=Date.now(),D=864e5,act=(n)=>rows.filter(r=>r.u&&now-r.u<n*D).length,withData=rows.filter(r=>r.items>0).length;
 const tot=rows.reduce((a,r)=>a+r.items,0),bytes=rows.reduce((a,r)=>a+r.n,0);
 const bins=[...Array(14)].map((_,i)=>rows.filter(r=>r.u&&Math.floor((now-r.u)/D)===13-i).length),mx=Math.max(1,...bins);
 const f=t=>t?new Date(t).toLocaleString(AR?'ar-EG':'en-GB'):'-';
 document.getElementById('c').outerHTML=`<div class="grid"><div class="stat"><h3>${nf(rows.length)}</h3><p>${T('حسابات','Accounts (synced)')}</p></div><div class="stat s2"><h3>${nf(act(1))} / ${nf(act(7))} / ${nf(act(30))}</h3><p>${T('نشطين: 24 ساعة / 7 أيام / 30 يوم','Active: 24 h / 7 d / 30 d')}</p></div><div class="stat s3"><h3>${nf(withData)}</h3><p>${T('عندهم أكل مسجل','With food logged')}</p></div><div class="stat s4"><h3>${nf(tot)}</h3><p>${T('إجمالي الوجبات المسجلة','Total logged entries')}</p></div></div>
 <h2>${T('آخر مزامنة (14 يوم)','Last sync per day (14 days)')}</h2><div class="bars" aria-hidden="true">${bins.map(n=>`<i style="height:${Math.round(n/mx*100)}%" title="${n}"></i>`).join('')}</div>
 <h2>${T('الحسابات','Accounts')}</h2><div class="scroll"><table><thead><tr><th>ID</th><th>${T('آخر مزامنة','Last sync')}</th><th>${T('أيام مسجلة','Days logged')}</th><th>${T('وجبات','Entries')}</th><th>${T('أوزان','Weights')}</th><th>${T('أكلات خاصة','Own foods')}</th><th>${T('الاسم','Name')}</th><th>${T('الإيميل','Email')}</th><th>${T('آخر دخول','Signed in')}</th><th>${T('الحجم','Size')}</th></tr></thead><tbody>${rows.map(r=>`<tr><td dir="ltr">…${esc(r.id.slice(-5))}</td><td>${f(r.u)}</td><td>${nf(r.days)}</td><td>${nf(r.items)}</td><td>${nf(r.w)}</td><td>${nf(r.cf)}</td><td>${esc(r.nm)||'-'}</td><td dir="ltr">${esc(r.em)||'-'}</td><td>${f(r.si)}</td><td>${nf(r.n)} B</td></tr>`).join('')||`<tr><td colspan="10" class="muted">${T('مفيش حسابات','No accounts yet')}</td></tr>`}</tbody></table></div>
 <p class="muted">${T('إجمالي حجم البيانات: ','Total stored: ')}${nf(bytes)} B. ${T('الأرقام مجمعة فقط: مفيش أسماء أكل ولا قيم صحية. الاسم والإيميل ووقت آخر دخول ظاهرين علشان تعرف مين سجّل.','Aggregates only: no food names or health values are shown. Name, email and last sign-in time are shown so you can see who signed in.')}</p>`}
login();load().catch(e=>{msg=T('مقدرتش أحمّل خدمة جوجل.','Could not load the Google service.');login()});
})();
