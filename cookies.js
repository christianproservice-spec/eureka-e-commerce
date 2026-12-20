(()=>{const key='eureka_cookie_v2';let choice=null;try{const v=JSON.parse(localStorage.getItem(key));if(v&&Date.now()-v.time<180*86400000&&['accept','reject'].includes(v.choice))choice=v.choice;}catch{};const panel=document.createElement('section');panel.className='cookie-panel';panel.setAttribute('aria-label','Preferencias de cookies');panel.innerHTML='<strong>Tu privacidad es importante</strong><p>Utilizamos almacenamiento necesario para recordar tus preferencias. Con tu permiso utilizamos el píxel de Meta para medir visitas y solicitudes y optimizar publicidad. <a href="./cookies.html">Más información</a>.</p><div class="cookie-actions"><button type="button" data-choice="reject">Rechazar publicidad</button><button type="button" data-choice="accept">Aceptar publicidad</button></div>';document.body.append(panel);panel.hidden=choice!==null;window.eurekaAdvertisingConsent=()=>choice==='accept';panel.addEventListener('click',e=>{const v=e.target.dataset.choice;if(!v)return;const wasAccepted=choice==='accept';choice=v;try{localStorage.setItem(key,JSON.stringify({choice:v,time:Date.now()}));}catch{}panel.hidden=true;window.dispatchEvent(new CustomEvent('eureka:consent',{detail:{advertising:v==='accept'}}));if(wasAccepted&&v==='reject')location.reload();});document.querySelectorAll('[data-cookie-settings]').forEach(b=>b.addEventListener('click',()=>{panel.hidden=false;panel.querySelector('button').focus()}));})();
(()=>{
  let started=false;
  function clearCookies(){
    for(const name of ['_fbp','_fbc']) for(const domain of ['',location.hostname,'.'+location.hostname]) document.cookie=name+'=; Max-Age=0; path=/'+(domain?'; domain='+domain:'');
  }
  function start(){
    if(started || !window.eurekaAdvertisingConsent())return;
    started=true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('set','autoConfig',false,'1554650853224694');
    fbq('init','1554650853224694');
    fbq('track','PageView');
    if(pendingLead) {pendingLead=false;fbq('track','Lead');}
  }
  let pendingLead=false;
  try{if(/^\/gracias(?:\.html)?\/?$/.test(location.pathname)){const t=Number(sessionStorage.getItem('eureka_confirmed_lead'));sessionStorage.removeItem('eureka_confirmed_lead');pendingLead=t>0&&Date.now()-t<120000&&window.eurekaAdvertisingConsent();}}catch{}
  window.addEventListener('eureka:consent',e=>{if(e.detail.advertising)start();else{pendingLead=false;if(started&&window.fbq)fbq('consent','revoke');clearCookies();}});
  if(window.eurekaAdvertisingConsent())start();else clearCookies();
})();
