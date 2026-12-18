/* Emotiekaart: zwevend netwerk van emoties, verbindingen selecteren op de lijntjes zelf. */
(function(){
const K=window.KAART;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T={
 nl:{title:'Emotiekaart · Happiness MMR',modes:[['all','Algemeen','alles'],['h','Hart','voelen'],['e','Derde oog','doorzien']],
  q:[['pair','Relatie'],['hood','Netwerk']],
  pair:['Ik wil de relatie tussen','en','weten.'],hood:['Welke connecties heeft','?'],ph:'typ een emotie',
  clear:'Wissen',search:'Zoeken',lens:'Lens',filtOn:'Je kijkt door',stimH:'Prikkels',stim:['Bij meer prikkels','Bij minder prikkels','Zo stuur je bij'],filtN:'verbindingen',filtX:'Filter weghalen',
  stAll:'<b>{n}</b> emoties en <b>{m}</b> verbindingen. Beweeg over een lijntje en klik om het te openen, of klik op een bolletje voor het netwerk eromheen.',
  stMode:'Lens <b>{l}</b>: {m} verbindingen.',
  stPair:'Route van <b>{a}</b> naar <b>{b}</b>: {s}.',stDirect:'een directe verbinding',stSteps:'{k} stappen',
  stNone:'Geen route tussen <b>{a}</b> en <b>{b}</b> in deze lens. Probeer “Algemeen”.',
  stHood:'<b>{a}</b> heeft {k} verbindingen. Klik op een lijntje om te lezen waarom.',stHood1:'<b>{a}</b> heeft één verbinding. Klik op het lijntje om te lezen waarom.',
  stHoodNone:'<b>{a}</b> heeft geen verbindingen in deze lens.',
  hint:'Beweeg over een lijntje: het golft en kleurt rood. Klik om de uitleg te openen. Klik op een bolletje om alleen het netwerk eromheen te zien.',
  fam:{shame:'Schaamte en oordeel',anger:'Boosheid',fear:'Angst',sad:'Verdriet',surprise:'Verrassing',light:'Liefde en vreugde',state:'Toestanden'},
  tryH:'Probeer dit',ckH:'Chakra-lens',endsH:'De twee emoties',lensH:'Door de lens van',lensNone:'Lees deze verbinding door een chakra',lensMain:'Deze verbinding leeft vooral hier.',lensOther:'Deze verbinding zit niet vooral hier, maar je kunt haar ook zo lezen.',

  srcH:'Bronnen',insH:'Meer inzichten',tr:'transcript',body:'Bekijk in de lichaamskaart: {p}',route:'Route',close:'Sluiten',
  lensJ:'Hart',lensK:'Derde oog',

  sideH:'Lichaamskaart',sideFull:'Volledig openen ↗',
  lensCk:'Chakra\'s',lensEmo:'Emoties',lensSw:'Wissel tussen chakra\'s en basisemoties',
  emoHint:'Kies het woord dat het best past bij wat je voelt.',emoDeeper:'Nog preciezer:',emoFeel:'Jouw gevoel:',
  emoMap:'Op de kaart',nConn:'Verbindingen',nNone:'Geen verbindingen in deze lens.',back:'Terug naar alle emoties',emoN:'verbindingen',emoN1:'verbinding',emoX:'Emotie weghalen',
  ckWho:{}},
 en:{title:'Emotion map · Happiness MMR',modes:[['all','General','everything'],['h','Heart','feeling'],['e','Third eye','seeing through']],
  q:[['pair','Relation'],['hood','Network']],
  pair:['I want to know the relation between','and','.'],hood:['Which connections does','have?'],ph:'type an emotion',
  clear:'Clear',search:'Search',lens:'Lens',filtOn:'You are looking through',stimH:'Stimulation',stim:['With more stimulation','With less stimulation','How to steer'],filtN:'connections',filtX:'Remove filter',
  stAll:'<b>{n}</b> emotions and <b>{m}</b> connections. Hover a line and click to open it, or click a dot for the network around it.',
  stMode:'Lens <b>{l}</b>: {m} connections.',
  stPair:'Route from <b>{a}</b> to <b>{b}</b>: {s}.',stDirect:'a direct connection',stSteps:'{k} steps',
  stNone:'No route between <b>{a}</b> and <b>{b}</b> in this lens. Try “General”.',
  stHood:'<b>{a}</b> has {k} connections. Click a line to read why.',stHood1:'<b>{a}</b> has one connection. Click the line to read why.',
  stHoodNone:'<b>{a}</b> has no connections in this lens.',
  hint:'Hover a line: it waves and turns red. Click to open the explanation. Click a dot to see only the network around it.',
  fam:{shame:'Shame and judgment',anger:'Anger',fear:'Fear',sad:'Sadness',surprise:'Surprise',light:'Love and joy',state:'States'},
  tryH:'Try this',ckH:'Chakra lens',endsH:'The two emotions',lensH:'Through the lens of',lensNone:'Read this connection through a chakra',lensMain:'This connection mainly lives here.',lensOther:'This connection doesn\'t mainly live here, but you can read it this way too.',

  srcH:'Sources',insH:'More insights',tr:'transcript',body:'See it on the body map: {p}',route:'Route',close:'Close',
  lensJ:'Heart',lensK:'Third eye',

  sideH:'Body map',sideFull:'Open full page ↗',
  lensCk:'Chakras',lensEmo:'Emotions',lensSw:'Switch between chakras and core emotions',
  emoHint:'Pick the word that best matches how you feel.',emoDeeper:'Even more precise:',emoFeel:'Your feeling:',
  emoMap:'On the map',nConn:'Connections',nNone:'No connections in this lens.',back:'Back to all emotions',emoN:'connections',emoN1:'connection',emoX:'Remove emotion',
  ckWho:{}}
};
let lang=HMMRShell.mount('map',l=>{lang=l;texts();});
let L=T[lang];

/* ---------- data ---------- */
const N=K.nodes.map((n,i)=>({i,id:n[0],nl:n[1],en:n[2],fam:n[3],dnl:n[4],den:n[5],c:K.F[n[3]],deg:0,x:0,y:0,cx:0,cy:0,tx:0,ty:0,ph:Math.random()*6.28,ph2:Math.random()*6.28,sp:.5+Math.random()*.5}));
const byId={};N.forEach(n=>byId[n.id]=n);
const EDG=K.edges.map((e,i)=>({i,a:byId[e.a],b:byId[e.b],d:e}));
EDG.forEach(e=>{e.a.deg++;e.b.deg++;});
const name=n=>n[lang];
const desc=n=>lang==='nl'?n.dnl:n.den;
const CK={};K.chakras.forEach(c=>CK[c.k]=c);
/* basisemoties (emotiewiel) → bolletjes op de kaart */
const WH=window.W.wheel, nn=s=>s.toLowerCase();
const nameIdx={}; N.forEach(n=>{nameIdx[nn(n.nl)]=n; nameIdx[nn(n.en)]=n;});
function wordNode(nl,en){
 if(nameIdx[nn(nl)]) return nameIdx[nn(nl)]; if(nameIdx[nn(en)]) return nameIdx[nn(en)];
 for(const id in K.alias||{}) if(byId[id]&&K.alias[id].some(a=>nn(a)===nn(nl)||nn(a)===nn(en))) return byId[id];
 return null;
}
/* item: lv 'c' (basisemotie), 'm' (tweede laag) of 'l' (derde laag) */
function emoItem(lv,c,m,l){
 const w=WH[c], WT=window.W[lang], core=wordNode(w.nl,w.en);
 if(lv==='c') return {nm:w[lang],c:w.c,node:core,txt:WT.C[w.k][0],extra:[WT.ui.body,WT.C[w.k][1]]};
 const M=w.m[m], mid=wordNode(M[1],M[0])||core;
 if(lv==='m') return {nm:lang==='nl'?M[1]:M[0],c:w.c,node:mid,txt:WT.M[w.k][m]};
 const Lf=M[3][l], own=wordNode(Lf[1],Lf[0]);
 return {nm:lang==='nl'?Lf[1]:Lf[0],c:w.c,node:own||mid,txt:own?desc(own):WT.M[w.k][m]};
}
/* lange namen netjes afbreken in de smalle onderbalk */
const hy=s=>esc(s).replace(/^(Zonne)(vlecht)$/,'$1&shy;$2').replace(/^(Heilig)(been)$/,'$1&shy;$2');
const bodyName=id=>{const b=K.body.find(x=>x.id===id);return b?b[lang][0]:id;};

/* ---------- layout (vaste seed, zodat de kaart altijd hetzelfde oogt) ---------- */
let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
(function layout(){
 const fams=Object.keys(K.F);
 N.forEach(n=>{const a=fams.indexOf(n.fam)/fams.length*Math.PI*2+rnd()*.9; const r=.4+rnd()*.5; n.x=Math.cos(a)*r; n.y=Math.sin(a)*r;});
 for(let it=0;it<900;it++){
  const t=1-it/900, F=N.map(()=>[0,0]);
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){
   let dx=N[i].x-N[j].x, dy=N[i].y-N[j].y, d2=dx*dx+dy*dy+1e-4, f=.0048/d2;
   F[i][0]+=dx*f;F[i][1]+=dy*f;F[j][0]-=dx*f;F[j][1]-=dy*f;
  }
  EDG.forEach(e=>{const dx=e.b.x-e.a.x, dy=e.b.y-e.a.y, d=Math.hypot(dx,dy)+1e-4, f=(d-.36)*.06;
   F[e.a.i][0]+=dx/d*f;F[e.a.i][1]+=dy/d*f;F[e.b.i][0]-=dx/d*f;F[e.b.i][1]-=dy/d*f;});
  N.forEach((n,i)=>{F[i][0]-=n.x*.012;F[i][1]-=n.y*.012;
   const m=Math.hypot(F[i][0],F[i][1]), lim=.03*t+.002; if(m>lim){F[i][0]*=lim/m;F[i][1]*=lim/m;}
   n.x+=F[i][0];n.y+=F[i][1];});
 }
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;N.forEach(n=>{x0=Math.min(x0,n.x);x1=Math.max(x1,n.x);y0=Math.min(y0,n.y);y1=Math.max(y1,n.y);});
 N.forEach(n=>{n.x=(n.x-x0)/(x1-x0)*2-1;n.y=(n.y-y0)/(y1-y0)*2-1;});
 /* botsingen: bolletjes en labels mogen niet over elkaar vallen */
 for(let it=0;it<300;it++){ let moved=false;
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){
   const dx=(N[i].x-N[j].x)/.2, dy=(N[i].y-N[j].y)/.15, d=Math.hypot(dx,dy);
   if(d<1){ moved=true; const f=(1-d)*.5/(d||.01); N[i].x+=dx*f*.2*.5;N[i].y+=dy*f*.15*.5;N[j].x-=dx*f*.2*.5;N[j].y-=dy*f*.15*.5; }
  }
  N.forEach(n=>{n.x=Math.max(-1,Math.min(1,n.x));n.y=Math.max(-1,Math.min(1,n.y));});
  if(!moved) break; }
 N.forEach(n=>{n.bx=n.x;n.by=n.y;n.tx=n.x;n.ty=n.y;n.cx=n.x;n.cy=n.y;});
})();

