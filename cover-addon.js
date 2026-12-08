/* Cover Studio — front-page (cover) templates for WEEKLY and MONTHLY rashifal.
   6 designs x 5 colour palettes. Everything is normal editable elements, so after inserting you can still
   move / recolour / retype anything with the regular editor.  Default Assamese font: Noto Serif Bengali. */
(()=>{
if(typeof E==='undefined'||!window.ADAPT||!window.RS){console.warn('Cover Studio: editor not ready');return}
const FN='Noto Serif Bengali',Z='♈♉♊♋♌♍♎♏♐♑♒♓',AD='০১২৩৪৫৬৭৮৯',dg=s=>String(s).replace(/\d/g,d=>AD[d]);
const MON=['জানুৱাৰী','ফেব্ৰুৱাৰী','মাৰ্চ','এপ্ৰিল','মে’','জুন','জুলাই','আগষ্ট','ছেপ্তেম্বৰ','অক্টোবৰ','নৱেম্বৰ','ডিচেম্বৰ'];
const SIGN=['মেষ','বৃষ','মিথুন','কৰ্কট','সিংহ','কন্যা','তুলা','বৃশ্চিক','ধনু','মকৰ','কুম্ভ','মীন'];

/* ---------- palettes ---------- */
const PAL={
 midnight:{n:'Midnight Gold',a:'#070b2a',b:'#1b0f4d',g:'#ffd24d',g2:'#b8741a',n1:'#6d28d9',n2:'#2563eb',t:'#c8102e'},
 maroon:{n:'Royal Maroon',a:'#1c0509',b:'#5a0f1c',g:'#f6c65b',g2:'#a86a14',n1:'#b91c3c',n2:'#7c2d12',t:'#9b111e'},
 teal:{n:'Deep Teal',a:'#03201f',b:'#0b4f4a',g:'#f4d06f',g2:'#a97c1a',n1:'#0d9488',n2:'#1d4ed8',t:'#b45309'},
 violet:{n:'Violet Night',a:'#160a33',b:'#4a1d8f',g:'#ffd86b',g2:'#b07f1a',n1:'#c026d3',n2:'#4f46e5',t:'#6d28d9'},
 saffron:{n:'Saffron Dawn',a:'#5a1500',b:'#c2410c',g:'#ffe08a',g2:'#b45309',n1:'#f59e0b',n2:'#dc2626',t:'#b91c1c'}};

/* ---------- svg helpers (stored in IMG so they save, export and recolour like normal pictures) ---------- */
const URI=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s),CH=new Map();
function reg(svg){const u=URI(svg),k=CH.get(u);if(k&&IMG[k]===u)return k;const id='i'+(++iid);IMG[id]=u;CH.set(u,id);return id}
const SV=(w,h,body,defs='',par='none')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="${par}"><defs>${defs}</defs>${body}</svg>`;
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
const LG=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const RG=(id,a,b,cx=.5,cy=.5,r=.5,oa=1,ob=0)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${a}" stop-opacity="${oa}"/><stop offset="1" stop-color="${b}" stop-opacity="${ob}"/></radialGradient>`;
const GOLD=(p,id='gd')=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(p.g,'#ffffff',.55)}"/><stop offset=".45" stop-color="${p.g}"/><stop offset="1" stop-color="${p.g2}"/></linearGradient>`;
const spark=(x,y,r,f,o=1)=>`<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}z" fill="${f}" opacity="${o}"/>`;

function cosmos(w,h,p,seed=5){const r=rnd(seed);let s='';
 for(let i=0;i<300;i++){const big=r()<.07;s+=`<circle cx="${(r()*w).toFixed(1)}" cy="${(r()*h).toFixed(1)}" r="${(big?2.2:r()*1.2+.4).toFixed(1)}" fill="${r()<.22?p.g:'#fff'}" opacity="${(.25+r()*.75).toFixed(2)}"/>`}
 for(let i=0;i<9;i++)s+=spark(Math.round(r()*w),Math.round(r()*h),8+r()*12,i%2?p.g:'#fff',.85);
 return SV(w,h,`<rect width="${w}" height="${h}" fill="url(#bg)"/><ellipse cx="${w*.82}" cy="${h*.16}" rx="${w*.55}" ry="${h*.3}" fill="url(#n1)"/><ellipse cx="${w*.1}" cy="${h*.62}" rx="${w*.5}" ry="${h*.28}" fill="url(#n2)"/><ellipse cx="${w*.7}" cy="${h*.98}" rx="${w*.6}" ry="${h*.22}" fill="url(#n3)"/>${s}`,
  LG('bg',p.a,p.b,.35,1)+RG('n1',p.n1,p.n1,.5,.5,.5,.55,0)+RG('n2',p.n2,p.n2,.5,.5,.5,.4,0)+RG('n3',p.g,p.g,.5,.5,.5,.25,0))}

function wheel(sz,col,op=1,glow){const c=sz/2;let b=glow?`<circle cx="${c}" cy="${c}" r="${c}" fill="url(#gl)"/>`:'';
 [[.495,3.5],[.46,1.6],[.345,1.6],[.19,1.4]].forEach(([r,w])=>b+=`<circle cx="${c}" cy="${c}" r="${r*sz}" fill="none" stroke="${col}" stroke-width="${w}" opacity="${op}"/>`);
 for(let k=0;k<12;k++){const a=k*Math.PI/6,x=Math.cos(a),y=Math.sin(a);b+=`<line x1="${c+x*.345*sz}" y1="${c+y*.345*sz}" x2="${c+x*.46*sz}" y2="${c+y*.46*sz}" stroke="${col}" stroke-width="1.6" opacity="${op}"/>`}
 for(let k=0;k<72;k++){const a=k*Math.PI/36,x=Math.cos(a),y=Math.sin(a),l=k%6?.012:.03;b+=`<line x1="${c+x*.46*sz}" y1="${c+y*.46*sz}" x2="${c+x*(.46+l)*sz}" y2="${c+y*(.46+l)*sz}" stroke="${col}" stroke-width="1.3" opacity="${op*.8}"/>`}
 for(let k=0;k<12;k++){const a=(k*30+15)*Math.PI/180;b+=`<circle cx="${c+Math.cos(a)*.19*sz}" cy="${c+Math.sin(a)*.19*sz}" r="3.2" fill="${col}" opacity="${op}"/>`}
 return SV(sz,sz,b,RG('gl',col,col,.5,.5,.5,.22,0),'xMidYMid meet')}

function sun(sz,p){const c=sz/2;let r='';for(let k=0;k<24;k++){const a=k*Math.PI/12,l=k%2?.4:.5;r+=`<path d="M${c+Math.cos(a-.07)*.27*sz} ${c+Math.sin(a-.07)*.27*sz}L${c+Math.cos(a)*l*sz} ${c+Math.sin(a)*l*sz}L${c+Math.cos(a+.07)*.27*sz} ${c+Math.sin(a+.07)*.27*sz}z" fill="url(#gd)" opacity=".9"/>`}
 return SV(sz,sz,`<circle cx="${c}" cy="${c}" r="${c}" fill="url(#gl)"/>${r}<circle cx="${c}" cy="${c}" r="${.25*sz}" fill="url(#gd)" stroke="${mix(p.g,'#ffffff',.6)}" stroke-width="3"/><circle cx="${c}" cy="${c}" r="${.19*sz}" fill="none" stroke="${p.g2}" stroke-width="2.5" opacity=".7"/>`,GOLD(p)+RG('gl',p.g,p.g,.5,.5,.5,.55,0),'xMidYMid meet')}

function planet(sz,a,b,ring){const c=sz/2,r=ring?sz*.3:sz*.46;
 return SV(sz,sz,(ring?`<ellipse cx="${c}" cy="${c}" rx="${sz*.48}" ry="${sz*.14}" fill="none" stroke="${a}" stroke-width="${sz*.045}" opacity=".7" transform="rotate(-18 ${c} ${c})"/>`:'')+`<circle cx="${c}" cy="${c}" r="${r}" fill="url(#pl)"/>`+(ring?`<path d="M${c-sz*.46} ${c+sz*.07}Q${c} ${c+sz*.22} ${c+sz*.46} ${c-sz*.07}" fill="none" stroke="${a}" stroke-width="${sz*.045}" transform="rotate(-18 ${c} ${c})" opacity=".95"/>`:''),
  `<radialGradient id="pl" cx=".32" cy=".3" r=".85"><stop offset="0" stop-color="${mix(a,'#ffffff',.55)}"/><stop offset=".5" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`,'xMidYMid meet')}

