/* Lichaamskaart: 3D-lichaam (mannelijk, vrouwelijk of genderneutraal) met klikbare lichaamsdelen. */
import * as THREE from 'three';
import {OrbitControls} from './vendor/OrbitControls.js';

const K=window.KAART;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const params=new URLSearchParams(location.search);
const EMBED=params.get('embed')==='1';
const T={
 nl:{title:'Lichaamskaart · Happiness MMR',eb:'Lichaamskaart',h1:'Waar voel je het?',lead:'Klik op een lichaamsdeel of spiergroep. Sleep om het lichaam te draaien.',
  types:[['m','Mannelijk'],['f','Vrouwelijk'],['n','Genderneutraal']],views:[['front','Voorkant'],['back','Achterkant'],['spin','Draaien']],
  introH:'Kies een lichaamsdeel',introP:'Je lichaam vertelt je vaak sneller wat je voelt dan je hoofd. Wie een gevoel tegenhoudt, spant een spier aan. Hier zie je per lichaamsdeel welke gevoelens er vaak zitten en hoe ze samenhangen.',
  emH:'Emoties die hier leven',connH:'Verbindingen op de emotiekaart',srcH:'Bronnen',tr:'transcript',all:'← Alle lichaamsdelen',
  ck:'Chakra',none:'Nog geen verbindingen die hier direct naar verwijzen.',
  insH:'Meer inzichten uit het lichaam',
  disc:'Geen medisch advies: houden klachten aan, ga dan naar een huisarts.',
  nogl:'Je browser kan het 3D-lichaam niet tonen. Kies hieronder een lichaamsdeel.'},
 en:{title:'Body map · Happiness MMR',eb:'Body map',h1:'Where do you feel it?',lead:'Click a body part or muscle group. Drag to rotate the body.',
  types:[['m','Male'],['f','Female'],['n','Gender-neutral']],views:[['front','Front'],['back','Back'],['spin','Rotate']],
  introH:'Pick a body part',introP:'Your body often tells you what you feel faster than your mind. Holding back a feeling means tightening a muscle. Here you can see, per body part, which feelings often live there and how they connect.',
  emH:'Emotions that live here',connH:'Connections on the emotion map',srcH:'Sources',tr:'transcript',all:'← All body parts',
  ck:'Chakra',none:'No connections point here directly yet.',
  insH:'More insights from the body',
  disc:'No medical advice: if symptoms persist, see a doctor.',
  nogl:'Your browser cannot show the 3D body. Pick a body part below.'}
};
let lang=EMBED?HMMRShell.getLang():HMMRShell.mount('body',l=>{lang=l;texts();});
let L=T[lang];
const CK={};K.chakras.forEach(c=>CK[c.k]=c);
const NODE={};K.nodes.forEach(n=>NODE[n[0]]=n);
const PART={};K.body.forEach(b=>PART[b.id]=b);
let type=localStorage.getItem('hmmr-body')||'n'; if(!['m','f','n'].includes(type)) type='n';
let selId=PART[params.get('part')]?params.get('part'):null, hovId=null, spin=false;

/* ---------- three ---------- */
const view=$('view'), cv=$('gl');
let renderer;
try{ renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true}); }
catch(e){ view.insertAdjacentHTML('beforeend',`<div class="nogl">${T[lang].nogl}</div>`); }
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(32,1,.05,50);
camera.position.set(0,1.0,3.75);
let controls=null;
if(renderer){
 renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 controls=new OrbitControls(camera,cv);
 controls.target.set(0,.9,0); controls.enablePan=false; controls.enableDamping=true; controls.dampingFactor=.08;
 controls.minDistance=1.6; controls.maxDistance=5.2; controls.minPolarAngle=.35; controls.maxPolarAngle=2.5;
 controls.addEventListener('start',()=>{spin=false; texts();});
}
scene.add(new THREE.HemisphereLight(0x9d8cff,0x0b0a12,.9));
const key=new THREE.DirectionalLight(0xffffff,1.6); key.position.set(1.2,2.6,2.4); scene.add(key);
const rim1=new THREE.DirectionalLight(0x3bd4e6,2.2); rim1.position.set(-2.4,1.8,-2.2); scene.add(rim1);
const rim2=new THREE.DirectionalLight(0xec4472,1.8); rim2.position.set(2.4,1.2,-2.4); scene.add(rim2);
const fill=new THREE.PointLight(0xf2d25c,.6,6); fill.position.set(0,.5,1.8); scene.add(fill);