/* ---------- toestand ---------- */
let lensK='ck', es={c:null,m:null,l:null}, emo=null, botE=0, botT=0;
let mode='all', qtype='pair', ck=null, focus=null, sel=null, selN=null, hover=null, hoverNode=null;
const qa={id:null}, qb={id:null}, qx={id:null};
const params=new URLSearchParams(location.search);

/* ---------- canvas ---------- */
const cv=$('cv'), ctx=cv.getContext('2d'), stage=$('stage'), hud=$('hud');
let W=0,H=0,DPR=1, top0=150, topT=150, top0Set=false;
/* zoom en verschuiven (knijpen op mobiel, scrollen met de muis) */
const view={z:1,x:0,y:0};
function resize(){
 DPR=Math.min(2,window.devicePixelRatio||1); W=stage.clientWidth; H=stage.clientHeight;
 cv.width=W*DPR; cv.height=H*DPR; ctx.setTransform(DPR,0,0,DPR,0,0);
 if(!(mob()&&hud.classList.contains('open'))) topT=hud.offsetHeight+(mob()?18:28);
 if(!top0Set){top0=topT; top0Set=true;}
 clampView();
}
window.addEventListener('resize',()=>{resize();placePop(); if(!emos.hidden) botT=emos.offsetHeight+(mob()?16:24); hideTip();});
const mob=()=>W<760;
let inset=0, insetT=0;
function toScreen(x,y){
 const padX=mob()?34:70, bot=Math.max(mob()?30:120,botE), w=W-inset;
 return [padX+(x+1)/2*(w-padX*2), top0+(y+1)/2*(H-top0-bot)].map((v,k)=>v*view.z+(k?view.y:view.x));
}
function clampView(){
 view.z=Math.max(1,Math.min(4,view.z));
 if(view.z<=1.001){view.z=1;view.x=0;view.y=0;return;}
 const sl=40, w=W-inset;
 view.x=Math.min(sl,Math.max(w-w*view.z-sl,view.x));
 view.y=Math.min(sl,Math.max(H-H*view.z-sl,view.y));
}
function zoomAt(px,py,z){const z0=view.z; view.z=Math.max(1,Math.min(4,z)); const f=view.z/z0; view.x=px-(px-view.x)*f; view.y=py-(py-view.y)*f; clampView();}
function resetView(){view.z=1;view.x=0;view.y=0;}
const RAD=n=>(mob()?4:5)+Math.sqrt(n.deg)*(mob()?1.5:2.1);

/* ---------- zichtbaarheid ---------- */
const lensOk=e=>mode==='all'||e.d.l.includes(mode);
function edgeOn(e){ if(!lensOk(e)) return false; if(focus) return focus.edges.has(e); return true; }
const ckOn=e=>e.d.c.includes(ck);
const emoOn=e=>emo&&(e.a===emo.node||e.b===emo.node);
function nodeAlpha(n){
 if(focus) return focus.nodes.has(n)?1:.07;
 if(ck) return EDG.some(e=>(e.a===n||e.b===n)&&lensOk(e)&&ckOn(e))?1:.08;
 if(emo) return n===emo.node||EDG.some(e=>(e.a===n||e.b===n)&&lensOk(e)&&emoOn(e))?1:.08;
 return EDG.some(e=>(e.a===n||e.b===n)&&lensOk(e))?1:.16;
}

