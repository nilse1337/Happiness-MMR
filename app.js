/* Kalibreren, cirkel, rank-pop-ups en taalkeuze. Werkt op elke pagina: ontbrekende onderdelen worden overgeslagen. */
{
const C=['#efe46e','#f7b733','#f79232','#f56a2f','#f2504b','#ec4472','#d24fb0','#a978ea','#b46ee0','#d45fc8','#e0559e','#9a7ae8','#7b86ec','#5d8ff0','#4a8fe8','#4c9fe0','#47aeda','#3bb8cc','#38b4bd','#33a3ad','#2d8f9c','#4f6b84'];
const NAMES=['Challenger','Grandmaster','Master','Diamond I','Diamond II','Platinum I','Platinum II','Gold I','Gold II','Gold III','Silver I','Silver II','Silver III','Bronze I','Bronze II','Bronze III','Iron I','Iron II','Iron III','Wood I','Wood II','Wood III'];
/* Engelse zoekwoorden per rank, voor video-links */
const KW=['joy','passion','enthusiasm','belief','optimism','hope','contentment','boredom','pessimism','frustration','overwhelm','disappointment','doubt','worry','blame','discouragement','anger','revenge','rage','jealousy','shame','grief'];
const AOA='https://www.youtube.com/@artofaccomplishment/videos';
/* Onderdelen die op deze pagina ontbreken krijgen een los element, zodat de rest gewoon werkt */
const $=id=>document.getElementById(id)||document.createElement('div');
const lo=n=>(22-n)*200, rng=n=>n===1?'4200+':lo(n)+'–'+(lo(n)+199);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fill=(s,o)=>s.replace(/\{(\w)\}/g,(m,k)=>o[k]);
const yt=([ch,q])=>ch?`https://www.youtube.com/@${ch}/search?query=${encodeURIComponent(q)}`:`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

let lang='nl';
try{const s=localStorage.getItem('hmmr-lang'); if(s&&L[s]) lang=s;}catch(e){}
let D=L[lang], U=D.ui;
/* Versie van de test: 'std' (standaard) of 'aut' (autismevriendelijk). Zelfde vragen en antwoordvolgorde, dus antwoorden blijven staan bij wisselen. */
let mode='std';
try{if(localStorage.getItem('hmmr-mode')==='aut') mode='aut';}catch(e){}
const aut=()=>mode==='aut'&&!!D.QA;
let step=0, here=0, jumped=false, ans=[], last=null, dlgMode=null, dlgKey=null, dlgRank=1;
const NQ=()=>D.Q.length+D.SQ.length;
const N=()=>NQ()+1;
const qAt=i=>i<D.Q.length?(aut()?D.QA:D.Q)[i]:(aut()?D.SQA:D.SQ)[i-D.Q.length];
const qHint=i=>!aut()?'':i<D.Q.length?D.QA[i][2]:i<NQ()?D.SQA[i-D.Q.length][3]:U.emoHintA;

function tip(s,n){
  const [txt,id]=s.split('|');
  return `<li>${txt}${id&&D.T[id]?` <button class="how" data-t="${id}" data-r="${n}" aria-haspopup="dialog">${U.howBtn}</button>`:''}</li>`;
}
/* card(n,true): eigen rank op de uitslag; card(n,false): inklapbare rank in de cirkel-lijst */
function card(n,me){
  const [emo,guna,feel,grow,watch,drk,joe]=D.R[n-1];
  const head=`<header style="background:linear-gradient(120deg,${C[n-1]},${C[Math.min(21,n)]})"><span class="num">${n}</span><div><span class="rk">${NAMES[n-1]}</span><button class="emob" data-e="${n}" aria-haspopup="dialog">${emo}</button></div>${me?'':`<span class="fold" aria-hidden="true"></span>`}</header>`;
  return (me?`<article class="card me" id="my-${n}">${head}`:`<details class="card" id="rank-${n}"><summary>${head}</summary>`)+`
  <div class="body"><div class="tags"><span>${rng(n)} MMR</span><span>${U.guna}: ${guna}</span><span>${n<=7?U.up:U.down}</span></div>
  <h4>${U.feel}</h4><p>${feel}</p>
  <h4>${U.grow}</h4><ul>${grow.map(g=>tip(g,n)).join('')}</ul>
  ${me?`<details class="rmore"><summary>${U.rMore||U.watch}</summary><div>`:''}<h4 class="down">${U.watch}</h4><ul>${watch.map(g=>`<li>${g}</li>`).join('')}</ul>
  <div class="lens">${drk} <b>– <a href="https://www.youtube.com/@HealthyGamerGG">Dr. K @healthygamergg</a></b></div>
  <div class="lens">${joe} <b>– <a href="https://www.youtube.com/@artofaccomplishment">Joe Hudson @artofaccomplishment</a></b><a class="more" href="${yt(['artofaccomplishment',KW[n-1]])}">${fill(U.joeMore,{q:KW[n-1]})} ›</a></div>${me?'</div></details>':''}</div>${me?'</article>':'</details>'}`;
}

/* ---------- pop-up met uitklapbare regels ---------- */
const sec=(title,html,open)=>`<details${open?' open':''}><summary>${title}</summary><div>${html}</div></details>`;
function vids(list){
  const who=c=>c==='HealthyGamerGG'?'Dr. K':'Joe Hudson';
  return `<ul class="res-l">${list.map(v=>`<li><a href="${yt(v)}">${v[0]?fill(U.vidBy,{w:who(v[0]),q:v[1]}):'YouTube: "'+v[1]+'"'}</a><small>${v[0]?fill(U.vidCh,{c:v[0]}):U.vidAll}</small></li>`).join('')}<li><a href="${AOA}">${U.aoaPod}</a><small>@artofaccomplishment</small></li></ul><p class="note">${U.vidNote}</p>`;
}
function withJoe(v,kw){ return v.some(x=>x[0]==='artofaccomplishment')?v:[['artofaccomplishment',kw]].concat(v); }
function howBody(id){
  const t=D.T[id], s=[];
  s.push(sec(U.tabs.x,`<p>${t.x}</p>`,1));
  s.push(sec(U.tabs.s,`<p>${U.tryWeek}</p><ol>${t.s.map(x=>`<li>${x}</li>`).join('')}</ol>`));
  s.push(sec(U.tabs.b,`<ul class="res-l">${t.b.map(([n,a,w])=>`<li><a href="${U.bookUrl}${encodeURIComponent(n.replace(/\s*\(.*\)/,'')+' '+a.split(' &')[0])}">${n}</a> · ${a}<small>${w}</small></li>`).join('')}</ul><p class="note">${U.booksNote}</p>`));
  s.push(sec(U.tabs.v,vids(withJoe(t.v,t.v[0][1]))));
  if(t.a) s.push(sec(U.tabs.a,`<ul class="res-l">${t.a.map(a=>Array.isArray(a)?`<li><a href="${a[1]}">${a[0]}</a></li>`:`<li>${a}</li>`).join('')}</ul>`));
  return `<p>${U.dlgQ}</p>`+s.join('');
}
function emoBody(n){
  const [what,msg,body]=D.E[n-1], k=KW[n-1];
  return `<p>${U.dlgQ}</p>`+sec(U.emoSec[0],`<p>${what}</p>`,1)+sec(U.emoSec[1],`<p>${msg}</p>`)+sec(U.emoSec[2],`<p>${body}</p>`)
   +sec(U.emoSec[3],`<ol>${D.T.voelen.s.map(x=>`<li>${x}</li>`).join('')}</ol><p class="note">${U.emoNote} <button class="how" data-t="voelen" data-r="${n}">${U.howBtn}</button></p>`)
   +sec(U.emoSec[4],vids([['artofaccomplishment',k],['artofaccomplishment','feeling '+k],['HealthyGamerGG',k]]));
}
/* ---------- emotie aanklikken: kiezen tussen de emotiekaart en info uit de emotiekaart ---------- */
/* Per rank de knopen in kaart-data.js, in dezelfde volgorde als de woorden in de ranknaam (gescheiden door ' · ') */
const EMAP=[['vreugde','helderheid','kracht','vrijheid','liefde','dankbaarheid'],['verlangen'],['opwinding'],['hoop','hoop'],['hoop'],['hoop'],['tevreden'],['verveling'],['hopeloos'],['frustratie','irritatie','frustratie'],['overweldiging'],['teleurstelling'],['twijfel'],['onrust'],['verwijt'],['hopeloos'],['boosheid'],['wraak'],['woede','woede'],['jaloezie'],['onzeker','schuld','onzeker'],['angst','verdriet','somberheid','machteloos']];
/* woorden die naar dezelfde knoop wijzen samenvoegen: [[label,id],…] */
function emoParts(n){
  const w=D.R[n-1][0].split(' · '), ids=EMAP[n-1], out=[];
  ids.forEach((id,i)=>{const o=out.find(x=>x[1]===id); const t=(w[i]||'').replace(/\s*\(.*\)/,''); if(o) o[0]+=' · '+t; else out.push([t,id]);});
  return out;
}
const mapUrl=id=>`emotiekaart.html?e=${id}`;
function emoChoice(n){
  const P=emoParts(n);
  if(P.length===1) return `<p>${U.emoPick}</p><div class="emoch"><a class="emoc" href="${mapUrl(P[0][1])}"><b>${U.emoMap} ›</b><small>${U.emoMapS}</small></a><button class="emoc" data-node="${P[0][1]}"><b>${U.emoInfo} ›</b><small>${U.emoInfoS}</small></button></div>`;
  return `<p>${U.emoPickN}</p><div class="emorows">${P.map(([t,id])=>`<div class="emor"><b>${esc(t)}</b><span><button class="emoc sm" data-node="${id}">${U.emoInfoSh}</button><a class="emoc sm" href="${mapUrl(id)}">${U.emoMapSh} ›</a></span></div>`).join('')}</div>`;
}
/* kaart-data.js is groot: pas laden als iemand info opvraagt */
let kaartP=null;
function kaart(){
  if(window.KAART) return Promise.resolve(window.KAART);
  return kaartP||(kaartP=new Promise((ok,no)=>{
    let sc=document.querySelector('script[src="kaart-data.js"]');
    if(!sc){ sc=document.createElement('script'); sc.src='kaart-data.js'; document.head.appendChild(sc); }
    sc.addEventListener('load',()=>ok(window.KAART)); sc.addEventListener('error',()=>{kaartP=null; no();});
  }));
}
function kSrc(K,k){
  const s=K.src[k], t=lang==='en'&&s.en?s.en:s.t;
  const who=s.by?s.by:s.who==='eigen'?U.emoOwn:s.who==='drk'?'Dr. K':s.who==='aoa'?'AoA':s.who==='teal'?'Teal Swan':s.who==='brach'?'Tara Brach':'Joe Hudson';
  return `<li><span class="who ${s.who}">${esc(who)}</span>${s.u?`<a href="${s.u}" target="_blank" rel="noopener">${esc(t)}</a>`:esc(t)}</li>`;
}
function nodeBody(K,id,n){
  const nd=K.nodes.find(x=>x[0]===id); if(!nd) return '';
  const en=lang==='en', I=(K.ins||{})[id]||[], gs=(K.insG||{})[id], g=((K.guide||{})[id]||{})[lang];
  const li=x=>`<li>${esc(en?x[1]:x[0])}</li>`;
  let ins='';
  if(I.length){
    if(gs&&I.length>=10){ const by={}; I.forEach((x,i)=>{const c=K.insGL[gs[i]]?gs[i]:'b'; (by[c]=by[c]||[]).push(x);});
      ins=K.insGO.split('').filter(c=>by[c]).map(c=>`<details class="insg"><summary>${K.insGL[c][en?1:0]}<span>${by[c].length}</span></summary><ul class="ins">${by[c].map(li).join('')}</ul></details>`).join('');
    } else ins=`<ul class="ins">${I.map(li).join('')}</ul>`;
  }
  const ks=[...new Set(I.map(x=>x[2]))].filter(k=>K.src[k]);
  const back=emoParts(n).length>1?`<button class="emoback" data-back="1">‹ ${U.emoBack}</button>`:'';
  return back+`<div class="emofam"><i style="background:${K.F[nd[3]]}"></i>${esc((U.emoFam||{})[nd[3]]||'')}</div><p class="emodesc">${esc(en?nd[5]:nd[4])}</p>`
    +(g?`<details class="guide" open><summary>${esc(g.h)}</summary><ol>${g.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${g.stuck?`<div class="stuck">${esc(g.stuck)}</div>`:''}</details>`:'')
    +(ins?`<h4 class="emoh">${U.emoIns} (${I.length})</h4>${ins}`:'')
    +(ks.length?`<details class="isrc"><summary>${U.emoSrc}</summary><ul class="srcs">${ks.map(k=>kSrc(K,k)).join('')}</ul></details>`:'')
    +`<a class="cta emogo" href="${mapUrl(id)}">${U.emoMapGo} ›</a>`;
}
function fillNode(n,id){
  const label=(emoParts(n).find(x=>x[1]===id)||[D.R[n-1][0]])[0];
  $('dt').innerHTML=`${esc(label)}<small>${U.emoLab} · Rank #${n} ${NAMES[n-1]}</small>`;
  const K=window.KAART;
  if(K){
    const nd=K.nodes.find(x=>x[0]===id), nm=nd?(lang==='en'?nd[2]:nd[1]):label;
    if(nm.toLowerCase()!==label.toLowerCase()) $('dt').innerHTML=`${esc(label)}<small>${U.emoOnMap} ${esc(nm)} · Rank #${n} ${NAMES[n-1]}</small>`;
    $('dbody').innerHTML=nodeBody(K,id,n); return;
  }
  $('dbody').innerHTML=`<p class="note">${U.emoLoad}</p>`;
  kaart().then(()=>{ if(dlgMode==='node'&&dlgKey===id&&dlgRank===n) fillNode(n,id); })
    .catch(()=>{ $('dbody').innerHTML=`<p class="note">${U.emoErr}</p><a class="cta emogo" href="${mapUrl(id)}">${U.emoMapGo} ›</a>`; });
}
function fillDlg(){
  const n=dlgRank;
  $('dhead').style.background=`linear-gradient(120deg,${C[n-1]},${C[Math.min(21,n)]})`;
  $('dx').setAttribute('aria-label',U.close);
  if(dlgMode==='how'){ $('dt').innerHTML=`${D.T[dlgKey].t}<small>Rank #${n} ${NAMES[n-1]}</small>`; $('dbody').innerHTML=howBody(dlgKey); }
  else if(dlgMode==='node') fillNode(n,dlgKey);
  else { $('dt').innerHTML=`${D.R[n-1][0]}<small>${U.emoLab} · Rank #${n} ${NAMES[n-1]}</small>`; $('dbody').innerHTML=emoChoice(n); }
  $('dlg').scrollTop=0;
}
function openDlg(mode,key,n){
  dlgMode=mode; dlgKey=key; dlgRank=n; fillDlg();
  const d=$('dlg'); if(!d.open){ if(d.showModal) d.showModal(); else d.setAttribute('open',''); }
}
$('dx').onclick=()=>{const d=$('dlg'); d.close?d.close():d.removeAttribute('open')};
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});
document.addEventListener('click',e=>{
  const h=e.target.closest('.how'); if(h) return openDlg('how',h.dataset.t,+h.dataset.r);
  const m=e.target.closest('.emob'); if(m){ e.preventDefault(); return openDlg('emo',null,+m.dataset.e); } /* niet ook de rank in- of uitklappen */
  const nb=e.target.closest('[data-node]'); if(nb&&nb.closest('#dlg')) return openDlg('node',nb.dataset.node,dlgRank);
  const bk=e.target.closest('[data-back]'); if(bk&&bk.closest('#dlg')) return openDlg('emo',null,dlgRank);
});

