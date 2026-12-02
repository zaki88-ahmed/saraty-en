'use strict';
/* Saraty features part 2: add-food tools (1 photo, 2 voice, 3 barcode). */
function toolsRow(){return `<div class="tools"><button class="tool" id="t-vo"><span>🎤</span>${X('صوت','Voice')}</button><button class="tool" id="t-bc"><span><svg class="bci" viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M3 5h2v14H3zM7 5h1v14H7zM10 5h3v14h-3zM15 5h1v14h-1zM18 5h1.5v14H18zM21 5h1v14h-1z"/></svg></span>${X('باركود','Barcode')}</button></div>`}
function bindTools(){const a=$('#t-vo');if(!a)return;a.onclick=voiceSheet;$('#t-bc').onclick=barcodeSheet}
/* ---- shared matcher ---- */
function nums(){const m={};[['واحد',1],['واحده',1],['اتنين',2],['اثنين',2],['تنين',2],['تلاته',3],['تلات',3],['ثلاثه',3],['ثلاث',3],['سبعه',7],['سبع',7],['تمانيه',8],['تسعه',9],['عشره',10],['اربعه',4],['اربع',4],['خمسه',5],['خمس',5],['سته',6],['ست',6],['نص',.5],['نصف',.5],['ربع',.5],['one',1],['two',2],['three',3],['four',4],['five',5],['six',6],['seven',7],['eight',8],['nine',9],['ten',10],['half',.5]].forEach(([k,v])=>m[normAr(k)]=v);return m}
let _NW=null;const NUMWf=()=>_NW||(_NW=nums());
let _UN=null;const UNITSf=()=>_UN||(_UN=new Set(['كوبايه','كوب','كاسه','طبق','رغيف','ساندوتش','سندوتش','قطعه','حته','معلقه','علبه','حبه','وجبه','شويه','من','cup','cups','glass','glasses','plate','plates','slice','slices','piece','pieces','bowl','bowls','sandwich','sandwiches','of','some','a','an','the','serving','servings','فطرت','فطرنا','اتغديت','تغديت','اتعشيت','تعشيت','اكلت','كلت','شربت','اكلنا','وجبه','حبات','قطع','ارغفه','اكواب','اطباق','ملاعق','ملعقه','معلقه','ate','had','drank','i','just','for','my','spoon','spoons','can','bottle','loaf','loaves','need','needs','want','wants','wanna','like','love','get','got','give','please','add','eat','eating','took','take','محتاج','محتاجه','عايز','عاوز','عايزه','عاوزه','هات','ضيف','سجل','سجلت','بدي'].map(normAr)));
const DUAL={'كوبايتين':'','رغيفين':'','بيضتين':'بيض','طبقين':'','ساندوتشين':'','قطعتين':'','حبتين':'','كوبين':'','حتتين':'','كاستين':'','ملعقتين':'','معلقتين':'','ملعقتان':''};const PLUR={'بيضات':'بيض','بيضتان':'بيض'};
const SYN={'fish':82,'koftah':69,'kofta':69,'kofte':69,'fried fish':83,'سمك مقلي':83,'لبن':25,'عيش':15,'رز':51,'بيض':6,'بيضه':6,'شاي':130,'قهوه':134,'فول':1,'طعميه':4,'فراخ':73,'فرخه':73,'لحمه':72,'سمك':82,'عصير':136,'زبادي':23,'جبنه':11,'مكرونه':53,'شوربه':56,'سلطه':89,'بطاطس':98,'موز':147,'عدس':56,
 milk:25,bread:15,rice:51,egg:6,eggs:6,tea:130,coffee:134,ful:1,chicken:73,fish:82,juice:136,yogurt:23,cheese:11,pasta:53,soup:56,salad:89,potatoes:98,fries:98,banana:147,lentils:56,lentil:56,potatoe:98,frie:98,water:132};
function wordsOf(s){return normAr(s).split(/[\s\-\/()،,]+/).filter(Boolean)}
const stripAl=w=>/^[a-z]{4,}s$/.test(w)?w.slice(0,-1):(w.length>3&&w.startsWith('ال')?w.slice(2):w);
let _idx=null,_idxN=-1;
function foodIndex(){const L=ALL();if(_idx&&_idxN===L.length)return _idx;_idxN=L.length;_idx=L.map(f=>{const nm=normAr((f.n||'')+' '+(f.na||'')),al=normAr(f.a||'');return{f,nm,nw:wordsOf(nm).map(stripAl),aw:wordsOf(al).map(stripAl),ln:nm.length}});return _idx}
function matchFoods(q,n){const qw=wordsOf(q).map(stripAl).filter(Boolean);if(!qw.length)return[];const full=normAr(q);const rc=S.recent||[];
 const sc=foodIndex().map(e=>{let s=0;const inN=qw.filter(w=>e.nw.some(x=>x===w||(w.length>2&&x.startsWith(w)))).length,inA=qw.filter(w=>e.nw.concat(e.aw).some(x=>x===w||(w.length>2&&x.startsWith(w)))).length;
  if(e.nm===full)s=100;else if(inN===qw.length)s=70+(e.nw.length===qw.length?10:0);else if(inA===qw.length)s=50;else if(inA>0)s=15+25*inA/qw.length;
  if(s){if(rc.includes(e.f.id))s+=4;s-=e.ln/100}return[e.f,s]}).filter(x=>x[1]>10).sort((a,b)=>b[1]-a[1]);
 const out=sc.slice(0,n||4).map(x=>x[0]);const sid=SYN[qw.join(' ')]||SYN[qw[0]];if(sid&&(qw.length===1||SYN[qw.join(' ')])){const f=byId(sid);if(f){const i=out.findIndex(x=>x.id===sid);if(i>0)out.splice(i,1);if(i!==0)out.unshift(f)}}
 return out.slice(0,n||4)}
