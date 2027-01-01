/* De spiraal: één lange lijn die naar binnen buigt en elke ronde dezelfde zes vlakken doorkruist.
   Eén ronde = één plek (PL/P). Je kunt alleen vooruit over de lijn; elke ronde kom je op hetzelfde vlak dichter bij het midden uit.
   - home():  de hele lijn (startpagina)
   - mine():  de ronde van je eigen plek, met jouw plek en de volgende stap (uitslag)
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
/* De acht plekken op de lijn, van buiten naar binnen. Elke plek is één ronde. Geen plek is beter: ze hebben elk iets eigens.
   r = [van, tot] in de 22 emoties van D.R. Tekst: [naam, waar het om gaat, wat je hier wint (drie punten)] */
const PL=[{r:[20,22]},{r:[17,19]},{r:[14,16]},{r:[11,13]},{r:[8,10]},{r:[6,7]},{r:[4,5]},{r:[1,3]}];
const P={
nl:[
 ['Kust','waar golven komen en weer gaan',['Je merkt dat een zwaar gevoel ook weer zakt.','Je leert dat je hulp mag vragen.','Je ontdekt wat je echt belangrijk vindt.']],
 ['Rivier','waar je kracht gaat stromen',['Je hebt weer energie om iets te doen.','Je voelt waar je grens ligt.','Je durft op te komen voor jezelf.']],
 ['Bos','waar je zelf een pad kiest',['Je ziet waar je wél invloed op hebt.','Je hoofd wordt rustiger als je één ding tegelijk doet.','Je merkt dat kleine stappen echt tellen.']],
 ['Heide','waar de mist optrekt',['Je krijgt overzicht in wat eerst te veel was.','Je durft te kiezen zonder alles zeker te weten.','Je kunt een tegenvaller dragen en toch verder.']],
 ['Vlakte','waar ruimte is om opnieuw te kijken',['Je hebt tijd en aandacht over.','Je wordt weer nieuwsgierig.','Je voelt wat je eigenlijk wilt.']],
 ['Vallei','waar je op adem komt',['Je kunt rusten zonder onrust.','Je geniet weer van gewone dingen.','Je ziet een weg vooruit.']],
 ['Tuin','waar groeit wat je aandacht geeft',['Je vertrouwt erop dat je tegenslag aankunt.','Je ziet resultaat van wat je elke dag doet.','Je begint makkelijker aan iets nieuws.']],
 ['Bron','waar het vanzelf stroomt',['Je doet dingen omdat je ze wilt, niet omdat het moet.','Je voelt je verbonden met jezelf en anderen.','Je hebt genoeg om van te delen.']]
],
en:[
 ['Coast','where waves come and go',['You notice that a heavy feeling also eases again.','You learn that you may ask for help.','You discover what really matters to you.']],
 ['River','where your strength starts to flow',['You have energy to do something again.','You feel where your boundary is.','You dare to stand up for yourself.']],
 ['Forest','where you choose your own path',['You see what you do have influence over.','Your head gets calmer when you do one thing at a time.','You notice that small steps really count.']],
 ['Heath','where the mist lifts',['You get an overview of what used to be too much.','You dare to choose without being sure of everything.','You can carry a setback and still go on.']],
 ['Plain','where there is room to look again',['You have time and attention to spare.','You become curious again.','You feel what you actually want.']],
 ['Valley','where you catch your breath',['You can rest without feeling restless.','You enjoy ordinary things again.','You see a way forward.']],
 ['Garden','where what you tend to grows',['You trust that you can handle setbacks.','You see results from what you do every day.','You start new things more easily.']],
 ['Spring','where it flows by itself',['You do things because you want to, not because you have to.','You feel connected to yourself and others.','You have enough to share.']]
]};
/* Wat de stap van een vlak je oplevert, zelfde volgorde als T.th */
const GAIN={
nl:[
 ['Je lijf heeft iets meer energie, en daardoor wordt de volgende stap lichter.','De spanning zakt en je kunt weer helderder denken.','Gewone dingen gaan weer smaken, zonder dat er meer prikkels nodig zijn.','Je houdt energie over voor wat je graag doet.'],
 ['Het gevoel wordt iets wat je hebt, in plaats van iets wat je bent.','Je weet wat er echt speelt en hoeft er niet meer tegen te vechten.','Je kiest zelf wat je doet, in plaats van dat de afleiding voor je kiest.','Gevoelens trekken sneller voorbij en je blijft open.'],
 ['Het wordt stiller in je hoofd en je hoeft minder te vechten met jezelf.','Je criticus verliest zijn grip, omdat je snapt wat hij wil.','Je vertrouwt sneller op wat je kunt.','Je bent vrij om te proberen, ook als het misgaat.'],
 ['Je hoeft het niet meer alleen te dragen.','Mensen begrijpen je beter en ruzies worden korter.','Je merkt dat mensen blijven als ze je echt zien.','Je relaties worden dieper en rustiger.'],
 ['Je krijgt ademruimte en merkt dat de wereld blijft draaien.','Je slikt minder in en mensen weten waar ze met je aan toe zijn.','Je hebt tijd voor jezelf en bent daarna ook leuker voor anderen.','Je agenda past bij wat jij belangrijk vindt.'],
 ['Je hebt iets afgemaakt, en dat geeft vertrouwen voor morgen.','Je energie gaat naar iets wat je kunt veranderen.','Je weet beter waar je naartoe wilt.','Je voelt dat wat je doet ertoe doet.']
],
en:[
 ['Your body has a little more energy, which makes the next step lighter.','The tension drops and you can think more clearly.','Ordinary things taste good again, without needing more stimulation.','You have energy left for what you love doing.'],
 ['The feeling becomes something you have, instead of something you are.','You know what is really going on and no longer have to fight it.','You choose what you do, instead of distraction choosing for you.','Feelings pass more quickly and you stay open.'],
 ['It gets quieter in your head and you fight yourself less.','Your critic loses its grip, because you understand what it wants.','You trust your own abilities sooner.','You are free to try, even when it goes wrong.'],
 ['You no longer have to carry it alone.','People understand you better and arguments get shorter.','You notice that people stay when they really see you.','Your relationships become deeper and calmer.'],
 ['You get room to breathe and notice that the world keeps turning.','You swallow less and people know where they stand with you.','You have time for yourself and are nicer company afterwards.','Your schedule fits what matters to you.'],
 ['You have finished something, and that gives confidence for tomorrow.','Your energy goes to something you can change.','You know better where you want to go.','You feel that what you do matters.']
]};
const place=n=>PL.findIndex(p=>n>=p.r[0]&&n<=p.r[1]);
const places=lang=>P[lang]||P.nl;
const layer=n=>place(n)>>1; /* twee plekken per laag */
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
/* C = kleuren per rank (app.js). Acht rondes, één per plek: bewust weinig, het is een versimpelde weergave. */
function home(lang,C){
  const t=T[lang]||T.nl, R=300, N=8, rad=x=>R-(R-26)*x/N, w=x=>15-7*x/N, M=24;
  let h=`<defs><linearGradient id="spIn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C[21]}" stop-opacity="0"/><stop offset="1" stop-color="${C[21]}"/></linearGradient></defs>`;
  S.forEach((s,i)=>{h+=`<path d="${wedge(R+8,i)}" fill="${s.c}" opacity=".13"/>`;});
  h+=spokes(0,R+8);
  h+=`<path d="M-343 112C-333 66 -302 52 -300 0" fill="none" stroke="url(#spIn)" stroke-width="${f(w(0))}"/>`;
  for(let k=0;k<N*M;k++) h+=`<path d="${line(rad,k/M,Math.min(N,(k+1.06)/M))}" fill="none" stroke="${mix(C,21-21*k/(N*M))}" stroke-width="${f(w(k/M))}"/>`;
  /* zelfde vlak, elke ronde dichter bij het midden */
  const A=[0,1,2,3,4,5,6].map(k=>{const x=k+1/12; return [...pt(rad(x),PI+PI/6),8.5-.5*k];});
  h+=`<path d="M${A.map(p=>f(p[0])+' '+f(p[1])).join('L')}" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round" fill="none"/>`
   +A.map(p=>`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(p[2])}" fill="#fff" stroke="#0b0a12" stroke-width="3"/>`).join('');
  h+=places(lang).map(([nm],k)=>k>6?'':`<text x="0" y="${f(-rad(k+.25)+7)}" text-anchor="middle" ${FONT} font-weight="700" font-size="${24-k}" fill="#fff" stroke="#0b0a12" stroke-width="7" paint-order="stroke">${nm}</text>`).join('');
  h+=`<circle r="20" fill="${C[0]}" opacity=".3"/><circle r="11" fill="${C[0]}"/>`;
  h+=rim('spH',R+20,t.names,25);
  /* een lichtje reist over de lijn naar binnen */
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    h+=`<circle r="8" fill="${C[0]}" stroke="#0b0a12" stroke-width="2"><animateMotion dur="60s" repeatCount="indefinite" path="${line(rad,0,N)}"/></circle>`;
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
  const t=T[lang]||T.nl, l=layer(n), p=place(n), [theme,step,how]=t.th[s][l];
  return {name:t.names[s],next:t.names[(s+1)%6],wrap:s===5,theme,step,how,gain:(GAIN[lang]||GAIN.nl)[s][l],place:places(lang)[p],to:places(lang)[p+1],later:l<3?t.th[s][l+1][0]:'',c:S[s].c};
}
return {S,T,PL,places,place,section,layer,home,mine,info};
})();