/* Cirkel die naar binnen rolt: ranks[0] ligt buiten, de laatste in het midden */
function circleSvg(ranks,o){
  const {R=290,r0=72,turns=1.75,labels=true,me=0,w=16,fs=15,mfs=20}=o||{};
  const T=turns*2*Math.PI, at=t=>{const rr=R-(R-r0)*t/T, a=Math.PI/2+t; return [rr*Math.cos(a),rr*Math.sin(a),a]};
  const dense=[],len=[0]; const K=600;
  for(let k=0;k<=K;k++){const p=at(T*k/K);dense.push(p); if(k) len.push(len[k-1]+Math.hypot(p[0]-dense[k-1][0],p[1]-dense[k-1][1]));}
  const m=ranks.length, tot=len[K], idx=[];
  for(let i=0;i<m;i++){const L0=m>1?tot*i/(m-1):0; let k=0; while(k<K&&len[k]<L0)k++; idx.push(k);}
  const f=v=>v.toFixed(1);
  let h='';
  for(let i=0;i<m-1;i++){
    const seg=dense.slice(idx[i],idx[i+1]+1).map(p=>f(p[0])+','+f(p[1])).join(' ');
    h+=`<polyline points="${seg}" fill="none" stroke="${C[ranks[i]-1]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  idx.forEach((k,i)=>{
    const [x,y,a]=dense[k], n=ranks[i], isMe=me===n, c=Math.cos(a), sn=Math.sin(a);
    h+=`<circle cx="${f(x)}" cy="${f(y)}" r="${isMe?w*.95:w*.55}" fill="${C[n-1]}" stroke="${isMe?'#fff':'#0b0a12'}" stroke-width="${isMe?4:3}"><title>${isMe?U.you:'#'+n+' '+NAMES[n-1]}</title></circle>`;
    if(labels||isMe){
      const d=isMe?w+12:w*.55+9, tx=x+c*d, ty=y+sn*d+5, anc=Math.abs(c)<.35?'middle':c<0?'end':'start';
      const dy=Math.abs(c)<.35?(sn>0?10:-4):0;
      h+=`<text x="${f(tx)}" y="${f(ty+dy)}" font-size="${isMe?mfs:fs}" font-family="Chakra Petch,sans-serif" font-weight="${isMe?700:600}" fill="${isMe?'#fff':'#cfc8e0'}" text-anchor="${anc}" paint-order="stroke" stroke="#0b0a12" stroke-width="4">${labels?NAMES[n-1]:''}${isMe?(labels?' · ':'')+U.you:''}</text>`;
    }
  });
  return h;
}
function spiral(){
  const all=[];for(let n=22;n>=1;n--)all.push(n);
  $('spiral').innerHTML=circleSvg(all,{})+`<text x="0" y="6" text-anchor="middle" font-size="15" fill="#efe46e" font-family="Chakra Petch,sans-serif" font-weight="700">${U.upward}</text>`;
  $('spiral').setAttribute('aria-label',U.spiralAria);
}

function render(){
  const n=N();
  $('qn').textContent=fill(U.match,{i:step+1,n});
  $('qp').textContent=Math.round(step/n*100)+'%';
  $('qbar').style.width=(step/n*100)+'%';
  $('back').style.visibility=step?'visible':'hidden';
  /* Vraagkaart: spring naar een beantwoorde vraag; 'here' is de vraag waar je was */
  here=Math.max(here,step);
  $('qmap').setAttribute('aria-label',U.qmapAria);
  $('qmap').innerHTML=Array.from({length:n},(_,i)=>{
    const done=ans[i]!==undefined, open=done||i<=here;
    return `<button data-q="${i}" class="${done?'done':''}${i===step?' cur':''}${i===here&&i!==step?' here':''}"${open?'':' disabled'}${i===step?' aria-current="step"':''} title="${esc(fill(U.qmapGo,{i:i+1}))}">${i+1}</button>`;
  }).join('');
  const r=$('resume'); r.hidden=step>=here; r.textContent=fill(U.resume,{i:here+1});
  modeUi();
  const o=$('opts'), hx=$('qx');
  hx.textContent=qHint(step); hx.hidden=!aut();
  if(step<NQ()){
    const q=qAt(step);
    $('q').textContent=q[0];
    o.className='opts';
    o.innerHTML=q[1].map((t,i)=>`<button data-v="${i}" class="${ans[step]===i?'sel':''}">${esc(t)}</button>`).join('');
  } else {
    $('q').textContent=aut()?U.emoQA:U.emoQ; /* autismevriendelijk: wiel met uitleg bij elke emotie (wheel-help.js) */
    o.className='opts';
    if(window.HMMRW) HMMRW.picker(o); /* emotiewiel (wheel.js); geen emotie voorgeselecteerd */
  }
  o.classList.add('fresh');
}
/* Vaste hoogte voor de vraagtekst: de langste vraag bepaalt de hoogte, zodat de antwoorden niet verspringen */
function fixQ(){
  const q=document.getElementById('q'); if(!q||!q.offsetWidth) return;
  const m=q.cloneNode(false); m.removeAttribute('id'); const cs=getComputedStyle(q);
  m.style.cssText=`position:absolute;visibility:hidden;left:-9999px;width:${q.clientWidth}px;min-height:0;margin:0;font:${cs.font};letter-spacing:${cs.letterSpacing}`;
  q.parentNode.appendChild(m);
  const A=aut(), all=A?[...D.QA,...D.SQA]:[...D.Q,...D.SQ];
  let h=0; all.map(x=>x[0]).concat(A?U.emoQA:U.emoQ).forEach(t=>{m.textContent=t; h=Math.max(h,m.offsetHeight);});
  m.remove(); q.style.minHeight=h+'px';
  /* Uitleg onder de vraag (alleen autismevriendelijk) krijgt ook een vaste hoogte */
  const x=document.getElementById('qx'); if(!x) return;
  if(!A){ x.style.minHeight=''; return; }
  const n=x.cloneNode(false); n.removeAttribute('id'); n.hidden=false; const xs=getComputedStyle(x);
  n.style.cssText=`position:absolute;visibility:hidden;left:-9999px;width:${q.clientWidth}px;min-height:0;margin:0;font:${xs.font};letter-spacing:${xs.letterSpacing}`;
  q.parentNode.appendChild(n);
  let hx=0; D.QA.map(y=>y[2]).concat(D.SQA.map(y=>y[3]),U.emoHintA).forEach(t=>{n.textContent=t; hx=Math.max(hx,n.offsetHeight);});
  n.remove(); x.style.minHeight=hx+'px';
}
addEventListener('resize',fixQ);
if(document.fonts) document.fonts.ready.then(fixQ);
function modeUi(){
  const g=$('mode'); g.setAttribute('aria-label',U.modeL);
  $('modeL').textContent=U.modeL;
  g.querySelectorAll('button[data-mode]').forEach(b=>{b.textContent=b.dataset.mode==='aut'?U.modeAut:U.modeStd; b.setAttribute('aria-pressed',b.dataset.mode===mode);});
  $('modeInfo').textContent=U.modeInfo?U.modeInfo[mode]:'';
  $('test').classList.toggle('aut',mode==='aut');
}
$('mode').addEventListener('click',e=>{
  const b=e.target.closest('button[data-mode]'); if(!b||b.dataset.mode===mode) return;
  mode=b.dataset.mode;
  try{localStorage.setItem('hmmr-mode',mode)}catch(e){}
  render(); fixQ();
});
function score(a){
  const k=NQ(), avg=a.slice(0,k).reduce((x,y)=>x+y,0)/k;
  const mmr=Math.max(0,Math.min(4399,Math.round(0.55*(avg/4*4399)+0.45*(lo(a[k])+100))));
  const dims={in:[],out:[],proj:[],guilt:[]};
  D.SQ.forEach((q,i)=>dims[q[2]].push(a[D.Q.length+i]));
  const sh={}; for(const d in dims) if(dims[d].length) sh[d]=Math.round(100-dims[d].reduce((x,y)=>x+y,0)/dims[d].length/4*100);
  return {mmr,sh,a:a.slice()};
}
/* Blokkades (blokkades.js): de belangrijkste drie bovenaan, de rest achter een knop. Alles inklapbaar. */
let blokAll=false;
function blokHtml(res,n){
  if(!window.BLOK) return '';
  const B=BLOK[lang]||BLOK.nl, u=B.ui, lv=p=>p<34?0:p<67?1:2;
  const list=BLOK.rank(res.a,D.Q.length,res.sh,n), TOP=3;
  const item=b=>{const t=B[b.id], l=lv(b.score);
    return `<details class="bl" data-b="${b.id}"><summary><span class="bl-h"><span class="bl-n">${t.n}</span>`
     +`<span class="bl-meta"><span class="bl-lv l${l}">${u.lvl[l]}</span>${b.inRank?`<span class="bl-rk">${u.rankTag}</span>`:''}</span></span>`
     +`<span class="bl-bar" aria-hidden="true"><i style="width:${Math.max(4,b.score)}%"></i></span></summary>`
     +`<div><p class="bl-you"><b>${u.you}:</b> ${t.lv[l]}</p><h5>${u.what}</h5><p>${t.w}</p>`
     +`<h5>${u.steps}</h5><ol>${t.steps.map(x=>`<li>${x}</li>`).join('')}</ol><p class="bl-stuck">${t.stuck}</p>`
     +`<div class="bl-act"><button class="how" data-t="${b.how}" data-r="${n}">${u.how}</button><a class="bl-map" href="emotiekaart.html?e=${b.node}">${u.map} ›</a></div></div></details>`;};
  const rest=list.slice(TOP);
  return `<details class="glass blok" id="blokBox" open><summary><h3>${u.h}</h3></summary><div><p class="bl-p">${u.p}</p>`
   +`<div class="bl-list">${list.slice(0,TOP).map(item).join('')}</div>`
   +`<div class="bl-list bl-rest"${blokAll?'':' hidden'}>${rest.map(item).join('')}</div>`
   +`<button class="ghost sm bl-more" aria-expanded="${blokAll}">${blokAll?u.less:fill(u.more,{n:rest.length})}</button></div></details>`;
}
document.addEventListener('click',e=>{
  const m=e.target.closest('.bl-more'); if(!m) return;
  blokAll=!blokAll; const box=m.closest('.blok'), u=(BLOK[lang]||BLOK.nl).ui;
  box.querySelector('.bl-rest').hidden=!blokAll; m.setAttribute('aria-expanded',blokAll);
  m.textContent=blokAll?u.less:fill(u.more,{n:box.querySelectorAll('.bl-rest .bl').length});
});
function show(res){
  const mmr=res.mmr, n=Math.max(1,Math.min(22,22-Math.floor(mmr/200))), r=D.R[n-1];
  $('badge').style.background=`linear-gradient(160deg,${C[n-1]},${C[Math.max(0,n-2)]})`;
  $('badge').innerHTML=`<div class="n">${U.rankOf}</div><div class="rk">${NAMES[n-1]}</div><div class="mmr">${mmr}</div><div class="lab">${U.mmrLab}</div><div class="em">${r[0]}</div>`;
  /* Kleine cirkel voor wie een groot beeld niet helpt: buitenste ranks of veel schaamte/projectie */
  const small=n>=14||res.sh.in>=67||res.sh.proj>=67;
  const ranks=[]; if(small){for(let k=n;k>=Math.max(1,n-3);k--)ranks.push(k);} else for(let k=22;k>=1;k--)ranks.push(k);
  const mc=$('mycircle');
  mc.setAttribute('viewBox',small?'-210 -200 420 450':'-330 -330 660 680');
  mc.classList.toggle('small',small);
  mc.innerHTML=circleSvg(ranks,small?{R:150,r0:40,turns:.8,labels:false,me:n,w:20,mfs:36}:{labels:false,me:n,mfs:38});
  mc.setAttribute('aria-label',U.circleH);
  $('circH').textContent=U.circleH;
  $('quote').textContent=D.MQ[n-1];
  $('circNote').textContent=n===1?U.top:small?U.circleSmall:U.circleBig;
  /* open blokkades blijven open bij een taalwissel of nieuwe uitslag */
  const sb=document.getElementById('shame'), wasOpen=sb?[...sb.querySelectorAll('details.bl[open]')].map(d=>d.dataset.b):[], boxShut=sb&&sb.querySelector('.blok:not([open])');
  $('shame').innerHTML=blokHtml(res,n);
  wasOpen.forEach(id=>{const d=document.querySelector(`#shame details.bl[data-b="${id}"]`); if(d) d.open=true;});
  if(boxShut) $('shame').querySelector('.blok').open=false;
  $('crisisR').innerHTML=n>=16||res.sh.in>=67?`<div class="crisis">${U.crisisLow}</div>`:'';
  $('detail').innerHTML=card(n,true);
  $('result').style.display='block';
  $('ladder').style.display='none';
  $('showAll').textContent=U.showAll;
  document.querySelectorAll('#cards .card.me').forEach(c=>c.classList.remove('me'));
  const lc=document.getElementById('rank-'+n); if(lc){ lc.classList.add('me'); lc.open=true; }
  $('copy').textContent=U.copy;
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(fill(U.copyText,{m:mmr,n,r:NAMES[n-1],e:r[0]}));$('copy').textContent=U.copied}catch(e){$('copy').textContent=U.copyFail}};
}

