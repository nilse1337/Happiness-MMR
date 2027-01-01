/* Startpagina: modus-keuze (hub), sectielabels, nieuwe navigatielinks en actieve sectie in de topbalk. */
(function(){
const $=id=>document.getElementById(id);
const ICON={
 test:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/></svg>',
 wheel:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/></svg>',
 journal:'<svg viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 8h6M9 12h6"/></svg>',
 circle:'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 1-8.5 6"/><path d="M12 7a5 5 0 1 1-4.7 3.3"/><circle cx="12" cy="12" r="1.3"/></svg>',
 map:'<svg viewBox="0 0 24 24"><circle cx="5" cy="7" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="12" cy="13" r="2.4"/><circle cx="6" cy="19" r="2"/><circle cx="19" cy="17" r="2"/><path d="M6.7 8.2 10.3 11.6M16.5 6.4l-3.2 4.8M7.4 17.7l3-3M14.3 14l3 2"/></svg>',
 body:'<svg viewBox="0 0 24 24"><circle cx="12" cy="4.5" r="2.3"/><path d="M12 7.5v7M7 9.5l5 1.5 5-1.5M12 14.5l-3 6.5M12 14.5l3 6.5"/></svg>'
};
const T={
 nl:{hubE:'Kies je modus',hubH:'Zes manieren om naar je gevoel te kijken',map:'Emotiekaart',body:'Lichaamskaart',isNew:'NIEUW',
  eb:{how:'',test:'Modus 01 · Kalibreren',wheel:'Modus 02 · Emotiewiel',journal:'Modus 03 · Dagboek',circle:'Modus 04 · Spiraal',about:'Achtergrond'},
  tiles:[['test','test.html','Kalibreren','Beantwoord een korte reeks vragen en ontdek je plek op de spiraal en wat je nu blokkeert.','#f2d25c','#ff8a3d'],
   ['wheel','#wiel','Emotiewiel','Klik door van zes kernemoties naar het woord dat precies past, en houd een logboek bij.','#ec4472','#a978ea'],
   ['journal','#dagboek','Dagboek','Een zelfwaarde-dagboek in stappen: van wat je voelt naar wat je nodig hebt.','#3bb8cc','#4a8fe8'],
   ['circle','#ladder','Spiraal','Acht plekken op één lijn die naar binnen buigt, met wat je er wint en tips per emotie.','#a978ea','#4a8fe8'],
   ['map','emotiekaart.html','Emotiekaart','Een zwevend netwerk van 77 emoties. Vraag naar de relatie tussen twee emoties en lees waarom ze verbonden zijn.','#ff3b4f','#a978ea',1],
   ['body','lichaamskaart.html','Lichaamskaart','Een 3D-lichaam: klik op een lichaamsdeel en zie welke emoties daar voelbaar worden.','#3fbf8a','#3bb8cc',1]]},
 en:{hubE:'Choose your mode',hubH:'Six ways to look at how you feel',map:'Emotion map',body:'Body map',isNew:'NEW',
  eb:{how:'',test:'Mode 01 · Calibrate',wheel:'Mode 02 · Emotion wheel',journal:'Mode 03 · Journal',circle:'Mode 04 · Spiral',about:'Background'},
  tiles:[['test','test.html','Calibrate','Answer a short set of questions and find your place on the spiral and what is blocking you now.','#f2d25c','#ff8a3d'],
   ['wheel','#wiel','Emotion wheel','Click through from six core emotions to the word that fits exactly, and keep a log.','#ec4472','#a978ea'],
   ['journal','#dagboek','Journal','A step-by-step self-worth journal: from what you feel to what you need.','#3bb8cc','#4a8fe8'],
   ['circle','#ladder','Spiral','Eight places on one line that curves inward, with what you gain there and tips for each emotion.','#a978ea','#4a8fe8'],
   ['map','emotiekaart.html','Emotion map','A floating network of 77 emotions. Ask how two emotions relate and read why they are connected.','#ff3b4f','#a978ea',1],
   ['body','lichaamskaart.html','Body map','A 3D body: click a body part and see which emotions become noticeable there.','#3fbf8a','#3bb8cc',1]]}
};
/* emotiewiel en dagboek staan op een eigen pagina */
const PAGE={'#wiel':'dagboek.html#wiel','#dagboek':'dagboek.html#dagboek'};
function draw(lang){
 const t=T[lang]||T.nl;
 document.querySelectorAll('[data-eb]').forEach(el=>el.textContent=t.eb[el.dataset.eb]||'');
 ['nMap','fMap'].forEach(id=>$(id)&&($(id).textContent=t.map));
 ['nBody','fBody'].forEach(id=>$(id)&&($(id).textContent=t.body));
 if(!$('hubG')) return; /* pagina zonder modus-keuze (dagboek.html) */
 $('hubE').textContent=t.hubE; $('hubH').textContent=t.hubH;
 $('hubG').innerHTML=t.tiles.map(([k,h,ti,d,c,c2,nw],i)=>`<a class="tile" href="${PAGE[h]||h}" style="--c:${c};--c2:${c2}"><span class="ic">${ICON[k]}</span><span><span class="n">0${i+1}</span><h3>${ti}${nw?` <span class="badge2">${t.isNew}</span>`:''}</h3><p>${d}</p></span></a>`).join('');
 /* links naar de losse pagina's tonen de wiel-tegel en spiraal ook als de rankkaarten verborgen zijn */
 $('hubG').querySelectorAll('a[href="#ladder"]').forEach(a=>a.addEventListener('click',()=>{const l=$('ladder'); if(l) l.style.display='';}));
}
let lang='nl'; try{const s=localStorage.getItem('hmmr-lang'); if(s==='en') lang='en';}catch(e){}
draw(lang);
window.addEventListener('hmmr-lang',e=>draw(e.detail));
/* actieve sectie in de topbalk */
const map={test:'nTest',result:'nTest',wiel:'navWheel',dagboek:'navJournal',ladder:'nLadder'};
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>{es.forEach(e=>{ if(e.isIntersecting){ document.querySelectorAll('nav .links a').forEach(a=>a.classList.remove('on')); const id=map[e.target.id]; id&&$(id)&&$(id).classList.add('on'); } });},{rootMargin:'-45% 0px -50% 0px'});
 Object.keys(map).forEach(id=>$(id)&&io.observe($(id)));
}
})();
