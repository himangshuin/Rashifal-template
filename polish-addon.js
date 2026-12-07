/* UI polish layer (loaded last): design tokens, visible focus, touch targets, accessible names, reduced motion,
   gold-on-indigo header. Pure CSS + a few aria attributes — no behaviour is changed. */
(()=>{
const st=document.createElement('style');st.textContent=`
/* ---- tokens (semantic layer; components below only use these) ---- */
:root{--ac:#6d3df2;--ac2:#4f46e5;--gold:#ffd24d;--gold-ink:#3a2300;--ink-h:#1b0f4d;--focus:#ffb703;--tap:44px;--ease:cubic-bezier(.2,.7,.2,1);
 --font-bn:'Noto Serif Bengali','Noto Sans Bengali',serif}
:root[data-theme="dark"],:root:not([data-theme="light"]){--focus:#ffd24d}
@media (prefers-color-scheme:light){:root:not([data-theme="dark"]){--focus:#b45309}}
:root[data-theme="light"]{--focus:#b45309}
/* ---- header: deep indigo + gold primary action ---- */
header{background:linear-gradient(100deg,#1b0f4d,#2d1b7a 60%,#3b2a9e)!important;box-shadow:0 2px 16px rgba(20,10,70,.45)!important;padding:8px 14px!important;gap:6px!important}
header b{font-family:var(--font-bn);font-size:17px;letter-spacing:.2px}
.logo{background:linear-gradient(135deg,var(--gold),#f59e0b)!important;color:var(--gold-ink)!important;box-shadow:0 2px 8px rgba(0,0,0,.3)}
header button,header select{min-height:38px}
header button.pr,.xp>button.pr{background:var(--gold)!important;color:var(--gold-ink)!important;font-weight:800!important}
header button.pr:hover{background:#ffe27a!important}
header .cvb{background:rgba(255,210,77,.18)!important;color:var(--gold)!important;border:1px solid rgba(255,210,77,.55)!important}
header .cvb:hover{background:rgba(255,210,77,.3)!important}
/* ---- visible keyboard focus (WCAG 2.4.7 / 2.4.11) ---- */
:focus{outline:none}
:focus-visible{outline:3px solid var(--focus)!important;outline-offset:2px!important;border-radius:8px}
input:focus-visible,select:focus-visible,textarea:focus-visible{outline-offset:-1px!important}
/* ---- touch & pointer ---- */
button,select,summary,[role=button]{cursor:pointer}button:disabled{cursor:not-allowed}
.tools button{min-height:56px}
.chips button{min-height:40px}
#ctx button,#ctx select,#ctx input[type=number]{min-height:34px}
@media(pointer:coarse){button,select{min-height:var(--tap)}#ctx button{min-width:var(--tap);min-height:var(--tap)}.zb button{min-height:40px}
 #sel i{width:calc(30px*var(--inv,1))!important;height:calc(30px*var(--inv,1))!important}
 .tools button{min-width:72px}}
/* ---- readability ---- */
#st{font-size:12.5px;color:var(--mu);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.zb{min-width:0;flex-shrink:1}
.chips{scroll-snap-type:x proximity;scrollbar-width:thin}.chips>*{scroll-snap-align:start}
aside label,#pnl label{font-size:12.5px}
aside h5,#pnl h6{letter-spacing:.06em}
.area{background:radial-gradient(rgba(109,61,242,.2) 1px,transparent 1.2px) 0 0/18px 18px,var(--bg)!important}
/* ---- small screens: header scrolls instead of wrapping into 3 rows ---- */
@media(max-width:760px){header{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}header::-webkit-scrollbar{display:none}header>*{flex:0 0 auto}header small{display:none}}
/* ---- motion ---- */
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;animation-duration:.01ms!important;scroll-behavior:auto!important}}
/* ---- skip link ---- */
.skip{position:fixed;left:8px;top:-60px;z-index:200;background:var(--gold);color:var(--gold-ink);padding:10px 16px;border-radius:10px;font-weight:700;transition:top .15s var(--ease)}.skip:focus{top:8px}`;
document.head.appendChild(st);

/* ---- accessible names for icon-only controls ---- */
const nm={un:'Undo',re:'Redo','z-':'Zoom out','z+':'Zoom in',z0:'Fit to screen',aT:'Add text',aR:'Add shape',aI:'Add image',aA:'Add zodiac badge',aC:'Add circle',aL:'Add line'};
const label=()=>{document.querySelectorAll('button,[role=button]').forEach(b=>{if(b.getAttribute('aria-label'))return;const t=(b.textContent||'').replace(/\s+/g,' ').trim(),n=nm[b.id]||b.title;
 if(nm[b.id])b.setAttribute('aria-label',nm[b.id]);else if(t.length<3&&n)b.setAttribute('aria-label',n)});
 document.querySelectorAll('svg').forEach(s=>{if(!s.hasAttribute('aria-hidden')&&!s.getAttribute('role')&&s.closest('button'))s.setAttribute('aria-hidden','true')})};
label();new MutationObserver(()=>{clearTimeout(label.t);label.t=setTimeout(label,200)}).observe(document.body,{childList:true,subtree:true});

/* ---- live regions + landmarks ---- */
const stt=document.getElementById('st');if(stt){stt.setAttribute('role','status');stt.setAttribute('aria-live','polite')}
const tt=document.getElementById('toast');if(tt){tt.setAttribute('role','status');tt.setAttribute('aria-live','polite')}
const area=document.getElementById('area');if(area){area.id='area';area.setAttribute('role','region');area.setAttribute('aria-label','Design canvas');area.tabIndex=-1}
const nav=document.querySelector('.tools');if(nav)nav.setAttribute('aria-label','Tools');
const aside=document.getElementById('props');if(aside)aside.setAttribute('aria-label','Properties');
const sk=document.createElement('a');sk.className='skip';sk.href='#area';sk.textContent='Skip to canvas';document.body.prepend(sk);
document.documentElement.lang='as';
})();
