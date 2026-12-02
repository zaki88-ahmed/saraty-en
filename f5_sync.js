/* Google sign-in + cross-device sync (Firebase Spark). Offline-first: the app never needs it. SDK loads only after the user taps sign in or when already signed in. The Gemini key (saraty.gk) is never read or synced. */
window.BUILD='v91 · 1.9.20';
(window.INIT=window.INIT||[]).push(function(){
const FB={apiKey:'AIzaSyA0ngwg2jbDDlxZYry4Zc2jZNuaaT46jUY',authDomain:'saraty-39a17.firebaseapp.com',projectId:'saraty-39a17',appId:'1:175322509775:web:f38c2e4479747e9e7da2ba',messagingSenderId:'175322509775'};
const V='10.12.5',BASE='https://www.gstatic.com/firebasejs/'+V+'/',MK='saraty.sync',MAXB=800000;
const rd=()=>{try{return JSON.parse(localStorage.getItem(MK)||'{}')}catch(e){return{}}};
const wr=m=>{try{localStorage.setItem(MK,JSON.stringify(m))}catch(e){}};
let M=rd(),sdk=null,user=null,busy=false,applying=false,timer=null,msg='',err='',ecode='',cst=null;
/* dirty tracking: any write to the app data key marks local as changed */
const _si=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){_si.call(this,k,v);if(this===localStorage&&k===KEY&&!applying&&M.uid){M.dirty=Date.now();_si.call(localStorage,MK,JSON.stringify(M));sched()}};
function sched(){clearTimeout(timer);timer=setTimeout(()=>{sync(false)},4000)}
let lp=null;
function load(){if(sdk)return Promise.resolve(sdk);if(!lp)lp=load0().catch(e=>{lp=null;throw e});return lp}
async function load0(){if(sdk)return sdk;const [a,au,fs]=await Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-auth.js'),import(BASE+'firebase-firestore.js')]);
 const app=a.initializeApp(FB);const auth=au.getAuth(app);let db;try{db=fs.initializeFirestore(app,{experimentalAutoDetectLongPolling:true})}catch(e){db=fs.getFirestore(app)}sdk={a,au,fs,app,auth,db};
 au.onAuthStateChanged(auth,u=>{user=u;if(u&&window.WELCOME_HIDE)window.WELCOME_HIDE();if(u){if(M.uid!==u.uid){M={uid:u.uid,email:u.email||''}}M.pend=0;wr(M);draw();sync(true);ident()}else{draw()}});if(M.pend){try{au.getRedirectResult(auth).then(r=>{if(!r&&!auth.currentUser){M.pend=0;wr(M);draw()}}).catch(e=>{M.pend=0;wr(M);err=X('تسجيل الدخول ما تمش: ','Sign-in failed: ')+String((e&&e.code)||e).slice(0,60);draw()})}catch(e){}}return sdk}
const ref=()=>sdk.fs.doc(sdk.db,'users',user.uid);
async function ident(){if(!user||!navigator.onLine||M.delp)return;const si=Date.parse(user.metadata&&user.metadata.lastSignInTime)||Date.now();const em=user.email||'',nm=String(user.displayName||'').slice(0,80);if(window.__idd===user.uid&&M.em===em&&M.nm===nm&&M.si===si)return;try{await TO(sdk.fs.setDoc(ref(),{em,nm,si},{merge:true}),20000);M.em=em;M.nm=nm;M.si=si;window.__idd=user.uid;wr(M)}catch(e){}}
function idf(){return user?{em:user.email||'',nm:String(user.displayName||'').slice(0,80),si:Date.parse(user.metadata&&user.metadata.lastSignInTime)||Date.now()}:{}}
const strip=()=>JSON.stringify(S);
const TO=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),ms))]);
async function sync(first){if(!user||busy||!navigator.onLine||M.delp)return;busy=true;err='';draw();let snapT=0;
 try{const snap=await TO(sdk.fs.getDoc(ref()),25000);const cloud=snap.exists()?snap.data():null;let cd=null;
  if(cloud&&typeof cloud.d==='string'){let cj;try{cj=JSON.parse(cloud.d)}catch(e){throw new Error(X('نسخة السحابة تالفة. ادخل من جهاز تاني أو امسح الحساب وابدأ تاني.','Cloud copy is damaged. Delete the account and sync again.'))}const p=parseBackup(JSON.stringify({app:'saraty',v:2,data:cj}));if(p.err)throw new Error(X('نسخة السحابة تالفة.','Cloud copy is damaged.'));cd=p}
  const cu=cloud?+cloud.u||0:0;cst=cd?{nd:Object.keys(cd.c.log||{}).length,u:cu,n:+cloud.n||0}:{none:1};const localDirty=M.dirty&&M.dirty>(M.synced||0),cloudNew=cu>(M.cloudU||0);let did='';
  applying=true;
  try{
   if(cd&&cloudNew){
    if(!localDirty&&M.synced){applyBackup(cd,'replace');did='pulled'}
    else{applyBackup(cd,'merge');did='merged';M.dirty=Date.now()}
   }
  }finally{applying=false}
  const hasLocal=Object.keys(S.log||{}).length||(S.weights||[]).length||S.goal||S.profile;
  if(!cd||M.dirty>(M.synced||0)||did==='merged'||(first&&!M.synced&&hasLocal)){
   snapT=Date.now();const body=strip();if(body.length>MAXB){throw new Error(X('البيانات كبرت عن حد المزامنة.','Your data is too large to sync.'))}
   const now=Date.now();await TO(sdk.fs.setDoc(ref(),{d:body,u:now,ver:1,n:body.length,...idf()},{merge:true}),25000);M.cloudU=now;did=did||'pushed'}
  else M.cloudU=cu||M.cloudU;
  ecode='';M.synced=snapT||Date.now();const late=snapT&&M.dirty>snapT;if(!late)M.dirty=0;M.last=Date.now();wr(M);if(late)sched();
  ident();if(did==='pulled'||did==='merged'){const y=scrollY;document.body.classList.add('noanim');render();scrollTo(0,y);setTimeout(()=>document.body.classList.remove('noanim'),600)}
  {const nd=cd?Object.keys(cd.c.log||{}).length:0;const info=cd?X(' النسخة السحابية: ',' Cloud copy: ')+nd+X(' يوم، ',' days, ')+((cd.c.custom||[]).length)+X(' أكلة من عندك',' own foods'):'';msg=(did==='pulled'?X('جبت بيانات من السحابة.','Loaded data from the cloud.'):did==='merged'?X('دمجت بياناتك مع السحابة.','Merged with the cloud copy.'):did==='pushed'?X('رفعت بياناتك للسحابة.','Uploaded your data to the cloud.'):X('محدّث.','Up to date.'))+info}
 }catch(e){ecode=String((e&&e.code)||(e&&e.message)||e).slice(0,40);err=(e&&e.code==='permission-denied')?X('مفيش صلاحية. سجّل خروج وادخل تاني.','Permission denied. Sign out and in again.'):(navigator.onLine?X('المزامنة فشلت: ','Sync failed: ')+String((e&&e.message)||e).slice(0,80):X('مفيش إنترنت. هتتزامن لما يرجع.','Offline. It will sync when you are back online.'))}
 busy=false;if(err&&navigator.onLine&&user){clearTimeout(timer);timer=setTimeout(()=>{sync(false)},60000)}draw()}