function texts(){
  document.documentElement.lang=lang;
  const set=(id,k,html)=>{$(id)[html?'innerHTML':'textContent']=U[k]};
  set('nTest','navTest');set('nLadder','navLadder');set('nAbout','navAbout');
  set('h1','h1');set('lead','lead');set('basis','basis');set('start','start');set('ladderBtn','ladderBtn');
  set('sR','statRanks');set('sM','statMmr');set('sT','statTime');set('sTv','timeVal');
  set('howH','howH');set('testH','testH');set('testP','testP',1);set('back','back');set('again','again');set('copy','copy');
  set('ladderH','ladderH');set('ladderP','ladderP',1);set('aboutH','aboutH');set('noteH','noteH');set('noteP','noteP');
  set('crisisBox','crisisBox',1);set('foot','footer');
  const sc=['#f7b733','#ec4472','#3bb8cc'];
  $('steps').innerHTML=U.how.map(([t,d],i)=>`<div class="glass"><i style="background:linear-gradient(135deg,${sc[i]},${C[i*7+4]})"></i><h3>${t}</h3><p>${d}</p></div>`).join('');
  $('src').innerHTML=U.src.map(([t,d])=>`<div class="glass"><h3>${t}</h3><p>${d}</p></div>`).join('');
  const open=[...document.querySelectorAll('#cards details[open]')].map(d=>d.id); /* opengeklapte ranks blijven open bij een taalwissel */
  $('cards').innerHTML=D.R.map((r,i)=>card(i+1,false)).join('');
  open.forEach(id=>{const d=document.getElementById(id); if(d) d.open=true;});
  /* Startpagina: je eigen rank uit je laatste test staat gemarkeerd en open in de cirkel */
  if(!document.getElementById('test')) try{const l=JSON.parse(localStorage.getItem('hmmr')||'null'); if(l&&typeof l.mmr==='number'){const c=document.getElementById('rank-'+Math.max(1,Math.min(22,22-Math.floor(l.mmr/200)))); if(c){c.classList.add('me'); c.open=true;}}}catch(e){}
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));
  try{const l=JSON.parse(localStorage.getItem('hmmr')||'null'); $('last').textContent=l&&typeof l.mmr==='number'?fill(U.last,{d:l.d,m:l.mmr}):'';}catch(e){}
  render();
  fixQ();
  spiral();
  if(last) show(score(last.a));
  if($('dlg').open) fillDlg();
  window.dispatchEvent(new CustomEvent('hmmr-lang',{detail:lang}));
}

