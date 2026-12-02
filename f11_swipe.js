/* Swipe between the bottom tabs. Finger moves right -> the tab on the right of the current one (by screen position, so it also works mirrored in Arabic). Ignored on inputs, sliders, scrollable rows, charts, sheets and when text is selected. */
(function(){
var sx=0,sy=0,st=0,ok=false;
function blocked(t){
 for(var e=t;e&&e!==document.body;e=e.parentElement){
  var n=e.tagName;if(n==='INPUT'||n==='TEXTAREA'||n==='SELECT'||n==='CANVAS'||n==='svg'||e.isContentEditable)return true;
  if(e.id==='tabs'||e.id==='sheet'||e.id==='welcome'||e.getAttribute&&(e.getAttribute('role')==='dialog'||e.hasAttribute('data-noswipe')))return true;
  var cs=getComputedStyle(e);if((cs.overflowX==='auto'||cs.overflowX==='scroll')&&e.scrollWidth>e.clientWidth+2)return true}
 return false}
function open(){var s=document.getElementById('sheet');if(s&&!s.hidden&&s.children.length)return true;return !!document.getElementById('welcome')}
document.addEventListener('touchstart',function(ev){ok=false;if(ev.touches.length!==1)return;var t=ev.touches[0];if(open()||blocked(ev.target))return;var s=window.getSelection&&window.getSelection();if(s&&String(s).length)return;sx=t.clientX;sy=t.clientY;st=Date.now();ok=true},{passive:true});
document.addEventListener('touchend',function(ev){if(!ok)return;ok=false;var t=ev.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
 if(Date.now()-st>700||Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.8)return;
 var b=[].slice.call(document.querySelectorAll('#tabs button[data-t]'));if(b.length<2)return;
 b.sort(function(a,c){return a.getBoundingClientRect().left-c.getBoundingClientRect().left});
 var i=b.findIndex(function(x){return x.classList.contains('on')});if(i<0)return;
 var j=dx>0?i+1:i-1;if(j<0||j>=b.length)return;b[j].click();window.scrollTo(0,0)},{passive:true});
})();
