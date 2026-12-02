/* Welcome screen: sign in with Google or continue as guest. Shown only when there is no session and no remembered guest choice. Works offline (guest). */
(function(){
var GK='saraty.guest',MK='saraty.sync',m={};
try{m=JSON.parse(localStorage.getItem(MK)||'{}')}catch(e){}
try{if(localStorage.getItem(GK)==='1'||m.uid||m.pend)return}catch(e){return}
var q='';try{q=new URLSearchParams(location.search).get('from')}catch(e){}
var l=null;try{l=localStorage.getItem('saraty.lang')}catch(e){}
var AR=(l||(q==='old'?'ar':((navigator.language||'en').toLowerCase().indexOf('ar')===0?'ar':'en')))==='ar';
var T=AR?{t:'سعراتي',s:'تابع أكلك ووزنك وسعراتك بأكل مصري وعربي.',g:'سجّل بجوجل',c:'كمّل كضيف',p:'بياناتك بتفضل على جهازك. تسجيل الدخول اختياري وبيزامن بياناتك بين أجهزتك بس. مفيش إعلانات ولا تتبّع.',pl:'سياسة الخصوصية',off:'محتاج إنترنت لتسجيل الدخول. تقدر تكمّل كضيف دلوقتي.',w:'بيفتح جوجل…'}
:{t:'Saraty',s:'Track food, weight and calories with Egyptian and Arab food.',g:'Sign in with Google',c:'Continue as guest',p:'Your data stays on your device. Signing in is optional and only syncs your data between your devices. No ads, no tracking.',pl:'Privacy policy',off:'Sign-in needs internet. You can continue as guest now.',w:'Opening Google…'};
var G='<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.3 0 11.7-2.1 15.6-5.7l-7.6-5.9c-2.1 1.4-4.8 2.3-8 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
var d=document.createElement('div');d.id='welcome';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','wl-t');d.dir=AR?'rtl':'ltr';d.lang=AR?'ar':'en';
d.innerHTML='<div class="wl-card"><div class="wl-logo" aria-hidden="true">🥗</div><h1 id="wl-t">'+T.t+'</h1><p class="wl-s">'+T.s+'</p><button class="btn gbtn" id="wl-g">'+G+'<span>'+T.g+'</span></button><button class="btn ghost" id="wl-c">'+T.c+'</button><p class="wl-e" id="wl-e" role="status"></p><p class="wl-p">'+T.p+' <a href="privacy.html" target="_blank" rel="noopener">'+T.pl+'</a></p></div>';
function put(){if(!document.body){return setTimeout(put,20)}document.body.appendChild(d);var b=document.getElementById('wl-c');if(b)b.focus()}
function hide(){if(d.parentNode)d.parentNode.removeChild(d);window.WELCOME_UPD=null;window.WELCOME_HIDE=null}
function guest(){try{localStorage.setItem(GK,'1')}catch(e){}hide()}
window.WELCOME_HIDE=hide;
window.WELCOME_UPD=function(err,busy){var e=document.getElementById('wl-e'),g=document.getElementById('wl-g');if(!e)return;e.textContent=busy?T.w:(err||'');if(g)g.disabled=!!busy};
put();setTimeout(function(){window.SIGNIN_PRELOAD&&window.SIGNIN_PRELOAD()},500);
document.addEventListener('keydown',function(ev){if(ev.key!=='Tab'||!document.getElementById('welcome'))return;var f=[].slice.call(d.querySelectorAll('button:not([disabled]),a[href]'));if(!f.length)return;var i=f.indexOf(document.activeElement);ev.preventDefault();i=ev.shiftKey?(i<=0?f.length-1:i-1):(i<0||i>=f.length-1?0:i+1);f[i].focus()},true);
document.addEventListener('click',function(ev){var t=ev.target&&ev.target.closest&&ev.target.closest('#wl-g,#wl-c');if(!t)return;if(t.id==='wl-c'){guest();return}
 var e=document.getElementById('wl-e');if(!navigator.onLine){e.textContent=T.off;return}
 if(window.ACCT_LOGIN)window.ACCT_LOGIN();else e.textContent=T.w},false);
})();