const WSTART=()=>{const all=new Set();foodIndex().forEach(e=>e.nw.concat(e.aw).forEach(w=>all.add(w)));const s=new Set();all.forEach(w=>{if(w.startsWith('و')&&!all.has(w.slice(1)))s.add(w)});return s};
function parseSpeech(text){const ws=WSTART();let t=normAr(text).replace(/[،,؛;+\n]/g,' | ').replace(/\s+/g,' ');const toks=[];
 let prev='';t.split(' ').forEach(w=>{if(!w)return;if(w===prev)return;prev=w;if(w==='|'||w==='و'||w==='and'||w==='plus'||w==='with'||w==='then'||w==='مع'||w==='وبعدين'||w==='بعد'){toks.push('|');return}
  if(AR&&/^و\d/.test(w)){toks.push('|');toks.push(w.slice(1));return}
  if(PLUR[w]){toks.push(PLUR[w]);return}
  if(AR&&w.length>=3&&w[0]==='و'&&!ws.has(w)&&!NUMWf()[w]&&!DUAL[w]){toks.push('|');toks.push(w.slice(1));return}toks.push(w)});
 const chunks=[[]];toks.forEach(w=>{if(w==='|')chunks.push([]);else chunks[chunks.length-1].push(w)});const res=[];
 chunks.forEach(c=>{if(!c.length)return;let q=1,got=false;const rest=[];c.forEach(w=>{if(/^\d+(\.\d+)?$/.test(w)&&!got){q=parseFloat(w);got=true}else if(w in DUAL){q=2;got=true;if(DUAL[w])rest.push(DUAL[w])}else if(NUMWf()[w]!==undefined&&!got&&c.length>1){q=NUMWf()[w];got=true}else if(UNITSf().has(w)){}else rest.push(w)});
  q=Math.min(20,Math.max(.5,Math.round(q*2)/2));const query=rest.join(' ');if(!query)return;res.push({raw:c.join(' '),q,m:matchFoods(query,4)})});return res}
/* ---- 2. voice ---- */
function voiceSheet(){const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,res=[],lang=AR?'ar-EG':'en-US';
 const eg=AR?'كشري وعدس وكوباية لبن':'koshari and a glass of milk and two boiled eggs';
 sheet(`${sHead('🎤 '+X('سجّل بصوتك','Log by voice'))}<p class="small">${X('قول اللي أكلته: ','Say what you ate: ')}<b>${eg}</b></p>
 ${!AR?`<div class="chips"><button class="chip ${lang==='en-US'?'on':''}" data-vl="en-US">English</button><button class="chip" data-vl="ar-EG">عربي (مصر)</button></div>`:''}
 <div class="row" style="gap:8px">${SRC?`<button class="btn" id="vm" style="width:auto;padding:13px 18px">🎤 ${X('اتكلم','Speak')}</button>`:''}<textarea id="vt" rows="2" placeholder="${X('أو اكتب هنا (أو استخدم ميكروفون الكيبورد)','Or type here (or use your keyboard mic)')}" style="flex:1;padding:10px;border-radius:12px;border:1px solid var(--b);font:inherit;background:var(--c);color:var(--t)"></textarea></div>
 ${SRC?'':`<div class="small" style="margin-top:6px">${X('المتصفح ده مش بيدعم التعرف على الصوت. اكتب أو استخدم ميكروفون الكيبورد.','This browser has no speech recognition. Type, or use your keyboard microphone.')}</div>`}
 <div class="small" id="vs" style="margin:6px 0"></div><button class="btn ghost" id="vp">${X('افهم','Understand')}</button><div id="vr"></div>`,sh=>{
  const ta=$('#vt'),vs=$('#vs');const parse=()=>{res=parseSpeech(ta.value);draw()};
  const draw=()=>{const box=$('#vr');if(!res.length){box.innerHTML='';return}box.innerHTML=res.map((r,i)=>r.m.length?`<div class="vrow"><input type="checkbox" class="vck" data-vc="${i}" checked><div class="n"><select data-vm="${i}">${r.m.map(f=>`<option value="${f.id}">${esc(dn(f))} (${nu(f.k)} ${X('سعرة','kcal')})</option>`).join('')}</select><small>"${esc(r.raw)}"</small></div><div class="k">${nu(Math.round(r.m[0].k*r.q))}</div><div class="stp"><button class="icon" data-vq="${i}|-">−</button><b>${fmt(r.q)}</b><button class="icon" data-vq="${i}|+">+</button></div></div>`:`<div class="vrow bad"><span>❓</span><div class="n">${X('ما فهمتش: ','Not found: ')}"${esc(r.raw)}"<small>${X('دوّر عليها من صفحة أضف','Search it from the Add page')}</small></div></div>`).join('')+
   `<div class="row" style="margin-top:10px"><span class="small">${X('هتتضاف في:','Add to:')}</span>${mealSel('vml')}</div><button class="btn" id="vok" style="margin-top:8px">${X('أضف المحدد','Add selected')}</button>`;
   box.querySelectorAll('[data-vq]').forEach(b=>b.onclick=()=>{const[i,s]=b.dataset.vq.split('|');const cs=keep();res[+i].q=Math.min(20,Math.max(.5,res[+i].q+(s==='+'?.5:-.5)));draw();Object.keys(cs).forEach(k=>{const c=document.querySelector(`[data-vc="${k}"]`);if(c)c.checked=cs[k]})});
   box.querySelectorAll('[data-vm]').forEach(s=>s.onchange=()=>{const i=+s.dataset.vm,r=res[i],f=byId(+s.value);r.m=[f,...r.m.filter(x=>x.id!==f.id)];const k=s.closest('.vrow').querySelector('.k');if(k)k.textContent=nu(Math.round(f.k*r.q))});
   const ok=$('#vok');if(ok)ok.onclick=()=>{const m=$('#vml').value;let n=0;box.querySelectorAll('[data-vc]').forEach(c=>{if(!c.checked)return;const r=res[+c.dataset.vc],sel=box.querySelector(`[data-vm="${c.dataset.vc}"]`),f=byId(+sel.value)||r.m[0];logFood({id:f.id,n:f.n,na:f.na,s:f.s,sa:f.sa,k:f.k,p:f.p,cb:f.cb,f:f.f,q:r.q},m);S.recent=[f.id,...S.recent.filter(x=>x!==f.id)].slice(0,12);n++});save();closeSheet();toast(X('اتضاف '+nu(n)+' صنف','Added '+n+' items'));state.tab='day';render()}};
  const keep=()=>{const cs={};document.querySelectorAll('[data-vc]').forEach(c=>cs[c.dataset.vc]=c.checked);return cs};
  $('#vp').onclick=parse;document.querySelectorAll('[data-vl]').forEach(b=>b.onclick=()=>{lang=b.dataset.vl;document.querySelectorAll('[data-vl]').forEach(x=>x.classList.toggle('on',x===b))});
  const vm=$('#vm');if(vm)vm.onclick=()=>{if(rec){rec.stop();return}try{rec=new SRC();rec.lang=lang;rec.interimResults=true;rec.continuous=false;
   rec.onstart=()=>{vm.textContent='⏹ '+X('بسمعك...','Listening...');vs.textContent=''};rec.onresult=e=>{let t='';for(const r of e.results)t+=r[0].transcript+' ';ta.value=t.trim()};
   rec.onerror=e=>{vs.textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?X('اسمح باستخدام الميكروفون من إعدادات المتصفح.','Allow microphone access in your browser settings.'):e.error==='network'?X('التعرف على الصوت محتاج إنترنت.','Speech recognition needs an internet connection.'):e.error==='no-speech'?X('ما سمعتش حاجة. جرّب تاني.','Did not hear anything. Try again.'):X('حصلت مشكلة في الميكروفون: ','Microphone problem: ')+e.error};
   rec.onend=()=>{rec=null;vm.textContent='🎤 '+X('اتكلم','Speak');if(ta.value.trim())parse()};rec.start()}catch(e){vs.textContent=String(e);rec=null}}})}
