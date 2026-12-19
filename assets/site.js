
const root=document.documentElement,themeBtn=document.getElementById('themeBtn');
if(localStorage.getItem('rb-theme')==='dark'){root.setAttribute('data-theme','dark');if(themeBtn)themeBtn.textContent='☀'}
if(themeBtn)themeBtn.addEventListener('click',()=>{const dark=root.getAttribute('data-theme')==='dark';root.setAttribute('data-theme',dark?'light':'dark');themeBtn.textContent=dark?'☾':'☀';localStorage.setItem('rb-theme',dark?'light':'dark')});
const menu=document.getElementById('menuBtn');if(menu)menu.addEventListener('click',()=>document.getElementById('navlinks').classList.toggle('open'));
document.querySelectorAll('#navlinks a').forEach(a=>a.addEventListener('click',()=>document.getElementById('navlinks').classList.remove('open')));
const upload=document.getElementById('photoUpload');if(upload)upload.addEventListener('change',e=>{const f=e.target.files[0];if(f){const reader=new FileReader();reader.onload=ev=>document.getElementById('profilePhoto').src=ev.target.result;reader.readAsDataURL(f)}});
document.querySelectorAll('.gallery img').forEach(img=>img.addEventListener('click',()=>{const box=document.getElementById('lightbox');if(box){document.getElementById('lightboxImg').src=img.src;box.classList.add('open')}}));
const lb=document.getElementById('lightbox');if(lb){document.getElementById('lightboxClose').addEventListener('click',()=>lb.classList.remove('open'));lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('open')})}
const form=document.getElementById('contactForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();const s=encodeURIComponent('Portfolio enquiry from '+document.getElementById('sender').value);const b=encodeURIComponent('From: '+document.getElementById('sender').value+' ('+document.getElementById('email').value+')\n\n'+document.getElementById('message').value);location.href='mailto:rabeyampi86@gmail.com?subject='+s+'&body='+b});
