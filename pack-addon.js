/* Premium Visual Asset Pack: backgrounds, zodiac badges, graha, ornaments and symbols (files in assets/pack/).
   Panel "Pack" in the left rail + Premium Artwork cover style (cover-addon.js). */
(function(){
 const D='assets/pack/',ID=n=>'pk:'+n;
 const BG=[['cosmos-wheel','Cosmic wheel'],['parchment-temple','Parchment temple'],['planets','Planets'],['sunrise-gamosa','Sunrise gamosa'],['love','Love'],['career','Career'],['meditation','Meditation'],['parchment-bells','Parchment bells'],['red-gamosa','Red gamosa'],['cosmic-navy','Cosmic navy wheel'],['ivory-temple','Ivory temple wheel'],['teal-orbit','Teal orbits'],['purple-moon','Purple moon phases'],['purple-wheel','Purple mandala wheel'],['golden-clouds','Golden clouds'],['blue-ring','Blue zodiac ring'],['violet-moon','Violet moon sky'],['temple-arch','Temple arch'],['parchment-filigree','Parchment filigree'],['navy-frame','Navy frame'],['lotus-purple','Purple lotus']].map(([k,t])=>['bg-'+k,t,'jpg']);
 const Z=['মেষ','বৃষ','মিথুন','কৰ্কট','সিংহ','কন্যা','তুলা','বৃশ্চিক','ধনু','মকৰ','কুম্ভ','মীন'],ZN=['mesh','brish','mithun','korkot','singha','kanya','tula','brischik','dhonu','mokor','kumbha','min'];
 const ZO=Z.map((t,i)=>['zodiac-'+String(i+1).padStart(2,'0')+'-'+ZN[i],t,'png']);
 const GR=[['sun','সূৰ্য'],['moon','চন্দ্ৰ'],['mars','মঙ্গল'],['mercury','বুধ'],['jupiter','বৃহস্পতি'],['venus','শুক্ৰ'],['saturn','শনি'],['rahu','ৰাহু'],['ketu','কেতু']].map(([k,t])=>['graha-'+k,t,'png']);
 const OR=[['frame-gate','Gate frame'],['frame-circle','Round frame'],['frame-square','Square frame'],['divider-1','Divider 1'],['divider-2','Divider 2'],['divider-3','Divider 3'],['om','Om'],['yantra','Yantra'],['lotus','Lotus'],['diya','Diya'],['kalash','Kalash'],['shell','Shell'],['sun','Sun'],['moon','Moon'],['star','Star']].map(([k,t])=>['orn-'+k,t,'png']);
 const ZB=Z.map((t,i)=>['zodiacB-'+String(i+1).padStart(2,'0')+'-'+ZN[i],t+' (alt)','png']).filter((a,i)=>i!==10);
 const XC=[['zodiac-wheel','Zodiac wheel'],['sun-face','Sun'],['crescent','Crescent'],['saturn','Saturn'],['jupiter','Jupiter'],['mars','Mars'],['golden-moon','Golden moon'],['moon','Moon'],['earth','Earth'],['constellations','Constellations'],['sparkles','Sparkles'],['galaxy','Galaxy'],['lotus','Lotus'],['diya','Diya'],['temple','Temple'],['crystal-ball','Crystal ball'],['nameplate-gold','Nameplate gold'],['nameplate-plum','Nameplate plum'],['nameplate-cream','Nameplate cream'],['ribbon-gold','Ribbon gold'],['ribbon-red','Ribbon red'],['ribbon-cream','Ribbon cream'],['divider-a','Divider A'],['divider-b','Divider B'],['divider-c','Divider C'],['divider-d','Divider D'],['divider-moon','Moon divider'],['divider-e','Divider E'],['corner-l','Corner L'],['corner-r','Corner R'],['mandala','Mandala'],['eye','Eye'],['crystal','Crystal'],['clouds-mountain','Clouds & mountain']].map(([k,t])=>['x-'+k,t,'png']);
 const reg=a=>{const id=ID(a[0]);IMG[id]=D+a[0]+'.'+a[2];return id};
 const dim=id=>new Promise(r=>{const i=new Image();i.onload=()=>r([i.naturalWidth,i.naturalHeight]);i.onerror=()=>r([300,300]);i.src=IMG[id]});
 let all=false;
 function setPageBg(a){(all?P.map((_,i)=>i):[cur]).forEach(i=>{const pg=P[i],id=reg(a);pg.els=pg.els.filter(e=>e.key!=='pkbg');const k=pg.els.findIndex(q=>q.key==='bg'||q.key==='bgx');pg.els.splice(Math.max(0,k)+1,0,E({t:'img',key:'pkbg',src:id,x:0,y:0,w:1080,h:Math.round(1080*(EX.h||1350)/1080),fx:{of:'cover'}}))});render();commit();toast('Background applied'+(all?' to all pages':''))}
 function clearBg(){(all?P.map((_,i)=>i):[cur]).forEach(i=>{P[i].els=P[i].els.filter(e=>e.key!=='pkbg')});render();commit()}
 async function place(a,w){const id=reg(a),[W,H]=await dim(id),ww=w||Math.min(W,420),h=Math.round(ww*H/W),e=E({t:'img',src:id,x:Math.round(540-ww/2),y:Math.round(((EX.h||1350)-h)/2),w:ww,h});P[cur].els.push(e);sel=e.id;render();commit()}
 const grid=(L,cls)=>`<div class="pkg ${cls}">${L.map((a,i)=>`<button data-a="${a[0]}" title="${a[1]}" aria-label="${a[1]}"><img loading="lazy" alt="" src="${D}${a[0]}.${a[2]}"><span>${a[1]}</span></button>`).join('')}</div>`;
 const css=document.createElement('style');css.textContent=`.pkg{display:grid;gap:8px;margin-bottom:8px}.pkg.b{grid-template-columns:repeat(3,1fr)}.pkg.z{grid-template-columns:repeat(3,1fr)}.pkg.o{grid-template-columns:repeat(3,1fr)}
 .pkg button{padding:4px;border:1px solid var(--bd);border-radius:10px;background:var(--bg);display:flex;flex-direction:column;gap:4px;align-items:center;min-height:44px}.pkg button:hover{border-color:var(--ac)}
 .pkg img{width:100%;display:block;border-radius:8px;object-fit:contain}.pkg.b img{aspect-ratio:4/5;object-fit:cover}.pkg.z img,.pkg.o img{aspect-ratio:1}.pkg.o img{background:#2a2530;padding:4px;box-sizing:border-box}
 .pkg span{font-size:11px;color:var(--mu);line-height:1.2;text-align:center}`;document.head.appendChild(css);
 function badges(){const off=R[0]&&R[0][3]==='cover'?1:0;let n=0;
  P.forEach((pg,i)=>{const z=ZO[i-off];if(!z)return;const k=pg.els.findIndex(e=>e.key==='art');if(k<0)return;const o=pg.els[k],s=Math.min(o.w,o.h),id=reg(z);
   pg.els[k]=E({t:'img',key:'art',src:id,u:1,x:Math.round(o.x+(o.w-s)/2),y:Math.round(o.y+(o.h-s)/2),w:s,h:s,r:'50%'});n++});
  render();commit();toast(n?'Pack badges applied to '+n+' pages':'No rashi art found on these pages')}
 window.rPack=function(b){
  b.innerHTML=`<p style="font-size:12px;color:var(--mu);margin:0 0 8px">Painted artwork from your Premium Visual Asset Pack. Backgrounds fill the page; everything else is added as a movable image.</p>
  <label class="ck"><input type="checkbox" id="pka"> Backgrounds: apply to all slides</label>
  <h6>Backgrounds</h6>${grid(BG,'b')}<div class="bar"><button id="pkz">Use pack zodiac badges on all 12 rashi pages</button></div><div class="bar"><button id="pkc">Remove pack background</button><button id="pkv">Make cover…</button></div>
  <h6>Zodiac badges</h6>${grid(ZO,'z')}<h6>Graha</h6>${grid(GR,'z')}<h6>Zodiac badges — alternate set</h6>${grid(ZB,'z')}<h6>Ornaments & symbols</h6>${grid(OR,'o')}<h6>More cut-outs — ribbons, nameplates, dividers, planets, objects</h6>${grid(XC,'o')}`;
  b.querySelector('#pka').checked=all;b.querySelector('#pka').onchange=e=>all=e.target.checked;
  b.querySelector('#pkz').onclick=badges;
  b.querySelector('#pkc').onclick=clearBg;b.querySelector('#pkv').onclick=()=>window.COVER&&COVER.open();
  const find=n=>[...BG,...ZO,...ZB,...GR,...OR,...XC].find(a=>a[0]===n);
  b.querySelectorAll('.pkg button').forEach(x=>x.onclick=()=>{const a=find(x.dataset.a);if(a[0].startsWith('bg-'))setPageBg(a);else place(a,/divider|nameplate|ribbon|clouds-mountain/.test(a[0])?720:a[0].startsWith('orn-frame')?820:/^(zodiac|graha)/.test(a[0])?260:300)})};
 /* Make rashi pages use their zodiac badge: Pack panel button on selected rashi art is not needed; badge helper exposed for scripts */
 window.PACK={BG,ZO,GR,OR,reg};
})();