/* ---- 3. barcode ---- */
const BCK='saraty.bc';
const bcCache=()=>{try{return JSON.parse(localStorage.getItem(BCK)||'{}')}catch(e){return{}}};
async function offLookup(code){const c=bcCache();if(c[code])return{p:c[code],cached:true};
 const r=await fetch('https://world.openfoodfacts.org/api/v2/product/'+encodeURIComponent(code)+'.json?fields=product_name,product_name_ar,brands,nutriments,serving_size,serving_quantity,quantity',{headers:{Accept:'application/json'}});
 if(!r.ok&&r.status!==404)throw new Error('HTTP '+r.status);const j=await r.json();if(!j||j.status===0||!j.product)return{p:null};const n=j.product.nutriments||{};
 let k=n['energy-kcal_100g'];if(k==null&&n['energy_100g']!=null)k=n['energy_100g']/4.184;
 const p={code,name:(AR&&j.product.product_name_ar)||j.product.product_name||'',brand:(j.product.brands||'').split(',')[0],k:(k==null||!isFinite(+k)||+k<0||+k>1000)?null:+k,p:+n.proteins_100g||0,cb:+n.carbohydrates_100g||0,f:+n.fat_100g||0,sv:+j.product.serving_quantity||0,svt:j.product.serving_size||''};
 const cc=bcCache();cc[code]=p;const ks=Object.keys(cc);if(ks.length>60)delete cc[ks[0]];try{localStorage.setItem(BCK,JSON.stringify(cc))}catch(e){}return{p}}
