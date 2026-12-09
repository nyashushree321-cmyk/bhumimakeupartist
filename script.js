document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
 if(toggle&&nav) toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'))});
 document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
 const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.hero-dots button')];
 let current=0,timer;
 function show(i){if(!slides.length)return;current=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===current));dots.forEach((d,n)=>d.classList.toggle('active',n===current))}
 function restart(){clearInterval(timer);if(slides.length>1)timer=setInterval(()=>show(current+1),5500)}
 document.querySelector('.hero-arrow.prev')?.addEventListener('click',()=>{show(current-1);restart()});
 document.querySelector('.hero-arrow.next')?.addEventListener('click',()=>{show(current+1);restart()});
 dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);restart()}));restart();
 const filters=[...document.querySelectorAll('.filter-btn')],items=[...document.querySelectorAll('.gallery-item')];
 filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;items.forEach(item=>item.hidden=!(f==='all'||item.dataset.category===f))}));
 const lightbox=document.querySelector('.lightbox');
 document.querySelectorAll('.gallery-item img').forEach(img=>img.addEventListener('click',()=>{if(!lightbox)return;lightbox.querySelector('img').src=img.src;lightbox.classList.add('open')}));
 lightbox?.querySelector('button')?.addEventListener('click',()=>lightbox.classList.remove('open'));
 lightbox?.addEventListener('click',e=>{if(e.target===lightbox)lightbox.classList.remove('open')});
 document.querySelectorAll('form[data-mailto]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const body=[...data.entries()].map(([k,v])=>`${k}: ${v}`).join('\n');const subject=encodeURIComponent(form.dataset.subject||'Website enquiry');location.href=`mailto:YOUR-EMAIL-HERE?subject=${subject}&body=${encodeURIComponent(body)}`;const msg=form.querySelector('.form-note');if(msg)msg.textContent='Your email app will open with the enquiry details. Please add the studio email address in script.js before publishing.'}));
});