/* ---------- zoeken: route en netwerk ---------- */
function bfs(a,b){
 const prev=new Map([[a,null]]), q=[a];
 while(q.length){const n=q.shift(); if(n===b) break;
  EDG.forEach(e=>{ if(!lensOk(e)) return; const m=e.a===n?e.b:e.b===n?e.a:null; if(m&&!prev.has(m)){prev.set(m,{n,e});q.push(m);} });}
 if(!prev.has(b)) return null;
 const path=[]; let c=b; while(prev.get(c)){const p=prev.get(c); path.unshift(p.e); c=p.n;} return path;
}
function resetTargets(){N.forEach(n=>{n.tx=n.bx;n.ty=n.by;});}
function runQuery(){
 sel=null; hidePop();
 if(qtype==='pair'){
  resetTargets();
  if(!qa.id||!qb.id||qa.id===qb.id){focus=null; status(); return;}
  const a=byId[qa.id], b=byId[qb.id], path=bfs(a,b);
  if(!path){focus={type:'pair',a,b,path:[],nodes:new Set([a,b]),edges:new Set()}; status(); return;}
  const nodes=new Set([a]); path.forEach(e=>{nodes.add(e.a);nodes.add(e.b);});
  focus={type:'pair',a,b,path,nodes,edges:new Set(path)};
  /* route netjes op een lijn leggen */
  const order=[a]; path.forEach(e=>order.push(order[order.length-1]===e.a?e.b:e.a));
  order.forEach((n,k)=>{const t=order.length>1?k/(order.length-1):.5; n.tx=-.62+t*1.24; n.ty=-.62-Math.sin(t*Math.PI)*.18;});
  status(); resetView(); if(mob()) hudOpen(false); select(path[0]);
 } else {
  resetTargets();
  if(!qx.id){focus=null; status(); return;}
  const x=byId[qx.id], es=EDG.filter(e=>lensOk(e)&&(e.a===x||e.b===x));
  const nodes=new Set([x]); es.forEach(e=>{nodes.add(e.a);nodes.add(e.b);});
  focus={type:'hood',x,nodes,edges:new Set(es)};
  x.tx=0;x.ty=0; resetView(); if(mob()) hudOpen(false);
  const nb=[...nodes].filter(n=>n!==x).sort((p,q)=>K.nodes.findIndex(z=>z[0]===p.id)-K.nodes.findIndex(z=>z[0]===q.id));
  nb.forEach((n,k)=>{const a=-Math.PI/2+k/nb.length*Math.PI*2; n.tx=Math.cos(a)*.62; n.ty=Math.sin(a)*.78;});
  status();
 }
}
const hudT=$('hudT');
function hudOpen(on){
 hud.classList.toggle('open',on); hudT.setAttribute('aria-expanded',String(on));
 if(on){ const i=hud.querySelector('.ask input'); if(i&&!(qtype==='pair'?qa.id:qx.id)) setTimeout(()=>i.focus(),30); }
 else resize();
}
hudT.addEventListener('click',()=>hudOpen(!hud.classList.contains('open')));
function status(){
 hud.classList.toggle('busy',!!focus); hudT.classList.toggle('dot',!!focus);
 const s=$('status'), f=(t,o)=>t.replace(/\{(\w)\}/g,(m,k)=>o[k]);
 if(focus&&focus.type==='pair'){
  s.innerHTML=focus.path.length?f(L.stPair,{a:esc(name(focus.a)),b:esc(name(focus.b)),s:focus.path.length===1?L.stDirect:f(L.stSteps,{k:focus.path.length})}):f(L.stNone,{a:esc(name(focus.a)),b:esc(name(focus.b))});
 } else if(focus&&focus.type==='hood'){
  s.innerHTML=focus.edges.size?f(focus.edges.size===1?L.stHood1:L.stHood,{a:esc(name(focus.x)),k:focus.edges.size}):f(L.stHoodNone,{a:esc(name(focus.x))});
 } else if(mode!=='all'){
  s.innerHTML=f(L.stMode,{l:mode==='h'?L.lensJ:L.lensK,m:EDG.filter(lensOk).length});
 } else s.innerHTML=f(L.stAll,{n:N.length,m:EDG.length});
}

/* ---------- autocomplete ---------- */
function makeAC(state,onPick){
 const box=document.createElement('div'); box.className='ac';
 const inp=document.createElement('input'); inp.type='text'; inp.autocomplete='off'; inp.spellcheck=false; inp.setAttribute('role','combobox'); inp.setAttribute('aria-expanded','false');
 const ul=document.createElement('ul'); ul.hidden=true; ul.setAttribute('role','listbox');
 box.append(inp,ul);
 let items=[],act=0;
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function sync(){const n=state.id&&byId[state.id]; inp.value=n?name(n):''; inp.classList.toggle('ok',!!n); inp.placeholder=L.ph;}
 function open(){
  const v=norm(inp.value.trim());
  const via=new Map();
  items=N.filter(n=>{ if(!v||norm(n.nl).includes(v)||norm(n.en).includes(v)) return true;
   const w=(K.alias&&K.alias[n.id]||[]).find(a=>norm(a).includes(v)); if(w){via.set(n,w); return true;} return false; })
   .sort((p,q)=>{const r=n=>via.has(n)?(norm(via.get(n)).startsWith(v)?1:3):(norm(name(n)).startsWith(v)?0:2);return r(p)-r(q)||name(p).localeCompare(name(q));});
  act=0;
  ul.innerHTML=items.map((n,k)=>`<li role="option" data-k="${k}" aria-selected="${k===0}"><i style="background:${n.c}"></i>${via.has(n)?`${esc(via.get(n))} <em>→ ${esc(name(n))}</em>`:esc(name(n))}<small>${n.deg}</small></li>`).join('');
  ul.hidden=!items.length; inp.setAttribute('aria-expanded',String(!ul.hidden));
 }
 function pick(n){state.id=n.id; ul.hidden=true; inp.setAttribute('aria-expanded','false'); sync(); onPick();}
 inp.addEventListener('focus',()=>{inp.select();open();});
 inp.addEventListener('input',()=>{state.id=null;inp.classList.remove('ok');open();});
 inp.addEventListener('keydown',e=>{
  if(ul.hidden) return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault(); act=(act+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
   [...ul.children].forEach((li,k)=>li.setAttribute('aria-selected',k===act)); ul.children[act].scrollIntoView({block:'nearest'});}
  else if(e.key==='Enter'){e.preventDefault(); if(items[act]) pick(items[act]);}
  else if(e.key==='Escape'){ul.hidden=true;}
 });
 ul.addEventListener('mousedown',e=>{const li=e.target.closest('li'); if(li){e.preventDefault(); pick(items[+li.dataset.k]);}});
 inp.addEventListener('blur',()=>setTimeout(()=>{ul.hidden=true;sync();},120));
 sync();
 return {el:box,sync};
}
const acA=makeAC(qa,()=>{ if(qb.id) runQuery(); else acB.el.querySelector('input').focus(); });
const acB=makeAC(qb,()=>{ if(qa.id) runQuery(); else acA.el.querySelector('input').focus(); });
const acX=makeAC(qx,runQuery);

