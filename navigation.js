(() => {
  const root=document.documentElement;
  const header=document.getElementById('site-header');
  const button=header.querySelector('.menu-toggle');
  const label=button.querySelector('.menu-label');
  const nav=document.getElementById('main-nav');
  const links=[...nav.querySelectorAll('a')];
  const backdrop=document.querySelector('.nav-backdrop');
  const compact=window.matchMedia('(max-width: 1100px)');
  root.classList.add('nav-enhanced');
  const isOpen=()=>button.getAttribute('aria-expanded')==='true';
  function close(restore=false){
    nav.classList.remove('is-open');root.classList.remove('menu-open');
    button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Abrir menu');label.textContent='Menu';
    backdrop.hidden=true;
    if(restore)button.focus();
  }
  function open(){
    if(!compact.matches)return;
    nav.classList.add('is-open');root.classList.add('menu-open');
    button.setAttribute('aria-expanded','true');button.setAttribute('aria-label','Fechar menu');label.textContent='Fechar';
    backdrop.hidden=false;links[0].focus();
  }
  button.addEventListener('click',()=>isOpen()?close(true):open());
  backdrop.addEventListener('click',()=>close(true));
  links.forEach(link=>link.addEventListener('click',()=>close()));
  document.addEventListener('keydown',event=>{
    if(!isOpen())return;
    if(event.key==='Escape'){event.preventDefault();close(true);return;}
    if(event.key!=='Tab')return;
    const focusables=[button,...links];const first=focusables[0],last=focusables.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  compact.addEventListener('change',()=>close());
  window.addEventListener('pageshow',()=>close());
  const updateHeader=()=>header.classList.toggle('is-scrolled',window.scrollY>24);
  window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
      if(!visible.length)return;
      links.forEach(link=>{if(link.hash==='#'+visible[0].target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
    },{rootMargin:'-12% 0px -45% 0px',threshold:[0,.15,.45]});
    document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
  }
})();