function parch(h,p,seed=3){const r=rnd(seed);let e=`M0 0H1080V${h-34}`;for(let x=1080;x>=0;x-=18)e+=`L${x} ${(h-34+r()*30-6).toFixed(0)}`;e+='Z';
 const fl=`<path d="M14 92C14 44 46 16 110 14M14 58C38 58 62 46 74 26" fill="none" stroke="${p.g2}" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="14" r="5" fill="${p.g2}"/><circle cx="74" cy="26" r="4" fill="${p.g2}"/>`;
 return SV(1080,h,`<path d="${e}" fill="#000" opacity=".35" transform="translate(0 9)" filter="url(#bl)"/><path d="${e}" fill="url(#pp)"/><path d="${e}" fill="url(#pv)"/>${fl}<g transform="translate(1080 0) scale(-1 1)">${fl}</g><circle cx="-30" cy="${h*.45}" r="80" fill="url(#pa)"/><circle cx="1110" cy="${h*.4}" r="90" fill="url(#pb)"/>`,
  LG('pp','#fbf0d3','#efd59a')+RG('pv','#ffffff','#8a5a14',.5,.5,.75,0,.28)+`<filter id="bl"><feGaussianBlur stdDeviation="8"/></filter>`+RG('pa',p.n2,p.a,.35,.3,.8,1,1)+RG('pb','#ffb347',p.t,.35,.3,.8,1,1))}

function ribbon(p){return SV(660,130,`<path d="M0 34H70V118H0L26 76Z" fill="#7a0b14"/><path d="M660 34H590V118H660L634 76Z" fill="#7a0b14"/><path d="M70 118V96L96 108Z" fill="#4d070d"/><path d="M590 118V96L564 108Z" fill="#4d070d"/><rect x="40" y="12" width="580" height="90" rx="6" fill="url(#rb)"/><rect x="40" y="12" width="580" height="90" rx="6" fill="none" stroke="${p.g}" stroke-width="3"/><rect x="48" y="20" width="564" height="74" rx="3" fill="none" stroke="${p.g}" stroke-width="1.2" opacity=".7"/>`,LG('rb','#e5283a','#a40f1f'))}
function plaque(w,h,p){return SV(w,h,`<rect x="3" y="3" width="${w-6}" height="${h-6}" rx="46" fill="${mix(p.a,'#000000',.15)}" fill-opacity=".92" stroke="url(#gd)" stroke-width="6"/><rect x="14" y="14" width="${w-28}" height="${h-28}" rx="38" fill="none" stroke="${p.g}" stroke-width="1.5" opacity=".6"/><line x1="70" y1="104" x2="${w-70}" y2="104" stroke="${p.g}" stroke-width="2" opacity=".7"/>${[1,2,3,4].map(k=>`<line x1="${k*w/5}" y1="128" x2="${k*w/5}" y2="${h-40}" stroke="${p.g}" stroke-width="2" opacity=".45"/>`).join('')}${spark(70,104,10,p.g)}${spark(w-70,104,10,p.g)}`,GOLD(p))}
function divider(w,p,col){const c=col||p.g;return SV(w,36,`<line x1="0" y1="18" x2="${w/2-34}" y2="18" stroke="${c}" stroke-width="2.5"/><line x1="${w/2+34}" y1="18" x2="${w}" y2="18" stroke="${c}" stroke-width="2.5"/><path d="M${w/2} 4L${w/2+14} 18L${w/2} 32L${w/2-14} 18Z" fill="${c}"/>${spark(w/2-60,18,8,c)}${spark(w/2+60,18,8,c)}`,'')}
function mandala(sz,col,op){const c=sz/2;let b='';for(let ring=0;ring<4;ring++){const n=12+ring*6,R=sz*(.46-ring*.085);for(let k=0;k<n;k++){const a=k*2*Math.PI/n+ring*.13;b+=`<ellipse cx="${c+Math.cos(a)*R*.86}" cy="${c+Math.sin(a)*R*.86}" rx="${R*.16}" ry="${R*.075+ring*2}" transform="rotate(${a*180/Math.PI} ${c+Math.cos(a)*R*.86} ${c+Math.sin(a)*R*.86})" fill="none" stroke="${col}" stroke-width="2" opacity="${op}"/>`}}
 b+=`<circle cx="${c}" cy="${c}" r="${sz*.48}" fill="none" stroke="${col}" stroke-width="3" opacity="${op}"/><circle cx="${c}" cy="${c}" r="${sz*.1}" fill="none" stroke="${col}" stroke-width="3" opacity="${op}"/>`;return SV(sz,sz,b,'','xMidYMid meet')}
function rays(w,h,col){let b='';const cx=w/2,cy=h;for(let k=0;k<26;k++){const a=Math.PI+(k+.5)*Math.PI/26,b2=(k+1)*Math.PI/26+Math.PI,R=Math.hypot(w,h);if(k%2)continue;b+=`<path d="M${cx} ${cy}L${cx+Math.cos(a-.03)*R} ${cy+Math.sin(a-.03)*R}L${cx+Math.cos(b2-.03)*R} ${cy+Math.sin(b2-.03)*R}z" fill="${col}" opacity=".16"/>`}return SV(w,h,b)}
function wave(w,h,col,y0=70){return SV(w,h,`<path d="M0 ${y0}C180 ${y0-60} 340 ${y0+40} 540 ${y0-10}C740 ${y0-60} 900 ${y0+30} ${w} ${y0-20}V${h}H0Z" fill="${col}"/>`)}
function ico(n,p,fill,line){const f=fill||'url(#gd)',l=line||p.g2,P={
 heart:`<path d="M32 56C9 40 5 26 5 18C5 10 11 5 19 5C25 5 29 8 32 13C35 8 39 5 45 5C53 5 59 10 59 18C59 26 55 40 32 56Z" fill="${f}" stroke="${l}" stroke-width="2.5" stroke-linejoin="round"/><path d="M16 15C12 17 11 21 12 24" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round" fill="none"/>`,
 case:`<path d="M23 18V13a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v5" fill="none" stroke="${l}" stroke-width="4"/><rect x="6" y="18" width="52" height="36" rx="6" fill="${f}" stroke="${l}" stroke-width="2.5"/><path d="M6 33H58" stroke="${l}" stroke-width="2.5"/><rect x="27" y="29" width="10" height="9" rx="2" fill="${l}"/>`,
 money:`<path d="M24 9H40L36 19C49 27 56 37 56 47C56 55 49 59 41 59H23C15 59 8 55 8 47C8 37 15 27 28 19Z" fill="${f}" stroke="${l}" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 9Q32 14 38 9" fill="none" stroke="${l}" stroke-width="2.5"/><path d="M22 31H42M22 38H42M23 31C34 31 38 36 36 41C34 46 28 47 23 47L38 56" fill="none" stroke="${l}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`,
 book:`<path d="M5 13C14 9 24 10 32 16C40 10 50 9 59 13V52C50 48 40 49 32 55C24 49 14 48 5 52Z" fill="${f}" stroke="${l}" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 16V55M11 22C17 20 23 21 27 24M11 31C17 29 23 30 27 33M37 24C41 21 47 20 53 22M37 33C41 30 47 29 53 31" fill="none" stroke="${l}" stroke-width="2.2" stroke-linecap="round"/>`,
 shield:`<path d="M32 4L55 12V30C55 44 46 55 32 61C18 55 9 44 9 30V12Z" fill="${f}" stroke="${l}" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 20V44M20 32H44" stroke="${l}" stroke-width="6" stroke-linecap="round"/>`,
 cal:`<rect x="6" y="12" width="52" height="46" rx="8" fill="${f}" stroke="${l}" stroke-width="2.5"/><path d="M6 26H58" stroke="${l}" stroke-width="2.5"/><path d="M19 6V18M45 6V18" stroke="${l}" stroke-width="5" stroke-linecap="round"/>${[0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${13+c*11}" y="${32+r*8}" width="6" height="5" rx="1.2" fill="${l}"/>`).join('')).join('')}`}[n];
 return SV(64,64,P,GOLD(p),'xMidYMid meet')}

/* ---------- extra graphics library (all vector, all recolourable by palette) ---------- */
function bokeh(w,h,p,seed,n=24,col){const r=rnd(seed),c=col||p.g;let b='';
 for(let i=0;i<n;i++){const rr=10+r()*42;b+=`<circle cx="${(r()*w).toFixed(0)}" cy="${(r()*h).toFixed(0)}" r="${rr.toFixed(0)}" fill="url(#bk)" opacity="${(.12+r()*.3).toFixed(2)}"/>`}
 for(let i=0;i<110;i++)b+=`<circle cx="${(r()*w).toFixed(0)}" cy="${(r()*h).toFixed(0)}" r="${(.8+r()*2.2).toFixed(1)}" fill="${c}" opacity="${(.2+r()*.6).toFixed(2)}"/>`;
 return SV(w,h,b,RG('bk',c,c,.5,.5,.5,.9,0))}
function constellation(w,h,col,seed,n=9){const r=rnd(seed),pt=[];for(let i=0;i<n;i++)pt.push([40+r()*(w-80),40+r()*(h-80)]);pt.sort((a,b)=>a[0]-b[0]);let l='',d='';
 pt.forEach((q,i)=>{if(i)l+=`<line x1="${pt[i-1][0].toFixed(0)}" y1="${pt[i-1][1].toFixed(0)}" x2="${q[0].toFixed(0)}" y2="${q[1].toFixed(0)}" stroke="${col}" stroke-width="1.6" opacity=".55"/>`;if(i>2&&i%3===0)l+=`<line x1="${pt[i-3][0].toFixed(0)}" y1="${pt[i-3][1].toFixed(0)}" x2="${q[0].toFixed(0)}" y2="${q[1].toFixed(0)}" stroke="${col}" stroke-width="1.2" opacity=".35"/>`;
  d+=`<circle cx="${q[0].toFixed(0)}" cy="${q[1].toFixed(0)}" r="${(10+r()*8).toFixed(0)}" fill="url(#cn)" opacity=".8"/><circle cx="${q[0].toFixed(0)}" cy="${q[1].toFixed(0)}" r="${(2.6+r()*2.4).toFixed(1)}" fill="${col}"/>`;if(i%3===1)d+=spark(Math.round(q[0]),Math.round(q[1]),14,'#ffffff',.9)});
 return SV(w,h,l+d,RG('cn',col,col,.5,.5,.5,.8,0))}
function shoot(w,h,col,seed,n=3){const r=rnd(seed);let b='',d='';for(let i=0;i<n;i++){const x=w*.25+r()*w*.6,y=20+r()*h*.4,L=140+r()*160,a=.5+r()*.2,x2=x-Math.cos(a)*L,y2=y-Math.sin(a)*L;
 d+=`<linearGradient id="s${i}" gradientUnits="userSpaceOnUse" x1="${x2.toFixed(0)}" y1="${y2.toFixed(0)}" x2="${x.toFixed(0)}" y2="${y.toFixed(0)}"><stop offset="0" stop-color="${col}" stop-opacity="0"/><stop offset="1" stop-color="${col}"/></linearGradient>`;
 b+=`<line x1="${x2.toFixed(0)}" y1="${y2.toFixed(0)}" x2="${x.toFixed(0)}" y2="${y.toFixed(0)}" stroke="url(#s${i})" stroke-width="3.2" stroke-linecap="round"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="4.5" fill="#fff"/>`}return SV(w,h,b,d)}
function orbit(w,h,col){const c=w/2,m=h/2;return SV(w,h,`<g transform="rotate(-9 ${c} ${m})"><ellipse cx="${c}" cy="${m}" rx="${w*.47}" ry="${h*.3}" fill="none" stroke="url(#ob)" stroke-width="3.5"/><ellipse cx="${c}" cy="${m}" rx="${w*.43}" ry="${h*.25}" fill="none" stroke="${col}" stroke-width="1.4" opacity=".5"/><circle cx="${c+w*.47*.82}" cy="${m-h*.3*.57}" r="9" fill="#fff"/><circle cx="${c+w*.47*.82}" cy="${m-h*.3*.57}" r="26" fill="url(#og)" opacity=".7"/></g>`,
  `<linearGradient id="ob" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${col}" stop-opacity="0"/><stop offset=".5" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity=".1"/></linearGradient>`+RG('og',col,col,.5,.5,.5,.9,0))}
