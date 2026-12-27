/* Scripts-pagina: zoeken, filteren, pop-up en "gebruikt". De pagina staat bewust nergens gelinkt. */
(function(){
const $=id=>document.getElementById(id);
HMMRShell.mount('scripts'); document.documentElement.lang='nl';

/* Slot: scripts-data.js is versleuteld (AES-256-GCM, sleutel uit het wachtwoord via PBKDF2).
   Zonder wachtwoord is de inhoud niet te lezen, ook niet in de broncode. */
(function(){
 const X=window.SLOT, KS='hmmr-scripts-sleutel', b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const lees=()=>{for(const o of ['sessionStorage','localStorage']) try{const v=window[o].getItem(KS); if(v) return v}catch(e){} return null};
 const wis=()=>{for(const o of ['sessionStorage','localStorage']) try{window[o].removeItem(KS)}catch(e){}};
 const net=s=>s.normalize('NFC').toLowerCase().trim().replace(/[\s-]+/g,'-');
 async function sleutel(w){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(net(w)),'PBKDF2',false,['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:b64(X.salt),iterations:X.n},k,256));
 }
 async function ontsleutel(r){
  const k=await crypto.subtle.importKey('raw',r,'AES-GCM',false,['decrypt']);
  const d=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(X.iv)},k,b64(X.data));
  return JSON.parse(new TextDecoder().decode(d));
 }
 function open(D){$('slot').hidden=true; $('pagina').hidden=false; start(D)}
 $('slotF').onsubmit=async e=>{
  e.preventDefault(); const b=$('slotB'), f=$('slotE'); f.textContent=''; b.disabled=true; b.textContent='Even geduld…';
  try{
   const r=await sleutel($('ww').value), D=await ontsleutel(r), v=btoa(String.fromCharCode(...r));
   try{($('onthoud').checked?localStorage:sessionStorage).setItem(KS,v)}catch(e){}
   $('ww').value=''; open(D);
  }catch(e){f.textContent='Dit wachtwoord klopt niet.'; $('ww').select()}
  b.disabled=false; b.textContent='Openen';
 };
 $('toon').onclick=()=>{const p=$('ww'), z=p.type==='password'; p.type=z?'text':'password'; $('toon').textContent=z?'Verberg':'Toon'; p.focus()};
 $('dicht').onclick=()=>{wis(); location.reload()};
 const v=lees(), vraag=()=>{$('slot').hidden=false; if(matchMedia('(hover:hover)').matches) $('ww').focus()};
 if(v) ontsleutel(b64(v)).then(open,()=>{wis(); vraag()}); else vraag();
})();

function start(D){
 const KEY='hmmr-scripts-gebruikt';
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const kort=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',').replace(',0','')+' miljoen':Math.round(n/1e3)+' duizend';
 const oud=s=>{const m=/(\d+)\s*(h|d|w|mo)/.exec(s); if(!m) return ''; const n=+m[1], w={h:['uur','uur'],d:['dag','dagen'],w:['week','weken'],mo:['maand','maanden']}[m[2]]; return `${n} ${w[n===1?0:1]} oud`};
 const duur=s=>{const m=s.w/140; return Math.max(2,Math.round(m))};
 const naam=s=>s.n.map(x=>D.emo[x].nl).join(' en ');
 const by=Object.fromEntries(D.list.map(s=>[s.k,s]));

 /* trends die bij een script horen; rouw heeft een eigen Instagram-cijfer */
 const {T,P}=D.trends, trend=(c,s)=>c==='ig'&&s.k==='rouw'?T.rouw:T[c];
 const bron=t=>t[2]?`<a href="${t[2]}" target="_blank" rel="noopener noreferrer">${esc(t[1])}</a>`:esc(t[1]);

 const top=[...D.list].sort((a,b)=>b.yt[1]-a.yt[1]).slice(0,12);
 const chips=ks=>`<div class="rel">${ks.filter(k=>by[k]).map(k=>`<button class="chip" data-open="${k}"><i style="background:${D.F[D.emo[by[k].n[0]].f]}"></i>${esc(naam(by[k]))}</button>`).join('')}</div>`;
 let plat='TikTok';
 function drawT(){
  $('tseg').innerHTML=Object.keys(P).map(p=>`<button data-p="${p}" aria-pressed="${p===plat}">${p}</button>`).join('');
  $('tbody').innerHTML=`<p class="tnote">${esc(P[plat].note)}</p><ul class="tl">`+(P[plat].l
   ?P[plat].l.map(t=>`<li><b>${esc(t[0])}</b><p>${esc(t[1])}</p><span class="bron">Bron: <a href="${t[3]}" target="_blank" rel="noopener noreferrer">${esc(t[2])}</a></span>${chips(t[4])}</li>`)
   :top.map(s=>`<li><b>${kort(s.yt[1])} weergaven</b><p><a href="https://www.youtube.com/watch?v=${s.yt[0]}" target="_blank" rel="noopener noreferrer" lang="en">${esc(s.yt[2])}</a></p><span class="bron">${oud(s.yt[3])}</span>${chips([s.k])}</li>`)).join('')+'</ul>';
 }
 $('tseg').onclick=e=>{const b=e.target.closest('[data-p]'); if(b){plat=b.dataset.p; drawT(); $('tseg').querySelector('[aria-pressed=true]').focus()}};

 /* gebruikt / terugzetten, bewaard in deze browser */
 let G={}; const laad=()=>{try{G=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){G={}}}; laad();
 let bewaard=true;
 function zet(k,aan){
  laad(); if(aan) G[k]=new Date().toISOString(); else delete G[k];
  try{localStorage.setItem(KEY,JSON.stringify(G)); bewaard=true}catch(e){bewaard=false}
  draw(); if(open===k) voet();
  toast(!bewaard?'Kon niet worden bewaard in deze browser':aan?'Op gebruikt gezet':'Teruggezet',bewaard&&!open?k:null,!aan);
 }
 let tt;
 function toast(t,k,aan){
  const el=$('toast'); clearTimeout(tt);
  if(open) return; /* in de pop-up verandert de knop zelf al */
  el.innerHTML=`<span>${esc(t)}</span>`+(k?`<button class="btn ghost" data-undo="${k}" data-aan="${aan?1:''}">${aan?'Toch gebruikt':'Terugzetten'}</button>`:'');
  el.classList.add('aan'); tt=setTimeout(()=>el.classList.remove('aan'),6000);
 }
 $('toast').onclick=e=>{const b=e.target.closest('[data-undo]'); if(b) zet(b.dataset.undo,!!b.dataset.aan)};
 addEventListener('storage',e=>{if(e.key===KEY){laad(); draw(); if(open) voet()}});

 /* zoeken: eerst op emotie (ook verwante woorden), dan op titel, dan in de tekst */
 const IX=D.list.map(s=>({s,emo:s.n.flatMap(x=>[D.emo[x].nl,...D.emo[x].a]).map(norm),t:norm(s.t+' '+s.d),all:norm([s.h,...s.p.flat(),...s.o,s.s].join(' '))}));
 function score(x,q){
  if(x.emo.some(w=>w===q)) return 4;
  if(x.emo.some(w=>w.split(/[^a-z0-9]+/).some(p=>p.startsWith(q)))) return 3;
  const w=q.split(/\s+/);
  if(w.length>1&&w.every(p=>p==='en'||x.emo.some(e=>e.startsWith(p)))) return 3;
  if(w.every(p=>x.t.includes(p))) return 2;
  return w.every(p=>x.all.includes(p))?1:0;
 }
 let stat='open';
 const fam={fear:'Angst en onrust',anger:'Boosheid',shame:'Schaamte',sad:'Verdriet',surprise:'Verrassing',light:'Licht',state:'Toestand'};
 const groups={}; Object.entries(D.emo).forEach(([k,e])=>(groups[e.f]=groups[e.f]||[]).push([k,e.nl]));
 $('emo').innerHTML='<option value="">Alle emoties</option>'+Object.keys(fam).filter(f=>groups[f]).map(f=>`<optgroup label="${fam[f]}">${groups[f].sort((a,b)=>a[1].localeCompare(b[1],'nl')).map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join('')}</optgroup>`).join('');

 const wie=s=>s.n.map(x=>`<span><i style="background:${D.F[D.emo[x].f]}"></i>${esc(D.emo[x].nl)}</span>`).join('<span aria-hidden="true">+</span>');
 const card=s=>`<article class="card${G[s.k]?' op':''}" data-k="${s.k}">
  <div class="wie">${wie(s)}${G[s.k]?'<span class="tag">Gebruikt</span>':''}</div>
  <h3><button data-open="${s.k}">${esc(s.t)}</button></h3>
  <p class="meta">Vergelijkbare video: ${kort(s.yt[1])} weergaven</p>
  <div class="acts"><button class="btn ghost" data-open="${s.k}" tabindex="-1" aria-hidden="true">Open script</button><button class="btn ghost zet" data-zet="${s.k}" aria-label="${G[s.k]?'Terugzetten':'Op gebruikt zetten'}: ${esc(s.t)}">${G[s.k]?'Terugzetten':'Op gebruikt zetten'}</button></div>
 </article>`;
 function draw(){
  const q=norm($('q').value.trim()), em=$('emo').value, so=$('soort').value, so2=$('sort').value;
  let l=IX.map(x=>({s:x.s,r:q?score(x,q):4})).filter(x=>x.r&&(!em||x.s.n.includes(em))&&(!so||x.s.n.length===+so));
  const n={open:l.filter(x=>!G[x.s.k]).length,used:l.filter(x=>G[x.s.k]).length}; n.all=l.length;
  $('stat').innerHTML=[['open','Te gebruiken'],['used','Gebruikt'],['all','Alles']].map(([k,t])=>`<button data-s="${k}" aria-pressed="${k===stat}">${t} (${n[k]})</button>`).join('');
  l=l.filter(x=>stat==='all'||!!G[x.s.k]===(stat==='used'));
  const cmp=so2==='a'?(a,b)=>naam(a.s).localeCompare(naam(b.s),'nl'):(a,b)=>b.s.yt[1]-a.s.yt[1];
  l.sort((a,b)=>(q?b.r-a.r:0)||a.s.n.length*(em?1:0)-b.s.n.length*(em?1:0)||cmp(a,b));
  const A=l.filter(x=>x.r>1), B=l.filter(x=>x.r===1);
  $('count').textContent=l.length===1?'1 script':l.length+' scripts';
  $('list').innerHTML=!l.length?`<div class="leeg"><p>${stat==='used'&&!n.used&&!q&&!em?'Je hebt nog geen scripts op gebruikt gezet.':stat==='open'&&n.used?'Alles wat hierbij past is al gebruikt.':'Geen script gevonden.'}</p>${q||em||so?'<button class="btn ghost" data-wis>Zoekopdracht wissen</button>':''}</div>`
   :(A.length?`<div class="grid">${A.map(x=>card(x.s)).join('')}</div>`:'')+(B.length?`<h2 class="sep">Komt voor in de tekst</h2><div class="grid">${B.map(x=>card(x.s)).join('')}</div>`:'');
 }
 $('q').oninput=draw; ['emo','soort','sort'].forEach(i=>$(i).onchange=draw);
 $('stat').onclick=e=>{const b=e.target.closest('[data-s]'); if(b){stat=b.dataset.s; draw(); $('stat').querySelector('[aria-pressed=true]').focus()}};

 /* pop-up */
 const dlg=$('dlg'); let open=null;
 const alinea=t=>t.split('\n').map(p=>`<p>${esc(p)}</p>`).join('');
 const rij=(l,h,c)=>`<section class="rij${c?' '+c:''}"><div class="lab">${l}</div><div>${h}</div></section>`;
 function toon(k){
  const s=by[k]; if(!s) return; open=k;
  $('box').innerHTML=`<div class="kop"><div><div class="wie">${wie(s)}</div><h2 id="dT">${esc(s.t)}</h2></div><button class="x" data-dicht aria-label="Sluiten">×</button></div>
  <div class="lees" tabindex="-1">
   ${rij('Thumbnail',`<p class="thumb">${esc(s.d)}</p>`)}
   ${rij('Opening',alinea(s.h))}
   ${s.p.map((p,i)=>rij('Deel '+(i+1),`<h3>${esc(p[0])}</h3>${alinea(p[1])}`)).join('')}
   ${rij('Jouw voorbeeld',alinea(s.e),'eigen')}
   ${rij('Oefening',`<ol>${s.o.map(o=>`<li>${esc(o)}</li>`).join('')}</ol>`)}
   ${rij('Afsluiting',alinea(s.s))}
   ${rij('Lengte',`<p>Voorlezen duurt ongeveer ${duur(s)} minuten. Met jouw voorbeeld en de oefening erbij wordt het langer.</p>`,'waarom')}
   ${rij('Waarom nu',`<ul><li>YouTube: <a href="https://www.youtube.com/watch?v=${s.yt[0]}" target="_blank" rel="noopener noreferrer" lang="en">${esc(s.yt[2])}</a>, ${kort(s.yt[1])} weergaven, ${oud(s.yt[3])} op ${D.gemeten}.</li>${s.tr.map(c=>trend(c,s)).map(t=>`<li>${esc(t[0])} Bron: ${bron(t)}.</li>`).join('')}</ul>`,'waarom')}
   <details class="diep"><summary>Verdieping uit de emotiekaart, voor een langere video</summary><div class="in"><p>Laden…</p></div></details>
  </div>
  <div class="voet"><button class="btn ghost" data-kopie>Kopieer script</button><button class="btn" id="zetD"></button></div>`;
  voet();
  $('toast').classList.remove('aan');
  if(!dlg.open) dlg.showModal();
  document.body.classList.add('vast');
  const L=dlg.querySelector('.lees'); L.scrollTop=0; L.focus({preventScroll:true});
  dlg.querySelector('.diep').addEventListener('toggle',e=>{if(e.target.open) diep(s,e.target.querySelector('.in'))},{once:true});
 }
 function voet(){const b=$('zetD'); if(!b) return; const g=G[open]; b.className='btn '+(g?'ghost':'gold'); b.textContent=g?'Terugzetten':'Op gebruikt zetten'; b.dataset.zet=open}
 function tekst(s){return [s.t,'Thumbnail: '+s.d,s.h,...s.p.map(p=>p[0]+'\n'+p[1]),'Jouw voorbeeld: '+s.e,'Oefening\n'+s.o.map((o,i)=>(i+1)+'. '+o).join('\n'),s.s].join('\n\n')}
 async function kopie(b){
  const t=tekst(by[open]); let ok=true;
  try{await navigator.clipboard.writeText(t)}catch(e){
   const a=document.createElement('textarea'); a.value=t; a.style.cssText='position:fixed;opacity:0'; dlg.append(a); a.select(); ok=document.execCommand('copy'); a.remove();
  }
  b.textContent=ok?'Gekopieerd':'Kopiëren lukt niet'; setTimeout(()=>{if(b.isConnected) b.textContent='Kopieer script'},2000);
 }
 let kaart;
 const laadKaart=()=>kaart=kaart||new Promise((ok,nee)=>{const s=document.createElement('script'); s.src='kaart-data.js'; s.onload=()=>ok(window.KAART); s.onerror=()=>{kaart=null; s.remove(); nee()}; document.head.append(s)});
 async function diep(s,el){
  try{
   const K=await laadKaart(); let h='';
   if(s.n[1]){const e=K.edges.find(e=>s.n.includes(e.a)&&s.n.includes(e.b)); if(e) h+=`<h4>${esc(e.nl[0])}</h4><p>${esc(e.nl[1])}</p>`}
   s.n.forEach(id=>{
    const nd=K.nodes.find(n=>n[0]===id), ins=K.ins[id]||[], g=(K.insG&&K.insG[id])||'';
    h+=`<h4>${esc(nd[1])}</h4><p>${esc(nd[4])}</p>`;
    [...K.insGO].forEach(l=>{const r=ins.filter((_,i)=>(g[i]||'b')===l); if(r.length) h+=`<h5>${esc(K.insGL[l][0])}</h5><ul>${r.map(i=>`<li>${esc(i[0])}</li>`).join('')}</ul>`});
   });
   el.innerHTML=h;
  }catch(e){el.innerHTML='<p>De emotiekaart kon niet worden geladen. Sluit het script en probeer het opnieuw.</p>'}
 }
 /* de terugknop van de telefoon sluit de pop-up */
 function ga(k){if(open) return toon(k); toon(k); history.pushState({script:k},'')}
 function dicht(){if(history.state&&history.state.script) history.back(); else dlg.close()}
 addEventListener('popstate',()=>{if(dlg.open) dlg.close()});
 dlg.addEventListener('cancel',e=>{e.preventDefault(); dicht()});
 dlg.addEventListener('close',()=>{const k=open; open=null; document.body.classList.remove('vast'); const c=[...document.querySelectorAll('.card')].find(c=>c.dataset.k===k); if(c) c.querySelector('h3 button').focus({preventScroll:true})});
 let neer=null; dlg.addEventListener('pointerdown',e=>{neer=e.target});
 dlg.addEventListener('click',e=>{if(e.target===dlg&&neer===dlg) return dicht(); if(e.target.closest('[data-dicht]')) return dicht(); const c=e.target.closest('[data-kopie]'); if(c) kopie(c)});
 document.addEventListener('click',e=>{
  const z=e.target.closest('[data-zet]'); if(z) return zet(z.dataset.zet,!G[z.dataset.zet]);
  const o=e.target.closest('[data-open]'); if(o) return ga(o.dataset.open);
  if(e.target.closest('[data-wis]')){$('q').value='';$('emo').value='';$('soort').value='';draw();$('q').focus()}
 });
 if(history.state&&history.state.script) history.replaceState(null,'');

 const v=D.list.filter(s=>s.n[1]).length;
 $('intro').textContent=`${D.list.length-v} scripts voor een emotie en ${v} voor een verbinding tussen twee emoties. Klik op een script om het te lezen.`;
 drawT(); draw();
}
})();