/* platform */
(function(){
 const c=document.createElement('canvas'); c.width=c.height=256; const g=c.getContext('2d');
 const gr=g.createRadialGradient(128,128,0,128,128,128);
 gr.addColorStop(0,'rgba(169,120,234,.55)'); gr.addColorStop(.55,'rgba(74,143,232,.18)'); gr.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=gr; g.fillRect(0,0,256,256);
 g.strokeStyle='rgba(242,210,92,.55)'; g.lineWidth=2; g.beginPath(); g.arc(128,128,96,0,7); g.stroke();
 g.strokeStyle='rgba(255,255,255,.18)'; g.lineWidth=1; g.beginPath(); g.arc(128,128,112,0,7); g.stroke();
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.5),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));
 m.rotation.x=-Math.PI/2; m.position.y=.002; scene.add(m);
})();

/* ---------- figuur ---------- */
const SHAPE={
 m:{sh:.205,chest:.165,waist:.132,hip:.152,neck:.05,arm:.046,thigh:.07,bust:0,head:.098},
 f:{sh:.172,chest:.148,waist:.112,hip:.178,neck:.041,arm:.039,thigh:.074,bust:1,head:.094},
 n:{sh:.188,chest:.156,waist:.122,hip:.164,neck:.045,arm:.042,thigh:.072,bust:0,head:.096}
};
const DEPTH=.64;
const baseMat=new THREE.MeshStandardMaterial({color:0x3a3457,roughness:.5,metalness:.18,emissive:0x120f22});
let fig=null, regions={}, pickables=[];
function regionMat(id,overlay){
 const c=new THREE.Color(CK[PART[id].c].c);
 return overlay
  ? new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.35,transparent:true,opacity:.2,depthWrite:false,roughness:.4})
  : new THREE.MeshStandardMaterial({color:0x3a3457,roughness:.5,metalness:.18,emissive:c,emissiveIntensity:.08});
}
function addRegion(id,mesh,overlay){
 mesh.userData.part=id; mesh.userData.overlay=overlay;
 (regions[id]=regions[id]||{meshes:[],overlay}).meshes.push(mesh); pickables.push(mesh); return mesh;
}
function capsule(r,len){ return new THREE.CapsuleGeometry(r,len,8,20); }
function limb(geo,mat,from,to){
 const m=new THREE.Mesh(geo,mat), a=new THREE.Vector3(...from), b=new THREE.Vector3(...to);
 m.position.copy(a).add(b).multiplyScalar(.5);
 m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());
 return m;
}
function ell(rx,ry,rz){ const g=new THREE.SphereGeometry(1,32,20); g.scale(rx,ry,rz); return g; }
function build(){
 if(fig){ scene.remove(fig); fig.traverse(o=>{o.geometry&&o.geometry.dispose(); if(o.material&&o.material!==baseMat) o.material.dispose();}); }
 fig=new THREE.Group(); regions={}; pickables=[];
 const S=SHAPE[type], sh=S.sh, D=DEPTH;
 /* romp */
 const prof=[[.001,.90],[S.hip*.78,.915],[S.hip*.98,.97],[S.hip,1.01],[S.waist*1.06,1.08],[S.waist,1.13],[S.waist*1.04,1.18],[S.chest*.98,1.25],[S.chest,1.31],[S.chest*1.02,1.36],[sh*.86,1.405],[sh*.62,1.445],[S.neck*1.4,1.47],[S.neck,1.48]].map(([r,y])=>new THREE.Vector2(r,y));
 const tg=new THREE.LatheGeometry(prof,48); tg.scale(1,1,D);
 fig.add(new THREE.Mesh(tg,baseMat));
 if(S.bust){ [-1,1].forEach(s=>{const b=new THREE.Mesh(ell(.056,.05,.05),baseMat); b.position.set(s*.066,1.285,S.chest*D-.012); fig.add(b);}); }
 /* hoofd + nek */
 const head=new THREE.Mesh(ell(S.head,S.head*1.16,S.head*1.06),regionMat('hoofd',false)); head.position.set(0,1.655,0); fig.add(addRegion('hoofd',head,false));
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(S.neck,S.neck*1.12,.12,24),regionMat('keel',false)); neck.position.set(0,1.515,0); fig.add(addRegion('keel',neck,false));
 /* schouders */
 const shJ=[-1,1].map(s=>[s*(sh-.022),1.405,0]);
 shJ.forEach(p=>{const b=new THREE.Mesh(new THREE.SphereGeometry(S.arm*1.32,24,16),baseMat); b.position.set(...p); fig.add(b);});
 /* armen */
 [-1,1].forEach((s,k)=>{
  const sp=shJ[k], el=[s*(sh+.045),1.125,-.01], wr=[s*(sh+.075),.86,.03];
  fig.add(addRegion('armen',limb(capsule(S.arm,.24),regionMat('armen',false),sp,el),false));
  fig.add(limb(capsule(S.arm*.82,.23),baseMat,el,wr));
  const hand=new THREE.Mesh(ell(S.arm*.9,S.arm*1.6,S.arm*.55),baseMat); hand.position.set(wr[0]+s*.008,wr[1]-.075,wr[2]); fig.add(hand);
 });
 /* benen */
 [-1,1].forEach(s=>{
  const hp=[s*S.hip*.52,.93,0], kn=[s*S.hip*.5,.5,.01], an=[s*S.hip*.48,.085,-.005];
  const legMat=regionMat('benen',false);
  fig.add(addRegion('benen',limb(capsule(S.thigh,.36),legMat,hp,kn),false));
  fig.add(addRegion('benen',limb(capsule(S.thigh*.7,.36),legMat,kn,an),false));
  const foot=new THREE.Mesh(ell(.042,.032,.1),baseMat); foot.position.set(an[0],.035,.05); fig.add(foot);
 });
 /* overlay-zones op de huid */
 const front=z=>z*D, ov=(id,geo,pos,rot)=>{const m=new THREE.Mesh(geo,regionMat(id,true)); m.position.set(...pos); if(rot) m.rotation.set(...rot); m.renderOrder=2; fig.add(addRegion(id,m,true)); return m;};
 ov('ogen',ell(.07,.022,.03),[0,1.675,S.head*1.0]);
 ov('kaak',ell(.062,.032,.038),[0,1.585,S.head*.86]);
 [-1,1].forEach(s=>ov('schouders',ell(.075,.035,.07),[s*(sh-.05),1.425,0],[0,0,-s*.25]));
 ov('schouders',ell(sh*.82,.085,.03),[0,1.355,-front(S.chest)-.004]);
 ov('borst',ell(S.chest*.78,.075,.03),[0,1.3,front(S.chest)+(S.bust?.028:.004)]);
 ov('hart',new THREE.SphereGeometry(.032,24,16),[.05,1.3,front(S.chest)+(S.bust?.05:.026)]);
 ov('maag',ell(S.waist*.8,.075,.03),[0,1.14,front(S.waist)+.006]);
 ov('rug',ell(S.waist*.82,.1,.03),[0,1.12,-front(S.waist)-.006]);
 ov('bekken',ell(S.hip*1.03,.055,S.hip*D*1.02),[0,.975,0]);
 /* ruggengraat als lijn van lichtjes */
 const spine=new THREE.Group();
 for(let k=0;k<12;k++){const y=1.0+k*.04, r=k<6?S.waist:S.chest; const d=new THREE.Mesh(new THREE.SphereGeometry(.009,10,8),regionMat('rug',true)); d.position.set(0,y,-r*D-.012); spine.add(addRegion('rug',d,true));}
 fig.add(spine);
 scene.add(fig);
 paint();
}