function clouds(w,h,col,op,seed,blur=7){const r=rnd(seed);let b='';for(let k=0;k<9;k++){const cx=r()*w,cy=h*(.35+r()*.55),s=60+r()*90;for(let j=0;j<5;j++)b+=`<ellipse cx="${(cx+(j-2)*s*.55).toFixed(0)}" cy="${(cy+(j%2?-1:1)*s*.12).toFixed(0)}" rx="${(s*(.7+r()*.5)).toFixed(0)}" ry="${(s*.38).toFixed(0)}" fill="${col}" opacity="${op}"/>`}
 return SV(w,h,`<g filter="url(#cb)">${b}</g>`,`<filter id="cb" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="${blur}"/></filter>`)}
function temple(w,h,col,op,sides='both'){const one=(cx,bw,bh)=>{let s='',y=h,t=bw;const tiers=5,th=bh*.14;s+=`<rect x="${cx-bw/2}" y="${h-bh*.3}" width="${bw}" height="${bh*.3}"/>`;y=h-bh*.3;
  for(let i=0;i<tiers;i++){t=bw*(.86-i*.13);s+=`<path d="M${cx-t/2-6} ${y}H${cx+t/2+6}L${cx+t/2} ${y-th}H${cx-t/2}Z"/><rect x="${cx-t*.18}" y="${y-th}" width="${t*.36}" height="${th*.5}" opacity=".0"/>`;y-=th}
  s+=`<path d="M${cx-t*.4} ${y}Q${cx} ${y-bh*.28} ${cx+t*.4} ${y}Z"/><rect x="${cx-2.5}" y="${y-bh*.28-bh*.12}" width="5" height="${bh*.14}"/><circle cx="${cx}" cy="${y-bh*.28-bh*.13}" r="${bw*.05}"/>`;return s};
 let b='';const L=sides!=='right',Rr=sides!=='left';
 if(L){b+=one(110,150,h*.82)+one(250,90,h*.52)+one(-10,120,h*.6)}
 if(Rr){b+=one(w-110,150,h*.8)+one(w-250,90,h*.5)+one(w+10,120,h*.62)}
 return SV(w,h,`<g fill="${col}" opacity="${op}">${b}</g>`)}
function lotus(sz,p,fill,line){const c=sz/2,L=[[-72,-50,-28,-8,14,36,58,80],[-50,-25,0,25,50],[-24,0,24]];let b='';
 [[0,.95,'#'],[1,.78],[2,.6]].forEach(([li,sc])=>{L[li].forEach(a=>{b+=`<g transform="translate(${c} ${sz*.9}) rotate(${a}) scale(${sz*sc*.5})"><path d="M0 0C-.2 -.22 -.17 -.6 0 -.95C.17 -.6 .2 -.22 0 0Z" fill="${fill||'url(#gd)'}" stroke="${line||p.g2}" stroke-width="${.012/ (sc*.5)*1}" stroke-linejoin="round"/><path d="M0 -.08C-.04 -.3 -.03 -.5 0 -.7" fill="none" stroke="${line||p.g2}" stroke-width=".008" opacity=".6"/></g>`})});
 return SV(sz,sz,b,GOLD(p),'xMidYMid meet')}
function corner(sz,col,k){const sx=k%2?-1:1,sy=k>1?-1:1;return SV(sz,sz,`<g transform="translate(${k%2?sz:0} ${k>1?sz:0}) scale(${sx} ${sy}) scale(${sz/180})" fill="none" stroke="${col}" stroke-linecap="round" stroke-width="3.4"><path d="M10 150C10 60 60 10 150 10"/><path d="M28 116C28 62 62 28 116 28" stroke-width="2"/><path d="M10 40C30 40 44 28 46 10" stroke-width="2.6"/><path d="M40 10C40 30 52 44 70 46M58 74C72 84 82 98 80 116M74 58C84 72 98 82 116 80" stroke-width="2.2"/><circle cx="150" cy="10" r="5" fill="${col}"/><circle cx="10" cy="150" r="5" fill="${col}"/><path d="M26 26L38 38L26 50L14 38Z" fill="${col}" stroke="none"/><circle cx="64" cy="64" r="4" fill="${col}" stroke="none"/></g>`,'','xMidYMid meet')}
function gamosa(w,h,p){let b=`<rect width="${w}" height="${h}" fill="#fff6e6"/><rect width="${w}" height="${h*.22}" fill="#c1121f"/><rect y="${h*.78}" width="${w}" height="${h*.22}" fill="#c1121f"/><rect y="${h*.28}" width="${w}" height="${h*.04}" fill="#1b1b1b"/><rect y="${h*.68}" width="${w}" height="${h*.04}" fill="#1b1b1b"/>`;const m=h*.36,s=h*1.1;
 for(let x=s/2;x<w;x+=s){b+=`<path d="M${x} ${h/2-m}L${x+m*.9} ${h/2}L${x} ${h/2+m}L${x-m*.9} ${h/2}Z" fill="#c1121f"/><circle cx="${x}" cy="${h/2}" r="${m*.25}" fill="#fff6e6"/><circle cx="${x+s/2}" cy="${h/2}" r="${m*.2}" fill="#1b1b1b"/>`}
 return SV(w,h,b)}
function hills(w,h,c1,c2,c3){return SV(w,h,`<path d="M0 ${h*.55}C150 ${h*.1} 300 ${h*.2} 470 ${h*.5}C600 ${h*.75} 760 ${h*.2} 900 ${h*.3}C1000 ${h*.36} 1040 ${h*.45} ${w} ${h*.4}V${h}H0Z" fill="${c1}"/><path d="M0 ${h*.78}C200 ${h*.4} 380 ${h*.55} 560 ${h*.72}C740 ${h*.88} 900 ${h*.5} ${w} ${h*.62}V${h}H0Z" fill="${c2}"/><path d="M0 ${h*.92}C260 ${h*.7} 520 ${h*.95} 780 ${h*.82}C900 ${h*.76} 1000 ${h*.8} ${w} ${h*.86}V${h}H0Z" fill="${c3}"/>`)}

