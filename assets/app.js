'use strict';(()=>{
const $=s=>document.querySelector(s),menu=$('.menu'),header=$('header'),nav=$('#nav'),note=$('#announce');
const navstate=b=>{header.classList.toggle('opened',b);menu.setAttribute('aria-expanded',String(b))};
menu.onclick=()=>navstate(!header.classList.contains('opened'));nav.onclick=e=>{navstate(false);if(e.target.hash){header.classList.add('away');e.target.blur()}};
let last=scrollY,tick=0;
function onScroll(){tick=0;let y=scrollY;if(y<60||y<last-4){header.classList.remove('away')}else if(y>last+4&&y>90&&!header.classList.contains('opened'))header.classList.add('away');last=y}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(onScroll)},{passive:true});
function show(d){if(!d.open&&d.showModal){navstate(false);d.showModal();document.documentElement.classList.add('modal-open')}}
document.querySelectorAll('[data-open]').forEach(el=>el.onclick=e=>{let d=document.getElementById(el.dataset.open);if(!d||!d.showModal)return;e.preventDefault();show(d)});
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.addEventListener('close',()=>{document.documentElement.classList.remove('modal-open');if(location.hash==='#'+d.id)history.replaceState(null,'',location.pathname+location.search)});d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}})});
if(location.hash==='#download')show($('#download'));if(location.hash==='#support')show($('#support'));
async function copy(s){let ok=false;try{await navigator.clipboard.writeText(s);ok=true}catch(e){let t=document.createElement('textarea');(document.querySelector('dialog[open]')||document.body).append(t);t.value=s;t.select();try{ok=document.execCommand('copy')}catch(x){}t.remove()}note.textContent=ok?note.dataset.ok:note.dataset.fail;clearTimeout(copy.t);copy.t=setTimeout(()=>note.textContent='',2200);return ok}
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{if(await copy(b.dataset.copy)){let t=b.textContent;b.textContent=note.dataset.ok;setTimeout(()=>b.textContent=t,1800)}});
$('.tg-copy').onclick=()=>copy($('.nav-dl').href);addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('opened')){navstate(false);menu.focus()}});
})();
