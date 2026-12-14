{
const z=document.querySelector('.tete');
if(z&&matchMedia('(prefers-reduced-motion: no-preference)').matches){
  const pj=document.createElement('div');pj.className='projecteur libre';pj.setAttribute('aria-hidden','true');z.prepend(pj);
  if(matchMedia('(hover: hover)').matches){
    let raf=0,ev=null,t=0;
    const maj=()=>{raf=0;const r=z.getBoundingClientRect();pj.style.setProperty('--px',((ev.clientX-r.left)/r.width*100)+'%');pj.style.setProperty('--py',((ev.clientY-r.top)/r.height*100)+'%')};
    z.addEventListener('pointermove',e=>{ev=e;pj.classList.remove('libre');clearTimeout(t);if(!raf)raf=requestAnimationFrame(maj)});
    z.addEventListener('pointerleave',()=>{t=setTimeout(()=>{pj.style.removeProperty('--px');pj.style.removeProperty('--py');pj.classList.add('libre')},700)});
  }
}
}