/* ---------- element builders ---------- */
const T=o=>E({t:'text',ff:FN,fs:30,color:'#ffffff',al:'c',lh:1.4,va:1,fit:1,txt:'',...o});
const Rc=o=>E({t:'rect',...o});
const Im=(svg,o)=>E({t:'img',src:reg(svg),...o});
const gold3d=p=>`0 3px 0 ${p.g2},0 6px 0 ${mix(p.g2,'#000000',.45)},0 12px 26px rgba(0,0,0,.55)`;
const zart=(k,x,y,s,c1,c2,gc,key)=>E({t:'art',key:key||'z'+k,ic:1,x:Math.round(x),y:Math.round(y),w:s,h:s,c1,c2,gc,gl:Z[k]+'︎'});
function signRing(cx,cy,sz,c1,c2,gc,isz,o=-75){const X=[],R=sz*.40;for(let k=0;k<12;k++){const a=(o+k*30)*Math.PI/180;X.push(zart(k,cx+Math.cos(a)*R-isz/2,cy+Math.sin(a)*R-isz/2,isz,c1,c2,gc))}return X}
function photoEls(c,box,shape){if(!c.photo||!IMG[c.photo])return[];const p=PAL[c.pal],ar=c.par||.8;
 if(c.pt){let w=box.w,h=w/ar;if(h>box.h){h=box.h;w=h*ar}return[E({t:'img',key:'photo',src:c.photo,x:Math.round(box.x+(box.w-w)/2),y:Math.round(box.y+box.h-h),w:Math.round(w),h:Math.round(h),sd:0})]}
 return[E({t:'img',key:'photo',src:c.photo,x:box.x,y:box.y,w:box.w,h:box.h,r:shape||'999px 999px 0 0',bw:7,bc:p.g,fx:{of:'cover'}})]}
function hero(c,cx,cy,sz,p,ink){if(c.photo&&IMG[c.photo])return[];
 if(c.hero>=0)return[zart(c.hero,cx-sz/2,cy-sz/2,sz,ink?mix(p.g,'#ffffff',.5):p.g,ink?p.g:p.g2,ink?p.a:'#ffffff','hero')];
 return[Im(sun(Math.round(sz*1.1),p),{key:'sun',x:Math.round(cx-sz*.55),y:Math.round(cy-sz*.55),w:Math.round(sz*1.1),h:Math.round(sz*1.1)})]}

/* ---------- copy ---------- */
function words(c){const wk=c.period==='weekly',m=MON[c.month];
 return{lines:wk?'সাপ্তাহিক\nৰাশিফল':m+'\nমাহৰ\nৰাশিফল',kicker:wk?'আপোনাৰ সাপ্তাহিক':'আপোনাৰ মাহেকীয়া',
  sub:wk?'কেনেদৰে পাৰ হ’ব আপোনাৰ এইটো সপ্তাহ':'কেনেদৰে পাৰ হ’ব আপোনাৰ এইটো মাহ',
  ribbon:wk?'এই সপ্তাহত মোৰ ৰাশিত কি আছে?':'মোৰ ৰাশিত কি আছে?',plaque:'১২টা ৰাশিৰ সম্পূৰ্ণ বিশ্লেষণ',swipe:'সোৱাইপ কৰি আপোনাৰ ৰাশি চাওক →'}}
const W=(c,k)=>(c.ov&&c.ov[k]!=null&&c.ov[k]!=='')?c.ov[k]:words(c)[k];
const TOP=['প্ৰেম','ধন','চাকৰি','শিক্ষা'],PQ=[['heart','প্ৰেম'],['case','চাকৰি'],['money','ধন'],['book','শিক্ষা'],['shield','স্বাস্থ্য']];
const dateTxt=c=>'{{week}}';

/* ---------- STYLE 1 · Cosmic Gold (monthly poster look) ---------- */
function cosmic(c){const p=PAL[c.pal],X=[],L=c.period==='weekly';
 X.push(Im(cosmos(1080,1350,p,5),{key:'bg',w:1080,h:1350}));
 if(c.gfx!=='clean'){X.push(Im(bokeh(1080,1350,p,4,22),{key:'g1',w:1080,h:1350}),Im(shoot(640,360,'#ffffff',3),{key:'g2',x:20,y:120,w:640,h:360}),Im(orbit(780,330,p.g),{key:'g3',x:-70,y:330,w:780,h:330}))}
 X.push(Im(wheel(680,p.g,.9,1),{key:'wheel',x:450,y:25,w:680,h:680}));
 signRing(790,365,680,p.g,p.g2,'#ffffff',96).forEach(e=>X.push(e));
 hero(c,790,365,330,p).forEach(e=>X.push(e));
 photoEls(c,{x:520,y:90,w:560,h:760}).forEach(e=>X.push(e));
 X.push(Rc({key:'chip',x:40,y:40,w:L?620:420,h:74,r:14,bg:mix(p.a,'#000000',.2),bw:3,bc:p.g}));
 X.push(T({key:'week',txt:dateTxt(c),x:70,y:40,w:L?560:360,h:74,fs:34,b:1,color:mix(p.g,'#ffffff',.55)}));
 X.push(T({key:'d1',txt:'◆',x:40,y:40,w:34,h:74,fs:18,color:p.g}),T({key:'d2',txt:'◆',x:L?626:386,y:40,w:34,h:74,fs:18,color:p.g}));
 const ls=W(c,'lines').split('\n').filter(Boolean),n=Math.min(3,ls.length),H=n===3?196:250,y0=n===3?140:170;
 ls.forEach((l,i)=>X.push(T({key:'t'+i,txt:l,x:36,y:y0+i*(H-6),w:600,h:H,fs:n===3?170:200,b:1,fw:900,fitw:1,color:p.g,tsh:gold3d(p),al:'l',lh:1.3})));
 X.push(Im(ribbon(p),{key:'rib',x:10,y:764,w:680,h:134}));
 X.push(T({key:'rt',txt:W(c,'ribbon'),x:96,y:778,w:510,h:80,fs:40,b:1,color:'#ffffff',tsh:'0 2px 0 rgba(0,0,0,.35)'}));
 X.push(T({key:'topics',txt:TOP.join('  ◆  '),x:30,y:910,w:660,h:68,fs:38,b:1,color:'#ffffff',al:'l'}));
 X.push(Im(plaque(1000,300,p),{key:'plq',x:40,y:1010,w:1000,h:300}));
 X.push(T({key:'ph',txt:W(c,'plaque'),x:80,y:1026,w:920,h:78,fs:46,b:1,color:p.g,tsh:'0 2px 0 rgba(0,0,0,.4)'}));
 PQ.forEach(([k,l],i)=>{X.push(Im(ico(k,p),{key:'pi'+i,x:40+i*200+52,y:1124,w:96,h:96}),T({key:'pl'+i,txt:l,x:40+i*200+8,y:1228,w:184,h:56,fs:32,b:1,color:mix(p.g,'#ffffff',.7)}))});
 X.push(T({key:'hd',txt:'{{handle}}',x:290,y:1312,w:500,h:34,fs:22,b:1,color:p.g,op:.9}));
 return{X,bg:p.a}}

/* ---------- STYLE 2 · Parchment + Cosmos (weekly poster look) ---------- */
function parchCosmos(c,light){const p=PAL[c.pal],X=[],ink=p.a,H=500,pc=light?'#fff4e4':p.a;
 if(light){X.push(Rc({key:'bg',w:1080,h:1350,bg:'#fff6ea',bg2:'#ffd9b5'}))}
 else X.push(Im(cosmos(1080,1350,p,9),{key:'bg',w:1080,h:1350}));
 if(c.gfx!=='clean'){if(light){X.push(Im(clouds(1080,420,'#ffffff',.55,5),{key:'g1',x:0,y:930,w:1080,h:420}),Im(temple(1080,260,p.g2,.28),{key:'g2',x:0,y:1090,w:1080,h:260}),Im(bokeh(1080,1350,p,6,16,p.g2),{key:'g3',w:1080,h:1350,op:.7}),Im(constellation(300,330,p.g2,12,8),{key:'g4',x:20,y:540,w:300,h:330,op:.45}),Im(constellation(300,330,p.g2,15,8),{key:'g5',x:760,y:780,w:300,h:330,op:.45}))}
  else{X.push(Im(bokeh(1080,1350,p,6,24),{key:'g1',w:1080,h:1350}),Im(constellation(300,330,p.g,12,8),{key:'g2',x:20,y:760,w:300,h:330}),Im(constellation(300,330,p.g,15,8),{key:'g3',x:780,y:800,w:300,h:330}),Im(shoot(700,330,'#ffffff',9),{key:'g4',x:300,y:480,w:700,h:330}),Im(clouds(1080,300,mix(p.n1,'#000000',.2),.55,7),{key:'g5',x:0,y:1090,w:1080,h:300}),Im(temple(1080,270,mix(p.g,p.a,.35),.55),{key:'g6',x:0,y:1080,w:1080,h:270}))}}
 const wc=light?p.g2:p.g;
 X.push(Im(wheel(800,wc,light?.55:.75,1),{key:'wheel',x:140,y:480,w:800,h:800}));
 if(light){X.push(Im(mandala(900,p.g2,.18),{key:'mand',x:90,y:430,w:900,h:900}))}
 signRing(540,880,800,light?mix(p.g,'#ffffff',.55):p.g,light?p.g:p.g2,light?p.a:'#ffffff',104,-80).forEach(e=>X.push(e));
 if(!light){X.push(Im(planet(180,'#7aa7ff',p.n2,0),{key:'pl1',x:40,y:560,w:180,h:180}),Im(planet(200,'#ffb347',p.t,1),{key:'pl2',x:840,y:540,w:200,h:200}),Im(planet(110,'#ff8fd0',p.n1,0),{key:'pl3',x:900,y:900,w:110,h:110}))}
 hero(c,540,880,380,p,light).forEach(e=>X.push(e));
 photoEls(c,{x:230,y:560,w:620,h:790}).forEach(e=>X.push(e));
 X.push(Im(parch(H,p,light?4:3),{key:'parch',w:1080,h:H}));
 X.push(Rc({key:'k1',x:90,y:60,w:150,h:3,bg:p.g2}),Rc({key:'k2',x:840,y:60,w:150,h:3,bg:p.g2}));
 X.push(T({key:'kick',txt:'✦  '+W(c,'kicker')+'  ✦',x:230,y:34,w:620,h:64,fs:44,b:1,color:ink}));
 X.push(T({key:'title',txt:'ৰাশিফল',x:60,y:92,w:960,h:262,fs:210,b:1,fw:900,fitw:1,color:p.t,tsh:'0 5px 0 rgba(122,60,0,.28)',lh:1.3}));
 X.push(T({key:'sub',txt:W(c,'sub'),x:60,y:346,w:960,h:60,fs:36,color:mix(ink,'#000000',.2)}));
 X.push(Rc({key:'pill',x:90,y:412,w:900,h:74,r:37,bg:mix(p.a,'#000000',.1),bw:3,bc:p.g}));
 X.push(Im(ico('cal',p),{key:'cal',x:116,y:420,w:56,h:56}));
 X.push(T({key:'week',txt:dateTxt(c),x:190,y:412,w:770,h:74,fs:42,b:1,color:p.g}));
 X.push(T({key:'swipe',txt:W(c,'swipe'),x:210,y:1272,w:660,h:58,fs:30,b:1,color:p.a,bg:light?p.g:p.g,bw:0,r:31}));
 return{X,bg:light?'#fff6ea':p.a}}