let lbusy=false;
document.addEventListener('pointerdown',e=>{try{if(!sdk&&e.target&&e.target.closest&&e.target.closest('#li,#wl-g,#pgi'))load().catch(()=>{})}catch(x){}},true);
window.SIGNIN_PRELOAD=()=>{if(navigator.onLine===false)return;load().catch(()=>{})};
window.SIGNIN_CRED=async function(it,at){try{await load();const cr=sdk.au.GoogleAuthProvider.credential(it||null,at||null);await sdk.au.signInWithCredential(sdk.auth,cr);lbusy=false;msg='';err=''}catch(e){lbusy=false;msg='';ecode=String((e&&e.code)||e).slice(0,40);err=X('تسجيل الدخول ما تمش: ','Sign-in failed: ')+ecode}try{draw()}catch(e){}};
window.SIGNIN_FAIL=function(){lbusy=false;msg='';err=X('تسجيل الدخول ما كملش. جرّب تاني أو كمّل كضيف.','Sign-in did not finish. Try again or continue as guest.');try{draw()}catch(e){}};
function login(){if(lbusy)return;err='';msg=X('بفتح جوجل...','Opening Google...');lbusy=true;const ready=!!sdk;const bt=document.getElementById('li');if(bt)bt.disabled=true;try{draw()}catch(e){}
 const tmo=setTimeout(()=>{if(lbusy)window.SIGNIN_FAIL()},90000);
 const done=()=>{clearTimeout(tmo);lbusy=false;msg='';draw()};
 try{if(window.NATIVE_ON&&window.NATIVE_ON()){window.NATIVE_SIGNIN_OPEN&&window.NATIVE_SIGNIN_OPEN();return}}catch(e){}
 const prov=()=>{const g=new sdk.au.GoogleAuthProvider();try{g.setCustomParameters({prompt:'select_account',hl:X('ar','en')})}catch(e){}return g};
 const bad=e=>{ecode=String((e&&e.code)||(e&&e.message)||e).slice(0,40);err=(e&&e.code)?X('تسجيل الدخول ما تمش: ','Sign-in failed: ')+String(e.code).slice(0,60):X('مقدرتش أحمّل تسجيل جوجل. اتأكد من الإنترنت وجرّب تاني.','Could not load Google sign-in. Check your internet and try again.');done()};
 const blocked=()=>{ecode='popup-blocked';err=X('المتصفح منع نافذة تسجيل الدخول. اسمح بالنوافذ المنبثقة للموقع ودوس "سجّل بجوجل" تاني، أو كمّل كضيف من غير حساب.','The browser blocked the sign-in window. Allow pop-ups for this site and tap Sign in with Google again, or continue as guest without an account.');done()};
 const pop=()=>{sdk.au.signInWithPopup(sdk.auth,prov()).then(done,e=>{const c=e&&e.code;
  if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request'){err=X('نافذة تسجيل الدخول اتقفلت. لو ظهرلك "missing initial state" يبقى المتصفح بيمنع التخزين: في Brave دوس على أيقونة الأسد واقفل الدروع للموقع ده، أو افتح سعراتي في Chrome. تقدر تكمّل كضيف.','The sign-in window closed. If it said "missing initial state", your browser blocks storage for sign-in: in Brave tap the lion icon and turn Shields off for this site, or open Saraty in Chrome. You can continue as guest.');done()}
  else if(c==='auth/popup-blocked'||c==='auth/operation-not-supported-in-this-environment'||c==='auth/web-storage-unsupported')blocked();
  else bad(e)})};
 if(sdk)pop();else load().then(pop,bad)}
