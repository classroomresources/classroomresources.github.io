const s=document.getElementById('search');if(s){s.addEventListener('input',()=>{const q=s.value.toLowerCase();document.querySelectorAll('.card').forEach(c=>{c.style.display=c.dataset.name.includes(q)?'':'none'})});}
function fs(){const f=document.querySelector('.player');if(f&&f.requestFullscreen)f.requestFullscreen();}