/* ---------- STYLE 4 · Royal Mandala (centred, ornate) ---------- */
function royal(c){const p=PAL[c.pal],X=[];
 X.push(Rc({key:'bg',w:1080,h:1350,bg:mix(p.b,'#000000',.1),bg2:p.a}));
 X.push(Im(mandala(1180,p.g,.2),{key:'mand',x:-50,y:260,w:1180,h:1180}));
 X.push(Im(cosmos(1080,1350,p,21),{key:'stars',w:1080,h:1350,op:.35}));
 if(c.gfx!=='clean'){X.push(Im(bokeh(1080,1350,p,13,22),{key:'g1',w:1080,h:1350}),Im(constellation(320,300,p.g,21,8),{key:'g2',x:50,y:880,w:320,h:300,op:.7}),Im(constellation(320,300,p.g,23,8),{key:'g3',x:710,y:880,w:320,h:300,op:.7}),Im(temple(1080,200,p.g,.18),{key:'g4',x:0,y:1110,w:1080,h:200}))}
 X.push(Rc({key:'fr1',x:22,y:22,w:1036,h:1306,r:30,bw:5,bc:p.g}),Rc({key:'fr2',x:42,y:42,w:996,h:1266,r:20,bw:1.5,bc:p.g,op:.7}));
 if(c.gfx!=='clean'){[[30,30],[900,30],[30,1170],[900,1170]].forEach(([x,y],k)=>X.push(Im(corner(150,p.g,k),{key:'cn'+k,x,y,w:150,h:150})))}
 X.push(T({key:'kick',txt:W(c,'kicker'),x:140,y:84,w:800,h:70,fs:48,b:1,color:mix(p.g,'#ffffff',.55)}));
 X.push(T({key:'title',txt:'ৰাশিফল',x:60,y:140,w:960,h:270,fs:220,b:1,fw:900,fitw:1,color:p.g,tsh:gold3d(p),lh:1.3}));
 X.push(Im(divider(760,p),{key:'div',x:160,y:416,w:760,h:36}));
 X.push(Rc({key:'pill',x:220,y:468,w:640,h:76,r:38,bg:mix(p.a,'#000000',.2),bw:3,bc:p.g}));
 X.push(T({key:'week',txt:dateTxt(c),x:250,y:468,w:580,h:76,fs:40,b:1,color:p.g}));
 X.push(Im(wheel(600,p.g,.9,1),{key:'wheel',x:240,y:560,w:600,h:600}));
 X.push(Rc({key:'disc',x:315,y:635,w:450,h:450,r:'50%',bg:mix(p.b,'#000000',.25),bw:6,bc:p.g}));
 hero(c,540,860,280,p).forEach(e=>X.push(e));
 photoEls(c,{x:315,y:635,w:450,h:450},'50%').forEach(e=>X.push(e));
 signRing(540,860,600,p.g,p.g2,'#ffffff',76,-90).forEach(e=>X.push(e));
 TOP.forEach((l,i)=>X.push(T({key:'tp'+i,txt:l,x:62+i*236,y:1190,w:216,h:68,fs:34,b:1,color:p.g,r:35,bw:2.5,bc:p.g,bg:mix(p.a,'#000000',.25)})));
 X.push(T({key:'sub',txt:W(c,'plaque'),x:100,y:1268,w:880,h:46,fs:28,color:mix(p.g,'#ffffff',.6)}));
 return{X,bg:p.a}}

/* ---------- STYLE 5 · Sunrise (warm, friendly) ---------- */
function sunrise(c){const p=PAL[c.pal],X=[];
 X.push(Rc({key:'bg',w:1080,h:1350,bg:p.b,bg2:mix(p.g,p.b,.5)}));
 X.push(Im(rays(1080,1350,'#ffffff'),{key:'rays',w:1080,h:1350}));
 X.push(Im(sun(760,p),{key:'sun',x:310,y:140,w:760,h:760}));
 X.push(T({key:'kick',txt:W(c,'kicker'),x:50,y:56,w:520,h:64,fs:42,b:1,color:'#ffffff',al:'l'}));
 X.push(T({key:'title',txt:'ৰাশিফল',x:30,y:112,w:700,h:250,fs:200,b:1,fw:900,fitw:1,color:'#ffffff',al:'l',tsh:`0 6px 0 ${mix(p.a,'#000000',.1)},0 14px 24px rgba(0,0,0,.35)`,lh:1.3}));
 X.push(T({key:'week',txt:dateTxt(c),x:50,y:370,w:L(c)?640:480,h:72,fs:38,b:1,color:p.a,bg:'#ffffff',r:36}));
 hero(c,760,560,330,p).forEach(e=>X.push(e));
 photoEls(c,{x:500,y:300,w:560,h:660}).forEach(e=>X.push(e));
 if(c.gfx!=='clean'){X.push(Im(clouds(1080,260,'#ffffff',.45,3),{key:'g1',x:0,y:520,w:1080,h:260}),Im(hills(1080,200,mix(p.b,'#000000',.45),mix(p.b,'#000000',.25),mix(p.b,p.g,.15)),{key:'g2',x:0,y:600,w:1080,h:200}),Im(bokeh(1080,800,p,8,16,'#ffffff'),{key:'g3',w:1080,h:800}))}
 X.push(Im(wave(1080,700,'#fff8ec',90),{key:'wave',x:0,y:700,w:1080,h:700}));
 X.push(T({key:'sub',txt:W(c,'ribbon'),x:60,y:800,w:960,h:80,fs:48,b:1,color:p.a}));
 const cols=['#e11d48','#2563eb','#059669','#d97706'];
 TOP.forEach((l,i)=>{const x=60+(i%2)*490,y=920+Math.floor(i/2)*150;X.push(Rc({key:'cd'+i,x,y,w:470,h:126,r:30,bg:mix(cols[i],'#ffffff',.88),bw:3,bc:cols[i]}),Rc({key:'ci'+i,x:x+20,y:y+20,w:86,h:86,r:'50%',bg:cols[i]}),Im(ico(['heart','money','case','book'][i],p,'#ffffff','#ffffff'),{key:'cg'+i,x:x+36,y:y+36,w:54,h:54}),T({key:'cl'+i,txt:l,x:x+120,y:y+10,w:330,h:106,fs:46,b:1,color:mix(cols[i],'#000000',.35),al:'l'}))});
 X.push(T({key:'pq',txt:W(c,'plaque'),x:60,y:1214,w:960,h:62,fs:36,b:1,color:'#ffffff',bg:p.b,r:31}));
 X.push(T({key:'hd',txt:'{{handle}}',x:290,y:1280,w:500,h:30,fs:20,b:1,color:p.b}));
 if(c.gfx!=='clean'){X.push(Im(gamosa(1080,38,p),{key:'gm1',x:0,y:1312,w:1080,h:38}),Im(gamosa(1080,26,p),{key:'gm2',x:0,y:0,w:1080,h:26}))}
 return{X,bg:'#fff8ec'}}
const L=c=>c.period==='weekly';

