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