async function logout(){try{await load();await sdk.au.signOut(sdk.auth)}catch(e){}user=null;M={};wr(M);try{localStorage.setItem('saraty.guest','1')}catch(e){}msg=X('سجّلت خروج. بياناتك لسه على الجهاز ده.','Signed out. Your data stays on this device.');draw()}
async function del(){if(!confirm(X('تمسح حسابك وكل بياناتك من السحابة؟ بياناتك على الجهاز دا هتفضل.','Delete your account and all your cloud data? Data on this device stays.')))return;
 if(!navigator.onLine){err=X('محتاج إنترنت علشان تمسح حسابك. جرّب لما النت يرجع.','You need internet to delete your account. Try again when you are online.');msg='';draw();return}
 err='';msg=X('بيتمسح…','Deleting…');draw();
 try{await load();if(!user)return;
  const gp=()=>new sdk.au.GoogleAuthProvider();
  const age=Date.now()-(Date.parse(user.metadata&&user.metadata.lastSignInTime)||0);
  if(age>240000){await sdk.au.reauthenticateWithPopup(user,gp())}
  clearTimeout(timer);M.delp=1;wr(M);
  await TO(sdk.fs.deleteDoc(ref()),20000);
  try{await sdk.au.deleteUser(sdk.auth.currentUser||user)}catch(e){if(e&&e.code==='auth/requires-recent-login'){await sdk.au.reauthenticateWithPopup(sdk.auth.currentUser||user,gp());await sdk.au.deleteUser(sdk.auth.currentUser)}else throw e}
  try{window.GKDEL&&GKDEL(M.uid)}catch(e){}user=null;M={};wr(M);try{localStorage.setItem('saraty.guest','1')}catch(e){}msg=X('اتمسح حسابك وبياناتك من السحابة.','Your account and cloud data were deleted.')}catch(e){msg='';const c=String((e&&e.code)||(e&&e.message)||e).slice(0,60);err=(M.delp?X('المسح ما كملش، وبياناتك لسه ممكن تكون على السحابة. دوس "امسح" تاني. ','Deletion did not finish. Tap Delete again. '):'')+X('السبب: ','Reason: ')+c}draw()}
async function syncNow(){msg='';err='';if(!navigator.onLine){err=X('مفيش إنترنت.','You are offline.');draw();return}
 msg=X('بزامن...','Syncing...');draw();
 try{await load();for(let i=0;i<40&&!user&&!sdk.auth.currentUser;i++)await new Promise(r=>setTimeout(r,150));if(!user&&sdk.auth.currentUser)user=sdk.auth.currentUser}catch(e){msg='';err=X('مقدرتش أحمّل خدمة جوجل. اتأكد من الإنترنت.','Could not load the Google service. Check your internet.');draw();return}
 if(!user){M={};wr(M);msg='';err=X('الجلسة خلصت على الجهاز ده. سجّل بجوجل تاني.','Your sign-in is not active on this device. Please sign in again.');draw();return}
 await sync(false)}