/* ---------- STYLE 6 · Minimal Ivory (editorial) ---------- */
function ivory(c){const p=PAL[c.pal],X=[],ink=p.a,gold=p.g2;
 X.push(Rc({key:'bg',w:1080,h:1350,bg:'#fbf6ea',bg2:'#f3e9d0'}));
 X.push(Rc({key:'fr',x:36,y:36,w:1008,h:1278,bw:1.5,bc:gold}));
 if(c.gfx!=='clean'){X.push(Im(constellation(420,360,p.g2,31,9),{key:'g1',x:620,y:170,w:420,h:360,op:.35}),Im(lotus(190,p),{key:'g2',x:860,y:150,w:190,h:190}),Im(temple(1080,200,p.g2,.10),{key:'g3',x:0,y:1090,w:1080,h:200}))}
 const hz=c.hero>=0?c.hero:4;X.push(E({t:'art',key:'wm',ic:1,x:300,y:330,w:860,h:860,c1:mix(p.g,'#ffffff',.6),c2:mix(p.g,'#ffffff',.3),gc:p.g2,gl:Z[hz]+'︎',op:.22}));
 X.push(T({key:'kick',txt:W(c,'kicker').replace('আপোনাৰ ',''),x:80,y:84,w:520,h:56,fs:34,b:1,color:gold,al:'l'}));
 X.push(T({key:'week',txt:dateTxt(c),x:520,y:84,w:480,h:56,fs:30,color:ink,al:'r'}));
 X.push(Rc({key:'ln',x:80,y:150,w:920,h:3,bg:ink}));
 const ls=W(c,'lines').split('\n').filter(Boolean),n=Math.min(3,ls.length);ls.forEach((l,i)=>X.push(T({key:'t'+i,txt:l,x:70,y:180+i*(n===3?200:250),w:940,h:n===3?220:270,fs:n===3?170:210,b:1,fw:900,fitw:1,color:i===n-1?p.t:ink,al:'l',lh:1.3})));
 X.push(Rc({key:'ul',x:80,y:n===3?790:700,w:240,h:8,r:4,bg:p.g}));
 X.push(T({key:'sub',txt:W(c,'sub'),x:80,y:n===3?820:730,w:560,h:130,fs:34,color:'#4b4333',al:'l',lh:1.45}));
 TOP.forEach((l,i)=>X.push(T({key:'n'+i,txt:dg(i+1),x:80,y:(n===3?980:930)+i*66,w:54,h:54,r:'50%',bg:ink,fs:26,b:1,color:p.g}),T({key:'tp'+i,txt:l,x:150,y:(n===3?980:930)+i*66,w:380,h:54,fs:34,b:1,color:ink,al:'l'})));
 photoEls(c,{x:610,y:700,w:410,h:520}).forEach(e=>X.push(e));
 X.push(Rc({key:'ln2',x:80,y:1258,w:920,h:2,bg:ink}));
 for(let k=0;k<12;k++)X.push(zart(k,128+k*70,1264,52,mix(p.g,'#ffffff',.6),p.g,ink));
 X.push(T({key:'hd',txt:'{{handle}}',x:80,y:1228,w:920,h:30,fs:20,b:1,color:gold,al:'r'}));
 if(c.gfx!=='clean'){[[40,40],[976,40],[40,1250],[976,1250]].forEach(([x,y],k)=>X.push(Im(corner(64,p.g2,k),{key:'cn'+k,x,y,w:64,h:64})));X.push(Im(gamosa(1080,26,p),{key:'gm1',x:0,y:1324,w:1080,h:26}),Im(gamosa(1080,26,p),{key:'gm2',x:0,y:0,w:1080,h:26}))}
 return{X,bg:'#fbf6ea'}}

/* ---------- Premium artwork covers (Visual Asset Pack backgrounds) ---------- */
const PK=[['cosmos-wheel','Cosmic wheel','d',700,1270,70,1010],['parchment-temple','Parchment temple','l',300,1010,90,990],['planets','Planets & orrery','d',440,1030,70,740],['sunrise-gamosa','Sunrise & gamosa','w',100,720,80,1000],['love','Love & romance','d',320,910,80,1000],['career','Career & growth','d',230,820,80,1000],['meditation','Meditation','d',430,1010,80,1000],['parchment-bells','Parchment & bells','l',290,1020,80,800],['red-gamosa','Red gamosa','d',320,980,80,780],
 ['cosmic-navy','Cosmic navy wheel','d',780,1290,70,1010],['ivory-temple','Ivory temple wheel','l',300,900,90,990],['teal-orbit','Teal orbits','d',480,1100,70,1010],['purple-moon','Purple moon phases','d',470,1050,80,1000],['purple-wheel','Purple mandala wheel','d',640,1200,70,1010],['golden-clouds','Golden clouds','w',560,1100,80,1000],['blue-ring','Blue zodiac ring','d',340,940,150,1010],['violet-moon','Violet moon sky','d',420,1050,70,760],['temple-arch','Temple arch','d',200,790,100,980],['parchment-filigree','Parchment filigree','l',300,1000,110,970],['navy-frame','Navy frame','d',280,1050,120,960],['lotus-purple','Purple lotus','d',240,800,80,1000]];
const PKT={d:{k:'#f3e3b0',t:'#f6c85f',s:'#ece8fa',pill:'#f6c85f',pi:'#2a1a00',tsh:'0 4px 18px rgba(0,0,0,.55)'},l:{k:'#8a2a14',t:'#1c2358',s:'#3b3550',pill:'#1c2358',pi:'#f6e3a8',tsh:'none'},w:{k:'#5a1d00',t:'#3a0f00',s:'#4a1d00',pill:'#3a0f00',pi:'#ffe3a1',tsh:'0 2px 10px rgba(255,220,150,.45)'}};
function pack(c){const i=Math.max(0,Math.min(PK.length-1,c.pbg|0)),[nm,,tn,y0,y1,x0,x1]=PK[i],k=PKT[tn],X=[],w=x1-x0;
 IMG['pk:bg-'+nm]='assets/pack/bg-'+nm+'.jpg';
 X.push(Rc({key:'bg',w:1080,h:1350,bg:tn==='l'?'#f3e6c4':'#0b1030'}));
 X.push(E({t:'img',key:'pkbg',src:'pk:bg-'+nm,x:0,y:0,w:1080,h:1350,fx:{of:'cover'}}));
 const al=x0>200?'l':(w<760?'l':'c');
 X.push(T({key:'kick',txt:W(c,'kicker').replace('আপোনাৰ ',''),x:x0,y:y0,w:w,h:56,fs:36,b:1,color:k.k,al,tsh:k.tsh}));
 const ls=W(c,'lines').split('\n').filter(Boolean),n=Math.min(3,ls.length),fs=Math.min(n===3?150:190,Math.floor((y1-y0-64-10-140-70)/n/1.3)),lh=Math.round(fs*1.3);
 ls.slice(0,n).forEach((l,j)=>X.push(T({key:'t'+j,txt:l,x:x0-10,y:y0+64+j*lh,w:w+20,h:lh+10,fs,b:1,fw:900,fitw:1,color:k.t,al,lh:1.3,tsh:k.tsh})));
 let y=y0+64+n*lh+10;
 X.push(T({key:'sub',txt:W(c,'sub'),x:x0,y,w:w,h:110,fs:34,color:k.s,al,lh:1.4,tsh:k.tsh}));y+=130;
 X.push(T({key:'week',txt:dateTxt(c),x:al==='c'?(1080-520)/2:x0,y,w:520,h:64,r:32,bg:k.pill,fs:30,b:1,color:k.pi,al:'c'}));
 X.push(T({key:'hd',txt:'{{handle}}',x:x0,y:1272,w:w,h:36,fs:22,b:1,color:k.k,al,tsh:k.tsh}));
 return{X,bg:tn==='l'?'#f3e6c4':'#0b1030'}}

const STYLES={
 cosmic:{n:'Cosmic Gold',d:'Dark galaxy · zodiac wheel · gold plaque',f:cosmic},
 parch:{n:'Parchment Cosmos',d:'Parchment header · starfield · planets',f:c=>parchCosmos(c,0)},
 ivorysky:{n:'Parchment Light',d:'Warm ivory · ink wheel · soft & airy',f:c=>parchCosmos(c,1)},
 royal:{n:'Royal Mandala',d:'Centred · mandala · double gold frame',f:royal},
 sunrise:{n:'Sunrise',d:'Bright sun rays · colourful topic cards',f:sunrise},
 ivory:{n:'Minimal Editorial',d:'Clean ivory · big serif · numbered list',f:ivory},
 pack:{n:'Premium Artwork',d:'Painted backgrounds from the asset pack · pick one below',f:pack}};

/* ---------- build ---------- */
function build(c){c=Object.assign({style:'cosmic',period:'weekly',pal:'midnight',month:new Date().getMonth(),hero:-1,ov:{}},c);
 const S=STYLES[c.style]||STYLES.cosmic,r=S.f(c),X=window.ADAPT(r.X),wk=c.period==='weekly',tag=wk?'সাপ্তাহিক ৰাশিফল':'মাহেকীয়া ৰাশিফল';
 return{bg:r.bg,th:0,els:X,cover:JSON.parse(JSON.stringify(c)),
  cap:`${tag} ✨\n{{week}}\n\n${W(c,'sub')}? ১২টা ৰাশিৰ সম্পূৰ্ণ বিশ্লেষণ — প্ৰেম, ধন, চাকৰি, শিক্ষা আৰু স্বাস্থ্য 👉\n\n#ৰাশিফল #${wk?'weeklyhoroscope':'monthlyhoroscope'} #assam #astrology`}}

