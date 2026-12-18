/* Gedeelde topbalk voor de losse pagina's. Gebruik: HMMRShell.mount('kaart'|'lichaam', onLang) */
window.HMMRShell=(function(){
 const NAV={
  nl:{test:'Kalibreren',wheel:'Emotiewiel',journal:'Dagboek',circle:'Cirkel',map:'Emotiekaart',body:'Lichaamskaart',home:'Happiness MMR'},
  en:{test:'Calibrate',wheel:'Emotion wheel',journal:'Journal',circle:'Circle',map:'Emotion map',body:'Body map',home:'Happiness MMR'}
 };
 const FLAG_NL='<svg viewBox="0 0 9 6" aria-hidden="true"><rect width="9" height="6" fill="#21468B"/><rect width="9" height="4" fill="#fff"/><rect width="9" height="2" fill="#AE1C28"/></svg>';
 const FLAG_EN='<svg viewBox="0 0 60 30" aria-hidden="true"><clipPath id="sk1"><path d="M0,0v30h60V0z"/></clipPath><clipPath id="sk2"><path d="M30,15h30v15zv15H0zH0V0zV0h30z"/></clipPath><g clip-path="url(#sk1)"><path d="M0,0v30h60V0z" fill="#012169"/><path d="M0,0 60,30M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30M60,0 0,30" clip-path="url(#sk2)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></g></svg>';
 function getLang(){
  const q=new URLSearchParams(location.search).get('lang');
  if(q==='nl'||q==='en') return q;
  try{const s=localStorage.getItem('hmmr-lang'); if(s==='nl'||s==='en') return s;}catch(e){}
  return 'nl';
 }
 function mount(active,onLang){
  let lang=getLang();
  const el=document.createElement('nav');
  el.className='topnav';
  const links=[['test','index.html#test'],['wheel','dagboek.html#wiel'],['journal','dagboek.html#dagboek'],['circle','index.html#ladder'],['map','emotiekaart.html'],['body','lichaamskaart.html']];
  function draw(){
   const N=NAV[lang];
   el.innerHTML=`<div class="in"><a class="brand" href="index.html"><i></i>Happiness <span>MMR</span></a>
   <div class="navlinks">${links.map(([k,h])=>`<a href="${h}"${k===active?' aria-current="page"':''}${k==='map'||k==='body'?' class="new"':''}>${N[k]}</a>`).join('')}</div>
   <div class="lang" role="group" aria-label="Taal / Language"><button data-l="nl" aria-pressed="${lang==='nl'}" title="Nederlands">${FLAG_NL}<span>NL</span></button><button data-l="en" aria-pressed="${lang==='en'}" title="English">${FLAG_EN}<span>EN</span></button></div></div>`;
   document.documentElement.lang=lang;
  }
  draw();
  document.body.prepend(el);
  /* op smalle schermen: actieve pagina in beeld schuiven */
  const nl=el.querySelector('.navlinks'), cur=nl&&nl.querySelector('[aria-current]');
  if(cur&&nl.scrollWidth>nl.clientWidth){const r=cur.getBoundingClientRect(), n=nl.getBoundingClientRect(); nl.scrollLeft+=r.left-n.left-(n.width-r.width)/2;}
  el.addEventListener('click',e=>{
   const b=e.target.closest('.lang button'); if(!b) return;
   lang=b.dataset.l; try{localStorage.setItem('hmmr-lang',lang)}catch(_){}
   draw(); onLang&&onLang(lang);
  });
  return lang;
 }
 return {mount,getLang};
})();
