/* Emotiewiel (doorklikken per laag, met terug) + emotie-logboek + Zelfwaarde-dagboek.
   Tekst staat in wheel-nl.js / wheel-en.js, structuur in wheel-data.js. */
(function(){
const $=id=>document.getElementById(id);
const on=(id,ev,fn)=>{ const el=$(id); if(el) el.addEventListener(ev,fn); };
const full=!!$('wsvg'); /* wiel, logboek en dagboek staan op dagboek.html; de startpagina gebruikt alleen de keuze in de test */
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fill=(s,o)=>s.replace(/\{(\w)\}/g,(m,k)=>o[k]);
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const POrder=['promises','values','boundaries','respect','evidence','repair','presence'];

let lang=document.documentElement.lang==='en'?'en':'nl', T=W[lang], U=T.ui;
let path=[];                       /* [] | [c] | [c,m] | [c,m,l] */
let log=load('hmmr-emo',[]);       /* [{t, p:[c,m,l]}] */
let J=load('hmmr-jdraft',{});      /* {a, e:[c,m,l], n:[], own, rule, ruleEdited, mi:[], plan} */
let hist=load('hmmr-journal',[]);
let clearArm=false;

/* ---------- helpers ---------- */
const core=c=>W.wheel[c];
const name=(p)=>{ /* naam van het diepste niveau van pad p */
  const k=core(p[0]); if(p.length===1) return k[lang];
  const m=k.m[p[1]]; if(p.length===2) return lang==='en'?m[0]:m[1];
  const l=m[3][p[2]]; return lang==='en'?l[0]:l[1];
};
const trail=p=>p.map((_,i)=>name(p.slice(0,i+1))).join(' › ');
const rankOf=p=>{ /* rank op de cirkel voor pad p (0 = geen) */
  if(!p.length) return 0; const k=core(p[0]); if(p.length===1) return k.r||0;
  const m=k.m[p[1]]; return p.length===2?m[2]:(m[3][p[2]][2]||m[2]);
};
const isShame=p=>p.length>1&&W.wheel[p[0]].k==='sadness'&&p[1]===3;
const needsOf=p=>isShame(p)?T.shameNeeds:T.C[core(p[0]).k][2];
const fmtDate=t=>new Date(t).toLocaleDateString(lang==='nl'?'nl-NL':'en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
function shade(hex,f){ /* f<0 donkerder, f>0 lichter */
  const n=parseInt(hex.slice(1),16); let r=n>>16,g=n>>8&255,b=n&255;
  const t=f<0?0:255, a=Math.abs(f); r=Math.round(r+(t-r)*a); g=Math.round(g+(t-g)*a); b=Math.round(b+(t-b)*a);
  return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}

/* ---------- wiel (SVG) ---------- */
function arc(r0,r1,a0,a1){
  const p=(r,a)=>[(r*Math.sin(a)).toFixed(2),(-r*Math.cos(a)).toFixed(2)], big=a1-a0>Math.PI?1:0;
  const [x0,y0]=p(r1,a0),[x1,y1]=p(r1,a1),[x2,y2]=p(r0,a1),[x3,y3]=p(r0,a0);
  return `M${x0} ${y0}A${r1} ${r1} 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${big} 0 ${x3} ${y3}Z`;
}
const alt=(i,n)=>n%2&&i===n-1?-.02:i%2?-.12:.08; /* buren nooit dezelfde tint */
function segs(path){ /* items op niveau van pad: [{label,color,target,sel}] */
  if(!path.length) return W.wheel.map((k,i)=>({label:k[lang],color:k.c,to:[i]}));
  const k=core(path[0]);
  if(path.length===1) return k.m.map((m,i)=>({label:lang==='en'?m[0]:m[1],color:shade(k.c,alt(i,k.m.length)),to:[path[0],i]}));
  const m=k.m[path[1]];
  return m[3].map((l,i)=>({label:lang==='en'?l[0]:l[1],color:shade(k.c,alt(i,m[3].length)),to:[path[0],path[1],i],sel:path[2]===i}));
}
function wrapLabel(s,max){ if(s.length<=max||s.indexOf(' ')<0&&s.indexOf('-')<0) return [s];
  const i=s.lastIndexOf(' ',max)>0?s.lastIndexOf(' ',max):s.indexOf('-')+1; return [s.slice(0,i).trim(),s.slice(i).trim()]; }
function wheelHtml(path){
  const S=segs(path), n=S.length, R=200, r=74, gap=n>1?.012:0;
  const k=path.length?core(path[0]):null;
  let h='';
  S.forEach((s,i)=>{
    const a0=i/n*2*Math.PI+gap, a1=(i+1)/n*2*Math.PI-gap, am=(a0+a1)/2;
    const dim=path.length===3&&!s.sel;
    const lr=n>6?142:n===2?136:138, x=lr*Math.sin(am), y=-lr*Math.cos(am);
    const lines=wrapLabel(s.label,n>6?11:13), long=Math.max(...lines.map(t=>t.length));
    const room=n<3?240:2*lr*Math.sin(Math.PI/n)*.9; /* ruimte voor de tekst in dit segment */
    const fs=Math.max(10,Math.min(n>6?14:n===2?18:16,Math.floor(room/(long*.62))));
    h+=`<g class="seg${s.sel?' on':''}" role="button" tabindex="0" data-p="${s.to.join(',')}" aria-label="${esc(s.label)}"${s.sel?' aria-current="true"':''}>`
      +`<path d="${n===1?'':arc(r,R,a0,a1)}" fill="${s.color}" opacity="${dim?.45:1}"/>`
      +`<text x="${x.toFixed(1)}" y="${(y-(lines.length-1)*fs*.55+fs*.35).toFixed(1)}" font-size="${fs}" text-anchor="middle">${lines.map((t,j)=>`<tspan x="${x.toFixed(1)}" dy="${j?fs*1.1:0}">${esc(t)}</tspan>`).join('')}</text></g>`;
  });
  const cLab=path.length?name(path):U.center, cl=wrapLabel(cLab,12);
  h+=`<g class="hub${path.length?' up':''}" ${path.length?`role="button" tabindex="0" aria-label="${esc(U.back)}"`:''}><circle r="${r-6}" fill="${k?shade(k.c,-.55):'#1d1828'}" stroke="${k?k.c:'rgba(255,255,255,.18)'}" stroke-width="2"/>`
    +(path.length?`<text y="-24" font-size="12" text-anchor="middle" class="hubb">↑ ${esc(U.back)}</text>`:'')
    +`<text y="${path.length?(cl.length>1?-2:8):(cl.length>1?-4:6)}" font-size="${cLab.length>12?15:17}" text-anchor="middle" class="hubt">${cl.map((t,j)=>`<tspan x="0" dy="${j?19:0}">${esc(t)}</tspan>`).join('')}</text></g>`;
  return h;
}
function drawWheel(){ $('wsvg').innerHTML=wheelHtml(path); $('wsvg').setAttribute('aria-label',U.wheelH); }
function crumbHtml(path){
  let h=`<button class="crumb" data-p="">${esc(U.all)}</button>`;
  path.forEach((_,i)=>{ const p=path.slice(0,i+1); h+=`<span aria-hidden="true">›</span><button class="crumb" data-p="${p.join(',')}"${i===path.length-1?' aria-current="true"':''}>${esc(name(p))}</button>`; });
  return h;
}
function crumbs(){
  $('wcrumbs').innerHTML=crumbHtml(path);
  $('wback').disabled=!path.length;
}
function chips(items){ return `<div class="wchips">${items.map(s=>`<button class="wchip" data-p="${s.to.join(',')}" style="--c:${s.color}"${s.sel?' aria-current="true"':''}>${esc(s.label)}</button>`).join('')}</div>`; }
function rankBtn(n){ return n?`<button class="wrank" data-e="${n}">${fill(U.rankLink,{n})}</button>`:''; }
/* Koppeling met de emotiekaart (kaart-data.js wordt op dagboek.html pas geladen als het wiel er staat) */
const nn=s=>String(s).toLowerCase();
function mapNode(p){
  const K=window.KAART; if(!K) return null;
  const idx=K._wIdx||(K._wIdx=(()=>{const o={}; K.nodes.forEach(n=>{o[nn(n[1])]=n;o[nn(n[2])]=n;}); for(const id in K.alias||{}){const n=K.nodes.find(x=>x[0]===id); if(n) K.alias[id].forEach(a=>{if(!o[nn(a)]) o[nn(a)]=n;});} return o;})());
  for(let d=p.length;d>0;d--){ const q=p.slice(0,d), k=core(q[0]);
    const nl=d===1?k.nl:d===2?k.m[q[1]][1]:k.m[q[1]][3][q[2]][1], en=d===1?k.en:d===2?k.m[q[1]][0]:k.m[q[1]][3][q[2]][0];
    const n=idx[nn(nl)]||idx[nn(en)]; if(n) return n; }
  return null;
}
if(full&&!window.KAART){ const sc=document.createElement('script'); sc.src='kaart-data.js'; sc.onload=()=>{ if(path.length) info(); }; document.head.appendChild(sc); }
const sec=(h,body,cls)=>`<section class="wsec${cls?' '+cls:''}"><h4>${h}</h4>${body}</section>`;
function info(){
  let h='';
  if(!path.length){
    h=`<h3>${U.rootH}</h3><p>${U.rootP}</p>`+chips(segs(path))+`<p class="wnote">${U.rootTip}</p>`+helpHtml(path);
  } else {
    const k=core(path[0]), C=T.C[k.k];
    const head=`<div class="wtag" style="--c:${k.c}">${esc(trail(path))}</div>`;
    const desc=path.length===1?C[0]:T.M[k.k][path[1]];
    const H=window.WH&&(WH[lang]||WH.nl)[WH.key(path)], hu=window.WH&&(WH.ui[lang]||WH.ui.nl);
    h=head+`<h3>${esc(name(path))}</h3>`+`<div class="wsecs">`
     +sec(U.whatH,`<p>${desc}</p>`)
     +(H?sec(U.recogH,`<dl class="wdl"><dt>${hu.body}</dt><dd>${H[0]}</dd><dt>${hu.when}</dt><dd>${H[1]}</dd><dt>${hu.like}</dt><dd>${H[2]}</dd></dl>`)
        :(path.length===1?sec(U.body,`<p>${C[1]}</p>`):''))
     +sec(U.needs,`<p class="wneeds">${needsOf(path).map(x=>`<span>${esc(x)}</span>`).join('')}</p>`);
    if(path.length===1){
      const cope=W.arch.map((a,i)=>a.core===k.k?T.A[i].n+' ('+T.A[i].c+')':null).filter(Boolean);
      if(cope.length) h+=sec(U.cope,`<p>${cope.map(esc).join(', ')}</p>`);
    }
    const n=mapNode(path);
    if(n){ const K=window.KAART, cnt=(K.ins[n[0]]||[]).length;
      h+=sec(U.mapH,`<p><b>${esc(lang==='en'?n[2]:n[1])}</b>: ${esc(lang==='en'?n[5]:n[4])}</p><a class="wmap" href="emotiekaart.html?e=${n[0]}">${fill(cnt?U.mapLinkN:U.mapLink,{n:cnt})} →</a>`); }
    if(path.length===3){
      h+=sec(U.askH,`<ul>${U.ask.map(q=>`<li>${q}</li>`).join('')}</ul>`)
        +`<div class="wacts"><button class="cta sm" id="wlog">${U.logBtn}</button><button class="ghost" id="wuse">${U.useBtn}</button></div>`;
    }
    h+=`</div>`;
    if(path.length<3) h+=`<h4>${U.deeper}</h4>`+chips(segs(path));
    if(path.length>1) h+=`<p class="wnote">${rankBtn(rankOf(path))}</p>`;
  }
  $('winfo').innerHTML=h;
}
function go(p,focus){
  path=p; drawWheel(); crumbs(); info();
  if(focus){ const el=document.querySelector(`#wsvg .seg[data-p="${p.join(',')}"]`)||document.querySelector('#wsvg .seg'); if(el) el.focus(); }
}
const parseP=s=>s?s.split(',').map(Number):[];
function onPick(e){
  const t=e.target.closest('[data-p]'); if(t) return go(parseP(t.dataset.p),t.closest('#wsvg'));
  if(e.target.closest('.hub.up')) return go(path.slice(0,-1),true);
}
on('wsvg','click',onPick);
on('wsvg','keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); onPick(e); } });
on('wcrumbs','click',onPick);
if(full) $('wback').onclick=()=>path.length&&go(path.slice(0,-1));
document.addEventListener('keydown',e=>{ if(e.key==='Backspace'&&path.length&&e.target.closest&&e.target.closest('#wiel')&&!/INPUT|TEXTAREA/.test(e.target.tagName)){ e.preventDefault(); go(path.slice(0,-1),true); } });
on('winfo','click',e=>{
  const c=e.target.closest('[data-p]'); if(c) return go(parseP(c.dataset.p));
  const r=e.target.closest('.wrank'); if(r&&window.HMMR) return HMMR.openEmo(+r.dataset.e);
  if(e.target.id==='wlog'){ log.unshift({t:Date.now(),p:path.slice()}); log=log.slice(0,500); store('hmmr-emo',log); e.target.textContent=U.logged; drawLog(); }
  if(e.target.id==='wuse'){ J.e=path.slice(); if(!J.ruleEdited) J.rule=''; saveDraft(); e.target.textContent=U.used; drawJournal(); }
});

/* ---------- logboek ---------- */
function drawLog(){
  if(!log.length){ $('wlog-box').innerHTML=`<h3>${U.logH}</h3><p class="wnote">${U.logEmpty}</p>`; return; }
  const since=Date.now()-30*864e5, cnt=W.wheel.map(()=>0); let tot=0;
  log.forEach(x=>{ if(x.t>=since&&W.wheel[x.p[0]]){ cnt[x.p[0]]++; tot++; } });
  const bars=tot?`<div class="wdist">${W.wheel.map((k,i)=>cnt[i]?`<i style="flex:${cnt[i]};background:${k.c}" title="${esc(k[lang])}: ${cnt[i]}"></i>`:'').join('')}</div><div class="wleg">${W.wheel.map((k,i)=>cnt[i]?`<span><i style="background:${k.c}"></i>${esc(k[lang])} ${cnt[i]}</span>`:'').join('')}</div>`:'';
  $('wlog-box').innerHTML=`<h3>${U.logH}</h3><p class="wnote">${U.log30}</p>${bars}<ul class="wlist">${log.slice(0,8).map(x=>W.wheel[x.p[0]]?`<li><i style="background:${core(x.p[0]).c}"></i><span>${esc(trail(x.p))}</span><small>${fmtDate(x.t)}</small></li>`:'').join('')}</ul><button class="ghost sm" id="wclear">${clearArm?U.logSure:U.logClear}</button>`;
}
on('wlog-box','click',e=>{
  if(e.target.id!=='wclear') return;
  if(!clearArm){ clearArm=true; e.target.textContent=U.logSure; setTimeout(()=>{clearArm=false; drawLog();},4000); return; }
  clearArm=false; log=[]; store('hmmr-emo',log); drawLog();
});

/* ---------- dagboek ---------- */
function saveDraft(){ store('hmmr-jdraft',J); }
function ruleText(){
  const a=J.a!=null?T.A[J.a]:null, needs=(J.n||[]).concat(J.own?[J.own]:[]);
  return fill(U.s5Tpl,{n:needs.length?needs.join(', '):U.s5Blank,b:a?a.safe:U.s5Blank});
}
function stepBox(n,title,p,body){ return `<div class="glass jstep"><div class="jnum">${fill(U.step,{n})}</div><h3>${title}</h3><p class="sub">${p}</p>${body}</div>`; }
function drawJournal(){
  const A=T.A, a=J.a!=null?A[J.a]:null, meta=J.a!=null?W.arch[J.a]:null;
  /* stap 1 */
  let s1=`<div class="jarch">${A.map((x,i)=>`<div class="jcard${J.a===i?' on':''}"><h4>${esc(x.n)}</h4><span class="jc">${esc(x.c)}</span><p>${esc(x.p)}</p>
   <details><summary>${U.more}</summary><div><b>${U.signs}</b><ul>${x.s.map(s=>`<li>${esc(s)}</li>`).join('')}</ul><b>${U.intent}</b><p>"${esc(x.i)}"</p><b>${U.outcome}</b><p>${esc(x.o)}</p><b>${U.truth}</b><p>${esc(x.t)}</p><b>${U.ruleOf}</b><p>"${esc(x.r)}"</p></div></details>
   <button class="${J.a===i?'cta sm':'ghost sm'}" data-a="${i}">${J.a===i?U.picked:U.pick}</button></div>`).join('')}</div>`;
  /* stap 2 */
  const s2=a?`<p class="jbig">${esc(a.th)}</p><p>${esc(a.ex)}</p><button class="ghost sm" id="jtowheel">${U.s2Btn}</button>`:`<p class="wnote">${U.s2None}</p>`;
  /* stap 3 */
  const s3=J.e?`<p class="jbig"><span class="wtag" style="--c:${core(J.e[0]).c}">${esc(trail(J.e))}</span></p><p>${T.M[core(J.e[0]).k][J.e[1]]}</p><button class="ghost sm" id="jtowheel2">${U.s2Btn}</button>`:`<p class="wnote">${U.s3None}</p>`+(a?`<button class="ghost sm" id="jtowheel2">${U.s2Btn}</button>`:'');
  /* stap 4 */
  const pool=J.e?needsOf(J.e):(meta?(meta.core==='sadness'&&meta.m===3?T.shameNeeds:T.C[meta.core][2]):[]);
  const allN=Array.from(new Set(pool.concat((J.n||[]).filter(x=>pool.indexOf(x)<0))));
  const s4=`<div class="wchips">${allN.map(x=>`<button class="wchip need" data-n="${esc(x)}"${(J.n||[]).indexOf(x)>=0?' aria-pressed="true"':' aria-pressed="false"'}>${esc(x)}</button>`).join('')}</div>
   <input class="jin" id="jown" placeholder="${esc(U.s4Own)}" value="${esc(J.own||'')}">
   <ul class="jq">${U.ask.map(q=>`<li>${q}</li>`).join('')}</ul>`;
  /* stap 5 */
  const s5=`<textarea class="jin" id="jrule" rows="3">${esc(J.ruleEdited?J.rule:ruleText())}</textarea>`+(a?`<p class="wnote">${U.ruleOf}: "${esc(a.r)}"</p>`:'');
  /* stap 6 */
  let s6='';
  if(a){
    const P=T.P[meta.pillar], emo=J.e?name(J.e).toLowerCase():'…';
    s6=`<div class="jpill"><div><small>${U.pillarL}</small><b>${esc(P.n)}</b></div><div><small>${U.repairL}</small><b>${esc(a.rep)}</b></div></div>
     <p><b>${U.stayL}</b> ${esc(P.stay)}</p><h4>${U.microL}</h4>
     <div class="jmicro">${P.mi.map((m,i)=>`<label><input type="checkbox" data-mi="${esc(m)}"${(J.mi||[]).indexOf(m)>=0?' checked':''}> ${esc(m)}</label>`).join('')}</div>
     <h4>${U.planL}</h4><textarea class="jin" id="jplan" rows="2" placeholder="${esc(U.planPh)}">${esc(J.plan!=null?J.plan:fill(U.planTpl,{e:emo}))}</textarea>`;
  } else s6=`<p class="wnote">${U.s2None}</p>`;
  s6+=`<div class="wacts"><button class="cta sm" id="jsave"${a?'':' disabled'}>${U.save}</button><button class="ghost sm" id="jreset">${U.reset}</button></div>`;
  $('jsteps').innerHTML=stepBox(1,U.s1,U.s1P,s1)+stepBox(2,U.s2,U.s2P,s2)+stepBox(3,U.s3,U.s3P,s3)+stepBox(4,U.s4,U.s4P,s4)+stepBox(5,U.s5,U.s5P,s5)+stepBox(6,U.s6,U.s6P,s6);
  drawHist();
}
function drawHist(){
  $('jhist').innerHTML=`<h3>${U.histH}</h3>`+(hist.length?hist.map((h,i)=>{
    const a=T.A[h.a], P=T.P[W.arch[h.a].pillar];
    return `<details class="jentry"><summary><span>${fmtDate(h.t)} · ${esc(a.n)}${h.e&&W.wheel[h.e[0]]?' · '+esc(name(h.e)):''}</span></summary><div>
     ${h.e&&W.wheel[h.e[0]]?`<p><span class="wtag" style="--c:${core(h.e[0]).c}">${esc(trail(h.e))}</span></p>`:''}
     <p><b>${U.hNeed}:</b> ${esc((h.n||[]).concat(h.own?[h.own]:[]).join(', ')||'–')}</p>
     <p><b>${U.hRule}:</b> ${esc(h.rule)}</p><p><b>${U.hPillar}:</b> ${esc(P.n)}</p>
     ${h.mi&&h.mi.length?`<p><b>${U.hMicro}:</b></p><ul>${h.mi.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>`:''}
     ${h.plan?`<p><b>${U.hPlan}:</b> ${esc(h.plan)}</p>`:''}
     <button class="ghost sm" data-del="${i}">${U.del}</button></div></details>`;}).join(''):`<p class="wnote">${U.histEmpty}</p>`);
}
const toWheel=()=>{ const m=J.a!=null?W.arch[J.a]:null; go(J.e?J.e.slice(0,2):m?(m.m!=null?[W.wheel.findIndex(k=>k.k===m.core),m.m]:[W.wheel.findIndex(k=>k.k===m.core)]):[]); $('wiel').scrollIntoView(); };
on('jsteps','click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.a!=null){ J.a=+b.dataset.a; J.mi=[]; if(!J.ruleEdited) J.rule=''; saveDraft(); drawJournal(); return; }
  if(b.dataset.n!=null){ const n=b.dataset.n; J.n=J.n||[]; const i=J.n.indexOf(n); i<0?J.n.push(n):J.n.splice(i,1); saveDraft(); drawJournal(); return; }
  if(b.id==='jtowheel'||b.id==='jtowheel2') return toWheel();
  if(b.id==='jsave'){
    const r=$('jrule').value.trim(), p=$('jplan')?$('jplan').value.trim():'';
    hist.unshift({t:Date.now(),a:J.a,e:J.e||null,n:J.n||[],own:J.own||'',rule:r,mi:J.mi||[],plan:p}); store('hmmr-journal',hist);
    J={}; saveDraft(); drawJournal(); $('jhist').scrollIntoView({block:'nearest'}); const f=$('jhist').querySelector('summary'); if(f) f.parentNode.open=true; return;
  }
  if(b.id==='jreset'){ J={}; saveDraft(); drawJournal(); }
});
on('jsteps','input',e=>{
  const t=e.target;
  if(t.id==='jown'){ J.own=t.value; saveDraft(); if(!J.ruleEdited) $('jrule').value=ruleText(); }
  else if(t.id==='jrule'){ J.rule=t.value; J.ruleEdited=true; saveDraft(); }
  else if(t.id==='jplan'){ J.plan=t.value; saveDraft(); }
  else if(t.dataset.mi!=null){ J.mi=J.mi||[]; const i=J.mi.indexOf(t.dataset.mi); t.checked?(i<0&&J.mi.push(t.dataset.mi)):(i>=0&&J.mi.splice(i,1)); saveDraft(); }
});
on('jhist','click',e=>{ const b=e.target.closest('[data-del]'); if(!b) return; hist.splice(+b.dataset.del,1); store('hmmr-journal',hist); drawHist(); });

/* ---------- verdieping ---------- */
function drawExtra(){
  const sec=(t,h,o)=>`<details${o?' open':''}><summary>${t}</summary><div>${h}</div></details>`;
  $('jextra').innerHTML=`<h3>${U.extraH}</h3>`
   +sec(U.seasonsH,`<ol class="jseason">${U.seasons.map(([t,d])=>`<li><b>${t}</b><br>${d}</li>`).join('')}</ol>`)
   +sec(U.pillarsH,`<p>${U.pillarsP}</p><div class="jpgrid">${POrder.map(k=>{const P=T.P[k];return `<div><b>${P.n}</b><p>${P.f}</p><small>${U.pStrong}: ${P.st}</small><small>${U.pErode} ${P.er}</small></div>`}).join('')}</div>`)
   +sec(U.loopH,`<p>${U.loopP}</p><ol class="jloop">${U.loop.map(([t,d])=>`<li><b>${t}</b> ${d}</li>`).join('')}</ol>`)
   +sec(U.returnH,`<p>${U.returnP}</p><h4>${U.collapseL}</h4><ul>${U.collapse.map(x=>`<li>${x}</li>`).join('')}</ul><h4>${U.returnL}</h4><ul>${U.returnS.map(x=>`<li>${x}</li>`).join('')}</ul><h4>${U.reflectL}</h4><ul>${U.reflect.map(x=>`<li>${x}</li>`).join('')}</ul>`)
   +`<p class="note">${U.srcNote}</p>`;
}

/* ---------- test: laatste vraag kiest een emotie in het wiel ---------- */
let tEl=null, tpath=[], tpicked=null;
function drawPicker(){
  if(!tEl) return;
  const r=rankOf(tpath), lab=tpath.length?name(tpath):'';
  const done=tpicked&&tpicked.join()===tpath.join();
  const deeper=tpath.length<3&&segs(tpath).length>0; /* op het diepste niveau is er niets meer om verder te klikken */
  const side=(tpath.length?`<div class="wtag" style="--c:${core(tpath[0]).c}">${esc(trail(tpath))}</div>`:'')
    +`<p class="wnote tphint">${!tpath.length?U.tpRoot:r?(deeper?U.tpPick:U.tpPickEnd):U.tpDeeper}</p>`
    +helpHtml(tpath)
    +(tpath.length<3&&(tpath.length||!(window.WH&&WH.aut()))?chips(segs(tpath)):'') /* in de wortel toont de uitleg de hoofdemoties al */
    +(r?`<button class="cta tpok${done?' sel':''}" data-v="${r}" data-tp="${tpath.join(',')}">${esc(fill(U.tpOk,{e:lab}))}</button>`:'');
  tEl.innerHTML=`<div class="tpick"><div class="wnav"><button class="ghost sm" data-tback${tpath.length?'':' disabled'}>← ${esc(U.back)}</button><div class="wcrumbs">${crumbHtml(tpath)}</div></div>`
    +`<div class="tpgrid"><svg class="wsvg tpsvg" viewBox="-205 -205 410 410" role="group" aria-label="${esc(U.wheelH)}">${wheelHtml(tpath)}</svg><div class="tpside" aria-live="polite">${side}</div></div></div>`;
}
/* Autismevriendelijk: vaste uitleg bij elke emotie (wheel-help.js) */
function helpHtml(p){
  if(!window.WH||!WH.aut()) return '';
  if(p.length) return WH.html(WH.key(p),lang);
  const u=WH.ui[lang]||WH.ui.nl, H=WH[lang]||WH.nl;
  return `<p class="wnote">${u.rootHelp}</p><div class="whroot">${W.wheel.map((k,i)=>`<button data-p="${i}" style="--c:${k.c}"><b>${esc(k[lang])}</b>${H[k.k][0]} ${H[k.k][2]}</button>`).join('')}</div>`;
}
function tgo(p,focus){
  tpath=p; drawPicker();
  if(focus){ const el=tEl.querySelector(`.tpsvg .seg[data-p="${p.join(',')}"]`)||tEl.querySelector('.tpsvg .seg'); if(el) el.focus(); }
}
function onTPick(e){
  if(!tEl||!e.target.closest('.tpick')) return;
  const ok=e.target.closest('.tpok'); if(ok){ tpicked=parseP(ok.dataset.tp); return; } /* data-v: de test zelf verwerkt het antwoord */
  if(e.target.closest('[data-tback]')) return tpath.length&&tgo(tpath.slice(0,-1));
  const t=e.target.closest('[data-p]'); if(t) return tgo(parseP(t.dataset.p),t.closest('.tpsvg'));
  if(e.target.closest('.hub.up')) return tgo(tpath.slice(0,-1),true);
}
window.HMMRW={
  picker(el){ /* tekent de keuze in el; zonder eerdere keuze begint het wiel leeg */
    if(tEl!==el){ tEl=el;
      el.addEventListener('click',onTPick,true);
      el.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('.tpsvg .seg,.tpsvg .hub.up')){ e.preventDefault(); onTPick(e); } });
    }
    if(tpicked) tpath=tpicked.slice();
    drawPicker();
  },
  reset(){ tpath=[]; tpicked=null; },
  picked(){ return tpicked?{path:tpicked.slice(),name:name(tpicked)}:null; }
};

/* ---------- taal ---------- */
function texts(){
  T=W[lang]; U=T.ui;
  ['navWheel','navJournal','wheelH','journalH'].forEach(k=>{ const el=$(k); if(el) el.textContent=U[k]; });
  if(full){
    $('wheelP').innerHTML=U.wheelP; $('journalP').textContent=U.journalP; $('wback').textContent='← '+U.back;
    drawWheel(); crumbs(); info(); drawLog(); drawJournal(); drawExtra();
  }
  if(tEl&&tEl.querySelector('.tpick')) drawPicker();
}
window.addEventListener('hmmr-lang',e=>{ if(W[e.detail]){ lang=e.detail; texts(); } });
texts();
})();
