{
const villes=[{"n": "Antibes", "x": 51.28, "y": 61.47, "d": 0}, {"n": "Juan-les-Pins", "x": 48.51, "y": 65.74, "d": 2}, {"n": "Vallauris", "x": 38.62, "y": 62.35, "d": 6}, {"n": "Cannes", "x": 32.13, "y": 71.03, "d": 9}, {"n": "Mandelieu", "x": 18.09, "y": 73.09, "d": 16}, {"n": "Grasse", "x": 15.53, "y": 35.15, "d": 18}, {"n": "Mougins", "x": 28.3, "y": 55.0, "d": 11}, {"n": "Sophia Antipolis", "x": 38.83, "y": 49.56, "d": 7}, {"n": "Valbonne", "x": 30.64, "y": 40.88, "d": 12}, {"n": "Biot", "x": 46.06, "y": 45.59, "d": 6}, {"n": "Villeneuve-Loubet", "x": 50.64, "y": 35.15, "d": 9}, {"n": "Cagnes-sur-Mer", "x": 55.53, "y": 33.38, "d": 9}, {"n": "Saint-Laurent-du-Var", "x": 62.87, "y": 30.29, "d": 12}, {"n": "Nice", "x": 76.28, "y": 20.0, "d": 18}];
const pts=document.getElementById('pts'),fiche=document.getElementById('fiche'),carte=document.getElementById('carte');
pts.innerHTML=villes.map((v,i)=>`<button type="button" class="pt${v.d===0?' base':''}${['Cannes','Nice','Grasse'].includes(v.n)?' cle':''}" style="left:${v.x}%;top:${v.y}%;--dl:${200+i*70}ms" data-i="${i}" aria-pressed="false"><span>${v.n}</span><i class="sr">${v.n}</i></button>`).join('');
let mode='part';
if(matchMedia('(prefers-reduced-motion: no-preference)').matches&&'IntersectionObserver' in window){
  carte.classList.add('anim');
  new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){carte.classList.add('vu');o.disconnect()}}),{threshold:.35}).observe(carte);
}
const texte=v=>v.d===0?'Notre base. Retrait du matériel de location sur place.':`À environ ${v.d} km d'Antibes à vol d'oiseau. ${mode==='pros'?'Intervention pour les professionnels.':'On se déplace chez vous.'}`;
pts.addEventListener('click',e=>{const b=e.target.closest('.pt');if(!b)return;pts.querySelectorAll('.pt').forEach(x=>x.setAttribute('aria-pressed',x===b));const v=villes[b.dataset.i];fiche.innerHTML=`<b></b><span></span>`;fiche.querySelector('b').textContent=v.n;fiche.querySelector('span').textContent=texte(v)});
document.querySelectorAll('.bascule button').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;document.querySelectorAll('.bascule button').forEach(x=>x.setAttribute('aria-pressed',x===b));carte.classList.toggle('pros',mode==='pros');pts.querySelectorAll('.pt').forEach(x=>x.setAttribute('aria-pressed','false'));
fiche.innerHTML=mode==='pros'?'<b>Zone ouverte</b><span>Séminaires, festivals, tournées : pour les professionnels, on se déplace au-delà de la Côte d\'Azur, vers le Var, Monaco ou l\'arrière-pays, et plus loin sur demande.</span>':'<b>Côte d\'Azur</b><span>De Mandelieu à Nice, de la mer jusqu\'à Grasse : on vient chez vous.</span>'}));
}