/* ---------- panelen ---------- */
function texts(){
 L=T[lang]; document.title=L.title; calcEmo();
 $('modes').innerHTML=L.modes.map(([k,t,s])=>`<button data-m="${k}" aria-pressed="${mode===k}">${t}<small>${s}</small></button>`).join('');
 $('qtype').innerHTML=L.q.map(([k,t])=>`<button data-q="${k}" aria-pressed="${qtype===k}">${t}</button>`).join('');
 const ask=$('ask'); ask.innerHTML='';
 const w=t=>{const s=document.createElement('span');s.className='w';s.textContent=t;return s;};
 if(qtype==='pair'){ ask.append(w(L.pair[0]),acA.el,w(L.pair[1]),acB.el); if(L.pair[2]) ask.append(w(L.pair[2])); }
 else { ask.append(w(L.hood[0]),acX.el,w(L.hood[1])); }
 const c=document.createElement('button'); c.className='clear'; c.textContent=L.clear; c.onclick=clearAll; ask.append(c);
 acA.sync();acB.sync();acX.sync();
 $('ckH').textContent=L.lens; $('hudTl').textContent=L.search;
 const sw=$('lsw'); sw.setAttribute('aria-checked',String(lensK==='emo')); sw.setAttribute('aria-label',L.lensSw); sw.title=L.lensSw;
 $('lswA').textContent=L.lensCk; $('lswB').textContent=L.lensEmo;
 if(lensK==='emo') $('cks').innerHTML=`<div class="line" style="background:linear-gradient(var(--dir,180deg),${WH.map(w=>w.c).join(',')})"></div>`+WH.map((w,k)=>`<button class="ck" data-e="${k}" style="--c:${w.c}" aria-pressed="${es.c===k}"><i></i><span class="l">${esc(w[lang])}</span></button>`).join('');
 else $('cks').innerHTML='<div class="line"></div>'+K.chakras.map(c=>`<button class="ck" data-k="${c.k}" style="--c:${c.c}" aria-pressed="${ck===c.k}" title="${esc(c[lang][0]+' · '+c[lang][1])}"><i></i><span class="l">${hy(c[lang][0])}</span>${L.ckWho[c.k]?`<span class="who ${c.k==='heart'?'joe':'drk'}">${L.ckWho[c.k]}</span>`:''}</button>`).join('');
 $('legend').innerHTML=Object.keys(K.F).map(f=>`<span><i style="background:${K.F[f]}"></i>${L.fam[f]}</span>`).join('');
 back.setAttribute('aria-label',L.back); back.title=L.back;
 $('sideH').textContent=L.sideH; $('sideFull').textContent=L.sideFull; $('sideX').setAttribute('aria-label',L.close);
 status(); filt(); renderEmos(); if(sel||selN) fillPop(); resize();
 const sf=$('sideF'); if(sf.dataset.part) sf.contentWindow&&sf.contentWindow.postMessage({hmmr:'lang',lang},'*');
}
const EYE='<span class="eye" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M1.5 12S5.5 4.5 12 4.5 22.5 12 22.5 12 18.5 19.5 12 19.5 1.5 12 1.5 12Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg></span>';
/* ---------- basisemoties: kiezen, lijsten en uitleg ---------- */
function calcEmo(){const lv=es.l!=null?'l':es.m!=null?'m':es.c!=null?'c':null; emo=lv?emoItem(lv,es.c,es.m,es.l):null;}
function setEmo(next){
 es=next||{c:null,m:null,l:null};
 calcEmo();
 if(emo){ck=null; if(focus) clearAll();}
 texts(); hideTip();
}
const emos=$('emos'), etip=$('etip');
function chip(lv,c,m,l,on){
 const it=emoItem(lv,c,m,l);
 return `<button class="ec" data-lv="${lv}" data-c="${c}" data-m="${m}" data-l="${l}" style="--c:${it.c}" aria-pressed="${on}"><i></i>${esc(it.nm)}</button>`;
}
function renderEmos(){
 const show=lensK==='emo'&&es.c!=null;
 emos.hidden=!show; $('legend').hidden=show;
 if(!show){emos.innerHTML=''; botT=0; return;}
 const w=WH[es.c];
 let h=`<div class="eh">${chip('c',es.c,-1,-1,es.m==null)}<span>${L.emoHint}</span><button class="x" aria-label="${L.close}" title="${L.close}">×</button></div>`;
 h+=`<div class="er">${w.m.map((M,i)=>chip('m',es.c,i,-1,es.m===i)).join('')}</div>`;
 if(es.m!=null) h+=`<div class="er"><small>${L.emoDeeper}</small>${w.m[es.m][3].map((x,j)=>chip('l',es.c,es.m,j,es.l===j)).join('')}</div>`;
 emos.innerHTML=h;
 const cur=emos.querySelector(`.er:last-child [aria-pressed=true]`); if(cur) cur.scrollIntoView({block:'nearest',inline:'nearest'});
 botT=emos.offsetHeight+(mob()?16:24);
}
const chipItem=b=>emoItem(b.dataset.lv,+b.dataset.c,+b.dataset.m,+b.dataset.l);
function showTip(b){
 const it=chipItem(b), n=it.node, k=n?EDG.filter(e=>lensOk(e)&&(e.a===n||e.b===n)).length:0;
 etip.innerHTML=`<b><i style="background:${it.c}"></i>${esc(it.nm)}</b>${esc(it.txt)}${it.extra?`<small>${esc(it.extra[0])}: <em>${esc(it.extra[1])}</em></small>`:''}${n?`<small>${L.emoMap}: <em>${esc(name(n))}</em> · ${k} ${k===1?L.emoN1:L.emoN}</small>`:''}`;
 const r=b.getBoundingClientRect(), sr=stage.getBoundingClientRect(), er=emos.getBoundingClientRect(), tw=etip.offsetWidth;
 const x=Math.max(10,Math.min(sr.width-tw-10,r.left-sr.left+r.width/2-tw/2));
 etip.style.left=x+'px'; etip.style.top=(er.top-sr.top-etip.offsetHeight-8)+'px';
 etip.classList.add('on');
}
let tipT=0;
function hideTip(){clearTimeout(tipT); etip.classList.remove('on');}
let tipTouch=false;
emos.addEventListener('pointerover',e=>{const b=e.target.closest('.ec'); if(b&&e.pointerType==='mouse') showTip(b);});
emos.addEventListener('pointerout',e=>{const b=e.target.closest('.ec'); if(b&&e.pointerType==='mouse'&&!b.contains(e.relatedTarget)) hideTip();});
emos.addEventListener('pointerdown',e=>{tipTouch=e.pointerType!=='mouse';});
emos.addEventListener('focusin',e=>{const b=e.target.closest('.ec'); if(b&&b.matches(':focus-visible')) showTip(b);});
emos.addEventListener('focusout',hideTip);
emos.addEventListener('click',e=>{
 if(e.target.closest('.x')) return setEmo(null);
 const b=e.target.closest('.ec'); if(!b) return;
 const lv=b.dataset.lv, c=+b.dataset.c, m=+b.dataset.m, l=+b.dataset.l, on=b.getAttribute('aria-pressed')==='true';
 if(lv==='c') setEmo({c,m:null,l:null});
 else if(lv==='m') setEmo(on&&es.l==null?{c,m:null,l:null}:{c,m,l:null});
 else setEmo(on?{c,m,l:null}:{c,m,l});
 const nb=emos.querySelector(`.ec[data-lv="${lv}"][data-m="${m}"][data-l="${l}"]`)||emos.querySelector('[aria-pressed=true]');
 if(nb&&(tipTouch||nb.matches(':hover'))) showTip(nb);
 if(tipTouch) tipT=setTimeout(hideTip,6000);
});
cv.addEventListener('pointerdown',hideTip);
function filt(){
 const f=$('filt');
 if(emo){
  const n=emo.node, m=EDG.filter(e=>lensOk(e)&&emoOn(e)).length;
  f.hidden=false;
  f.innerHTML=`${EYE}<span>${L.emoFeel} <b style="color:${emo.c}">${esc(emo.nm)}</b> <small>${n&&nn(name(n))!==nn(emo.nm)?`${L.emoMap}: ${esc(name(n))} · `:''}${m} ${m===1?L.emoN1:L.emoN}</small></span><button type="button" aria-label="${L.emoX}" title="${L.emoX}">×</button>`;
  f.querySelector('button').onclick=()=>setEmo(null);
  return;
 }
 if(!ck){f.hidden=true; f.innerHTML=''; return;}
 const c=CK[ck], m=EDG.filter(e=>lensOk(e)&&ckOn(e)).length;
 f.hidden=false;
 f.innerHTML=`${EYE}<span>${L.filtOn} <b style="color:${c.c}">${esc(c[lang][0])}</b> <small>${c[lang][1]} · ${m} ${L.filtN}</small></span><button type="button" aria-label="${L.filtX}" title="${L.filtX}">×</button>`;
 f.querySelector('button').onclick=()=>{ck=null; if(mode!=='all') mode='all'; texts(); if(focus) runQuery();};
}
function clearAll(){qa.id=qb.id=qx.id=null; focus=null; sel=null; hidePop(); resetTargets(); acA.sync();acB.sync();acX.sync(); status();}
$('modes').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return; mode=b.dataset.m;
 ck=mode==='h'?'heart':mode==='e'?'eye':null; if(ck) toChakra(); texts(); if(focus) runQuery();});
