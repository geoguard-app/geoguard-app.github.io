'use strict';
(()=>{
  const q=s=>document.querySelector(s);
  const header=q('.site-header'),menu=q('.menu-btn'),nav=q('#nav'),note=q('#announce');
  const setNav=open=>{
    if(!header||!menu)return;
    header.classList.toggle('opened',open);
    menu.setAttribute('aria-expanded',String(open));
  };
  if(menu&&header&&nav){
    menu.addEventListener('click',()=>setNav(!header.classList.contains('opened')));
    nav.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&header.classList.contains('opened')){setNav(false);menu.focus()}
    });
  }
  const show=d=>{
    if(!d||!d.showModal||d.open)return;
    setNav(false);
    d.showModal();
    document.documentElement.classList.add('modal-open');
  };
  document.querySelectorAll('[data-open]').forEach(el=>{
    el.addEventListener('click',e=>{
      const d=document.getElementById(el.dataset.open);
      if(!d||!d.showModal)return;
      e.preventDefault();
      show(d);
    });
  });
  document.querySelectorAll('dialog').forEach(d=>{
    const c=d.querySelector('.close');
    if(c)c.addEventListener('click',()=>d.close());
    d.addEventListener('close',()=>{
      document.documentElement.classList.remove('modal-open');
      if(location.hash==='#'+d.id)history.replaceState(null,'',location.pathname+location.search);
    });
    d.addEventListener('click',e=>{
      if(e.target===d){
        const r=d.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
      }
    });
  });
  if(location.hash==='#install')show(q('#install'));
  if(location.hash==='#support')show(q('#support'));

  const announce=msg=>{
    if(!note)return;
    note.textContent=msg;
    clearTimeout(announce.t);
    announce.t=setTimeout(()=>{note.textContent=''},2200);
  };
  async function copy(text){
    let ok=false;
    try{await navigator.clipboard.writeText(text);ok=true}
    catch(_){
      const t=document.createElement('textarea');
      (document.querySelector('dialog[open]')||document.body).append(t);
      t.value=text;t.select();
      try{ok=document.execCommand('copy')}catch(__){}
      t.remove();
    }
    if(note)announce(ok?note.dataset.ok:note.dataset.fail);
    return ok;
  }
  document.querySelectorAll('[data-copy]').forEach(b=>{
    b.addEventListener('click',async()=>{
      if(await copy(b.dataset.copy)&&note){
        const prev=b.textContent;
        b.textContent=note.dataset.ok;
        setTimeout(()=>{b.textContent=prev},1800);
      }
    });
  });
  const tgCopy=q('.tg-copy');
  if(tgCopy)tgCopy.addEventListener('click',()=>copy(location.href));

  document.querySelectorAll('.pair-card').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.pair-card').forEach(x=>x.setAttribute('aria-pressed',x===btn?'true':'false'));
    });
  });
})();
