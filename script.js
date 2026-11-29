const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='☰'}));
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
document.querySelectorAll('[data-interest]').forEach(a=>a.addEventListener('click',()=>{const select=document.querySelector('select[name="interest"]');if(select){const v=a.dataset.interest;select.value=v==='Soy proveedor'?'Soy proveedor o fabricante':'Soy distribuidor o comprador';}}));
document.querySelector('#lead-form')?.addEventListener('submit',e=>{e.preventDefault();const feedback=document.querySelector('#form-feedback');if(feedback)feedback.textContent='Gracias. La maqueta valida los campos, pero el envío aún no está conectado. No cierres esta página como si la solicitud hubiera sido enviada.';});