/* ---------- editor hooks: font weight / custom shadow ---------- */
const pe=paintEl;paintEl=function(n,el){pe(n,el);if(el.t==='text'&&(el.fw||el.tsh||el.fitw)){const i=n.firstChild;if(i&&i.className==='in'){if(el.fw)i.style.fontWeight=el.fw;if(el.tsh)i.style.textShadow=el.tsh;
  let f=el.fs;if(el.fitw){i.style.whiteSpace='nowrap';i.style.width='max-content';i.style.fontSize=f+'px';while(i.offsetWidth>el.w-10&&f>14){f--;i.style.fontSize=f+'px'}i.style.width='100%'}
  if(el.fit){i.style.fontSize=f+'px';while(i.offsetHeight>el.h&&f>12){f--;i.style.fontSize=f+'px'}}}}};
const sn=snap;snap=async function(pi=cur){try{await Promise.all([400,600,700,800,900].map(w=>document.fonts.load(`${w} 24px "${FN}"`)))}catch(e){}return sn(pi)};
const rbo=rebuild;rebuild=function(pi,ti){const pg=P[pi];if(pg&&pg.cover){const r=build(pg.cover);pg.els=r.els;pg.bg=r.bg;pg.cap=pg.cap||r.cap;return}rbo(pi,ti)};

/* ---------- Cover Studio dialog ---------- */
const css=document.createElement('style');css.textContent=`
#md.cs .bx{position:relative;width:min(1180px,97vw);height:min(880px,92vh);max-height:none;padding:0;display:grid;grid-template-columns:minmax(300px,380px) minmax(0,1fr);grid-template-rows:minmax(0,1fr);overflow:hidden}
#md.cs .cl{padding:18px 18px 12px;overflow:auto;border-right:1px solid var(--bd);display:flex;flex-direction:column;gap:2px}
#md.cs .cr2{padding:18px;overflow:auto;background:var(--bg);display:flex;flex-direction:column;gap:14px;align-items:center}
#md.cs h3{margin:0 0 2px;font-size:20px}#md.cs .sb2{color:var(--mu);font-size:12.5px;margin:0 0 10px}
#md.cs label{display:block;font-size:12px;color:var(--mu);margin:10px 0 3px;font-weight:600}
#md.cs input[type=text],#md.cs input[type=date],#md.cs input[type=number],#md.cs select,#md.cs textarea{width:100%;padding:9px 10px;border:1px solid var(--bd);border-radius:10px;background:var(--bg);color:var(--tx);font:inherit;min-height:40px}
#md.cs textarea{min-height:76px;line-height:1.45;resize:vertical}
#md.cs .seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:var(--bg);padding:4px;border-radius:12px}
#md.cs .seg button{border:0;background:none;padding:10px 6px;border-radius:9px;font-weight:700;min-height:44px}#md.cs .seg button.on{background:var(--ac);color:#fff;box-shadow:0 2px 8px rgba(80,40,200,.35)}
#md.cs .g2c{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#md.cs .pal{display:flex;gap:8px;flex-wrap:wrap}#md.cs .pal button{width:44px;height:44px;border-radius:50%;padding:0;border:3px solid var(--sf);box-shadow:0 0 0 1.5px var(--bd)}#md.cs .pal button.on{box-shadow:0 0 0 3px var(--ac)}
#md.cs .sty{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%}
#md.cs .sty button{padding:0;border:2px solid transparent;border-radius:12px;overflow:hidden;background:var(--sf);text-align:left;position:relative}#md.cs .sty button.on{border-color:var(--ac);box-shadow:0 0 0 3px rgba(124,58,237,.25)}
#md.cs .sty .th2{position:relative;aspect-ratio:4/5;overflow:hidden;background:#222}#md.cs .sty .th2 .c2{position:absolute;left:0;top:0;width:1080px;height:1350px;transform-origin:0 0}
#md.cs .sty .th2 .el{pointer-events:none}#md.cs .sty b{display:block;padding:6px 8px 0;font-size:12.5px}#md.cs .sty small{display:block;padding:0 8px 7px;color:var(--mu);font-size:11px}
#md.cs .pv2{position:relative;border-radius:12px;overflow:hidden;box-shadow:0 14px 50px rgba(20,10,60,.4);background:#222;flex:0 0 auto}
#md.cs .pv2 .c2{position:absolute;left:0;top:0;width:1080px;height:1350px;transform-origin:0 0}#md.cs .pv2 .el{pointer-events:none}
#md.cs .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;position:sticky;bottom:0;background:var(--sf);padding:10px 0 4px}
#md.cs .acts button{flex:1 1 140px;min-height:44px;font-weight:700}
#md.cs .ph2{display:flex;gap:8px;align-items:center}#md.cs .ph2 button{min-height:40px}#md.cs .ph2 small{color:var(--mu);font-size:11.5px;line-height:1.3}
#md.cs .x{position:absolute;right:10px;top:8px;background:var(--sf)!important;border-radius:50%!important;box-shadow:0 1px 6px rgba(0,0,0,.25);border:0;background:none;font-size:20px;width:40px;height:40px;z-index:2}
@media(max-width:860px){#md.cs .bx{grid-template-columns:1fr;grid-template-rows:none;height:auto;max-height:94vh;overflow:auto}#md.cs .cl{border-right:0;overflow:visible}#md.cs .cr2{order:-1}}`;
document.head.appendChild(css);

const today=new Date();let CFG={style:'cosmic',period:'weekly',pal:'midnight',month:today.getMonth(),year:today.getFullYear(),hero:-1,photo:null,par:.8,pt:false,ov:{},ws:null,we:null,lbl:null};
try{const s=JSON.parse(localStorage.getItem('rashi_cover')||'null');if(s)Object.assign(CFG,s,{photo:null})}catch(e){}
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function defWeek(){const d=new Date(),dy=d.getDay();d.setDate(d.getDate()+(dy===0?1:1-dy));const e=new Date(d);e.setDate(e.getDate()+6);return[iso(d),iso(e)]}
const labelFor=c=>{if(c.period==='monthly')return MON[c.month]+' '+dg(c.year);const pd=x=>{const q=String(x||'').split('-').map(Number);return q.length===3&&q[0]?new Date(q[0],q[1]-1,q[2]):new Date(NaN)},a=pd(c.ws),b=pd(c.we);if(isNaN(a)||isNaN(b))return'';return`${dg(a.getDate())} ${MON[a.getMonth()]}ৰ পৰা ${dg(b.getDate())} ${MON[b.getMonth()]}লৈ`};
const detect=id=>new Promise(r=>{const im=new Image();im.onload=()=>{try{const s=Math.min(1,160/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,im.width*s|0);c.height=Math.max(1,im.height*s|0);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height).data;let t=0;for(let i=3;i<d.length;i+=4)if(d[i]<240)t++;r(t>d.length/4*.02)}catch(e){r(false)}};im.onerror=()=>r(false);im.src=IMG[id]});

function paintInto(box,pg,scale){box.innerHTML='';const c=document.createElement('div');c.className='c2';c.style.background=pg.bg;c.style.height=EX.h+'px';box.appendChild(c);pg.els.forEach(el=>{const n=document.createElement('div');n.className='el';c.appendChild(n);paintEl(n,el)});c.style.transform=`scale(${scale})`}