/* ---------- kleuren per toestand ---------- */
const RED=new THREE.Color('#ff3b4f'), GOLD=new THREE.Color('#f2d25c');
function paint(t=0){
 Object.entries(regions).forEach(([id,r])=>{
  const c=new THREE.Color(CK[PART[id].c].c), isSel=id===selId, isHov=id===hovId;
  r.meshes.forEach(m=>{
   const M=m.material;
   if(r.overlay){
    M.emissive.copy(isSel||isHov?RED:c); M.color.copy(isSel||isHov?RED:c);
    M.opacity=isSel?.62+.2*Math.sin(t*4):isHov?.55:(selId?.1:.22);
    M.emissiveIntensity=isSel?1.1:isHov?.9:.35;
   } else {
    M.emissive.copy(isSel||isHov?RED:c);
    M.emissiveIntensity=isSel?.55+.2*Math.sin(t*4):isHov?.45:(selId?.03:.08);
   }
  });
 });
}

/* ---------- interactie ---------- */
const ray=new THREE.Raycaster(), ptr=new THREE.Vector2(), tip=$('tip');
function hit(ev){
 const r=cv.getBoundingClientRect(); ptr.x=(ev.clientX-r.left)/r.width*2-1; ptr.y=-(ev.clientY-r.top)/r.height*2+1;
 ray.setFromCamera(ptr,camera);
 const all=fig?ray.intersectObject(fig,true):[];
 if(!all.length) return null;
 /* overlay-zones liggen op de huid: kies de eerste zone binnen een paar millimeter van het eerste raakpunt */
 const d0=all[0].distance, z=all.find(h=>h.object.userData.part&&h.distance<d0+.03);
 return z?{id:z.object.userData.part,x:ev.clientX-r.left,y:ev.clientY-r.top}:null;
}
let down=null;
cv.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
cv.addEventListener('pointermove',e=>{
 const h=hit(e); hovId=h?h.id:null; cv.style.cursor=h?'pointer':'grab';
 if(h){tip.textContent=PART[h.id][lang][0]; tip.style.left=h.x+'px'; tip.style.top=h.y+'px'; tip.classList.add('on');} else tip.classList.remove('on');
});
cv.addEventListener('pointerleave',()=>{hovId=null; tip.classList.remove('on');});
cv.addEventListener('pointerup',e=>{
 if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])>6) return;
 const h=hit(e); if(h) select(h.id,false);
});