const GEN='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>';
function photo(){try{const u=user&&user.photoURL;if(!u)return'';const p=new URL(u);return(p.protocol==='https:'&&/\.googleusercontent\.com$/.test(p.hostname))?p.href:''}catch(e){return''}}
function draw(){try{if(!(user||M.uid))window.SIGNIN_PRELOAD&&window.SIGNIN_PRELOAD()}catch(e){}if(window.WELCOME_UPD)window.WELCOME_UPD(err,lbusy);const el=document.getElementById('acct');if(!el)return;const signed=!!(user||M.uid);
 el.classList.add('acct2');el.innerHTML=`<div class="ac-h">${signed?(photo()?`<img class="ac-logo ac-img" id="acimg" src="${esc(photo())}" alt="" width="44" height="44" referrerpolicy="no-referrer">`:`<span class="ac-logo">${esc(((user&&user.email)||M.email||'?').charAt(0).toUpperCase())}</span>`):`<span class="ac-logo ac-gen">${GEN}</span>`}<div><b>${X('الحساب والمزامنة','Account & sync')}</b><span class="ac-pill ${signed?'on':''}" aria-hidden="true"></span></div></div>`+(signed?`<p class="small">${user&&user.displayName?'<b class="ac-name">'+esc(String(user.displayName).slice(0,60))+'</b><br>':''}${X('داخل بـ ','Signed in as ')}<b dir="ltr">${esc((user&&user.email)||M.email||'')}</b>${M.last?'<br>'+X('آخر مزامنة: ','Last sync: ')+new Date(M.last).toLocaleString(AR?'ar-EG':'en-GB'):''}</p><p class="small" id="sst" role="status" style="margin:6px 0">${busy?X('بيتزامن…','Syncing…'):(err?X('المزامنة واقفة. هنحاول تاني لوحدنا.','Sync paused. Retrying automatically.'):((M.dirty&&M.dirty>(M.synced||0))?X('في انتظار المزامنة…','Waiting to sync…'):X('✓ متزامن','✓ Up to date')))}</p><div class="two"><button class="btn ghost sm" id="lo">${X('تسجيل خروج','Sign out')}</button></div><button class="btn red sm" id="da" style="margin-top:8px">${X('امسح حسابي وبياناتي من السحابة','Delete my account and cloud data')}</button>`
  :`<p class="small">${X('اختياري. سجّل بجوجل علشان بياناتك تتزامن بين موبايلاتك. التطبيق شغال من غير حساب.','Optional. Sign in with Google to sync your data across devices. The app works fine without an account.')}</p><button class="btn gbtn" id="li"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.3 0 11.7-2.1 15.6-5.7l-7.6-5.9c-2.1 1.4-4.8 2.3-8 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg><span>${X('سجّل بجوجل','Sign in with Google')}</span></button><button class="btn gst" id="lg">${X('كمّل كضيف من غير حساب','Continue as guest, no account')}</button>`)
  +`<p class="small">${X('بيتزامن: أكلك ووزنك وأهدافك وأكلاتك. اسمك وإيميلك في جوجل بيتخزنوا مع نسختك المتزامنة علشان صاحب التطبيق يعرف مين سجّل دخول. مفتاح Gemini مربوط بحسابك على الجهاز ده بس وعمره ما بيتزامن. محتاج إنترنت وقت المزامنة فقط. وانت داخل، "امسح كل حاجة" بيمسح النسخة المتزامنة كمان.','Synced: your log, weight, goals and own foods. Your Google name and email are stored with your synced record so the app owner can see who signed in. Your Gemini key is tied to your account on this device only and never syncs. Internet is needed only while syncing. While signed in, "Erase everything" also erases your synced copy.')}</p>`+`<p class="small" dir="ltr" style="opacity:.7;word-break:break-all">Build ${esc(window.BUILD||'')} · id …${esc(((user&&user.uid)||M.uid||'none').slice(-5))} · cloud: ${cst?(cst.none?'no copy':cst.nd+' days, '+cst.n+' B, '+new Date(cst.u).toLocaleTimeString('en-GB')):'not checked'} · error: ${esc(ecode||'none')}</p>`+(msg?`<div class="msg" role="status">${esc(msg)}</div>`:'')+(err?`<div class="msg bad" role="alert">${esc(err)}</div>`:'');
 const im=document.getElementById('acimg');if(im)im.addEventListener('error',()=>{const sp=document.createElement('span');sp.className='ac-logo';sp.textContent=((user&&user.email)||M.email||'?').charAt(0).toUpperCase();im.replaceWith(sp)});const b=(id,f)=>{const x=document.getElementById(id);if(x)x.onclick=f};b('li',login);b('lo',logout);b('da',del);b('lg',()=>{try{localStorage.setItem('saraty.guest','1')}catch(e){}err='';msg='';state.tab='day';render()})}
window.ACCT_BUSY=()=>lbusy;window.ACCT_DRAW=draw;window.ACCT_LOGIN=login;
/* resume session silently if one was used before on this device */
if((M.uid||M.pend)&&navigator.onLine){setTimeout(()=>{load().catch(()=>{})},1500)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&user)sync(false)});window.addEventListener('online',()=>{if(user)sync(false)});
});
