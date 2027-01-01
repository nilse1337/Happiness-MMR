/* De spiraal: één lange lijn die naar binnen buigt en elke ronde dezelfde zes vlakken doorkruist.
   Eén ronde = één rank. Je kunt alleen vooruit over de lijn; elke ronde kom je op hetzelfde vlak dichter bij het midden uit.
   - home():  de hele lijn (startpagina)
   - mine():  de ronde van je eigen rank, met jouw plek en de volgende stap (uitslag)
   - section(): het vlak waar je nu staat = het vlak met de laagste gemiddelde antwoorden
   Vraagnummers (q) tellen door over D.Q en D.SQ. Voeg je een vraag toe, zet haar nummer dan ook hier bij een vlak. */
window.SPIR=(function(){
const S=[
 {id:'lichaam',q:[0,1,10],c:'#f79232'},
 {id:'gevoel',q:[4,7,11],c:'#ec4472'},
 {id:'zelfbeeld',q:[2,12,13,19],c:'#a978ea'},
 {id:'verbinding',q:[6,16,17],c:'#5d8ff0'},
 {id:'grenzen',q:[14,15,18,20],c:'#3bb8cc'},
 {id:'richting',q:[3,5,8,9],c:'#efe46e'}
];
/* Per vlak vier lagen, van buiten naar binnen: [thema, stap, onderwerp van de Hoe?-knop] */
const T={
nl:{names:['Lichaam','Gevoel','Zelfbeeld','Verbinding','Grenzen','Richting'],
 th:[
 [['Je lijf de basis geven','Kies vandaag één ding voor je lijf: iets eten, een glas water, douchen of vijf minuten naar buiten. Eén is genoeg.','gewoonte'],
  ['Spanning laten bewegen','Beweeg vandaag tien minuten op een manier die bij je spanning past: stevig wandelen, schudden of iets zwaars tillen.','ontladen'],
  ['Weer proeven van gewone dingen','Doe vandaag één gewoon ding zonder scherm erbij, zoals eten of wandelen, en let op wat je ruikt, hoort en voelt.','dopamine'],
  ['Je energie dragen','Plan deze week één moment rust in voordat je moe bent, en houd je eraan zoals aan een afspraak met een ander.','rust']],
 [['Eén gevoel een naam geven','Leg je hand op de plek waar je het meest voelt en zeg: "Hier voel ik iets." Adem drie keer langzaam uit. Meer hoeft niet.','adem'],
  ['Voelen wat eronder zit','Kies het gevoel dat vandaag het hardst roept. Blijf er twee minuten bij in je lijf en vraag: wat zit hieronder?','voelen'],
  ['Blijven als het vlak wordt','Merk één keer op dat je naar afleiding grijpt. Wacht een minuut en voel wat er is voordat je kiest.','voelen'],
  ['Alles welkom laten zijn','Laat vandaag ook een klein vervelend gevoel helemaal binnen, zonder het positief te maken.','voelen']],
 [['Zachter praten tegen jezelf','Schrijf één harde zin op die je vandaag tegen jezelf zei. Schrijf ernaast wat je tegen een goede vriend zou zeggen.','zelfcompassie'],
  ['Je criticus leren kennen','Vraag de strenge stem in je hoofd één keer: "Waar wil je me voor beschermen?" Schrijf het antwoord op.','gedachten'],
  ['Zien wat je al kunt','Schrijf drie dingen op die je deze maand goed hebt gedaan, met wat jij ervoor deed.','dankbaarheid'],
  ['Ook zonder prestatie genoeg zijn','Doe deze week iets waar je niet goed in hoeft te zijn, en laat het onaf of lelijk blijven.','zelfcompassie']],
 [['Eén mens dichtbij laten','Stuur vandaag één bericht naar iemand die veilig voelt. "Ik heb het zwaar" is genoeg.','hulp'],
  ['Zeggen wat het bij jou raakt','Begin in een lastig gesprek één keer met "Ik voel…" in plaats van "Jij…".','ikboodschap'],
  ['Jezelf laten zien','Vertel iemand deze week iets wat je normaal voor je houdt, hoe klein ook.','schaamte'],
  ['Echt aanwezig zijn bij een ander','Luister deze week één gesprek lang zonder advies te geven, en vraag door.','projectie']],
 [['Ruimte nemen','Kies vandaag één ding dat je niet doet. Je hoeft niet uit te leggen waarom.','afstand'],
  ['Je grens uitspreken','Zeg deze week één keer hardop wat je niet wilt, in één korte zin.','grenzen'],
  ['Kiezen zonder schuldgevoel','Doe deze week één ding alleen voor jezelf. Merk het schuldgevoel op en doe het toch.','grenzen'],
  ['Een open nee en een vol ja','Kijk naar je week en vraag bij elke afspraak: is dit een echt ja? Verander er één die dat niet is.','grenzen']],
 [['Alleen het volgende ding','Kies één taak van tien minuten of korter en doe alleen die. Morgen kijk je weer.','gewoonte'],
  ['Kijken wat in jouw handen ligt','Schrijf op wat je dwarszit. Omcirkel het deel waar jij iets aan kunt doen en zet daar één stap.','eigenaarschap'],
  ['Ontdekken wat je wilt','Schrijf vijf minuten over de vraag: wat zou ik doen als niemand meekeek? Probeer er deze week één stukje van uit.','dharma'],
  ['Geven wat je hebt','Gebruik deze week iets waar je goed in bent om één ander verder te helpen.','dharma']]
 ]},
en:{names:['Body','Feeling','Self-image','Connection','Boundaries','Direction'],
 th:[
 [['Giving your body the basics','Choose one thing for your body today: eat something, drink a glass of water, shower or step outside for five minutes. One is enough.','gewoonte'],
  ['Letting tension move','Move for ten minutes today in a way that matches your tension: walk briskly, shake or lift something heavy.','ontladen'],
  ['Tasting ordinary things again','Do one ordinary thing without a screen today, like eating or walking, and notice what you smell, hear and feel.','dopamine'],
  ['Carrying your energy','Plan one moment of rest this week before you get tired, and keep it like an appointment with someone else.','rust']],
 [['Giving one feeling a name','Put your hand where you feel the most and say: "I feel something here." Breathe out slowly three times. That is all.','adem'],
  ['Feeling what is underneath','Pick the feeling that calls loudest today. Stay with it in your body for two minutes and ask: what is underneath this?','voelen'],
  ['Staying when things go flat','Notice once that you are reaching for distraction. Wait one minute and feel what is there before you choose.','voelen'],
  ['Letting everything be welcome','Let one small unpleasant feeling all the way in today, without turning it into something positive.','voelen']],
 [['Speaking more softly to yourself','Write down one harsh sentence you told yourself today. Next to it, write what you would say to a good friend.','zelfcompassie'],
  ['Getting to know your critic','Ask the strict voice in your head once: "What are you trying to protect me from?" Write down the answer.','gedachten'],
  ['Seeing what you can already do','Write down three things you did well this month, and what you did to make them happen.','dankbaarheid'],
  ['Being enough without achieving','Do something this week that you don\'t have to be good at, and leave it unfinished or ugly.','zelfcompassie']],
 [['Letting one person in','Send one message today to someone who feels safe. "I\'m having a hard time" is enough.','hulp'],
  ['Saying what it touches in you','In one difficult conversation, start with "I feel…" instead of "You…".','ikboodschap'],
  ['Showing yourself','Tell someone one thing this week that you normally keep to yourself, however small.','schaamte'],
  ['Being truly present with someone','Listen for one whole conversation this week without giving advice, and keep asking.','projectie']],
 [['Taking space','Choose one thing you will not do today. You don\'t have to explain why.','afstand'],
  ['Speaking your boundary','Say out loud once this week what you don\'t want, in one short sentence.','grenzen'],
  ['Choosing without guilt','Do one thing just for yourself this week. Notice the guilt and do it anyway.','grenzen'],
  ['An open no and a full yes','Look at your week and ask about every plan: is this a real yes? Change one that is not.','grenzen']],
 [['Only the next thing','Pick one task of ten minutes or less and do only that. Tomorrow you look again.','gewoonte'],
  ['Seeing what is in your hands','Write down what is bothering you. Circle the part you can do something about and take one step there.','eigenaarschap'],
  ['Discovering what you want','Write for five minutes about this question: what would I do if no one was watching? Try one small piece of it this week.','dharma'],
  ['Giving what you have','Use something you are good at this week to help one other person along.','dharma']]
 ]}
};
const layer=n=>n>=17?0:n>=12?1:n>=7?2:3;
function section(a){
  let best=0, low=9;
  S.forEach((s,i)=>{const v=s.q.reduce((t,k)=>t+a[k],0)/s.q.length; if(v<low){low=v;best=i;}});
  return best;
}
/* ---------- tekenen ---------- */
const PI=Math.PI, f=v=>v.toFixed(1), FONT='font-family="Chakra Petch,sans-serif"';
const pt=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
/* lijnstuk van ronde t0 tot t1 (1 = één ronde); links beginnen, met de klok mee */
function line(rad,t0,t1){
  const k=Math.max(4,Math.ceil((t1-t0)*90)), p=[];
  for(let i=0;i<=k;i++){const t=t0+(t1-t0)*i/k, [x,y]=pt(rad(t),PI+t*2*PI); p.push(f(x)+' '+f(y));}
  return 'M'+p.join('L');
}
const wedge=(R,i)=>{const a=PI+i*PI/3,[x,y]=pt(R,a),[u,v]=pt(R,a+PI/3); return `M0 0L${f(x)} ${f(y)}A${R} ${R} 0 0 1 ${f(u)} ${f(v)}Z`;};
/* vlaknamen langs de rand, altijd leesbaar (onderin loopt de tekst andersom) */
function rim(id,R,names,size,on){
  return names.map((nm,i)=>{
    const a=PI+i*PI/3, b=a+PI/3, low=i>2, r=low?R+size*.7:R, [x,y]=pt(r,low?b:a), [u,v]=pt(r,low?a:b), me=on===i, dim=on!==undefined&&!me;
    return `<path id="${id}${i}" d="M${f(x)} ${f(y)}A${r} ${r} 0 0 ${low?0:1} ${f(u)} ${f(v)}" fill="none"/><text ${FONT} font-weight="700" font-size="${size}" letter-spacing="1" fill="${S[i].c}"${dim?' opacity=".6"':''}><textPath href="#${id}${i}" startOffset="50%" text-anchor="middle">${nm}</textPath></text>`;
  }).join('');
}
const spokes=(r0,R)=>S.map((s,i)=>{const a=PI+i*PI/3,[x,y]=pt(r0,a),[u,v]=pt(R,a); return `<path d="M${f(x)} ${f(y)}L${f(u)} ${f(v)}" stroke="#fff" stroke-opacity=".2" stroke-width="1.5"/>`;}).join('');

/* kleur tussen twee ranks in, zodat er links geen naad zit die op losse ringen lijkt */
const mix=(C,v)=>{const i=Math.max(0,Math.floor(v)), h=(c,k)=>parseInt(c.slice(k,k+2),16), a=C[i], b=C[Math.min(21,i+1)]; return 'rgb('+[1,3,5].map(k=>Math.round(h(a,k)+(h(b,k)-h(a,k))*Math.max(0,v-i)))+')';};
/* Namen bij de buitenste rondes; verder naar binnen is er geen plek meer om ze te lezen */
const TIERS=[['Wood',1,26],['Iron',4,22],['Bronze',7,18],['Silver',10,14]];
/* C = kleuren per rank (app.js). 22 rondes van Wood III naar Challenger; elke ronde is 15% kleiner, kleuren lopen in elkaar over,
   zodat je ziet dat het één doorlopende lijn is en geen losse ringen. */
function home(lang,C){
  const t=T[lang]||T.nl, R=300, N=22, rad=x=>R*Math.pow(.85,x), w=x=>rad(x)*.06, M=12;
  let h=`<defs><linearGradient id="spIn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C[21]}" stop-opacity="0"/><stop offset="1" stop-color="${C[21]}"/></linearGradient></defs>`;
  S.forEach((s,i)=>{h+=`<path d="${wedge(R+8,i)}" fill="${s.c}" opacity=".13"/>`;});
  h+=spokes(0,R+8);
  h+=`<path d="M-343 112C-333 66 -302 52 -300 0" fill="none" stroke="url(#spIn)" stroke-width="${f(w(0))}"/>`;
  for(let k=0;k<N*M;k++) h+=`<path d="${line(rad,k/M,Math.min(N,(k+1.06)/M))}" fill="none" stroke="${mix(C,21-k/M)}" stroke-width="${f(w(k/M))}"/>`;
  /* zelfde vlak, steeds een paar rondes verder */
  const A=[0,2,4,7,11].map(k=>{const x=k+1/12; return [...pt(rad(x),PI+PI/6),8.5*Math.pow(.95,k)];});
  h+=`<path d="M${A.map(p=>f(p[0])+' '+f(p[1])).join('L')}" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round" fill="none"/>`
   +A.map(p=>`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(p[2])}" fill="#fff" stroke="#0b0a12" stroke-width="3"/>`).join('');
  h+=TIERS.map(([nm,k,z])=>`<text x="0" y="${f(-rad(k+.25)+z*.35)}" text-anchor="middle" ${FONT} font-weight="700" font-size="${z}" fill="#fff" stroke="#0b0a12" stroke-width="6" paint-order="stroke">${nm}</text>`).join('');
  h+=`<circle r="20" fill="${C[0]}" opacity=".3"/><circle r="11" fill="${C[0]}"/>`;
  h+=rim('spH',R+20,t.names,25);
  /* een lichtje reist over de lijn naar binnen */
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    h+=`<circle r="8" fill="${C[0]}" stroke="#0b0a12" stroke-width="2"><animateMotion dur="90s" repeatCount="indefinite" path="${line(rad,0,N)}"/></circle>`;
  return h;
}
/* n = rank, s = vlak waar je staat */
function mine(lang,C,n,s,you){
  const t=T[lang]||T.nl, rad=x=>Math.max(14,250-62*x), c=C[n-1], nx=C[Math.max(0,n-2)], me=(s+.5)/6, nxt=(s+1.5)/6;
  const g=(a,b,col,w,o)=>`<path d="${line(rad,a,b)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round"/>`;
  let h=`<path d="${wedge(266,s)}" fill="${S[s].c}" opacity=".22"/>`;
  /* de lijn die verder naar binnen loopt, vervagend */
  h+=spokes(0,266);
  h+=g(1,2,nx,11,.3)+g(2,3,nx,9,.18)+g(3,3.7,nx,7,.1);
  h+=g(0,1,c,18,.28);
  h+=g(0,me,c,18,1)+g(me,nxt,'#fff',5,.95).replace('/>',' stroke-dasharray="1 13"/>');
  const [x,y]=pt(rad(me),PI+me*2*PI), [u,v]=pt(rad(nxt),PI+nxt*2*PI);
  h+=`<circle cx="${f(u)}" cy="${f(v)}" r="14" fill="#0b0a12" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/>`;
  h+=`<circle cx="${f(x)}" cy="${f(y)}" r="27" fill="#fff" opacity=".16"/><circle cx="${f(x)}" cy="${f(y)}" r="18" fill="${S[s].c}" stroke="#fff" stroke-width="5"/>`;
  const [p,q]=pt(rad(me)-50,PI+me*2*PI);
  h+=`<text x="${f(p)}" y="${f(q+10)}" text-anchor="middle" ${FONT} font-weight="700" font-size="32" fill="#fff" stroke="#0b0a12" stroke-width="8" paint-order="stroke">${you}</text>`;
  return h+rim('spM',278,t.names,30,s);
}
/* alles wat de uitslag over jouw plek vertelt */
function info(lang,n,s){
  const t=T[lang]||T.nl, l=layer(n), [theme,step,how]=t.th[s][l];
  return {name:t.names[s],next:t.names[(s+1)%6],wrap:s===5,theme,step,how,later:l<3?t.th[s][l+1][0]:'',c:S[s].c};
}
return {S,T,section,layer,home,mine,info};
})();
