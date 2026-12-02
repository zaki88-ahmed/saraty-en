/* Native (Capacitor) closed-app reminders. Only active inside the Android app wrapper; on the website this file does nothing.
   Uses on-device LocalNotifications: no Firebase, no server. Repeating daily/weekly schedules, inexact (can drift a few minutes). */
(function(){
var C=window.Capacitor,P=C&&C.Plugins&&C.Plugins.LocalNotifications;
var native=false;try{native=!!(C&&P&&(C.isNativePlatform?C.isNativePlatform():(C.getPlatform&&C.getPlatform()!=='web')))}catch(e){}
window.NATIVE_ON=function(){return native};
if(!native)return;
window.NATIVE_PERM='prompt';
var AR=function(){return localStorage.getItem('saraty.lang')==='ar'};
function T(a,e){return AR()?a:e}
function perm(){return P.checkPermissions().then(function(r){var d=r&&r.display;window.NATIVE_PERM=d==='granted'?'granted':d==='denied'?'denied':'prompt';return window.NATIVE_PERM}).catch(function(){return window.NATIVE_PERM})}
perm();
/* Ask only when the user turns a reminder on. Explain first, then the system prompt. Resolves true/false. */
window.NATIVE_ASK=function(){
 return perm().then(function(p){
  if(p==='granted')return true;
  if(p==='denied'){alert(T('الإشعارات مقفولة للتطبيق. افتح إعدادات الموبايل > التطبيقات > سعراتي > الإشعارات واسمح بيها.','Notifications are blocked for the app. Open phone Settings > Apps > Saraty > Notifications and allow them.'));return false}
  if(!confirm(T('سعراتي هيبعتلك تذكير بالوجبات والمية في الوقت اللي تختاره، حتى والتطبيق مقفول. التذكيرات على موبايلك بس. نطلب الإذن؟','Saraty will remind you about meals and water at the times you pick, even when the app is closed. Reminders stay on your phone. Ask for permission now?')))return false;
  return P.requestPermissions().then(function(){return perm()}).then(function(q){if(q!=='granted')alert(T('الإذن اترفض. التذكيرات هتفضل مقفولة. تقدر تسمح بيها من إعدادات الموبايل.','Permission was declined, so reminders stay off. You can allow them in phone Settings.'));return q==='granted'})
 }).catch(function(){return false})};
var MSG={b:['وقت الفطار 🍳','سجّل فطارك في سعراتي','Breakfast time 🍳','Log your breakfast in Saraty'],l:['وقت الغدا ☀️','سجّل غداك في سعراتي','Lunch time ☀️','Log your lunch in Saraty'],d:['وقت العشا 🌙','سجّل عشاك في سعراتي','Dinner time 🌙','Log your dinner in Saraty'],w:['اشرب مية 💧','كوباية مية دلوقتي','Drink water 💧','Time for a glass of water'],g:['وزن الأسبوع ⚖️','اوزن نفسك وسجّل وزنك','Weekly weigh-in ⚖️','Weigh yourself and log it']};
var ID={b:1,l:2,d:3,g:4};
function tx(k){var m=MSG[k],a=AR();return{title:a?m[0]:m[2],body:a?m[1]:m[3]}}
function hm(t){var p=String(t||'0:0').split(':');return[+p[0]||0,+p[1]||0]}
function build(R){var out=[];
 ['b','l','d'].forEach(function(k){if(R[k]&&R[k].on){var h=hm(R[k].t),x=tx(k);out.push({id:ID[k],title:x.title,body:x.body,channelId:'saraty-rem',schedule:{on:{hour:h[0],minute:h[1]},allowWhileIdle:false}})}});
 if(R.w&&R.w.on){var ev=+R.w.every||2,x=tx('w');for(var h=9;h<=21;h+=ev)out.push({id:100+h,title:x.title,body:x.body,channelId:'saraty-rem',schedule:{on:{hour:h,minute:0},allowWhileIdle:false}})}
 if(R.g&&R.g.on){var g=hm(R.g.t),y=tx('g');out.push({id:ID.g,title:y.title,body:y.body,channelId:'saraty-rem',schedule:{on:{weekday:(+R.g.day||0)+1,hour:g[0],minute:g[1]},allowWhileIdle:false}})}
 return out}
var chain=Promise.resolve();
/* Called on app open and on every settings change: cancel old ones, then schedule from the current settings. */
window.NATIVE_SYNC=function(R){
 chain=chain.then(function(){return perm()}).then(function(p){
  return P.getPending().then(function(r){var l=(r&&r.notifications)||[];return l.length?P.cancel({notifications:l.map(function(n){return{id:n.id}})}):0}).then(function(){
   if(p!=='granted'||!R||!R.on)return;
   var l=build(R);if(!l.length)return;
   return P.createChannel&&P.createChannel({id:'saraty-rem',name:T('تذكيرات سعراتي','Saraty reminders'),importance:4,visibility:1}).catch(function(){}).then(function(){return P.schedule({notifications:l})})})
 }).catch(function(e){try{console.warn('native sched',e&&e.message)}catch(x){}});return chain};
window.NATIVE_TEST=function(){return window.NATIVE_ASK().then(function(ok){if(!ok)return;var x=tx('w');return P.schedule({notifications:[{id:9001,title:x.title,body:x.body,channelId:'saraty-rem',schedule:{at:new Date(Date.now()+5000),allowWhileIdle:false}}]}).then(function(){alert(T('هيجيلك إشعار بعد ٥ ثواني. اقفل التطبيق وجرّب.','A test notification comes in 5 seconds. Close the app to try it.'))})})};
/* Re-sync once when the app opens */
})();
/* Google sign-in inside the app: a WebView cannot do the Google popup, so sign in in the phone's browser and come back through saraty-en://auth */
(function(){var C=window.Capacitor,A=C&&C.Plugins&&C.Plugins.App;
 var PAGE='https://zaki88-ahmed.github.io/saraty-en/native-auth.html';
 var WCID='175322509775-97g4rb8feahjpas8ncupl449idnh5g0t.apps.googleusercontent.com';
 function viaBrowser(code){var l=localStorage.getItem('saraty.lang')==='ar'?'ar':'en';location.href=PAGE+'?hl='+l+'&t='+Date.now()+(code?'&err='+encodeURIComponent(code):'')}
 /* 1) native Google account sheet inside the app (no browser, no extra tap). 2) if that is not set up or fails, sign in through the browser page. On failure the short code in NATIVE_LAST_ERR is passed to the fallback page so it can be seen. */
 window.NATIVE_SIGNIN_OPEN=function(){var SL=C&&C.Plugins&&C.Plugins.SocialLogin;if(!SL){viaBrowser('N1 no-plugin');return}
  var t=new Promise(function(_,rej){setTimeout(function(){rej(new Error('N3 timeout'))},25000)});
  Promise.race([SL.initialize({google:{webClientId:WCID}}).catch(function(e){throw new Error('N2 init:'+String(e&&(e.message||e.code)||e).slice(0,50))}).then(function(){return SL.login({provider:'google',options:{scopes:['email','profile']}})}).catch(function(e){throw new Error(/^N2 /.test(e&&e.message||'')?e.message:'N5 login:'+String(e&&(e.message||e.code)||e).slice(0,50))}),t]).then(function(r){var x=r&&r.result;var it=x&&x.idToken;if(!it)throw new Error('N4 no-token');var at=x.accessToken&&x.accessToken.token;window.SIGNIN_CRED&&window.SIGNIN_CRED(it,at||null)}).catch(function(e){var c='N2 error';try{c=String(e&&(e.message||e.code)||e).slice(0,70)||c}catch(_){}try{window.NATIVE_LAST_ERR=c}catch(_){}viaBrowser(c)})};
 function handle(u){try{if(!u||u.indexOf('saraty-en://auth')!==0)return;var q=new URLSearchParams(u.split('?')[1]||'');var it=q.get('it'),at=q.get('at');if(!it&&!at){window.SIGNIN_FAIL&&window.SIGNIN_FAIL();return}window.SIGNIN_CRED&&window.SIGNIN_CRED(it,at)}catch(e){}}
 if(A){try{A.addListener('appUrlOpen',function(e){handle(e&&e.url)})}catch(e){}try{A.getLaunchUrl().then(function(r){handle(r&&r.url)}).catch(function(){})}catch(e){}}
})();
