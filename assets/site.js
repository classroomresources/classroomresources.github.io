(()=>{const s=document.getElementById('search'),cards=[...document.querySelectorAll('.card')];let raf=0;
const norm=v=>(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const syn={carreras:'racing',accion:'action',deportes:'sports',rompecabezas:'puzzle',puzles:'puzzle',multijugador:'multiplayer',jugadores:'player',futbol:'football soccer',basquetbol:'basketball',baloncesto:'basketball',two:'2',games:'',game:'',juegos:'',juego:''};
const run=()=>{let q=norm(s.value).split(' ').filter(Boolean).map(w=>syn[w]!==undefined?syn[w]:w).join(' ');let n=0;for(const c of cards){const hay=norm(c.dataset.name+' '+(c.textContent||''));const ok=!q||q.split(' ').every(w=>hay.includes(w));c.style.display=ok?'':'none';if(ok)n++}
let m=document.getElementById('search-empty');if(!m&&cards.length){m=document.createElement('p');m.id='search-empty';m.setAttribute('role','status');cards[0].parentNode.before(m)}
if(m){m.textContent=q&&!n?'No games found — try another name.':'';m.style.display=q&&!n?'':'none'}};
if(s){s.addEventListener('input',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(run)},{passive:true});
s.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const q=s.value.trim();if(!q)return;const loc=location.pathname.match(/^\/(es-mx|es|en-gb|en-au)\//);const base=loc?'/'+loc[1]:'';if(cards.length<20||!location.pathname.endsWith(base+'/')&&!location.pathname.endsWith('/games/'))location.href=base+'/games/?q='+encodeURIComponent(q);else run()}});
const q=new URLSearchParams(location.search).get('q');if(q){s.value=q;run()}}
const b=document.querySelector('.menu-btn'),n=document.getElementById('main-nav');
if(b&&n){const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')};
b.addEventListener('click',()=>set(!n.classList.contains('open')));
n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
document.addEventListener('click',e=>{if(n.classList.contains('open')&&!e.target.closest('.site-header'))set(false)})}})();
function fs(){const f=document.querySelector('.player');if(!f)return;try{const r=f.requestFullscreen||f.webkitRequestFullscreen;if(r){const p=r.call(f);if(p&&p.catch)p.catch(()=>{if(f.src)window.open(f.src,'_blank','noopener')})}else if(f.src)window.open(f.src,'_blank','noopener')}catch(e){if(f.src)window.open(f.src,'_blank','noopener')}}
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

/*player-loading*/(()=>{const f=document.querySelector('.player');if(!f)return;const w=document.createElement('div');w.className='player-wrap';f.parentNode.insertBefore(w,f);w.appendChild(f);const o=document.createElement('div');o.className='player-loading';o.setAttribute('role','status');o.innerHTML='<div>Loading game… <span class=pct>8%</span></div><div class=bar><i></i></div><small>Real game files are loading. Big games can take a minute on school Wi-Fi.</small>';w.appendChild(o);let p=8;const bar=o.querySelector('i'),pct=o.querySelector('.pct');const tick=setInterval(()=>{p=Math.min(92,p+Math.random()*7);bar.style.width=p+'%';pct.textContent=Math.round(p)+'%'},450);const done=()=>{clearInterval(tick);bar.style.width='100%';pct.textContent='100%';setTimeout(()=>o.classList.add('done'),350);setTimeout(()=>o.remove(),900)};f.addEventListener('load',()=>setTimeout(done,1200));f.addEventListener('error',done);setTimeout(()=>{if(o.isConnected){o.querySelector('small').textContent='Still loading… if this stays over 2 minutes, refresh once.'}},45000)})();