$('qtype').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return; qtype=b.dataset.q;
 if(qtype==='hood'&&!qx.id&&qa.id) qx.id=qa.id; texts(); runQuery();});
$('cks').addEventListener('click',e=>{const b=e.target.closest('.ck'); if(!b) return;
 if(b.dataset.e!=null){const k=+b.dataset.e; setEmo(es.c===k?null:{c:k,m:null,l:null}); return;}
 ck=ck===b.dataset.k?null:b.dataset.k; texts();});
function toChakra(){lensK='ck'; es={c:null,m:null,l:null}; emo=null; hideTip();}
$('lsw').addEventListener('click',()=>{ if(lensK==='emo') toChakra(); else {lensK='emo'; ck=null;} texts(); });

/* ---------- informatievak ---------- */
const pop=$('pop');
function selectNode(n){sel=null; selN=n; fillPop(); pop.classList.add('on'); placePop();}
function select(e){sel=e; selN=null; fillPop(); pop.classList.add('on'); placePop();}
function hidePop(){pop.classList.remove('on'); sel=null; selN=null;}
function srcLine(k){const s=K.src[k]; const t=lang==='en'&&s.en?s.en:s.t; const who=s.who==='drk'?'Dr. K':s.who==='aoa'?'AoA':s.who==='teal'?'Teal Swan':s.who==='brach'?'Tara Brach':'Joe Hudson';
 return `<li><span class="who ${s.who}">${who}</span><a href="${s.u}" target="_blank" rel="noopener">${esc(t)}</a>${s.tr?` · <a href="${s.tr}" target="_blank" rel="noopener">${L.tr}</a>`:''}</li>`;}
