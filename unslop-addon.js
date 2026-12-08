/* Replaces emoji/glyph prefixes in the header buttons with plain labels. Idempotent. */
(function(){
 const RE=/^[\p{Extended_Pictographic}️‍▦⬇✦]+\s*/u;
 function clean(){document.querySelectorAll('header button').forEach(b=>{
  if(b.children.length)return;const t=b.textContent.trim();let n=t;
  if(/^[🌙]/u.test(t))n='Dark';else if(/^[☀]/u.test(t))n='Light';else{const r=t.replace(RE,'');if(r)n=r}
  if(n!==t){if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',n);b.textContent=n}})}
 clean();const h=document.querySelector('header');if(h)new MutationObserver(clean).observe(h,{childList:true,subtree:true,characterData:true});
})();
/* aria-labels for controls the panels create dynamically */
(function(){
 const L=(e)=>e.id==='lay'?'Select element (layers)':e.id==='thm'?'Colour theme for this page':e.hasAttribute('data-cap')?'Instagram caption':e.dataset.pg==='bg'?'Page background colour':e.tagName==='SELECT'&&e.closest('header')?'Slide set':null;
 function lab(){document.querySelectorAll('select,textarea,input').forEach(e=>{if(e.closest('#cv')||e.getAttribute('aria-label')||e.title||(e.labels&&e.labels.length)||e.placeholder)return;const t=L(e);if(t)e.setAttribute('aria-label',t)})}
 lab();new MutationObserver(lab).observe(document.body,{childList:true,subtree:true});
})();
