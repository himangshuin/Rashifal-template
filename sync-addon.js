/* Keeps shared graha/nakshatra text (the "tag" pill, e.g. "কেতু গ্ৰহৰ গোচৰ") identical on every rashi page.
   - Auto-sync: edit it on ANY page and the other pages follow (also earlier slides).
   - Button "⟳ Apply to all": copies the selected shared text (tag / week / cover subtitle etc.) to every slide with the same field. */
(function(){
 const SHARED=['tag','week','ftt','sub','title','sym'];
 const tagOf=pg=>{const e=pg.els.find(q=>q.key==='tag');return e?e.txt:undefined};
 let snapKey='',snap=[];
 const on=()=>{try{return localStorage.getItem('rashi_sync')!=='0'}catch(e){return true}};
 const setOn=v=>{try{localStorage.setItem('rashi_sync',v?'1':'0')}catch(e){}};
 const active=()=>window.getSet&&/^(transit|nakshatra)$/.test(getSet());
 function auto(){
  if(!active()||!on()){snapKey='';return}
  const key=getSet()+':'+P.length,now=P.map(tagOf);
  if(key!==snapKey||snap.length!==now.length){snapKey=key;snap=now;return}
  const ch=[];now.forEach((v,i)=>{if(v!==snap[i]&&v!==undefined)ch.push(i)});
  if(ch.length===1){const v=now[ch[0]];let n=0;P.forEach((pg,i)=>{if(i===ch[0])return;pg.els.forEach(e=>{if(e.key==='tag'&&e.txt!==v){e.txt=v;n++}})});
   if(n){render();setTimeout(()=>{try{toast('Graha text updated on all '+(n+1)+' rashi pages ✓')}catch(e){}},0)}}
  snap=P.map(tagOf)}
 const c0=commit;commit=function(){try{auto()}catch(e){}return c0.apply(this,arguments)};
 function applyAll(){
  const pg=P[cur],e=pg.els.find(q=>q.id===sel)||pg.els.find(q=>q.key==='tag');
  if(!e||e.t!=='text'||!SHARED.includes(e.key)){try{toast('Select the graha text (tag / subtitle) first, then Apply to all')}catch(x){}return}
  let n=0;P.forEach(p=>p.els.forEach(q=>{if(q.key===e.key&&q!==e&&q.txt!==e.txt){q.txt=e.txt;n++}}));
  render();commit();try{toast(n?`Applied to ${n} other slide${n>1?'s':''} ✓`:'Already the same on every slide')}catch(x){}}
 const ch0=chips;chips=function(){ch0();
  if(!active())return;
  const b=document.createElement('button');b.textContent='⟳ Apply to all';b.title='Copy the selected graha text (or the tag) to all slides';b.style.flex='0 0 auto';b.onclick=applyAll;$('chips').appendChild(b);
  const s=document.createElement('button');s.style.flex='0 0 auto';const lab=()=>{s.textContent='Auto-sync: '+(on()?'on':'off');s.title='When on, editing the graha tag on one page updates all pages'};lab();
  s.onclick=()=>{setOn(!on());snapKey='';lab()};$('chips').appendChild(s)};
 try{chips();snapKey=''}catch(e){}
})();
