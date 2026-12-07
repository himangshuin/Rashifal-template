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
/* Target size for a section = the smallest fitted size among "normal" pages. Pages whose text is much longer
   (fitted size < 85% of the median) are outliers: they keep their own smaller size so they cannot drag every other page down. */
function target(e){const L=[];P.forEach((pg,i)=>pg.els.forEach(q=>{if(grp(q)&&q.key===e.key&&q.fs===e.fs)L.push([size(q),i])}));
 if(!L.length)return{m:Infinity,out:[]};const v=L.map(x=>x[0]).sort((a,b)=>a-b),med=v[Math.floor(v.length/2)],ok=v.filter(x=>x>=med*.85),m=v.length<3?v[0]:ok[0];
 return{m,out:L.filter(x=>x[0]<m).map(x=>x[1])}}
paintEl=function(n,el){base(n,el);if(!ON||!grp(el))return;const i=n.firstChild;if(!i||i.className!=='in')return;
 const own=parseFloat(i.style.fontSize)||el.fs,t=target(el);if(isFinite(t.m)&&t.m>0)i.style.fontSize=Math.min(own,t.m)+'px'};

/* header toggle */
const b=document.createElement('button');b.id='bUni';b.type='button';
const sync=()=>{b.textContent='Aa Uniform: '+(ON?'on':'off');b.setAttribute('aria-pressed',ON);b.title='Same text size on every rashi (a single very long text no longer shrinks the others). Click to turn '+(ON?'off':'on')};
b.onclick=()=>{ON=!ON;try{localStorage.setItem('rashi_uni',ON?'1':'0')}catch(e){}sync();render();toast(ON?'Uniform text size ON — all rashis use the same size':'Uniform text size OFF — each box shrinks on its own')};
sync();const anchor=document.getElementById('bCover')||document.getElementById('bBulk');anchor.before(b);

/* after a bulk paste: name the rashis whose text is much longer than the rest */
document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#bGo'))return;
 setTimeout(()=>{if(!ON)return;const bad=new Set();let seen={};
  P.forEach(pg=>pg.els.forEach(q=>{if(grp(q)&&!seen[q.key+q.fs]){seen[q.key+q.fs]=1;target(q).out.forEach(i=>bad.add(i))}}));
  if(bad.size){const nm=[...bad].map(i=>(R[i]&&R[i][0])||('Page '+(i+1))).join(', ');toast(`Very long text on: ${nm}. Those pages use smaller text; shorten them to match the rest.`)}},500)},true);
})();