function studio(){
 if(!CFG.ws){[CFG.ws,CFG.we]=defWeek()}
 const cur0=P[cur]&&P[cur].cover;
 if(cur0){Object.assign(CFG,cur0,{ws:cur0.ws||CFG.ws,we:cur0.we||CFG.we});const ph=P[cur].els.find(e=>e.key==='photo');if(ph){CFG.photo=ph.src;detect(ph.src).then(t=>{CFG.pt=t;upd()})}}
 if(!cur0&&window.getSet){const g=getSet();if(g==='monthly'||g==='weekly'){if(CFG.period!==g)CFG.lbl=null;CFG.period=g}}
 CFG.lbl=CFG.lbl||null;
 const m=modal('');m.classList.add('cs');const bx=m.firstChild;bx.innerHTML=`<button class="x" id="cx" aria-label="Close">✕</button>
 <div class="cl"><h3>Cover Studio</h3><p class="sb2">Front page for weekly &amp; monthly rashifal — every element stays editable.</p>
  <label>Type</label><div class="seg" role="group" aria-label="Rashifal type"><button data-pd="weekly">সাপ্তাহিক · Weekly</button><button data-pd="monthly">মাহেকীয়া · Monthly</button></div>
  <div id="dwk"><div class="g2c"><div><label for="cws">From</label><input type="date" id="cws"></div><div><label for="cwe">To</label><input type="date" id="cwe"></div></div></div>
  <div id="dmo" class="g2c"><div><label for="cmo">Month</label><select id="cmo">${MON.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select></div><div><label for="cyr">Year</label><input type="number" id="cyr" min="2020" max="2100"></div></div>
  <label for="clb">Date text on cover <small style="font-weight:400">(also used as {{week}})</small></label><input type="text" id="clb">
  <label>Colour</label><div class="pal">${Object.entries(PAL).map(([k,v])=>`<button data-pl="${k}" title="${v.n}" aria-label="${v.n}" style="background:linear-gradient(135deg,${v.b},${v.a} 55%,${v.g})"></button>`).join('')}</div>
  <label for="cgf">Graphics</label><select id="cgf"><option value="rich">Rich — temples, lotus, stars, borders</option><option value="clean">Clean — fewer decorations</option></select>
  <label for="cpb">Artwork (Premium Artwork style)</label><select id="cpb">${PK.map((p,i)=>`<option value="${i}">${p[1]}</option>`).join('')}</select>
  <label for="chs">Centre figure <small style="font-weight:400">(when no photo)</small></label><select id="chs"><option value="-1">Golden sun</option>${SIGN.map((s,i)=>`<option value="${i}">${Z[i]}&#xFE0E; ${s}</option>`).join('')}</select>
  <label>Your photo</label><div class="ph2"><button id="cph">⬆ Upload</button><button id="cpx">Remove</button><small id="cpn">PNG with transparent background looks best (use <b>Remove BG</b> in the editor). Other photos get a gold arch frame.</small></div>
  <label for="ckk">Headline lines</label><textarea id="ckk" aria-label="Headline lines"></textarea>
  <label for="cka">Greeting line</label><input type="text" id="cka"><label for="ckb">Question / ribbon text</label><input type="text" id="ckb"><label for="ckc">Bottom line</label><input type="text" id="ckc">
  <label for="chd">Page handle <small style="font-weight:400">({{handle}})</small></label><input type="text" id="chd" placeholder="@yourpage">
  <div class="bar"><button id="crs">Reset wording</button></div>
  <div class="acts"><button class="pri" id="cin">＋ Insert as front page</button><button id="crp">⇄ Replace this slide</button><button id="cdl">⬇ PNG</button></div></div>
 <div class="cr2"><div class="pv2" id="cpv"></div><div class="sty" id="csty"></div></div><input type="file" id="cfp" accept="image/*" hidden>`;
 const q=s=>bx.querySelector(s);
 const fields=()=>{const w=words(CFG);q('#ckk').value=W(CFG,'lines');q('#cka').value=W(CFG,'kicker');q('#ckb').value=W(CFG,'ribbon');q('#ckc').value=W(CFG,'plaque');q('#clb').value=CFG.lbl!=null?CFG.lbl:labelFor(CFG)};
 const sync=()=>{bx.querySelectorAll('[data-pd]').forEach(b=>b.classList.toggle('on',b.dataset.pd===CFG.period));bx.querySelectorAll('[data-pl]').forEach(b=>b.classList.toggle('on',b.dataset.pl===CFG.pal));
  q('#dwk').style.display=CFG.period==='weekly'?'':'none';q('#dmo').style.display=CFG.period==='monthly'?'':'none';q('#cws').value=CFG.ws;q('#cwe').value=CFG.we;q('#cmo').value=CFG.month;q('#cyr').value=CFG.year;q('#chs').value=CFG.hero;q('#cgf').value=CFG.gfx||'rich';q('#cpb').value=CFG.pbg|0;q('#chd').value=V.handle||'';
  q('#cpx').style.display=CFG.photo?'':'none'};
 let tm2;const upd=()=>{clearTimeout(tm2);tm2=setTimeout(draw,60)};
 function lab(){V.week=q('#clb').value||labelFor(CFG)}
 function draw(){lab();const pw=Math.min(430,Math.max(240,(bx.querySelector('.cr2').clientWidth||430)-36)),pg=build(CFG);paintInto(q('#cpv'),pg,pw/1080);q('#cpv').style.width=pw+'px';q('#cpv').style.height=pw*EX.h/1080+'px';
  const sg=q('#csty');if(!sg.children.length)Object.entries(STYLES).forEach(([k,s])=>{const b=document.createElement('button');b.dataset.sk=k;b.innerHTML=`<div class="th2"></div><b>${s.n}</b><small>${s.d}</small>`;sg.appendChild(b)});
  sg.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.sk===CFG.style);const t=b.firstChild,pg2=build({...CFG,style:b.dataset.sk});paintInto(t,pg2,(t.clientWidth||120)/1080)});
  try{localStorage.setItem('rashi_cover',JSON.stringify({...CFG,photo:null}))}catch(e){}}
 const init=()=>{if(CFG.period==='monthly'||!CFG.lbl)CFG.lbl=null;fields();sync();draw()};
 bx.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.pd){CFG.period=b.dataset.pd;CFG.lbl=null;fields();sync();draw()}
  else if(b.dataset.pl){CFG.pal=b.dataset.pl;sync();draw()}
  else if(b.dataset.sk){CFG.style=b.dataset.sk;draw()}
  else if(b.id==='cx')m.remove();
  else if(b.id==='cph')q('#cfp').click();
  else if(b.id==='cpx'){CFG.photo=null;sync();draw()}
  else if(b.id==='crs'){CFG.ov={};CFG.lbl=null;fields();draw()}
  else if(b.id==='cin'||b.id==='crp')put(b.id==='crp');
  else if(b.id==='cdl')dlPng()});
 bx.addEventListener('input',e=>{const t=e.target,i=t.id;
  if(i==='cws'||i==='cwe'){CFG[i==='cws'?'ws':'we']=t.value;if(i==='cws'&&t.value){const q=t.value.split('-').map(Number),d=new Date(q[0],q[1]-1,q[2]);d.setDate(d.getDate()+6);CFG.we=iso(d);q('#cwe').value=CFG.we}CFG.lbl=null;q('#clb').value=labelFor(CFG)}
  else if(i==='cmo'){CFG.month=+t.value;CFG.ov.lines=null;fields()}else if(i==='cyr'){CFG.year=+t.value||CFG.year;CFG.lbl=null;q('#clb').value=labelFor(CFG)}
  else if(i==='clb'){CFG.lbl=t.value}
  else if(i==='chs')CFG.hero=+t.value;
  else if(i==='cgf')CFG.gfx=t.value;
  else if(i==='cpb'){CFG.pbg=+t.value;CFG.style='pack';if(typeof sync==='function')sync()}
  else if(i==='chd'){V.handle=t.value;persist()}
  else if(i==='ckk')CFG.ov.lines=t.value;else if(i==='cka')CFG.ov.kicker=t.value;else if(i==='ckb')CFG.ov.ribbon=t.value;else if(i==='ckc')CFG.ov.plaque=t.value;
  else return;upd()});
 q('#cfp').onchange=e=>{const f=e.target.files[0];if(!f)return;readImg(f,async(id,w,h)=>{CFG.photo=id;CFG.par=w/h;CFG.pt=await detect(id);sync();draw();q('#cpn').textContent=CFG.pt?'Transparent cut-out detected ✓ — placed as a cut-out.':'Normal photo — placed in a gold arch frame. Use Remove BG in the editor for a cut-out.'});e.target.value=''};
 function fin(pg){lab();pg.cover.ws=CFG.ws;pg.cover.we=CFG.we;pg.cover.year=CFG.year;pg.cover.lbl=CFG.lbl;return pg}
 function put(replace){const pg=fin(build(CFG));lab();
  if(replace){P[cur]=pg;sel=null}else{P.unshift(pg);R.unshift(['কভাৰ','Cover','✦','cover']);cur=0;sel=null}
  m.remove();render();commit();persist();toast(replace?'Cover applied to this slide':'Cover added as the first slide')}
 async function dlPng(){lab();const pg=fin(build(CFG));P.push(pg);const k=cur;try{const cv=await snap(P.length-1);dl(await toB(cv),`cover-${CFG.period}-${CFG.style}.${EX.fmt==='jpeg'?'jpg':'png'}`)}catch(x){alert('Export failed: '+x.message)}finally{P.pop();cur=k;render()}}
 init();document.fonts.load('800 40px "'+FN+'"').then(()=>document.fonts.ready).then(()=>{if(document.body.contains(m))draw()});
 new ResizeObserver(()=>{if(document.body.contains(m))upd()}).observe(bx.querySelector('.cr2'));
}

/* ---------- entry points ---------- */
const btn=document.createElement('button');btn.id='bCover';btn.className='cvb';btn.innerHTML='✦ Cover';btn.title='Cover Studio — weekly / monthly front page';btn.onclick=studio;$('bBulk').before(btn);
const nav=document.querySelector('.tools'),rb=document.createElement('button');rb.id='tCover';rb.dataset.cover='1';rb.title='Cover Studio';rb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h5"/><circle cx="14.5" cy="16.5" r="2"/></svg>Cover';rb.onclick=studio;nav.insertBefore(rb,nav.children[1]||null);
window.COVER={STYLES,PAL,build,open:studio,MON,dg,words,labelFor,CFG:()=>CFG};
})();