function barcodeSheet(){let stream=null,stop=false,timer=null,stopEan=null;const hasBD='BarcodeDetector'in window;
 const cleanup=()=>{stop=true;clearTimeout(timer);if(stopEan){stopEan();stopEan=null}if(stream)stream.getTracks().forEach(t=>t.stop());stream=null};
 sheet(`${sHead('<svg class="bci" viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M3 5h2v14H3zM7 5h1v14H7zM10 5h3v14h-3zM15 5h1v14h-1zM18 5h1.5v14H18zM21 5h1v14h-1z"/></svg> '+X('باركود المنتج','Product barcode'))}<div id="bcv"></div><div class="row" style="gap:8px;margin-top:8px"><input id="bcn" inputmode="numeric" placeholder="${X('أو اكتب رقم الباركود','Or type the barcode number')}"><button class="btn sm" id="bcg">${X('دوّر','Look up')}</button></div>
 <div class="small" id="bcs" style="margin:8px 0">${X('محتاج إنترنت. القيم من قاعدة Open Food Facts المفتوحة وممكن تكون ناقصة أو قديمة.','Needs internet. Data from the open Open Food Facts database; it may be incomplete or out of date.')}</div><div id="bcr"></div>`,sh=>{
  const close=sh.querySelector('[data-close]');close.onclick=()=>{cleanup();closeSheet()};const st=$('#bcs');
  const go=async code=>{code=String(code).replace(/\D/g,'');if(code.length<6){st.textContent=X('الرقم قصير.','That number is too short.');return}cleanup();$('#bcv').innerHTML='';st.textContent=X('بدوّر...','Looking up...');
   try{const mine=S.custom.find(x=>x.bc===code);if(mine){st.textContent=X('ده أكلتك المحفوظة بالباركود ده.','This is your own saved food for this barcode.');$('#bcr').innerHTML=`<div class="card"><b>${esc(mine.n)}</b><div class="small">${esc(mine.s||'')} · ${code}</div><div class="small">${nu(mine.k)} ${X('سعرة','kcal')} · ${fmt(mine.p)}P · ${fmt(mine.cb)}C · ${fmt(mine.f)}F</div><div class="row"><span class="small">${X('هتتضاف في:','Add to:')}</span>${mealSel('bml')}</div><button class="btn" id="bok" style="margin-top:8px">${X('أضف','Add')}</button></div>`;$('#bok').onclick=()=>{logFood({n:mine.n,s:mine.s,k:mine.k,p:mine.p,cb:mine.cb,f:mine.f,q:1},$('#bml').value);closeSheet();toast(X('اتضاف','Added'));state.tab='day';render()};return}
   const{p,cached}=await offLookup(code);if(!p){st.innerHTML=X('المنتج ده مش موجود في القاعدة. اكتب قيمه من العبوة مرة واحدة واتحفظ بالباركود.','Not in the database. Enter its values from the package once and it is saved under this barcode.')+`<br><button class="btn sm" id="bcadd" style="margin-top:8px">${X('أضفه كأكلة من عندك','Add it as my own food')}</button>`;$('#bcadd').onclick=()=>{cleanup();closeSheet();customSheet({bc:code})};return}st.textContent=cached?X('من آخر مرة (من غير إنترنت).','From a previous lookup (works offline).'):'';show(p)}
   catch(e){st.textContent=navigator.onLine===false?X('مفيش إنترنت. الباركود محتاج نت (إلا منتج دوّرت عليه قبل كده).','You are offline. Barcode lookup needs internet (except products you looked up before).'):X('مقدرتش أوصل لقاعدة البيانات. جرّب تاني.','Could not reach the database. Try again.')}};
  const show=p=>{let g=p.sv||100;const box=$('#bcr');const draw=()=>{const f=g/100;
    box.innerHTML=`<div class="card"><b>${esc(p.name||p.code)}</b><div class="small">${esc(p.brand)} · ${p.code}</div>${p.k==null?`<div class="msg bad">${X('المنتج ده من غير سعرات مسجّلة في القاعدة.','This product has no calories in the database.')}</div><button class="btn sm" id="bcadd2">${X('أضفه كأكلة من عندك','Add it as my own food')}</button>`:`<div class="small">${X('لكل ١٠٠ جم: ','Per 100 g: ')}${nu(Math.round(p.k))} ${X('سعرة','kcal')} · ${fmt(p.p)}P · ${fmt(p.cb)}C · ${fmt(p.f)}F</div>
    <label class="f">${X('الكمية (جم)','Amount (g)')}</label><div class="row" style="gap:8px"><input id="bg" type="number" inputmode="decimal" value="${g}">${p.sv?`<button class="chip" id="bsv">${X('حصة','serving')} ${nu(p.sv)}</button>`:''}<button class="chip" id="b100">${nu(100)}</button></div>
    <div class="mm"><div><b>${nu(Math.round(p.k*f))}</b><span class="small">${X('سعرة','kcal')}</span></div><div><b>${fmt(p.p*f)}</b><span class="small">${X('بروتين','Protein')}</span></div><div><b>${fmt(p.cb*f)}</b><span class="small">${X('كارب','Carbs')}</span></div><div><b>${fmt(p.f*f)}</b><span class="small">${X('دهون','Fat')}</span></div></div>
    <div class="row"><span class="small">${X('هتتضاف في:','Add to:')}</span>${mealSel('bml')}</div><button class="btn" id="bok" style="margin-top:8px">${X('أضف','Add')}</button>`}</div>`;
    const a2=$('#bcadd2');if(a2)a2.onclick=()=>{closeSheet();customSheet({bc:p.code,n:p.name})};const bg=$('#bg');if(bg)bg.onchange=()=>{g=Math.max(1,+bg.value||100);draw()};const b1=$('#b100');if(b1)b1.onclick=()=>{g=100;draw()};const bs=$('#bsv');if(bs)bs.onclick=()=>{g=p.sv;draw()};
    const ok=$('#bok');if(ok)ok.onclick=()=>{logFood({n:(p.name||p.code)+(p.brand?' - '+p.brand:''),s:nu(g)+' '+X('جم','g'),k:Math.round(p.k*f),p:Math.round(p.p*f*10)/10,cb:Math.round(p.cb*f*10)/10,f:Math.round(p.f*f*10)/10,q:1},$('#bml').value);closeSheet();toast(X('اتضاف','Added'));state.tab='day';render()}};draw()};
  $('#bcg').onclick=()=>go($('#bcn').value);$('#bcn').onkeydown=e=>{if(e.key==='Enter')go(e.target.value)};
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&(hasBD||window.eanScanVideo)){const v=document.createElement('video');v.setAttribute('playsinline','');v.muted=true;v.className='cam';$('#bcv').appendChild(v);
   navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false}).then(s=>{if(stop){s.getTracks().forEach(t=>t.stop());return}stream=s;v.srcObject=s;v.play();if(!hasBD){stopEan=window.eanScanVideo(v,code=>{navigator.vibrate&&navigator.vibrate(60);$('#bcn').value=code;go(code)});return}const bd=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e','code_128']});
    const tick=async()=>{if(stop)return;try{const r=await bd.detect(v);if(r.length){navigator.vibrate&&navigator.vibrate(60);$('#bcn').value=r[0].rawValue;go(r[0].rawValue);return}}catch(e){}timer=setTimeout(tick,250)};tick()}).catch(()=>{$('#bcv').innerHTML=`<div class="msg warn">${X('مقدرتش أفتح الكاميرا. اسمح بالكاميرا أو اكتب الرقم.','Could not open the camera. Allow camera access or type the number.')}</div>`})}
  else $('#bcv').innerHTML=`<div class="msg warn">${hasBD?X('الكاميرا مش متاحة. اكتب الرقم.','Camera not available. Type the number.'):X('المتصفح ده مفيهوش قارئ باركود (شغّال على كروم أندرويد). اكتب الرقم اللي تحت الباركود.','This browser has no barcode reader (works in Chrome on Android). Type the number printed under the barcode.')}</div>`})}
