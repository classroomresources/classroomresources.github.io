(()=>{const s=document.getElementById('search'),cards=[...document.querySelectorAll('.card')];let raf=0;
const run=()=>{const q=s.value.trim().toLowerCase();for(const c of cards)c.style.display=c.dataset.name.includes(q)?'':'none'};
if(s){s.addEventListener('input',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(run)},{passive:true});
const q=new URLSearchParams(location.search).get('q');if(q){s.value=q;run()}}
const b=document.querySelector('.menu-btn'),n=document.getElementById('main-nav');
if(b&&n){const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')};
b.addEventListener('click',()=>set(!n.classList.contains('open')));
n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
document.addEventListener('click',e=>{if(n.classList.contains('open')&&!e.target.closest('.site-header'))set(false)})}})();
function fs(){const f=document.querySelector('.player');if(!f)return;const r=f.requestFullscreen||f.webkitRequestFullscreen;if(r)r.call(f);else if(f.src)window.open(f.src,'_blank')}
/*lang-dd*/(()=>{const d=document.querySelector('.lang-dd');if(!d)return;
const b=d.querySelector('.lang-btn'),m=d.querySelector('.lang-menu'),items=[...m.querySelectorAll('a')];
const set=o=>{m.hidden=!o;b.setAttribute('aria-expanded',o)};
b.addEventListener('click',()=>set(m.hidden));
document.addEventListener('click',e=>{if(!m.hidden&&!d.contains(e.target))set(false)});
document.addEventListener('keydown',e=>{
if(e.key==='Escape'&&!m.hidden){set(false);b.focus()}
else if(!m.hidden&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();
const i=items.indexOf(document.activeElement);
const n=e.key==='Home'?0:e.key==='End'?items.length-1:i<0?0:(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
items[n].focus()}
else if(e.key==='Tab'&&!m.hidden)set(false)});
b.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();set(true);items[0].focus()}})})();

/*player-loading*/(()=>{const f=document.querySelector('.player');if(!f)return;const w=document.createElement('div');w.className='player-wrap';f.parentNode.insertBefore(w,f);w.appendChild(f);const o=document.createElement('div');o.className='player-loading';o.setAttribute('role','status');o.innerHTML='<div>Loading game… <span class=pct>8%</span></div><div class=bar><i></i></div><small>Real game files are loading. Big games can take a minute on school Wi-Fi.</small>';w.appendChild(o);let p=8;const bar=o.querySelector('i'),pct=o.querySelector('.pct');const tick=setInterval(()=>{p=Math.min(92,p+Math.random()*7);bar.style.width=p+'%';pct.textContent=Math.round(p)+'%'},450);const done=()=>{clearInterval(tick);bar.style.width='100%';pct.textContent='100%';setTimeout(()=>o.classList.add('done'),350);setTimeout(()=>o.remove(),900)};f.addEventListener('load',()=>setTimeout(done,1200));setTimeout(()=>{if(o.isConnected){o.querySelector('small').textContent='Still loading… if this stays over 2 minutes, refresh once.'}},45000)})();
