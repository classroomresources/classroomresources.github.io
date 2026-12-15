const s=document.getElementById('search');if(s){s.addEventListener('input',()=>{const q=s.value.toLowerCase();document.querySelectorAll('.card').forEach(c=>{c.style.display=c.dataset.name.includes(q)?'':'none'})});}
function fs(){const f=document.querySelector('.player');if(!f)return;const r=f.requestFullscreen||f.webkitRequestFullscreen;if(r)r.call(f);else if(f.src)window.open(f.src,'_blank');}

/* brand-seo: honour ?q= from SearchAction */
(()=>{const q=new URLSearchParams(location.search).get('q');const i=document.getElementById('search');if(q&&i){i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));}})();
