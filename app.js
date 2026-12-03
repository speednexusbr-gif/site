const examples={stock:{title:'O movimento vira informação.',labels:['Entrada','Disponível','Saída'],icons:['+','=','−'],description:'Consulte o que está disponível e acompanhe as movimentações em uma visão organizada.'},orders:{title:'Do pedido ao acompanhamento.',labels:['Pedido','Situação','Entrega'],icons:['+','≡','✓'],description:'Reúna as informações do pedido e visualize o andamento de cada etapa da operação.'},workflow:{title:'Uma rotina que faz sentido.',labels:['Registrar','Consultar','Decidir'],icons:['+','≡','✓'],description:'Organize informações e etapas de acordo com o processo que sua equipe já conhece.'}};
document.querySelectorAll('.solution-choice').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.solution-choice').forEach(choice=>{const selected=choice===button;choice.classList.toggle('is-active',selected);choice.setAttribute('aria-pressed',String(selected));choice.querySelector('.choice-indicator').textContent=selected?'−':'+';});const data=examples[button.dataset.solution];document.getElementById('preview-title').textContent=data.title;document.getElementById('preview-description').textContent=data.description;['one','two','three'].forEach((word,index)=>{document.getElementById('flow-'+word).textContent=data.labels[index];document.getElementById('flow-icon-'+word).textContent=data.icons[index];});}));
const contacts={guilherme:{name:'Guilherme',phone:'5543984457932'},luis:{name:'Luis',phone:'5543984740935'}};
const form=document.getElementById('contact-form');
form.addEventListener('submit',event=>{event.preventDefault();const message=document.getElementById('project-message').value.trim();if(!message){document.getElementById('project-message').setCustomValidity('Conte brevemente o que sua empresa precisa.');document.getElementById('project-message').reportValidity();return;}const contact=contacts[new FormData(form).get('person')];const text=`Olá, ${contact.name}! Vim pelo site da Speed Nexus e gostaria de conversar sobre um projeto.\n\n${message}`;const url='https://wa.me/'+contact.phone+'?text='+encodeURIComponent(text);const fallback=document.querySelector('.manual-whatsapp');fallback.href=url;fallback.hidden=false;const status=document.querySelector('.form-status');status.textContent='Sua mensagem está pronta. Se a nova aba não abriu, use o link abaixo.';status.hidden=false;window.open(url,'_blank','noopener,noreferrer');});
document.getElementById('project-message').addEventListener('input',event=>event.target.setCustomValidity(''));
const privacy=document.getElementById('privacy-dialog');document.querySelector('.privacy-trigger').addEventListener('click',()=>privacy.showModal());document.querySelector('.dialog-close').addEventListener('click',()=>privacy.close());privacy.addEventListener('click',event=>{if(event.target===privacy){const rect=privacy.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)privacy.close();}});

// Movimento contido, somente em telas com ponteiro preciso e sem redução de movimento.
(() => {
  const effectMedia=window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const hero=document.querySelector('.hero');
  const art=document.querySelector('.hero-art');
  let artFrame=0;
  const resetArt=()=>{cancelAnimationFrame(artFrame);artFrame=0;art.style.removeProperty('--art-x');art.style.removeProperty('--art-y');};
  hero.addEventListener('pointermove',event=>{
    if(!effectMedia.matches||event.pointerType==='touch')return;
    const rect=hero.getBoundingClientRect();
    const x=((event.clientX-rect.left)/rect.width-.5)*14;
    const y=((event.clientY-rect.top)/rect.height-.5)*10;
    cancelAnimationFrame(artFrame);
    artFrame=requestAnimationFrame(()=>{art.style.setProperty('--art-x',x.toFixed(2)+'px');art.style.setProperty('--art-y',y.toFixed(2)+'px');artFrame=0;});
  });
  hero.addEventListener('pointerleave',resetArt);
  window.addEventListener('blur',resetArt);
  document.querySelectorAll('[data-spotlight]').forEach(panel=>{
    let frame=0;
    const reset=()=>{cancelAnimationFrame(frame);frame=0;panel.style.removeProperty('--spot-x');panel.style.removeProperty('--spot-y');};
    panel.addEventListener('pointermove',event=>{
      if(!effectMedia.matches||event.pointerType==='touch')return;
      const rect=panel.getBoundingClientRect();const x=event.clientX-rect.left;const y=event.clientY-rect.top;
      cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{panel.style.setProperty('--spot-x',x+'px');panel.style.setProperty('--spot-y',y+'px');frame=0;});
    });
    panel.addEventListener('pointerleave',reset);
    effectMedia.addEventListener?.('change',()=>{if(!effectMedia.matches)reset();});
  });
  effectMedia.addEventListener?.('change',()=>{if(!effectMedia.matches)resetArt();});
})();