function fillNode(){
 const n=selN, es2=EDG.filter(e=>lensOk(e)&&(e.a===n||e.b===n));
 pop.innerHTML=`<button class="x" aria-label="${L.close}">×</button>
 <div class="pair"><span><i style="background:${n.c}"></i>${esc(L.fam[n.fam]||'')}</span></div>
 <h3>${esc(name(n))}</h3><p>${esc(desc(n))}</p>
 ${insHTML(n)}
 ${guideHTML({a:n,b:n})}
 <h4>${L.nConn} (${es2.length})</h4>
 ${es2.length?`<div class="cklist">${es2.map(e=>{const o=e.a===n?e.b:e.a; return `<button class="chip" data-ed="${e.i}"><i style="background:${o.c}"></i>${esc(name(o))}</button>`;}).join('')}</div>`:`<p class="note">${L.nNone}</p>`}`;
 pop.scrollTop=0;
}
function insHTML(n){
 const I=(K.ins||{})[n.id]; if(!I) return '';
 const ks=[...new Set(I.map(x=>x[2]))].filter(k=>K.src[k]);
 return `<h4>${L.insH}</h4><ul class="ins">${I.map(x=>`<li>${esc(lang==='en'?x[1]:x[0])}</li>`).join('')}</ul>${ks.length?`<details class="isrc"><summary>${L.srcH}</summary><ul class="srcs">${ks.map(srcLine).join('')}</ul></details>`:''}`;
}
function guideHTML(e){
 const G=K.guide||{}, k=[e.a.id,e.b.id].find(x=>G[x]), g=(G[k||'_body']||{})[lang];
 if(!g) return '';
 return `<details class="guide"${k?' open':''}><summary>${esc(g.h)}</summary><ol>${g.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${g.stuck?`<div class="stuck">${esc(g.stuck)}</div>`:''}</details>`;
}
function fillPop(){
 if(selN) return fillNode();
 const e=sel, d=e.d, tx=d[lang]||d.nl, [ti,body,tr]=tx;
 let route='';
 if(focus&&focus.type==='pair'&&focus.path.length>1){
  route=`<h4>${L.route}</h4><div class="route">${focus.path.map((p,k)=>`<button data-r="${k}"${p===e?' aria-current="true"':''}>${k+1}. ${esc(name(p.a))} – ${esc(name(p.b))}</button>`).join('')}</div>`;
 }
 let lens;
 if(ck){const c=CK[ck], C=c[lang]; lens=`<div class="lensbox" style="border-color:${c.c}55"><div class="lt"><i style="background:${c.c}"></i>${L.lensH} ${esc(C[0])} <small style="color:var(--mute);font-weight:600">${C[1]}</small></div><p>${esc(C[2])} ${d.c.includes(ck)?L.lensMain:L.lensOther}</p><q>${esc(C[3])}</q></div>`;}
 else lens=`<p style="font-size:13px;color:var(--mute);margin:0">${L.lensNone}:</p><div class="cklist">${d.c.map(k=>`<button class="chip" data-ck="${k}"><i style="background:${CK[k].c}"></i>${esc(CK[k][lang][0])}</button>`).join('')}</div>`;
 pop.innerHTML=`<button class="x" aria-label="${L.close}">×</button>
 <div class="pair"><span><i style="background:${e.a.c}"></i>${esc(name(e.a))}</span><span class="arr">⟷</span><span><i style="background:${e.b.c}"></i>${esc(name(e.b))}</span></div>
 ${d.l?`<div class="lensbadges">${d.l.includes('h')?`<span class="who joe">${L.lensJ}</span>`:''}${d.l.includes('e')?`<span class="who drk">${L.lensK}</span>`:''}</div>`:''}
 <h3>${esc(ti)}</h3><p>${esc(body)}</p>
 <h4>${L.tryH}</h4><div class="try">${esc(tr)}</div>
 ${guideHTML(e)}
 ${d.st?`<h4>${L.stimH}</h4><div class="stim">${[['up','↑'],['down','↓'],['steer','⇅']].map(([k,ic],j)=>`<div class="sr ${k}"><span class="si" title="${L.stim[j]}">${ic}</span><div>${j===2?`<b>${L.stim[j]}</b>`:''}${esc((d.st[lang]||d.st.nl)[j])}</div></div>`).join('')}</div>`:''}
 ${route}
 <h4>${L.endsH}</h4><div class="ends">${[e.a,e.b].map(n=>`<button data-n="${n.id}"><b><i style="background:${n.c}"></i>${esc(name(n))}</b>${esc(desc(n))}</button>`).join('')}</div>
 <h4>${L.ckH}</h4>${lens}
 ${d.p?`<button class="btn gold bodylink" data-p="${d.p}">${esc(L.body.replace('{p}',bodyName(d.p)))} →</button>`:''}
 ${d.s.length?`<h4>${L.srcH}</h4><ul class="srcs">${d.s.map(srcLine).join('')}</ul>`:''}`;
 pop.scrollTop=0;
}
pop.addEventListener('click',ev=>{
 const t=ev.target;
 if(t.closest('.x')) return hidePop();
 const r=t.closest('[data-r]'); if(r) return select(focus.path[+r.dataset.r]);
 const c=t.closest('[data-ck]'); if(c){toChakra(); ck=c.dataset.ck; texts(); return;}
 const n=t.closest('[data-n]'); if(n){qtype='hood'; qx.id=n.dataset.n; texts(); runQuery(); return;}
 const ed=t.closest('[data-ed]'); if(ed) return select(EDG[+ed.dataset.ed]);
 const p=t.closest('[data-p]'); if(p) openBody(p.dataset.p);
});
function edgeMid(e){const a=toScreen(e.a.cx,e.a.cy), b=toScreen(e.b.cx,e.b.cy); return [(a[0]+b[0])/2,(a[1]+b[1])/2];}
let popXY=[0,0];
function placePop(){
 if(!(sel||selN)||mob()){pop.style.maxHeight='';return;}
 const [mx,my]=selN?toScreen(selN.cx,selN.cy):edgeMid(sel), w=pop.offsetWidth, full=Math.min(H*.62,560), Wv=W-inset;
 let x=mx-w/2, y, mh=full;
 const below=H-(my+22)-12, above=my-22-top0+30;
 if(selN){ mh=Math.min(full,H-top0-10); y=Math.max(top0-20,Math.min(H-mh-10,my-Math.min(pop.scrollHeight,mh)/2)); x=mx+44+w<Wv-10?mx+44:mx-44-w; }
 else {
  /* zoek een plek naast de verbinding: zo min mogelijk overlap met lijn en bolletjes */
  const [ax,ay]=toScreen(sel.a.cx,sel.a.cy), [bx,by]=toScreen(sel.b.cx,sel.b.cy);
  const hMax=Math.min(full,H-top0-10), hh=Math.min(pop.scrollHeight||hMax,hMax), g=26, yMin=top0-20;
  const clampY=y=>Math.max(yMin,Math.min(H-hh-10,y)), clampX=x=>Math.max(10,Math.min(Wv-w-10,x));
  const X0=Math.min(ax,bx), X1=Math.max(ax,bx), Y0=Math.min(ay,by), Y1=Math.max(ay,by), cands=[];
  [mx+g,mx-g-w,X1+g,X0-g-w].forEach(cx=>cands.push([cx,my-hh/2,hh]));
  [mx-w/2,mx+g,mx-g-w,X1+g,X0-g-w].forEach(cx=>{
   [my+g,Y1+g].forEach(cy=>cands.push([cx,cy,Math.min(hh,H-10-cy)]));
   [my-g,Y0-g].forEach(cb=>{const h=Math.min(hh,cb-yMin); cands.push([cx,cb-h,h]);});
  });
  let best=null;
  cands.forEach(([cx,cy,h],k)=>{
   if(h<Math.min(240,hh)) return;
   const x0=clampX(cx), y0=Math.max(yMin,Math.min(H-h-10,cy)), x1=x0+w, y1=y0+h, pad=14;
   const inR=(px,py,q)=>px>x0-q&&px<x1+q&&py>y0-q&&py<y1+q;
   let sc=k*.05+(hh-h)*.03; for(let i=0;i<=40;i++){const t=i/40; if(inR(ax+(bx-ax)*t,ay+(by-ay)*t,pad)) sc+=10;}
   if(inR(ax,ay,30)) sc+=200; if(inR(bx,by,30)) sc+=200;
   sc+=Math.hypot(x0+w/2-mx,y0+h/2-my)*.02;
   if(!best||sc<best.sc) best={sc,x:x0,y:y0,h};
  });
  if(!best) best={x:clampX(mx+g),y:clampY(my-hh/2),h:hh};
  x=best.x; y=best.y; mh=best.h<hh?best.h:hMax;
  if(y+mh>H-10) mh=H-10-y;
 }
 x=Math.max(10,Math.min(Wv-w-10,x));
 if(Math.abs(x-popXY[0])>.5||Math.abs(y-popXY[1])>.5||popXY[2]!==mh){popXY=[x,y,mh]; pop.style.left=x+'px'; pop.style.top=y+'px'; pop.style.maxHeight=mh+'px';}
}

/* ---------- lichaamskaart in zijpaneel ---------- */
const side=$('side'), sf=$('sideF');
function openBody(p){
 const url=`lichaamskaart.html?embed=1&part=${encodeURIComponent(p)}&lang=${lang}`;
 $('sideFull').href=`lichaamskaart.html?part=${encodeURIComponent(p)}`;
 if(sf.dataset.part&&sf.contentWindow){ sf.contentWindow.postMessage({hmmr:'part',part:p,lang},'*'); }
 else sf.src=url;
 sf.dataset.part=p;
 side.classList.add('on'); side.setAttribute('aria-hidden','false');
 insetT=mob()?0:side.offsetWidth;
}
$('sideX').onclick=()=>{side.classList.remove('on'); side.setAttribute('aria-hidden','true'); insetT=0;};
window.addEventListener('message',ev=>{const d=ev.data||{}; if(d.hmmr!=='open-map') return;
 if(d.a&&d.b&&byId[d.a]&&byId[d.b]){qtype='pair';qa.id=d.a;qb.id=d.b;texts();runQuery();}
 else if(d.e&&byId[d.e]){qtype='hood';qx.id=d.e;texts();runQuery();}});