document.querySelector('.lang').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b||!L[b.dataset.l]) return;
  lang=b.dataset.l; D=L[lang]; U=D.ui;
  try{localStorage.setItem('hmmr-lang',lang)}catch(e){}
  texts();
});
$('opts').addEventListener('click',e=>{
  const b=e.target.closest('button[data-v]'); if(!b)return;
  ans[step]=+b.dataset.v;
  /* Na een sprong ga je meteen terug naar de vraag waar je was */
  if(jumped&&step<here){ step=here; jumped=false; } else step++;
  if(last&&step<N()&&ans.length>=N()){ last=score(ans); show(last); } /* test al af: uitslag meteen bijwerken */
  if(step>=N()){
    last=score(ans); show(last);
    try{localStorage.setItem('hmmr',JSON.stringify({mmr:last.mmr,d:new Date().toLocaleDateString(lang==='nl'?'nl-NL':'en-GB')}))}catch(e){}
    step=N()-1; render(); $('qbar').style.width='100%'; $('qp').textContent='100%';
    $('result').scrollIntoView();
  } else render();
});
$('opts').addEventListener('pointermove',()=>$('opts').classList.remove('fresh'));
const openLadder=()=>{$('ladder').style.display='';};
/* Op de testpagina staat de cirkel niet: dan naar de cirkel op de startpagina */
$('showAll').onclick=()=>{if(!document.getElementById('ladder')){location.href='index.html#ladder';return;} openLadder();$('ladder').scrollIntoView()};
document.querySelectorAll('a[href="#ladder"]').forEach(a=>a.addEventListener('click',openLadder));
$('back').onclick=()=>{if(step>0){step--;render()}};
$('qmap').addEventListener('click',e=>{
  const b=e.target.closest('button[data-q]'); if(!b||b.disabled) return;
  step=+b.dataset.q; jumped=step<here; render();
});
$('resume').onclick=()=>{step=here; jumped=false; render();};
$('again').onclick=()=>{ans=[];step=0;here=0;jumped=false;if(window.HMMRW)HMMRW.reset();render();openLadder();$('test').scrollIntoView()};
texts();
window.HMMR={openEmo:n=>openDlg('emo',null,n)};
}
