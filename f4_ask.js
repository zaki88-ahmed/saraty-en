'use strict';
/* Saraty f4: "Ask AI" assistant. OFF by default. Uses the user's own Gemini key (the same one as the photo estimate). Only when he taps send, the question
   plus a short summary of his goal and recent log is sent to Google's Gemini API. Nothing goes to the developer. */
(function(){
function AS(){S.ask=Object.assign({on:false,ok:false},S.ask||{});return S.ask}
const B='https://generativelanguage.googleapis.com/v1beta/';
let msgs=[],busy=false;
function ctx(){const d=today(),tt=totals(d),goal=S.goal||0,mn={b:'b',l:'l',d:'d',s:'s'};
 const items=(S.log[d]||[]).map(x=>({meal:MEALS.find(m=>m[0]===x.m)?MEALS.find(m=>m[0]===x.m)[1]:x.m,food:(x.n||'').slice(0,60),qty:x.q,kcal:Math.round(x.k*x.q),p:Math.round(x.p*x.q),c:Math.round(x.cb*x.q),f:Math.round(x.f*x.q)}));
 const week=[...Array(7)].map((_,i)=>{const k=addDays(d,i-6);const t=totals(k);return{date:k,kcal:Math.round(t.k),items:(S.log[k]||[]).length}});
 const o={now:new Date().toLocaleString('en-GB'),calorie_goal:Math.round(goal),goal_type:(S.profile&&S.profile.goal)||null,diet_mode:(S.diet&&S.diet.mode)||'std',today:{eaten_kcal:Math.round(tt.k),protein_g:Math.round(tt.p),carbs_g:Math.round(tt.cb),fat_g:Math.round(tt.f),remaining_kcal:Math.round(goal-tt.k),water_cups:(S.water&&S.water[d])||0,items},last_7_days:week};
 if(window.stepsTest&&stepsTest.get(d))o.today.steps=stepsTest.get(d);return o}
let retryQ='';
async function ask(q){const key=localStorage.getItem(GK);if(!key)throw new Error('nokey');
 const sys='You are Saraty, a friendly nutrition-tracking assistant inside a calorie app used mostly by Egyptians and Arabs. Answer in the same language and dialect as the question (Egyptian Arabic or English), briefly (under 120 words). Use ONLY the JSON data about the user that is provided for facts about what they ate; if something is not in it, say you do not see it. For suggestions, prefer common Egyptian/Arab dishes and respect their remaining calories and diet mode. Give general nutrition information only, never medical advice. User data: '+JSON.stringify(ctx());
 const hist=msgs.slice(-5,-1).map(x=>({role:x.r==='u'?'user':'model',parts:[{text:x.t}]}));
 return await window.gemCall(key,{systemInstruction:{parts:[{text:sys}]},contents:hist.concat([{role:'user',parts:[{text:q}]}]),generationConfig:{temperature:.5,maxOutputTokens:350}},{fast:true,noThink:true,backoff:[700],reqMs:10000})}
const SUG=()=>[X('أكلت إيه النهارده؟','What did I eat today?'),X('أنهي عشا مناسب دلوقتي؟','What\'s a good dinner now?'),X('أنا ماشي إزاي الأسبوع ده؟','How am I doing this week?')];
function view(){const host=$('#sub')||$('#app'),a=AS(),key=!!localStorage.getItem(GK);
 if(!window.GKUID()){host.innerHTML=`<h1>🤖 ${X('اسأل AI','Ask AI')}</h1><p class="sub">${X('بيجاوب من سجلك وأهدافك','Answers from your own log and goals')}</p><div class="msg warn">${X('سجّل دخول الأول. الوصول المجاني بتاعك بيتربط بحسابك ومبيظهرش لحساب تاني على نفس الجهاز. من غيره مفيش إجابات. إجابات الذكاء الاصطناعي تقريبية ومش نصيحة طبية.','Sign in first. Your free AI access is tied to your account and is not visible to other accounts on this device. Without it there are no answers. AI answers are approximate and not medical advice.')}</div><button class="btn" id="asi">${X('سجّل بجوجل','Sign in with Google')}</button>`;const si=$('#asi');if(si)si.onclick=()=>{Promise.resolve(window.ACCT_LOGIN&&window.ACCT_LOGIN()).then(()=>view()).catch(()=>view())};return}
 let h=`<h1>🤖 ${X('اسأل AI','Ask AI')}</h1><p class="sub">${X('بيجاوب من سجلك وأهدافك','Answers from your own log and goals')}</p>${(!key||!a.on||!a.ok)?`<div class="msg warn">${X('مقفول لحد ما تفعّل الوصول المجاني للذكاء الاصطناعي وتوافق. من غيره مفيش إجابات. إجابات الذكاء الاصطناعي تقريبية ومش نصيحة طبية.','Off until you turn on free AI access and agree. Without it there are no answers. AI answers are approximate and not medical advice.')}</div>`:''}`;
 if(!a.on||!key||!a.ok){
  h+=`<div class="card"><b>${X('اختياري وبيشتغل بمفتاحك أنت','Optional, and it uses your own key')}</b><p class="small">${X('لما تدوس إرسال، سؤالك مع ملخص صغير من هدفك وأكلك (النهارده وآخر ٧ أيام) بيتبعت لـ Google Gemini باستخدام مفتاحك المجاني. مفيش حاجة بتروح للمطوّر. المفتاح بيتخزن على موبايلك بس ومربوط بحسابك.','When you tap send, your question plus a short summary of your goal and food log (today and the last 7 days) is sent to Google\'s Gemini API using your own free key. Nothing goes to the developer. The key stays on your device.')}</p>
  ${key?'':`${gkGuide()}<input id="ak" placeholder="${X('الصق الكود هنا','Paste your code here')}" autocomplete="off"><p class="small">${X('مفتاح مجاني من Google AI Studio، من غير بطاقة. (نفس مفتاح تقدير الصورة)','Free key from Google AI Studio, no card. (Same key as the photo estimate.)')}</p>`}
  <label class="chk" style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="ac" style="width:auto" ${a.ok?'checked':''}><span class="small">${X('فاهم إن بياناتي دي هتتبعت لـ Google لما أسأل.','I understand this data is sent to Google when I ask.')}</span></label>
  <button class="btn" id="aon">${X('شغّل','Turn on')}</button></div>`}
 else{
  h+=`<div id="ach" style="min-height:120px">${msgs.map(m=>`<div class="bub ${m.r}">${esc(m.t).replace(/\n/g,'<br>')}</div>`).join('')||`<div class="chips" style="flex-wrap:wrap">${SUG().map((s,i)=>`<button class="chip" data-as="${i}">${s}</button>`).join('')}</div>`}${busy?`<div class="bub m">${X('بفكّر…','Thinking…')}</div>`:''}</div>${(!busy&&retryQ)?`<button class="btn ghost sm" id="aretry" style="margin-top:8px">${X('إعادة المحاولة','Retry')}</button>`:''}
  <div class="row" style="gap:8px;margin-top:8px"><input id="aq" placeholder="${X('اسأل عن أكلك…','Ask about your food…')}" style="flex:1"><button class="icon" id="amic" aria-label="mic" ${(window.SpeechRecognition||window.webkitSpeechRecognition)?'':'hidden'}>🎤</button><button class="btn sm" id="asd" style="flex:none">${X('إرسال','Send')}</button></div>
  <div class="row"><button class="x small" id="aclr">${X('امسح المحادثة','Clear chat')}</button><button class="x small" id="aoff">${X('اقفل الميزة','Turn off')}</button></div>
  <p class="small">${X('إجابات تقريبية من ذكاء اصطناعي، ومش نصيحة طبية.','AI answers are approximate and not medical advice.')}</p><p class="small" dir="ltr" style="opacity:.6">${esc(window.BUILD||'')}</p>`}
 host.innerHTML=h;
 const re=()=>{save();view()};
 gkWire('ak',()=>setTimeout(re,500));const on=$('#aon');if(on)on.onclick=async()=>{const k=$('#ak');if(k&&k.value.trim()&&!localStorage.getItem(GK)){if(!(await gkSave(k.value,null,null)))return}if(!localStorage.getItem(GK)){toast(X('محتاج الكود الأول','A code is needed first'));return}if(!$('#ac').checked){toast(X('علّم على الموافقة الأول','Tick the box to continue'));return}a.on=true;a.ok=true;re()};
 const off=$('#aoff');if(off)off.onclick=()=>{a.on=false;a.ok=false;msgs=[];re()};
 const cl=$('#aclr');if(cl)cl.onclick=()=>{msgs=[];view()};
 const send=async q=>{q=(q||'').trim();if(!q||busy)return;msgs.push({r:'u',t:q});busy=true;view();
  retryQ='';const t0=Date.now();const tk=setInterval(()=>{const b=document.querySelector('#ach .bub.m:last-child');if(busy&&b)b.textContent=X('بفكّر… ','Thinking… ')+Math.round((Date.now()-t0)/1000)+X(' ث',' s')},1000);const ac=new AbortController();window.GEM_SIGNAL=ac.signal;let tm;
  try{const t=await Promise.race([ask(q),new Promise((_,rj)=>{tm=setTimeout(()=>{try{ac.abort()}catch(e){}const x=new Error('timeout');x.kind='timeout';x.detail='no answer in 30 s';rj(x)},30000)})]);clearTimeout(tm);msgs.push({r:'m',t})}catch(e){clearTimeout(tm);retryQ=q;const tech='\n['+String((e&&e.kind)||'error')+' · '+String((e&&e.detail)||(e&&e.message)||e).slice(0,160)+' · '+Math.round((Date.now()-t0)/1000)+'s'+(e&&e.tried?' · tries '+e.tried:'')+']';msgs.push({r:'m',t:X('معرفتش أجاوب: ','Could not answer: ')+(e.message==='nokey'?X('مفيش مفتاح','no key'):(navigator.onLine===false?X('مفيش إنترنت.','No internet.'):gerr(e)))+tech})}clearInterval(tk);window.GEM_SIGNAL=null;busy=false;view();const c=$('#ach');if(c)c.lastElementChild&&c.lastElementChild.scrollIntoView({block:'nearest'})};
 const rt=$('#aretry');if(rt)rt.onclick=()=>{const q=retryQ;if(msgs.length&&msgs[msgs.length-1].r==='m')msgs.pop();if(msgs.length&&msgs[msgs.length-1].r==='u'&&msgs[msgs.length-1].t===q)msgs.pop();send(q)};
 const sd=$('#asd');if(sd){sd.onclick=()=>send($('#aq').value);$('#aq').onkeydown=e=>{if(e.key==='Enter')send(e.target.value)}}
 document.querySelectorAll('[data-as]').forEach(b=>b.onclick=()=>send(SUG()[+b.dataset.as]));
 const mic=$('#amic');if(mic)mic.onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const r=new SR();r.lang=AR?'ar-EG':'en-US';r.interimResults=false;r.onresult=e=>{const t=e.results[0][0].transcript;$('#aq').value=t;send(t)};r.onerror=()=>toast(X('الميكروفون مش شغّال','Voice input did not work'));try{r.start();toast(X('اتكلم…','Listening…'))}catch(e){}}}
window.SUBV=window.SUBV||{};window.SUBV.ask=view;
window.HUBX=window.HUBX||[];window.HUBX.push(['ask','🤖',['اسأل AI','Ask AI'],['مساعد من سجلك (اختياري)','Assistant from your log (optional)']]);
window.askTest={ctx};
(window.INIT=window.INIT||[]).push(function(){const r=window.render;if(typeof r!=='function')return;
 window.render=function(){const out=r.apply(this,arguments);try{if(state.tab==='day'&&!document.getElementById('askai')){const dn=document.querySelector('#app .dn');if(dn){const b=document.createElement('button');b.id='askai';b.className='askai';b.type='button';b.innerHTML='<span aria-hidden="true">🤖</span><b>'+X('اسأل AI','Ask AI')+'</b><small>'+X('اسأل عن أكلك وأهدافك','Ask about your food and goals')+'</small>';b.onclick=()=>{state.tab='more';state.sub='ask';render()};dn.insertAdjacentElement('afterend',b)}}}catch(e){}return out};
 try{if(state.tab==='day')render()}catch(e){}});
})();