/* ---------- interactie ---------- */
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy; let t=l?((px-ax)*dx+(py-ay)*dy)/l:0; t=Math.max(0,Math.min(1,t)); return Math.hypot(px-ax-t*dx,py-ay-t*dy);}
let mouse=null;
function pick(x,y){
 let best=null,bd=1e9;
 N.forEach(n=>{ if(nodeAlpha(n)<.5) return; const [sx,sy]=n.sxy; const d=Math.hypot(x-sx,y-sy); if(d<RAD(n)*view.z**.5+(mob()?12:6)&&d<bd){bd=d;best={n};} });
 if(best) return best;
 const tol=mob()?14:9; bd=tol;
 EDG.forEach(e=>{ if(!edgeOn(e)) return; if(!focus&&ck&&!ckOn(e)) return; if(!focus&&emo&&!emoOn(e)) return; const d=segDist(x,y,e.a.sxy[0],e.a.sxy[1],e.b.sxy[0],e.b.sxy[1]); if(d<bd){bd=d;best={e};} });
 return best;
}
cv.addEventListener('pointermove',ev=>{
 const r=cv.getBoundingClientRect(); mouse=[ev.clientX-r.left,ev.clientY-r.top];
 const p=pick(mouse[0],mouse[1]); hover=p&&p.e||null; hoverNode=p&&p.n||null;
 cv.style.cursor=p?'pointer':'default';
});
cv.addEventListener('pointerleave',()=>{hover=null;hoverNode=null;mouse=null;});
const ptr=new Map(); let pinch=null, dragged=false, panFrom=null;
const rel=ev=>{const r=cv.getBoundingClientRect(); return [ev.clientX-r.left,ev.clientY-r.top];};
cv.addEventListener('pointerdown',ev=>{
 ptr.set(ev.pointerId,rel(ev)); dragged=false;
 if(ptr.size===2){const [a,b]=[...ptr.values()]; pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,z:view.z,m:[(a[0]+b[0])/2,(a[1]+b[1])/2]}; dragged=true;}
 else panFrom={p:rel(ev),x:view.x,y:view.y};
});
cv.addEventListener('pointermove',ev=>{
 if(!ptr.has(ev.pointerId)) return;
 const q=rel(ev); ptr.set(ev.pointerId,q);
 if(pinch&&ptr.size>=2){
  const [a,b]=[...ptr.values()], m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  zoomAt(pinch.m[0],pinch.m[1],pinch.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d);
  view.x+=m[0]-pinch.m[0]; view.y+=m[1]-pinch.m[1]; pinch.m=m; pinch.z=view.z; pinch.d=Math.hypot(a[0]-b[0],a[1]-b[1])||1; clampView();
 } else if(panFrom&&view.z>1){
  const dx=q[0]-panFrom.p[0], dy=q[1]-panFrom.p[1];
  if(dragged||Math.hypot(dx,dy)>8){dragged=true; view.x=panFrom.x+dx; view.y=panFrom.y+dy; clampView(); hover=null;}
 }
});
const ptrUp=ev=>{ptr.delete(ev.pointerId); if(ptr.size<2) pinch=null; if(!ptr.size) panFrom=null; else {const p=[...ptr.values()][0]; panFrom={p,x:view.x,y:view.y};}};
cv.addEventListener('pointerup',ptrUp); cv.addEventListener('pointercancel',ptrUp);
cv.addEventListener('wheel',ev=>{ev.preventDefault(); const [x,y]=rel(ev); zoomAt(x,y,view.z*Math.exp(-ev.deltaY*.0015));},{passive:false});
cv.addEventListener('click',ev=>{
 if(dragged){dragged=false; return;}
 if(mob()&&hud.classList.contains('open')) hudOpen(false);
 const r=cv.getBoundingClientRect(), p=pick(ev.clientX-r.left,ev.clientY-r.top);
 if(p&&p.e) select(p.e);
 else if(p&&p.n){qtype='hood'; qx.id=p.n.id; texts(); runQuery(); selectNode(p.n);}
 else if(sel||selN) hidePop();
});
document.addEventListener('pointerdown',ev=>{ if(!(sel||selN)||mob()) return; const t=ev.target; if(t===cv||pop.contains(t)||t.closest('#side')) return; hidePop(); });
document.addEventListener('keydown',e=>{if(e.key==='Escape'){ if(side.classList.contains('on')) $('sideX').click(); else hidePop(); }});

