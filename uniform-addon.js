/* Uniform text size.
   Body sections (love / career / money …) use "shrink to fit" so long text never overflows its box. That made every
   rashi settle on a different font size after a bulk paste. This add-on measures the same section on ALL pages and
   gives every page the SAME size (the largest size at which the longest text still fits).
   Toggle: header button "Aa Uniform". Saved in the browser. */
(()=>{
if(typeof paintEl==='undefined'||typeof P==='undefined')return;
let ON=true;try{ON=localStorage.getItem('rashi_uni')!=='0'}catch(e){}
const base=paintEl,cache=new Map(),host=document.createElement('div');
host.style.cssText='position:fixed;left:-99999px;top:0;width:1080px;visibility:hidden;pointer-events:none';document.body.appendChild(host);
const sig=e=>JSON.stringify([e.txt,e.w,e.h,e.fs,e.ff,e.lh,e.b,e.al,e.fw,e.ls,e.ol,e.va,V.week,V.phone,V.handle]);
const grp=e=>e.t==='text'&&e.fit&&e.u&&e.key;
function size(e){const k=sig(e);let v=cache.get(k);if(v)return v;
 const n=document.createElement('div');n.className='el';host.appendChild(n);base(n,e);v=parseFloat(n.firstChild.style.fontSize)||e.fs;host.removeChild(n);
 if(cache.size>4000)cache.clear();cache.set(k,v);return v}
/* smallest fitted size for this section across all pages (+ which page is the limiter) */
function target(e){let m=Infinity,who=-1;P.forEach((pg,i)=>pg.els.forEach(q=>{if(grp(q)&&q.key===e.key&&q.fs===e.fs){const s=size(q);if(s<m){m=s;who=i}}}));return{m,who}}
paintEl=function(n,el){base(n,el);if(!ON||!grp(el))return;const i=n.firstChild;if(!i||i.className!=='in')return;
 const t=target(el);if(isFinite(t.m)&&t.m>0)i.style.fontSize=t.m+'px'};

/* header toggle */
const b=document.createElement('button');b.id='bUni';b.type='button';
const sync=()=>{b.textContent='Aa Uniform: '+(ON?'on':'off');b.setAttribute('aria-pressed',ON);b.title='Same text size on every rashi (longest text decides). Click to turn '+(ON?'off':'on')};
b.onclick=()=>{ON=!ON;try{localStorage.setItem('rashi_uni',ON?'1':'0')}catch(e){}sync();render();toast(ON?'Uniform text size ON — all rashis use the same size':'Uniform text size OFF — each box shrinks on its own')};
sync();const anchor=document.getElementById('bCover')||document.getElementById('bBulk');anchor.before(b);

/* after a bulk paste: tell the user which rashi is limiting the size */
document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#bGo'))return;
 setTimeout(()=>{if(!ON)return;const seen={};let worst=null;
  P.forEach((pg,i)=>pg.els.forEach(q=>{if(grp(q)&&!seen[q.key]){const t=target(q);seen[q.key]=1;const own=size(q);if(isFinite(t.m)&&(worst===null||t.m<worst.m))worst={m:t.m,who:t.who,key:q.key,nat:q.fs}}}));
  if(worst&&worst.m<worst.nat*.8){const nm=(R[worst.who]&&R[worst.who][0])||('Page '+(worst.who+1));toast(`Text set to ${Math.round(worst.m)}px on all pages — “${nm}” has the longest text. Shorten it to make everything larger.`)}},500)},true);
})();
