/* Zorgt dat bezoekers na een publicatie meteen de nieuwe versie krijgen, ook op mobiel waar Ctrl+F5 niet bestaat.
   GitHub Pages laat browsers bestanden 10 minuten bewaren en een open tabblad blijft de oude versie tonen.
   Elke publicatie geeft index.html een nieuwe Last-Modified: dat is hier het versienummer, dus er hoeft niets
   met de hand opgehoogd te worden. Is de versie nieuw, dan worden de bestanden van deze pagina opnieuw opgehaald.
   Heeft de bezoeker nog niets aangeraakt, dan herlaadt de pagina vanzelf; anders verschijnt een balkje,
   zodat een half ingevulde test of dagboektekst niet verdwijnt. */
(function(){
 const KEY='hmmr-versie:'+location.pathname, embed=window.top!==window;
 let seen; try{seen=localStorage.getItem(KEY)}catch(e){return}
 let touched=false, busy=false, last=0, later=null;
 ['pointerdown','keydown','input'].forEach(t=>addEventListener(t,()=>{touched=true},{capture:true,passive:true}));

 function files(){
  const s=new Set([location.href.split('#')[0]]);
  document.querySelectorAll('script[src],link[rel=stylesheet]').forEach(n=>s.add(n.src||n.href));
  performance.getEntriesByType('resource').forEach(r=>{if(/\.(js|css)(\?|$)/.test(r.name)) s.add(r.name)});
  return [...s].filter(u=>u.startsWith(location.origin+'/'));
 }
 /* 'no-cache' vraagt de server of het bestand veranderd is: ongewijzigde bestanden worden niet opnieuw gedownload */
 const refresh=()=>Promise.all(files().map(u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok) throw new Error(u); return r.arrayBuffer()})));

 function mayReload(){
  if(touched) return false;
  try{
   if(Date.now()-(+sessionStorage.getItem('hmmr-herlaad')||0)<30000) return false;
   sessionStorage.setItem('hmmr-herlaad',Date.now()); return true;
  }catch(e){return false}
 }
 function bar(v){
  if(embed||later===v||document.getElementById('hmmrUpd')) return;
  const en=document.documentElement.lang==='en', b=document.createElement('div');
  b.id='hmmrUpd'; b.setAttribute('role','status');
  b.style.cssText='position:fixed;z-index:1000;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));width:max-content;max-width:calc(100vw - 24px);display:flex;align-items:center;gap:8px;padding:8px 8px 8px 18px;border-radius:18px;background:#1b1828;border:1px solid rgba(255,255,255,.18);box-shadow:0 10px 40px rgba(0,0,0,.6);color:#f4f1fb;font:600 15px/1.3 Inter,system-ui,sans-serif';
  b.innerHTML='<span></span><button type="button" style="background:#f2d25c;color:#1a0f05;font-weight:700;padding:10px 16px;border-radius:999px;min-height:44px"></button><button type="button" style="background:none;color:#aea8c2;font-size:22px;width:44px;min-height:44px;padding:0;flex:none">×</button>';
  const [t,go,x]=b.children;
  t.textContent=en?'New version available':'Nieuwe versie beschikbaar';
  go.textContent=en?'Refresh':'Vernieuwen';
  x.setAttribute('aria-label','Later');
  go.onclick=()=>location.reload();
  x.onclick=()=>{later=v; b.remove()};
  document.body.append(b);
 }
 async function check(){
  if(busy||Date.now()-last<15000) return;
  busy=true; last=Date.now();
  try{
   const r=await fetch('index.html',{method:'HEAD',cache:'no-store'}), v=r.ok&&r.headers.get('last-modified');
   if(!v||v===seen) return;
   await refresh();
   localStorage.setItem(KEY,v);
   if(!seen){seen=v; return} /* eerste bezoek aan deze pagina: niets om te vervangen */
   if(mayReload()) location.reload(); else bar(v);
  }catch(e){ last=0; /* geen verbinding: volgende keer opnieuw */ }
  finally{busy=false}
 }
 if(document.readyState==='complete') check(); else addEventListener('load',check);
 if(embed) return;
 addEventListener('pageshow',e=>{if(e.persisted) check()});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible') check()});
})();