/* camera-animatie naar voor- of achterkant */
let camAnim=null;
function face(back){
 if(!controls) return;
 const off=camera.position.clone().sub(controls.target), r=Math.hypot(off.x,off.z);
 const from=Math.atan2(off.x,off.z); let to=back?Math.PI:0;
 let dlt=((to-from+Math.PI*3)%(Math.PI*2))-Math.PI;
 camAnim={from,dlt,r,y:off.y,t0:performance.now()};
}
const BACK={schouders:1,rug:1};
function select(id,turn){
 selId=id; if(turn!==false&&id) face(!!BACK[id]);
 texts(); paint();
 if(!EMBED&&id){ const u=new URL(location); u.searchParams.set('part',id); history.replaceState(null,'',u); }
}

/* ---------- paneel ---------- */
function srcLine(k){const s=K.src[k]; const t=lang==='en'&&s.en?s.en:s.t; const who=s.by?s.by:s.who==='eigen'?(lang==='en'?'Own insight':'Eigen inzicht'):s.who==='drk'?'Dr. K':s.who==='aoa'?'AoA':s.who==='teal'?'Teal Swan':s.who==='brach'?'Tara Brach':'Joe Hudson';
 return `<li><span class="who ${s.who}">${who}</span>${s.u?`<a href="${s.u}" target="_blank" rel="noopener">${esc(t)}</a>`:esc(t)}${s.tr?` · <a href="${s.tr}" target="_blank" rel="noopener">${L.tr}</a>`:''}</li>`;}
