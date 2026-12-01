/* Offline barcode reader (EAN-13, UPC-A, EAN-8) for browsers without BarcodeDetector (for example Brave on Android). No library, no network. */
(function(){
const L=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
const R=L.map(p=>p.split('').map(c=>c==='0'?'1':'0').join(''));
const G=R.map(p=>p.split('').reverse().join(''));
const PAR=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];
const rl=p=>{const o=[];let c=p[0],n=0;for(const x of p){if(x===c)n++;else{o.push(n);c=x;n=1}}o.push(n);return o};
const TL=L.map(rl),TG=G.map(rl),TR=R.map(rl);
function best(runs,tabs){const t=runs[0]+runs[1]+runs[2]+runs[3];if(t<=0)return null;const m=t/7;let bd=1e9,bi=-1,bt=0;
 tabs.forEach((tab,ti)=>{for(let d=0;d<10;d++){let e=0;for(let k=0;k<4;k++){const x=runs[k]/m-tab[d][k];e+=x*x}if(e<bd){bd=e;bi=d;bt=ti}}});
 return bd<1.6?{d:bi,t:bt}:null}
function check13(s){let a=0;for(let i=0;i<12;i++)a+=(+s[i])*(i%2?3:1);return((10-a%10)%10)===(+s[12])}
function check8(s){let a=0;for(let i=0;i<7;i++)a+=(+s[i])*(i%2?1:3);return((10-a%10)%10)===(+s[7])}
function tryRuns(runs,first){ /* runs[i] alternate starting with colour `first` (1 = bar) */
 for(let i=0;i+3<runs.length;i++){
  const bar=(first===1)===(i%2===0);if(!bar)continue;
  const a=runs[i],b=runs[i+1],c=runs[i+2];const m=(a+b+c)/3;if(m<1||Math.abs(a-m)>m*.55||Math.abs(b-m)>m*.55||Math.abs(c-m)>m*.55)continue;
  /* need quiet zone before start guard */
  if(i>0&&runs[i-1]<m*3.5)continue;
  for(const half of [6,4]){
   let p=i+3;if(p+half*8+5+3>runs.length)continue;
   const digs=[],types=[];let ok=true;
   for(let k=0;k<half;k++){const r=best(runs.slice(p,p+4),half===6?[TL,TG]:[TL]);if(!r){ok=false;break}digs.push(r.d);types.push(r.t?'G':'L');p+=4}
   if(!ok)continue;
   const mid=runs.slice(p,p+5);if(mid.length<5)continue;const mm=(mid[0]+mid[1]+mid[2]+mid[3]+mid[4])/5;if(mid.some(x=>Math.abs(x-mm)>mm*.7))continue;p+=5;
   for(let k=0;k<half;k++){const r=best(runs.slice(p,p+4),[TR]);if(!r){ok=false;break}digs.push(r.d);p+=4}
   if(!ok)continue;
   if(half===6){const pi=PAR.indexOf(types.join(''));if(pi<0)continue;const s=String(pi)+digs.join('');if(check13(s))return s.length===13&&s[0]==='0'?s:s}
   else{const s=digs.join('');if(check8(s)&&types.every(t=>t==='L'))return s}
  }
 }
 return null}
function rowRuns(g,w){ /* adaptive threshold: mean of a wide window */
 const pre=new Float64Array(w+1);for(let i=0;i<w;i++)pre[i+1]=pre[i]+g[i];const win=Math.max(15,Math.round(w/8));const bits=new Uint8Array(w);
 for(let i=0;i<w;i++){const a=Math.max(0,i-win),b=Math.min(w,i+win),mean=(pre[b]-pre[a])/(b-a);bits[i]=g[i]<mean*.92?1:0}
 const runs=[];let c=bits[0],n=0;for(let i=0;i<w;i++){if(bits[i]===c)n++;else{runs.push(n);c=bits[i];n=1}}runs.push(n);return{runs,first:bits[0]}}
function decodeRow(g,w){const r=rowRuns(g,w);let s=tryRuns(r.runs,r.first);if(s)return s;
 const rev=r.runs.slice().reverse();const lastColour=(r.first+r.runs.length-1)%2;s=tryRuns(rev,lastColour);return s}
/* ImageData -> code or null. Tries many rows in the middle band. */
window.eanDecode=function(img){const w=img.width,h=img.height,d=img.data;const g=new Float64Array(w);
 const rows=[];for(let k=0;k<17;k++){const f=.5+((k%2?1:-1)*Math.ceil(k/2))*.045;rows.push(Math.round(h*f))}
 for(const y of rows){if(y<0||y>=h)continue;for(let x=0;x<w;x++){const o=(y*w+x)*4;g[x]=.299*d[o]+.587*d[o+1]+.114*d[o+2]}
  const s=decodeRow(g,w);if(s)return s}
 return null};
/* Scan a video element: returns a stop function; calls onCode(code) once. */
window.eanScanVideo=function(v,onCode){let stop=false;const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});let last='',hits=0;
 const tick=()=>{if(stop)return;try{if(v.videoWidth){const W=Math.min(960,v.videoWidth),H=Math.round(W*v.videoHeight/v.videoWidth);cv.width=W;cv.height=H;cx.drawImage(v,0,0,W,H);const code=window.eanDecode(cx.getImageData(0,0,W,H));
   if(code){if(code===last)hits++;else{last=code;hits=1}if(hits>=2){stop=true;onCode(code);return}}}}catch(e){}
  setTimeout(tick,120)};tick();return()=>{stop=true}};
})();