/* ---- 1. photo ---- */
const GK='saraty.gk',GM='saraty.gm';
function shrink(file,max,q){return new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',q))};im.onerror=no;im.src=u})}
function gkGuide(){const step=(n,t)=>`<div class="gks"><span class="gkn">${n}</span><div>${t}</div></div>`;
 return `<div class="card gkg"><b style="font-size:17px">${X('هات مفتاحك المجاني','Get your free key')}</b>
<p class="small" style="margin:6px 0 10px">${X('الذكاء الاصطناعي محتاج مفتاح مجاني من جوجل. بياخد حوالي دقيقتين، وبتعمله مرة واحدة.','AI needs a free key from Google. It takes about 2 minutes and you only do it once.')}</p>
${step(1,X('دوس الزرار اللي تحت. هيفتح موقع Google AI Studio في المتصفح. سجّل دخول بحساب جوجل بتاعك.','Tap the button below. Google AI Studio opens in your browser. Sign in with your Google account.'))}
${step(2,X('دوس <b>Create API key</b> واختار أي مشروع (أو اعمل واحد جديد). بعدها دوس أيقونة النسخ جنب المفتاح.','Tap <b>Create API key</b> and pick any project (or make a new one). Then tap the copy icon next to your key.'))}
${step(3,X('ارجع للتطبيق ودوس <b>الصق المفتاح</b>. هنجرّبه بسؤال صغير ونحفظه على موبايلك.','Come back to this app and tap <b>Paste my key</b>. We test it with one tiny question and save it on this phone.'))}
<a class="btn" id="gkopen" style="display:block;text-align:center;box-sizing:border-box;margin-top:10px;text-decoration:none;font-size:17px;padding:15px 16px" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">${X('افتح جوجل وهات المفتاح','Open Google to get my key')}</a>
<button class="btn ghost" id="gkpaste" style="margin-top:8px">${X('الصق المفتاح','Paste my key')}</button>
<div id="gkst" class="small" role="status" style="margin-top:8px;font-weight:600"></div>
<p class="small" style="margin-top:10px"><b>${X('مجاني:','Free:')}</b> ${X('بيستخدم الخطة المجانية من جوجل، من غير بطاقة. ليها حدود يومية وممكن تبقى بطيئة أو مشغولة أحيانًا. وجوجل ممكن تستخدم اللي بتبعته لتحسين منتجاتها في الخطة المجانية.','It uses Google\'s free plan, no card needed. It has daily limits and can be slow or busy at times. On the free plan Google may use what you send to improve its products.')} <a href="https://ai.google.dev/gemini-api/docs/pricing" target="_blank" rel="noopener noreferrer">${X('شروط جوجل','Google\'s terms')}</a></p>
<p class="small"><b>${X('خصوصي:','Private:')}</b> ${X('المفتاح بيفضل على موبايلك بس. مبنشوفوش ومبيتزامنش، وبيتبعت لجوجل بس لما تسأل.','Your key stays on this phone only. We never see it and it never syncs. It is sent to Google only when you ask a question.')}</p></div>`}
const GKB='https://generativelanguage.googleapis.com/v1beta/';
async function gkCheck(key){
 if(navigator.onLine===false)return{ok:false,m:X('اتصل بالإنترنت عشان نتأكد من المفتاح.','Connect to the internet so we can check the key.')};
 try{const r=await fetch(GKB+'models',{headers:{'x-goog-api-key':key},signal:window.GEM_SIGNAL||undefined});
  if(r.ok||r.status===429)return{ok:true};
  if(r.status===400||r.status===401||r.status===403)return{ok:false,m:X('المفتاح ده مش مقبول. انسخه تاني من جوجل والصقه.','That key was not accepted. Copy it again from Google and paste it.')};
  return{ok:false,m:X('جوجل مشغولة دلوقتي. جرّب بعد شوية.','Google is busy right now. Try again shortly.')}}
 catch(e){return{ok:false,m:X('معرفتش أتواصل مع جوجل. اتأكد من الإنترنت وجرّب تاني.','Could not reach Google. Check your connection and try again.')}}}
function gkClean(v){return String(v||'').trim().replace(/^["'`]+|["'`]+$/g,'').replace(/\s+/g,'')}
async function gkSave(v,st,done){v=gkClean(v);const s=document.getElementById('gkst');const say=(m,bad)=>{if(s){s.textContent=m;s.style.color=bad?'var(--r)':''}};
 if(v.length<20||v.length>200){say(X('ده شكله مش مفتاح صح. انسخ المفتاح كله من جوجل.','That does not look like a full key. Copy the whole key from Google.'),1);return false}
 say(X('بتأكد من المفتاح…','Checking your key…'));const c=await gkCheck(v);
 if(!c.ok){say(c.m,1);return false}
 say(X('بجرّب المفتاح بسؤال صغير…','Testing your key with one tiny question…'));let note='';
 try{await Promise.race([window.gemCall(v,{contents:[{parts:[{text:'Reply with the single word OK'}]}],generationConfig:{maxOutputTokens:16,temperature:0}},{fast:true,noThink:true,backoff:[],reqMs:12000}),new Promise((_,rj)=>setTimeout(()=>rj(gErr('timeout','test took over 15 s')),15000))])}
 catch(e){if(e&&e.kind==='key'){say(X('جوجل رفضت المفتاح ده. انسخه تاني من AI Studio والصقه. ','Google did not accept this key. Copy it again from AI Studio and paste it. ')+(e.detail?'['+String(e.detail).slice(0,80)+']':''),1);return false}
  note=e&&e.kind==='quota'?X(' (وصلت للحد المجاني دلوقتي، جرّب بعد شوية.)',' (The free limit is reached right now. Try again later.)'):X(' (جوجل بطيئة دلوقتي، جرّب بعد شوية.)',' (Google is slow right now. Try again shortly.)')}
 localStorage.setItem(GK,v);localStorage.removeItem(GM);localStorage.removeItem(GML);say(X('تمام، المفتاح شغّال ومتحفوظ على موبايلك.','Done. Your key works and is saved on this phone.')+note);try{toast(X('المفتاح اتحفظ','Key saved'))}catch(e){}if(done)done();return true}
function gkWire(inputId,done){const p=document.getElementById('gkpaste');if(!p)return;
 p.onclick=async()=>{const s=document.getElementById('gkst');let t='';
  try{t=await navigator.clipboard.readText()}catch(e){if(s){s.style.color='';s.textContent=X('مقدرتش أقرا الكليبورد. اضغط مطوّل في الخانة تحت والصق المفتاح.','Could not read the clipboard. Press and hold the box below and paste the key.')}const i=document.getElementById(inputId);if(i)i.focus();return}
  if(!gkClean(t)){if(s){s.style.color='';s.textContent=X('الكليبورد فاضي. انسخ المفتاح من جوجل الأول.','The clipboard is empty. Copy the key from Google first.')}return}
  const i=document.getElementById(inputId);if(i)i.value=gkClean(t);gkSave(t,null,done)}}
window.gkSave=gkSave;window.gkWire=gkWire;
function gerr(e){const m=String((e&&e.message)||e||'');
 if(e&&e.kind){const d=e.detail?' ['+e.detail.slice(0,90)+']':'';
  if(e.kind==='timeout')return X('جوجل ما ردّتش في الوقت. جرّب تاني.','Google did not answer in time. Try again.')+d;
  if(e.kind==='key')return X('جوجل مرفضتش الكود. انسخه تاني من AI Studio والصقه.','Google did not accept your code. Copy it again from AI Studio and paste it.')+d;
  if(e.kind==='quota')return X('وصلت للحد المجاني من جوجل (يومي أو في الدقيقة). جرّب بعد شوية أو بكرة.','You reached Google\'s free limit (daily or per minute). Try in a little while or tomorrow.')+d;
  if(e.kind==='busy')return X('سيرفرات جوجل مزدحمة دلوقتي. جرّبنا '+(e.tried||1)+' محاولة. جرّب تاني بعد دقيقة.','Google\'s AI servers are overloaded right now. We tried '+(e.tried||1)+' times. Try again in a minute.')+d;
  if(e.kind==='net')return X('مفيش اتصال بجوجل. اتأكد من الإنترنت.','Could not reach Google. Check your connection.')+d;
  return X('جوجل رجّعت رد مش مفهوم. جرّب تاني.','Google sent a reply the app could not use. Try again.')+d}
 if(navigator.onLine===false||/failed to fetch|networkerror|load failed|network request/i.test(m))return X('مفيش اتصال بالإنترنت أو جوجل مش متاح دلوقتي.','No connection, or Google is not reachable right now.');
 if(/api key|api_key|permission|unauthor|forbidden|invalid/i.test(m))return X('مفتاح Gemini مش مقبول. اتأكد إنك لصقته صح.','Gemini did not accept the key. Check that you pasted it correctly.');
 if(/quota|exhaust|rate|limit|429/i.test(m))return X('وصلت للحد المجاني لمفتاحك. جرّب بعد شوية.','Your free key limit was reached. Try again in a while.');
 if(/overload|unavailable|high demand|try again|50\d|internal|bad gateway|timeout/i.test(m))return X('خدمة Gemini مشغولة دلوقتي. جرّب تاني بعد شوية.','Gemini is busy right now. Try again shortly.');
 if(/json|unexpected|syntax|empty|no model/i.test(m))return X('جاوبت بحاجة مش مفهومة. جرّب تاني.','Gemini sent an answer the app could not read. Try again.');
 return X('حصلت مشكلة. جرّب تاني.','Something went wrong. Try again.')}
window.GEM_FT=window.GEM_FT||function(url,opt,ms){const ac=new AbortController();const ext=window.GEM_SIGNAL;let to=false;const tm=setTimeout(()=>{to=true;try{ac.abort()}catch(e){}},ms);if(ext){if(ext.aborted)ac.abort();else ext.addEventListener('abort',()=>{try{ac.abort()}catch(e){}})}
 return fetch(url,Object.assign({},opt,{signal:ac.signal})).then(r=>{clearTimeout(tm);return r},e=>{clearTimeout(tm);if(to){const x=new Error('timeout');x.gemTimeout=true;throw x}throw e})};
const GML='saraty.gml';
function gErr(kind,det,msg){const e=new Error(msg||kind);e.kind=kind;e.detail=det||'';return e}
async function gModels(key,force){let c=null;try{c=JSON.parse(localStorage.getItem(GML)||'null')}catch(e){}
 if(!force&&c&&c.l&&c.l.length&&Date.now()-c.t<864e5)return c.l;
 let r;try{r=await window.GEM_FT(GKB+'models',{headers:{'x-goog-api-key':key}},10000)}catch(e){if(e&&e.gemTimeout)throw gErr('timeout','model list: no answer in 10 s');throw gErr('net','','model list: '+String(e&&e.message||e))}
 const j=await r.json().catch(()=>({}));
 if(!r.ok)throw gErr(r.status===400||r.status===401||r.status===403?'key':r.status===429?'quota':'busy','HTTP '+r.status+((j.error&&j.error.message)?': '+String(j.error.message).slice(0,100):''));
 const ok=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>String(m.name).replace(/^models\//,'')).filter(n=>/^gemini-[\d.]+-flash(-lite)?$/.test(n));
 const ver=n=>parseFloat(n.match(/gemini-([\d.]+)/)[1]),fl=ok.filter(n=>!/lite$/.test(n)).sort((a,b)=>ver(b)-ver(a)),lt=ok.filter(n=>/lite$/.test(n)).sort((a,b)=>ver(b)-ver(a));
 const l=[...fl.slice(0,2),...lt.slice(0,2)];if(!l.length)throw gErr('other','no model');
 localStorage.setItem(GML,JSON.stringify({t:Date.now(),l}));return l}
window.GEM_BACKOFF=window.GEM_BACKOFF||[1200,2500];
async function gemCall(key,body,opt){opt=opt||{};
 let list=await gModels(key),last=null,tried=0;
 if(opt.fast){const lite=list.filter(n=>/lite$/.test(n)),full=list.filter(n=>!/lite$/.test(n));list=[...lite,...full]}
 try{const g=localStorage.getItem('saraty.gmok');if(g&&list.includes(g))list=[g,...list.filter(n=>n!==g)]}catch(e){}
 const bo=opt.backoff||window.GEM_BACKOFF;
 for(const m of list){
  for(let a=0;a<=bo.length;a++){
   tried++;let r;let bd=body;if(opt.noThink&&/gemini-2\.5/.test(m))bd=Object.assign({},body,{generationConfig:Object.assign({},body.generationConfig,{thinkingConfig:{thinkingBudget:0}})});try{r=await window.GEM_FT(GKB+'models/'+m+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify(bd)},opt.reqMs||13000)}catch(e){if(window.GEM_SIGNAL&&window.GEM_SIGNAL.aborted)throw e;if(e&&e.gemTimeout){last=gErr('timeout','no answer in 13 s from '+m);break}last=gErr('net','',m+': '+String(e&&e.message||e));break}
   const j=await r.json().catch(()=>({}));
   if(r.ok){const t=j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts&&j.candidates[0].content.parts.map(p=>p.text||'').join('');if(t){try{localStorage.setItem('saraty.gmok',m)}catch(e){}return t}last=gErr('other','empty answer from '+m);break}
   const det='HTTP '+r.status+' ('+m+')'+((j.error&&j.error.message)?': '+String(j.error.message).slice(0,100):'');
   if(r.status===400||r.status===401||r.status===403){if(/api key|api_key|key not valid|permission|unauth/i.test(det)||r.status!==400)throw gErr('key',det);last=gErr('other',det);break}
   if(r.status===404){try{localStorage.removeItem(GML)}catch(e){}last=gErr('other',det);break}
   if(r.status===429){last=gErr('quota',det);break}
   last=gErr('busy',det);if(a<bo.length)await new Promise(ok=>setTimeout(ok,bo[a]))}
 }
 if(last){last.tried=tried;throw last}throw gErr('other','no result')}
window.gemCall=gemCall;
async function geminiEstimate(dataUrl){const key=localStorage.getItem(GK);if(!key)throw new Error('nokey');
 const prompt='You are a nutritionist for Egyptian and Arab food. Look at the photo and list each distinct food or dish visible with a realistic estimate for the portion shown. Reply with JSON only: {"items":[{"name_ar":"Egyptian Arabic name","name_en":"English name","grams":number,"kcal":number,"protein":number,"carbs":number,"fat":number}]}. If there is no food, return {"items":[]}.';
 const t=await gemCall(key,{contents:[{parts:[{text:prompt},{inline_data:{mime_type:'image/jpeg',data:dataUrl.split(',')[1]}}]}],generationConfig:{responseMimeType:'application/json',temperature:.2}});
 let o;try{o=JSON.parse(String(t).replace(/^```json|```$/g,'').trim())}catch(e){throw gErr('other','unreadable answer')}
 return(o.items||[]).filter(i=>i&&isFinite(i.kcal)).slice(0,8)}
function photoSheet(){let big=null,thumb=null,q=1,pick=null;
 const base=()=>{const m=state.meal;const rc=(S.recent||[]).map(byId).filter(Boolean);const fv=(S.fav||[]).map(byId).filter(Boolean);const l=[...new Map([...rc,...fv].map(f=>[f.id,f])).values()];if(l.length<6)[29,1,4,15,73,51,6,23,147,130].forEach(i=>{const f=byId(i);if(f&&!l.includes(f))l.push(f)});return l.slice(0,10)};
 sheet(`${sHead('📷 '+X('صوّر أكلك','Photo of your meal'))}<input type="file" id="pf" accept="image/*" capture="environment" hidden><button class="btn" id="pb">${X('افتح الكاميرا / اختار صورة','Open camera / choose photo')}</button><div id="pvw"></div>`,sh=>{
  const draw=()=>{const key=!!localStorage.getItem(GK);$("#pvw").innerHTML=`<img class="ph" src="${big}" alt="">
   <div class="card"><b>${X('إيه الأكلة؟','What is it?')}</b><div class="small">${key?X('دوس "قدّر من الصورة" فوق، أو اختار الأكلة بنفسك من هنا. الصورة بتتحفظ مع الأكلة.','Tap "Estimate from photo" above, or pick the dish yourself here. The photo is saved with the entry.'):X('من غير الوصول المجاني التطبيق مش بيتعرف على الأكلة من الصورة. اختارها من هنا، والصورة بتتحفظ مع الأكلة.','Without free AI access the app cannot identify the dish from a photo. Pick it here; the photo is saved with the entry.')}</div>
   <input id="pss" type="search" placeholder="${X('دوّر على الأكلة...','Search the dish...')}" style="margin-top:8px"><div id="pll" style="max-height:170px;overflow:auto"></div>
   ${pick?`<div class="msg"><b>${esc(dn(pick))}</b> · ${esc(ds(pick))}</div><div class="chips">${[[.5,X('صغير ×٠٫٥','Small ×0.5')],[1,X('عادي ×١','Normal ×1')],[1.5,X('كبير ×١٫٥','Large ×1.5')],[2,X('كبير جدًا ×٢','Huge ×2')]].map(a=>`<button class="chip ${q===a[0]?'on':''}" data-pq="${a[0]}">${a[1]}</button>`).join('')}</div><div class="mm"><div><b>${nu(Math.round(pick.k*q))}</b><span class="small">${X('سعرة','kcal')}</span></div><div><b>${fmt(pick.p*q)}</b><span class="small">${X('بروتين','Protein')}</span></div><div><b>${fmt(pick.cb*q)}</b><span class="small">${X('كارب','Carbs')}</span></div><div><b>${fmt(pick.f*q)}</b><span class="small">${X('دهون','Fat')}</span></div></div><div class="row"><span class="small">${X('هتتضاف في:','Add to:')}</span>${mealSel('pml')}</div><button class="btn" id="pok" style="margin-top:8px">${X('أضف','Add')}</button>`:''}</div>
   <div class="card"><b>🤖 ${X('تقدير بالذكاء الاصطناعي (اختياري)','AI estimate (optional)')}</b>${key?`<button class="btn ghost" id="pai" style="margin-top:8px">${X('قدّر من الصورة','Estimate from photo')}</button><div id="par"></div>`:`${window.GKUID()?'':`<p class="small"><b>${X('سجّل دخول الأول: الوصول للذكاء الاصطناعي بيتربط بحسابك.','Sign in first: your AI access is tied to your account.')}</b></p><button class="btn ghost" id="pgi">${X('سجّل بجوجل','Sign in with Google')}</button>`}<p class="small">${X('الصورة بتتبعت لجوجل لما تدوس تقدّر بس، والتقدير تقريبي. الكود بيتخزن على موبايلك بس ومش بيدخل في النسخة الاحتياطية.','The photo is sent to Google only when you tap estimate, and the estimate is approximate. The code stays on this device and is not in backups.')}</p>${window.GKUID()?`${gkGuide()}<input id="pk" placeholder="${X('الصق الكود هنا','Paste your code here')}" autocomplete="off"><button class="btn ghost" id="pks" style="margin-top:8px">${X('احفظ الكود','Save code')}</button>`:''}`}<p class="small" dir="ltr" style="opacity:.6">${esc(window.BUILD||'')}</p></div>`;
   if(key){const cs=[...$("#pvw").children].filter(x=>x.classList.contains('card'));const ai=cs[cs.length-1],pk=cs[0];if(ai&&pk&&ai!==pk)pk.parentNode.insertBefore(ai,pk)}
   const lst=(items)=>{$('#pll').innerHTML=items.map(f=>`<button class="res" data-pp="${f.id}"><div class="n">${esc(dn(f))}<small>${esc(ds(f))}</small></div><b>${nu(f.k)}</b></button>`).join('');$('#pll').querySelectorAll('[data-pp]').forEach(b=>b.onclick=()=>{pick=byId(+b.dataset.pp);q=1;draw()})};
   lst(base());$('#pss').oninput=e=>{const v=e.target.value.trim();lst(v?matchFoods(v,12):base())};
   document.querySelectorAll('[data-pq]').forEach(b=>b.onclick=()=>{q=+b.dataset.pq;draw()});
   const ok=$('#pok');if(ok)ok.onclick=()=>{logFood({id:pick.id,n:pick.n,na:pick.na,s:pick.s,sa:pick.sa,k:pick.k,p:pick.p,cb:pick.cb,f:pick.f,q,ph:thumb},$('#pml').value);S.recent=[pick.id,...S.recent.filter(x=>x!==pick.id)].slice(0,12);save();closeSheet();toast(X('اتضاف','Added'));state.tab='day';render()};
   const pgi=$('#pgi');if(pgi)pgi.onclick=()=>{Promise.resolve(window.ACCT_LOGIN&&window.ACCT_LOGIN()).then(()=>draw()).catch(()=>draw())};
   gkWire('pk',()=>setTimeout(draw,400));const pks=$('#pks');if(pks)pks.onclick=async()=>{const ok=await gkSave($('#pk').value,null,()=>setTimeout(draw,400));if(!ok&&!$('#gkst').textContent)alert(X('المفتاح غلط','That does not look like a key'))};
   const pkr=$('#pkr');if(pkr)pkr.onclick=()=>{localStorage.removeItem(GK);localStorage.removeItem(GM);localStorage.removeItem(GML);draw()};
   const pai=$('#pai');if(pai)pai.onclick=async()=>{const box=$('#par');box.innerHTML=`<div class="small">${X('بقدّر...','Estimating...')}</div>`;pai.disabled=true;
    const ac=new AbortController();window.GEM_SIGNAL=ac.signal;let tm;
    const retry=()=>{const r=$('#prt');if(r)r.onclick=()=>pai.onclick()};
    try{const it=await Promise.race([geminiEstimate(big),new Promise((_,rj)=>{tm=setTimeout(()=>{try{ac.abort()}catch(e){}rj(gErr('timeout','',''))},30000)})]);clearTimeout(tm);pai.disabled=false;window.GEM_SIGNAL=null;if(!it.length){box.innerHTML=`<div class="msg warn">${X('ما لقيتش أكل في الصورة.','No food found in the photo.')}</div>`;return}
     box.innerHTML=it.map((i,n)=>`<div class="vrow"><input type="checkbox" data-ac="${n}" checked style="width:auto;flex:none"><div class="n">${esc(X(i.name_ar||i.name_en,i.name_en||i.name_ar))}<small>~${nu(Math.round(i.grams||0))} ${X('جم','g')} · ${nu(Math.round(i.kcal))} ${X('سعرة','kcal')} · ${fmt(+i.protein||0)}P ${fmt(+i.carbs||0)}C ${fmt(+i.fat||0)}F</small></div></div>`).join('')+`<div class="small">${X('تقدير الذكاء الاصطناعي، ممكن يغلط. عدّل بعد الإضافة لو عارف.','AI estimate, may be wrong.')}</div><button class="btn" id="aok" style="margin-top:8px">${X('أضف المحدد','Add selected')}</button>`;
     $('#aok').onclick=()=>{box.querySelectorAll('[data-ac]').forEach(c=>{if(!c.checked)return;const i=it[+c.dataset.ac];logFood({n:(i.name_ar||i.name_en)+(AR?' (تقدير ذكاء اصطناعي)':''),na:i.name_ar,s:Math.round(i.grams||0)+' g',k:Math.round(i.kcal),p:Math.round((+i.protein||0)*10)/10,cb:Math.round((+i.carbs||0)*10)/10,f:Math.round((+i.fat||0)*10)/10,q:1,ph:thumb},state.meal)});closeSheet();toast(X('اتضاف','Added'));state.tab='day';render()}}
    catch(e){clearTimeout(tm);pai.disabled=false;window.GEM_SIGNAL=null;box.innerHTML=`<div class="msg bad">${navigator.onLine===false?X('محتاج إنترنت.','Needs internet.'):(e&&e.kind==='timeout'?X('التقدير أخد وقت طويل (٣٠ ثانية). جرّب تاني.','The estimate took too long (30 s). Try again.'):X('فشل التقدير: ','Estimate failed: ')+esc(gerr(e)))}</div><button class="btn ghost" id="prt" style="margin-top:8px">${X('إعادة المحاولة','Retry')}</button>`;retry()}}};
  $('#pb').onclick=()=>$('#pf').click();$('#pf').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{big=await shrink(f,768,.75);thumb=await shrink(f,96,.55);$('#pb').textContent=X('صورة تانية','Another photo');draw()}catch(er){alert(X('الصورة دي مش شغّالة','Could not read that image'))}}})}
/* Tap the Goal number on Today: small editor. The goal is a saved value; it never recomputes by itself. "Back to suggested" applies the Mifflin suggestion once. */
window.GOAL_EDIT=function(){
 const sug=(typeof suggest==='function'&&S.profile)?suggest(S.profile):null;
 sheet(`<div class="card"><b>🎯 ${X('هدف السعرات اليومي','Daily calorie goal')}</b>
 <p class="small">${X('الهدف بيتخزن زي ما بتظبطه ومش بيتحسب لوحده، حتى لو وزنك اتغيّر.','The goal stays as you set it and does not recompute by itself, even if your weight changes.')}</p>
 <label class="f" for="gedk">${X('سعرة في اليوم','kcal per day')}</label><input id="gedk" type="number" inputmode="numeric" value="${S.goal||''}" placeholder="${X('مثال: ١٨٠٠','e.g. 1800')}">
 ${sug?`<p class="small">${X('المقترح من بياناتك دلوقتي: ','Suggested from your profile now: ')}<b>${nu(sug.goal)}</b> ${X('سعرة','kcal')}</p>`:`<p class="small">${X('كمّل السن والطول والوزن في حسابي عشان يظهر هدف مقترح.','Fill in age, height and weight in Profile to get a suggested goal.')}</p>`}
 <div class="row"><button class="btn" id="geds">${X('احفظ','Save')}</button>${sug?`<button class="btn ghost" id="geda">${X('ارجع للمقترح','Back to suggested')}</button>`:''}<button class="x" data-close>${X('قفل','Close')}</button></div>
 <div id="gedr" aria-live="polite"></div></div>`,sh=>{
  const k=sh.querySelector('#gedk'),r=sh.querySelector('#gedr');
  sh.querySelector('#geds').onclick=()=>{const v=Math.round(+k.value||0);if(!(v>=0&&v<=5000)){r.innerHTML=`<div class="msg bad">${esc(X('السعرات من ٠ لـ ٥٠٠٠','Calories 0 to 5000'))}</div>`;return}S.goal=v;save();$('#sheet').hidden=true;render();toast(X('اتحفظ الهدف','Goal saved'))};
  const a=sh.querySelector('#geda');if(a)a.onclick=()=>{S.goal=sug.goal;save();$('#sheet').hidden=true;render();toast(X('رجعنا للهدف المقترح','Back to the suggested goal'))};
 })}
