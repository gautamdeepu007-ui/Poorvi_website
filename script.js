const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕':'☰'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
document.querySelectorAll('.project-tabs button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.project-tabs button').forEach(b=>b.classList.remove('active'));button.classList.add('active');const filter=button.dataset.filter;document.querySelectorAll('.project-card').forEach(card=>{card.classList.toggle('hide',filter!=='all'&&card.dataset.status!==filter)})}));
document.getElementById('year').textContent=new Date().getFullYear();

const enquiry=document.getElementById('enquiryForm');
enquiry.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(enquiry);const subject=encodeURIComponent('Project enquiry — Poorvi Enterprises');const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')||'Not provided'}\n\nProject requirements:\n${data.get('message')}`);window.location.href=`mailto:poorvienterprises20@gmail.com?subject=${subject}&body=${body}`;});
