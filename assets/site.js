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