/* ---------- tekenen ---------- */
const sparks=[], labs=[];
function spark(e,n){
 const [ax,ay]=e.a.sxy,[bx,by]=e.b.sxy;
 for(let k=0;k<n;k++){const t=Math.random(), ox=(Math.random()-.5)*18, oy=(Math.random()-.5)*18;
  sparks.push({x:ax+(bx-ax)*t+ox,y:ay+(by-ay)*t+oy,vx:(Math.random()-.5)*.5,vy:-.2-Math.random()*.6,life:0,max:40+Math.random()*40,s:1.5+Math.random()*2.8,c:Math.random()<.5?'#ffd27a':Math.random()<.5?'#ffffff':'#ff6b7a'});}
}
function star(x,y,s){ctx.beginPath();ctx.moveTo(x,y-s*2);ctx.quadraticCurveTo(x,y,x+s*2,y);ctx.quadraticCurveTo(x,y,x,y+s*2);ctx.quadraticCurveTo(x,y,x-s*2,y);ctx.quadraticCurveTo(x,y,x,y-s*2);ctx.fill();}
function wave(e,tm,amp,col,w){
 const [ax,ay]=e.a.sxy,[bx,by]=e.b.sxy, dx=bx-ax, dy=by-ay, len=Math.hypot(dx,dy)||1, nx=-dy/len, ny=dx/len, steps=Math.max(20,len/4|0);
 ctx.beginPath();
 for(let k=0;k<=steps;k++){const t=k/steps, o=Math.sin(t*len/13-tm*7)*amp*Math.sin(Math.PI*t); const x=ax+dx*t+nx*o, y=ay+dy*t+ny*o; k?ctx.lineTo(x,y):ctx.moveTo(x,y);}
 ctx.strokeStyle=col; ctx.lineWidth=w; ctx.stroke();
}
let last=performance.now();
function frame(now){
 const dt=Math.min(50,now-last); last=now; const tm=now/1000;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 ctx.clearRect(0,0,W,H);
 /* zachte sterrenhemel */
 const g=ctx.createRadialGradient(W*.5,H*.55,0,W*.5,H*.55,Math.max(W,H)*.7); g.addColorStop(0,'#0b0916'); g.addColorStop(1,'#000'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
 /* posities */
 const k=1-Math.pow(.004,dt/1000);
 inset+=(insetT-inset)*Math.min(1,k*3);
 botE+=(botT-botE)*Math.min(1,k*3);
 top0+=(topT-top0)*Math.min(1,k*3);
 if(!mob()){ const hl=Math.round((W-inset)/2)+'px'; if(hud.style.left!==hl){ hud.style.left=hl; hud.style.width=`min(900px, ${Math.round(W-inset-24)}px)`; } }
 N.forEach(n=>{n.cx+=(n.tx-n.cx)*k*2.2; n.cy+=(n.ty-n.cy)*k*2.2;
  const [sx,sy]=toScreen(n.cx,n.cy), b=reduce?0:1;
  n.sxy=[sx+Math.sin(tm*n.sp+n.ph)*4*b, sy+Math.cos(tm*n.sp*.8+n.ph2)*4*b];});
 /* lijnen */
 ctx.lineCap='round';
 EDG.forEach(e=>{
  if(e===hover||e===sel) return;
  const on=edgeOn(e); let al=on?(focus?.75:.26):(lensOk(e)?.035:.02);
  const inLens=ck&&e.d.c.includes(ck);
  if(ck&&!focus&&on) al=inLens?.6:.025;
  const inEmo=!focus&&on&&emoOn(e);
  if(emo&&!focus&&on) al=inEmo?.7:.025;
  if(hoverNode&&on&&(e.a===hoverNode||e.b===hoverNode)) al=.8;
  const [ax,ay]=e.a.sxy,[bx,by]=e.b.sxy;
  const gr=ctx.createLinearGradient(ax,ay,bx,by);
  const ca=inLens?CK[ck].c:inEmo?emo.c:e.a.c, cb=inLens?CK[ck].c:inEmo?emo.c:e.b.c;
  gr.addColorStop(0,ca); gr.addColorStop(1,cb);
  ctx.globalAlpha=al; ctx.strokeStyle=gr; ctx.lineWidth=focus&&on?2.2:inLens||inEmo?1.8:1.2;
  ctx.beginPath(); ctx.moveTo(ax,ay); ctx.lineTo(bx,by); ctx.stroke();
 });
 ctx.globalAlpha=1;
 /* geselecteerde en gehoverde lijn: rood, golvend, met sparkles */
 if(sel&&sel!==hover){ctx.save();ctx.shadowColor='#ff3b4f';ctx.shadowBlur=14;wave(sel,tm,reduce?0:3.5,'rgba(255,59,79,.95)',2.2);ctx.restore(); if(!reduce&&Math.random()<.35) spark(sel,1);}
 if(hover){ctx.save();ctx.shadowColor='#ff3b4f';ctx.shadowBlur=18;wave(hover,tm,reduce?0:6,'rgba(255,59,79,1)',2.8);ctx.restore(); if(!reduce) spark(hover,2);}
 /* sparkles */
 for(let i=sparks.length-1;i>=0;i--){const s=sparks[i]; s.life+=dt/16; s.x+=s.vx; s.y+=s.vy; if(s.life>s.max){sparks.splice(i,1);continue;}
  const a=Math.sin(Math.PI*s.life/s.max); ctx.globalAlpha=a; ctx.fillStyle=s.c; star(s.x,s.y,s.s*(.6+.4*Math.sin(s.life*.3)));}
 ctx.globalAlpha=1;
 /* bolletjes */
 const hot=new Set(); [sel,hover].forEach(e=>{if(e){hot.add(e.a);hot.add(e.b);}}); if(emo&&emo.node&&!focus) hot.add(emo.node); if(selN) hot.add(selN);
 N.forEach(n=>{
  const a=nodeAlpha(n), [x,y]=n.sxy, r=RAD(n)*(hot.has(n)||n===hoverNode?1.25:1);
  ctx.globalAlpha=a;
  const gl=ctx.createRadialGradient(x,y,0,x,y,r*3.2); gl.addColorStop(0,n.c+'66'); gl.addColorStop(1,n.c+'00');
  ctx.fillStyle=gl; ctx.beginPath(); ctx.arc(x,y,r*3.2,0,7); ctx.fill();
  ctx.fillStyle=n.c; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(x-r*.3,y-r*.3,r*.35,0,7); ctx.fill();
  if(hot.has(n)){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+3,0,7);ctx.stroke();}
  const big=hot.has(n)||n===hoverNode||(focus&&focus.nodes.has(n));
  if(a>.5||big) labs.push({n,a,x,y:y+r+14,big});
 });
 /* labels: belangrijkste eerst; op mobiel vallen labels weg die anders over elkaar liggen */
 labs.sort((p,q)=>(q.big-p.big)||(q.n.deg-p.n.deg));
 const taken=[], cull=mob();
 ctx.textAlign='center'; ctx.lineWidth=4; ctx.strokeStyle='rgba(0,0,0,.85)';
 labs.forEach(({n,a,x,y,big})=>{
  const fs=big?(mob()?13:14):(mob()?10.5:12);
  ctx.font=`${big?700:600} ${fs}px Manrope, Inter, sans-serif`;
  if(cull){ const w=ctx.measureText(name(n)).width/2+2, bx=[x-w,y-fs,x+w,y+3];
   if(taken.some(t=>bx[0]<t[2]&&bx[2]>t[0]&&bx[1]<t[3]&&bx[3]>t[1])) return; taken.push(bx); }
  ctx.globalAlpha=a*(big?1:.78); ctx.strokeText(name(n),x,y); ctx.fillStyle=big?'#fff':'#d8d2e8'; ctx.fillText(name(n),x,y);
 });
 labs.length=0;
 ctx.globalAlpha=1;
 placePop(); placeBack();
 requestAnimationFrame(frame);
}

/* ---------- terug naar het overzicht ---------- */
const back=$('back');
function placeBack(){
 const on=!!(focus||ck||emo||selN||mode!=='all'||view.z>1.01);
 if(back.hidden===on) back.hidden=!on;
 if(!on) return;
 const x=W-inset-(mob()?28:36), y=top0;
 back.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`;
}
back.addEventListener('click',()=>{resetView(); mode='all'; ck=null; es={c:null,m:null,l:null}; emo=null; hideTip(); clearAll(); texts();});

/* ---------- start ---------- */
const pm=params.get('mode'); if(pm==='h'||pm==='e'){mode=pm; ck=pm==='h'?'heart':'eye';}
if(params.get('e')&&byId[params.get('e')]){qtype='hood';qx.id=params.get('e');}
if(params.get('a')&&params.get('b')&&byId[params.get('a')]&&byId[params.get('b')]){qtype='pair';qa.id=params.get('a');qb.id=params.get('b');}
texts(); resize();
if(window.ResizeObserver) new ResizeObserver(()=>resize()).observe(hud);
if(qx.id||(qa.id&&qb.id)) runQuery();
requestAnimationFrame(frame);
window.HMMRMap={mid:i=>edgeMid(EDG[i]),select:i=>select(EDG[i]),selectNode:id=>selectNode(byId[id]),state:()=>({selN:selN&&selN.id,mode,qtype,ck,lensK,es,emo:emo&&emo.nm,sel:sel&&sel.i,focus:focus&&focus.type})};
})();
