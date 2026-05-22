// ============================================================
// Estúdio La Folha — Main script
// Compartilhado entre as 3 versões (PT-BR, EN-US, ES-LA).
// ============================================================

var IMGS={
  monstera:"img/hero-monstera.jpg",
  p1:"img/sobre-slide-1.jpg",p2:"img/sobre-slide-2.jpg",p3:"img/sobre-slide-3.jpg",p4:"img/sobre-slide-4.jpg",p5:"img/sobre-slide-5.jpg"
};
function si(id,src){var el=document.getElementById(id);if(el){if(el.tagName==='IMG')el.src=src;else el.style.backgroundImage="url('"+src+"')"}}
function loadImages(){
  si('hero-bg',IMGS.monstera);
  si('sl0',IMGS.p1);si('sl1',IMGS.p2);si('sl2',IMGS.p3);si('sl3',IMGS.p4);si('sl4',IMGS.p5);
  si('bg-prod',IMGS.p1);si('prod-img',IMGS.p2);
  si('bg-shop',IMGS.p5);si('shop-img',IMGS.p1);
  si('bg-design',IMGS.p3);si('design-img',IMGS.p4);
}
loadImages();
function showPage(id){document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active')});document.getElementById('pg-'+id).classList.add('active');window.scrollTo(0,0);setTimeout(initReveals,120)}
function goHome(){showPage('home')}
function goTo(sel){if(!document.getElementById('pg-home').classList.contains('active'))showPage('home');setTimeout(function(){var el=document.querySelector(sel);if(el)el.scrollIntoView({behavior:'smooth'})},200)}
var nav=document.getElementById('nav');
window.addEventListener('scroll',function(){nav.classList.toggle('sc',window.scrollY>80)});
function tick(){var d=new Date()-new Date('2004-01-01T00:00:00');document.getElementById('cnt-d').textContent=Math.floor(d/86400000).toLocaleString('pt-BR');document.getElementById('cnt-h').textContent=String(Math.floor((d%86400000)/3600000)).padStart(2,'0');document.getElementById('cnt-m').textContent=String(Math.floor((d%3600000)/60000)).padStart(2,'0');document.getElementById('cnt-s').textContent=String(Math.floor((d%60000)/1000)).padStart(2,'0')}
tick();setInterval(tick,1000);
var cur=0;var slides=document.querySelectorAll('.slide');var dots=document.querySelectorAll('.dot');
function goSlide(n){slides[cur].classList.remove('active');dots[cur].classList.remove('active');cur=n;slides[cur].classList.add('active');dots[cur].classList.add('active')}
setInterval(function(){goSlide((cur+1)%slides.length)},4000);
function initReveals(){var els=document.querySelectorAll('.page.active .reveal');var ob=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');ob.unobserve(e.target)}})},{threshold:0.08});els.forEach(function(el){el.classList.remove('visible');ob.observe(el)})}
initReveals();
// Lightbox
var lbSrcs=[],lbIdx=0;
(function(){
  var items=document.querySelectorAll('.pg-item');
  items.forEach(function(it,i){
    var img=it.querySelector('img');
    lbSrcs.push(img.src||img.getAttribute('src'));
    it.addEventListener('click',function(){lbOpen(i)});
  });
})();
function lbOpen(i){
  lbIdx=i;
  document.getElementById('lb-img').src=lbSrcs[i];
  document.getElementById('lb-ctr').textContent=(i+1)+' / '+lbSrcs.length;
  document.getElementById('lb').classList.add('open');
  document.body.style.overflow='hidden';
}
function lbClose(){document.getElementById('lb').classList.remove('open');document.body.style.overflow='';}
function lbBg(e){if(e.target===document.getElementById('lb'))lbClose();}
function lbMove(dir,e){
  if(e)e.stopPropagation();
  lbIdx=(lbIdx+dir+lbSrcs.length)%lbSrcs.length;
  document.getElementById('lb-img').src=lbSrcs[lbIdx];
  document.getElementById('lb-ctr').textContent=(lbIdx+1)+' / '+lbSrcs.length;
}
document.addEventListener('keydown',function(e){
  if(!document.getElementById('lb').classList.contains('open'))return;
  if(e.key==='ArrowRight')lbMove(1,null);
  else if(e.key==='ArrowLeft')lbMove(-1,null);
  else if(e.key==='Escape')lbClose();
});

function toggleNav(){
  var btn = document.querySelector('.nav-toggle');
  var links = document.getElementById('n-links');
  if (!btn || !links) return;
  var open = links.classList.toggle('open');
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
// Close menu when clicking a nav link
document.querySelectorAll('#n-links a').forEach(function(a){
  a.addEventListener('click', function(){
    if (window.innerWidth <= 768) toggleNav();
  });
});

/* === Language switch page preservation === */
(function(){
  var VALID = ['home','prod','shop','design','midia'];
  function currentSection(){
    for(var i=0;i<VALID.length;i++){
      var el = document.getElementById('pg-'+VALID[i]);
      if(el && el.classList.contains('active')) return VALID[i];
    }
    return 'home';
  }
  function updateLangLinks(){
    var sec = currentSection();
    var hash = (sec && sec !== 'home') ? '#'+sec : '';
    document.querySelectorAll('.lang-switch a.lang-opt').forEach(function(a){
      var base = a.getAttribute('data-base-href') || a.getAttribute('href').split('#')[0];
      a.setAttribute('href', base + hash);
    });
  }
  // Update lang links whenever showPage is called
  if(typeof window.showPage === 'function'){
    var origShowPage = window.showPage;
    window.showPage = function(id){
      origShowPage(id);
      updateLangLinks();
    };
  }
  // On load, if URL has hash matching a section, navigate to it
  function initFromHash(){
    var hash = (location.hash || '').replace('#','').toLowerCase();
    if(VALID.indexOf(hash) > -1 && hash !== 'home'){
      if(typeof window.showPage === 'function') window.showPage(hash);
    }
    updateLangLinks();
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initFromHash);
  } else {
    initFromHash();
  }
})();

// ============================================================
// Contact form — mailto + WhatsApp submission
// ============================================================
const CONTACT_EMAIL = "estudiolafolha@gmail.com";
const CONTACT_WHATSAPP = "5551991982117";

const CT_MSGS = {
  'pt-BR': {
    err_name: 'Por favor, informe seu nome.',
    err_email: 'Por favor, informe um e-mail válido.',
    err_msg: 'Por favor, escreva sua mensagem.',
    ok_email: 'Abrindo seu aplicativo de e-mail… Se nada acontecer, envie diretamente para ' + CONTACT_EMAIL + ' ou clique em "Enviar pelo WhatsApp" abaixo.',
    ok_wa: 'Abrindo o WhatsApp…',
    subject: 'Contato pelo site — ',
    lbl_name: 'Nome', lbl_email: 'E-mail', lbl_type: 'Tipo de projeto', lbl_msg: 'Mensagem',
    not_informed: 'não informado',
    greeting: 'Olá! Vim pelo site:'
  },
  'en': {
    err_name: 'Please enter your name.',
    err_email: 'Please enter a valid email address.',
    err_msg: 'Please write your message.',
    ok_email: 'Opening your email app… If nothing happens, send directly to ' + CONTACT_EMAIL + ' or click "Send via WhatsApp" below.',
    ok_wa: 'Opening WhatsApp…',
    subject: 'Contact from website — ',
    lbl_name: 'Name', lbl_email: 'Email', lbl_type: 'Project type', lbl_msg: 'Message',
    not_informed: 'not provided',
    greeting: 'Hello! I came from your website:'
  },
  'es': {
    err_name: 'Por favor, ingrese su nombre.',
    err_email: 'Por favor, ingrese un correo válido.',
    err_msg: 'Por favor, escriba su mensaje.',
    ok_email: 'Abriendo su aplicación de correo… Si no se abre, envíe directamente a ' + CONTACT_EMAIL + ' o haga clic en "Enviar por WhatsApp" abajo.',
    ok_wa: 'Abriendo WhatsApp…',
    subject: 'Contacto desde el sitio — ',
    lbl_name: 'Nombre', lbl_email: 'Correo', lbl_type: 'Tipo de proyecto', lbl_msg: 'Mensaje',
    not_informed: 'no indicado',
    greeting: '¡Hola! Vine desde su sitio web:'
  }
};

function ctLang(){
  const l = document.documentElement.lang || 'pt-BR';
  return CT_MSGS[l] ? l : 'pt-BR';
}

function ctVals(){
  return {
    name: (document.getElementById('ct-name')?.value || '').trim(),
    email: (document.getElementById('ct-email')?.value || '').trim(),
    type: (document.getElementById('ct-type')?.value || '').trim(),
    msg: (document.getElementById('ct-msg')?.value || '').trim()
  };
}

function ctValidate(v, L){
  const fb = document.getElementById('ct-feedback');
  fb.className = 'ct-feedback';
  if (!v.name) { ctErr('ct-name', L.err_name); return false; }
  if (!v.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) { ctErr('ct-email', L.err_email); return false; }
  if (!v.msg) { ctErr('ct-msg', L.err_msg); return false; }
  return true;
}

function ctErr(fieldId, msg){
  const fb = document.getElementById('ct-feedback');
  fb.textContent = msg;
  fb.className = 'ct-feedback ct-feedback-err';
  const el = document.getElementById(fieldId);
  if (el) { el.focus(); el.classList.add('fi-err'); el.addEventListener('input', function f(){ el.classList.remove('fi-err'); el.removeEventListener('input', f); }); }
}

function ctOk(msg){
  const fb = document.getElementById('ct-feedback');
  fb.textContent = msg;
  fb.className = 'ct-feedback ct-feedback-ok';
}

function ctBuildBody(v, L){
  return L.greeting + '\n\n' +
    L.lbl_name + ': ' + v.name + '\n' +
    L.lbl_email + ': ' + v.email + '\n' +
    L.lbl_type + ': ' + (v.type || L.not_informed) + '\n\n' +
    L.lbl_msg + ':\n' + v.msg;
}

function sendContactEmail(event){
  if (event) event.preventDefault();
  const L = CT_MSGS[ctLang()];
  const v = ctVals();
  if (!ctValidate(v, L)) return false;
  const subject = encodeURIComponent(L.subject + v.name);
  const body = encodeURIComponent(ctBuildBody(v, L));
  ctOk(L.ok_email);
  window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + subject + '&body=' + body;
  return false;
}

function sendContactWhatsapp(){
  const L = CT_MSGS[ctLang()];
  const v = ctVals();
  if (!ctValidate(v, L)) return false;
  const text = encodeURIComponent(ctBuildBody(v, L));
  ctOk(L.ok_wa);
  window.open('https://api.whatsapp.com/send/?phone=' + CONTACT_WHATSAPP + '&text=' + text, '_blank');
  return false;
}
