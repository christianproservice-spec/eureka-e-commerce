(() => {
  const $ = id => document.getElementById(id);
  const form = $('lead'), next = $('next'), back = $('back'), notice = $('notice');
  const submit = form.querySelector('button[type="submit"]');
  document.documentElement.classList.add('js');
  $('year').textContent = new Date().getFullYear();
  function step(n) {
    $('one').classList.toggle('hidden', n===2);
    $('two').classList.toggle('hidden', n===1);
    $('progress').textContent = 'Paso '+n+' de 2';
  }
  step(1);
  next.addEventListener('click', () => {
    if (!$('goal').reportValidity()) return;
    step(2); $('name').focus();
  });
  back.addEventListener('click', () => { step(1); $('goal').focus(); });
  let busy = false;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    if (!$('goal').value) { step(1); $('goal').reportValidity(); return; }
    if (!form.reportValidity()) return;
    busy = true;
    submit.disabled = true; back.disabled = true;
    submit.textContent = 'Enviando…';
    form.setAttribute('aria-busy','true');
    notice.textContent = 'Enviando tu solicitud. Un momento, por favor.';
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),30000);
    try {
      const response = await fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form),signal:controller.signal});
      if(!response.ok) throw new Error('Unconfirmed');
      try {
        if(window.eurekaAdvertisingConsent?.()) sessionStorage.setItem('eureka_confirmed_lead',String(Date.now()));
      } catch {}
      location.assign('./gracias.html');
    } catch {
      notice.textContent = 'No hemos podido confirmar el envío. Es posible que se haya recibido. Si el problema continúa, contacta con info@eureka-e-commerce.online.';
      submit.disabled = false; back.disabled = false; busy = false;
      submit.textContent = 'Solicitar valoración';
    } finally { clearTimeout(timeout); form.removeAttribute('aria-busy'); }
  });
})();