const nName=id=>{const n=NODE[id]; return lang==='nl'?n[1]:n[2];};
const famC=id=>K.F[NODE[id][3]];
const mapHref=q=>`emotiekaart.html?${q}`;
function texts(){
 L=T[lang]; document.title=L.title; document.documentElement.lang=lang;
 $('eb').textContent=L.eb; $('h1').textContent=L.h1; $('lead').textContent=L.lead;
 $('types').innerHTML=L.types.map(([k,t])=>`<button data-t="${k}" aria-pressed="${type===k}">${t}</button>`).join('');
 $('views').innerHTML=L.views.map(([k,t])=>`<button data-v="${k}" aria-pressed="${k==='spin'&&spin}">${t}</button>`).join('');
 const info=$('info');
 if(!selId){
  info.innerHTML=`<div class="eyebrow">${L.eb}</div><h2>${L.introH}</h2><p style="margin-top:10px">${L.introP}</p>
  <div class="parts">${K.body.map(b=>`<button data-p="${b.id}" style="--c:${CK[b.c].c}"><i></i>${esc(b[lang][0])}</button>`).join('')}</div><p class="note">${L.disc}</p>`;
  return;
 }
 const b=PART[selId], B=b[lang], c=CK[b.c];
 const conns=K.edges.filter(e=>e.p===selId);
 const tgt=EMBED?'':' target="_top"';
 info.innerHTML=`<button class="back" data-all="1">${L.all}</button>
  <div style="margin-top:6px"><span class="chip"><i style="background:${c.c}"></i>${L.ck}: ${esc(c[lang][0])} · ${c[lang][1]}</span></div>
  <h2>${esc(B[0])}</h2><div class="subt">${esc(B[1])}</div>
  ${B[2].map(p=>`<p>${esc(p)}</p>`).join('')}
  <h4>${L.emH}</h4><div class="chips">${b.e.map(id=>`<a class="chip" data-e="${id}" href="${mapHref('e='+id)}"${tgt}><i style="background:${famC(id)}"></i>${esc(nName(id))}</a>`).join('')}</div>
  <h4>${L.connH}</h4>${conns.length?`<ul class="conns">${conns.map(e=>`<li><a data-a="${e.a}" data-b="${e.b}" href="${mapHref('a='+e.a+'&b='+e.b)}"${tgt}><b>${esc(nName(e.a))} ⟷ ${esc(nName(e.b))}</b><small>${esc((e[lang]||e.nl)[0])}</small></a></li>`).join('')}</ul>`:`<p style="color:var(--mute);font-size:13px">${L.none}</p>`}
  ${b.ins&&b.ins.length?`<h4>${L.insH}</h4><ul class="conns ins">${b.ins.map(([n,i])=>`<li><a data-e="${n}" href="${mapHref('e='+n)}"${tgt}><b>${esc(nName(n))}</b><small>${esc(K.ins[n][i][lang==='en'?1:0])}</small></a></li>`).join('')}</ul>`:''}
  <h4>${L.srcH}</h4><ul class="srcs">${b.s.map(srcLine).join('')}</ul>
  <p class="note">${L.disc}</p>`;
 info.scrollTop=0;
}
$('info').addEventListener('click',e=>{
 const p=e.target.closest('[data-p]'); if(p) return select(p.dataset.p);
 if(e.target.closest('[data-all]')){ selId=null; texts(); paint(); if(!EMBED){const u=new URL(location);u.searchParams.delete('part');history.replaceState(null,'',u);} return; }
 if(EMBED&&window.parent!==window){
  const em=e.target.closest('[data-e]'); if(em){e.preventDefault(); parent.postMessage({hmmr:'open-map',e:em.dataset.e},'*');}
  const ab=e.target.closest('[data-a]'); if(ab){e.preventDefault(); parent.postMessage({hmmr:'open-map',a:ab.dataset.a,b:ab.dataset.b},'*');}
 }
});
$('types').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return; type=b.dataset.t; try{localStorage.setItem('hmmr-body',type)}catch(_){} build(); texts();});
$('views').addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return; const v=b.dataset.v;
 if(v==='spin'){spin=!spin;} else {spin=false; face(v==='back');} texts();});
window.addEventListener('message',ev=>{const d=ev.data||{};
 if(d.hmmr==='part'&&PART[d.part]){ if(d.lang) lang=d.lang; select(d.part); }
 if(d.hmmr==='lang'&&T[d.lang]){ lang=d.lang; texts(); }
});

/* ---------- lus ---------- */
function size(){ if(!renderer) return; const w=view.clientWidth,h=view.clientHeight; renderer.setSize(w,h,false); camera.aspect=w/h;
 camera.fov=w<520?40:32; camera.updateProjectionMatrix(); }
window.addEventListener('resize',size);
function loop(now){
 if(!renderer) return;
 const t=now/1000;
 if(camAnim){ const k=Math.min(1,(now-camAnim.t0)/700), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2, a=camAnim.from+camAnim.dlt*e;
  camera.position.set(controls.target.x+Math.sin(a)*camAnim.r,controls.target.y+camAnim.y,controls.target.z+Math.cos(a)*camAnim.r);
  if(k>=1) camAnim=null; }
 else if(spin){ const off=camera.position.clone().sub(controls.target); off.applyAxisAngle(new THREE.Vector3(0,1,0),.006); camera.position.copy(controls.target).add(off); }
 if(fig) fig.position.y=Math.sin(t*1.2)*.006;
 controls.update(); paint(t); renderer.render(scene,camera);
 requestAnimationFrame(loop);
}
texts(); build(); size();
if(selId) face(!!BACK[selId]);
requestAnimationFrame(loop);
window.HMMRBody={select,state:()=>({type,selId})};
