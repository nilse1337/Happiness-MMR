/* Blokkades op de uitslag: wat je nu kan vasthouden op je plek op de cirkel.
   Elke blokkade krijgt een score (0-100) uit je antwoorden; de volgorde hangt af van die score
   en van welke blokkades bij jouw rank het vaakst spelen (BLOK.rank).
   Antwoorden lopen van 0 (ongezond) tot 4 (gezond). a = alle antwoorden, q = index in L.xx.Q, s = index in L.xx.SQ. */
window.BLOK=(function(){
const inv=v=>v===undefined?null:100-v/4*100;
const pick=(m,v)=>v===undefined?null:m[v];
const avg=(...x)=>{x=x.filter(v=>v!==null&&v!==undefined);return x.length?Math.round(x.reduce((s,v)=>s+v,0)/x.length):0;};
/* id, emotiekaart-node, Hoe?-onderwerp, score(q,s,sh) met q(i)/s(i) = antwoord */
const LIST=[
 ['schaamte','schaamte','schaamte',(q,s,sh)=>sh.in],
 ['afwijzing','afwijzing','grenzen',(q,s,sh)=>sh.out],
 ['schuld','schuld','eigenaarschap',(q,s,sh)=>sh.guilt===undefined?0:sh.guilt],
 ['zelfkritiek','zelfkritiek','zelfcompassie',(q,s)=>avg(inv(q(2)),inv(s(1)))],
 ['projectie','oordeel','projectie',(q,s,sh)=>sh.proj],
 ['verdoving','verdoving','voelen',(q,s)=>avg(inv(q(4)),pick([100,75,20,20,0],q(11)))],
 ['piekeren','verstand','zorgen',(q,s)=>avg(pick([20,25,100,45,0],q(11)),pick([50,100,50,10,0],q(5)))],
 ['boosheid','boosheid','ontladen',(q,s)=>Math.round(.7*pick([85,100,50,15,0],q(7))+.3*inv(s(3)))],
 ['vergelijken','jaloezie','vergelijken',(q,s)=>pick([100,90,65,20,0],q(8))],
 ['machteloos','machteloos','gewoonte',(q,s)=>avg(pick([100,40,60,15,0],q(3)),pick([100,50,40,10,0],q(5)),inv(q(9)))],
 ['eenzaamheid','eenzaamheid','hulp',(q,s)=>inv(q(6))]
];
/* Per rank (1 = Challenger ... 22 = Wood III): de drie blokkades die daar het vaakst vasthouden,
   afgeleid uit de valkuilen per rank ("let hierop") en de emotiekaart. */
const RANK={
 1:['verdoving','vergelijken','projectie'],
 2:['zelfkritiek','schaamte','verdoving'],
 3:['verdoving','afwijzing','schuld'],
 4:['zelfkritiek','verdoving','projectie'],
 5:['verdoving','piekeren','afwijzing'],
 6:['machteloos','zelfkritiek','verdoving'],
 7:['boosheid','verdoving','afwijzing'],
 8:['verdoving','machteloos','eenzaamheid'],
 9:['machteloos','piekeren','projectie'],
 10:['boosheid','projectie','schuld'],
 11:['piekeren','schuld','afwijzing'],
 12:['machteloos','verdoving','projectie'],
 13:['afwijzing','zelfkritiek','piekeren'],
 14:['piekeren','verdoving','machteloos'],
 15:['projectie','boosheid','schaamte'],
 16:['machteloos','zelfkritiek','eenzaamheid'],
 17:['boosheid','projectie','schaamte'],
 18:['projectie','boosheid','machteloos'],
 19:['boosheid','projectie','verdoving'],
 20:['vergelijken','schaamte','projectie'],
 21:['schaamte','schuld','zelfkritiek'],
 22:['machteloos','eenzaamheid','verdoving']
};
const BONUS=[28,20,14];
/* Lijst met {id,node,how,score,inRank,prio}, gesorteerd: meest nuttig om aan te pakken bovenaan */
function rank(answers,nQ,sh,n){
  const q=i=>answers[i], s=i=>answers[nQ+i], top=RANK[n]||[];
  return LIST.map(([id,node,how,f])=>{
    const sc=Math.max(0,Math.min(100,Math.round(f(q,s,sh)||0))), r=top.indexOf(id);
    return {id,node,how,score:sc,inRank:r>=0,prio:sc+(r>=0?BONUS[r]:0)};
  }).sort((a,b)=>b.prio-a.prio);
}

const nl={
 ui:{h:'Wat je nu blokkeert',
  p:'Dit zijn patronen die je kunnen vasthouden op je plek. Bovenaan staat wat nu het meest helpt om aan te pakken, op basis van je antwoorden en je plek. Klik er een open voor uitleg en stappen.',
  more:'Toon de andere {n} blokkades',less:'Toon alleen de belangrijkste',
  lvl:['speelt weinig','speelt soms','speelt sterk'],rankTag:'vaak op jouw plek',
  you:'Bij jou',what:'Wat het is',steps:'Stap voor stap',how:'Oefeningen en boeken',map:'Bekijk op de emotiekaart'},
 schaamte:{n:'Schaamte',w:'Het gevoel dat er iets mis is met wie je bent. Dat is iets anders dan schuld (ik deed iets fout). Schaamte zegt: ik bén fout. Ze laat je wegkijken, verstoppen en klein maken.',
  lv:['Je bent overwegend mild voor jezelf. Je kunt fouten maken zonder dat het je waarde aantast.','Op slechte dagen voelt een fout als bewijs dat er iets mis met je is.','Er is veel schaamte: het gevoel dat er iets mis is met wie je bent. Dat is zwaar, en het is niet de waarheid over jou. Mildheid helpt, en vaak ook hulp van een professional.'],
  steps:['Merk de schaamte op aan je lijf: warm gezicht, wegkijken, een steek in je maag. Zeg zacht: "dit is schaamte."','Blijf even, in plaats van weg te kijken of jezelf af te leiden. Adem naar de plek waar je het voelt.','Leg een hand op je borst en kijk naar het deel van jezelf waar je je voor schaamt, zoals je naar een kind zou kijken dat zijn best deed.','Als het kan: vertel het aan één veilige persoon. Schaamte krimpt het snelst als iemand je accepteert terwijl je het laat zien.'],
  stuck:'Denk je: dit helpt toch niet, ik bén gewoon zo? Dat is precies wat schaamte zegt. Het doel is niet dat de schaamte weggaat, maar dat je er een minuut bij kunt blijven zonder weg te lopen.'},
 afwijzing:{n:'Angst voor oordeel en afwijzing',w:'Schaamte van buiten: bang zijn voor wat anderen van je vinden. Je past je aan, slikt je mening of behoefte in en laat delen van jezelf niet zien, zodat je erbij blijft horen.',
  lv:['Je voelt je redelijk vrij om jezelf te laten zien zoals je bent.','Het oordeel van anderen weegt soms zwaar. Je past je dan aan om erbij te horen.','De angst om afgewezen te worden stuurt veel van wat je doet. Je verbergt delen van jezelf om veilig te blijven.'],
  steps:['Merk het moment dat je iets inslikt: een mening, een nee, een behoefte. Noem het voor jezelf: "nu pas ik me aan."','Vraag: waar ben ik bang voor als ik het wel zeg? Voel die angst een minuut in je lijf.','Zeg deze week één klein ding dat je normaal inslikt, bij iemand die veilig voelt. Begin met "ik merk dat ik …".','Merk wat er daarna echt gebeurt. Meestal is het minder erg dan je angst voorspelde, en het contact wordt echter.'],
  stuck:'Denk je: dit helpt toch niet, ze vinden me dan echt raar? Misschien vindt iemand dat. Maar wie alleen van je aangepaste versie houdt, kent jou niet. Echt contact begint bij een klein beetje laten zien.'},
 schuld:{n:'Schuldgevoel',w:'Het gevoel dat je iets fout hebt gedaan of tekortschiet tegenover een ander. Gezonde schuld wijst je op iets om te herstellen. Vastgezette schuld blijft hangen, ook als het al goed is, of komt op zodra je iets voor jezelf kiest.',
  lv:['Schuld komt bij jou vooral als er echt iets te herstellen valt, en daarna laat je het los.','Soms blijft schuld hangen of houdt ze je tegen om voor jezelf te kiezen.','Schuld zit vaak vast: je blijft je schuldig voelen of kiest niet voor jezelf om een ander niet tekort te doen. Dat kost veel energie, en het helpt de ander meestal niet.'],
  steps:['Schrijf op waarover je je schuldig voelt, in één zin.','Vraag: heb ik echt iets fout gedaan, of voel ik me schuldig omdat ik iets voor mezelf wil?','Heb je iets fout gedaan: bedenk één kleine, concrete manier om het goed te maken, en doe die.','Wil je iets voor jezelf: vraag wat je zou voelen als de schuld er niet was, en laat dat gevoel een minuut in je lijf bestaan. Zeg: "ik mag kiezen, ook als een ander dat niet fijn vindt."'],
  stuck:'Denk je: dit helpt toch niet, ik blijf me schuldig voelen? Schuld wil dat je iets doet. Kies daarom bewust: herstel het, of laat het los. Blijven malen is geen van beide.'},
 zelfkritiek:{n:'Innerlijke criticus',w:'De stem in je hoofd die je steeds bijstuurt en afkeurt. Hij wil je beschermen tegen afwijzing of falen, maar maakt je onrustig, moe en klein. Vaak praat hij in plaats van een gevoel dat je liever niet voelt.',
  lv:['Je praat meestal vriendelijk tegen jezelf. Als de criticus opspeelt, kun je er afstand van nemen.','Je criticus is regelmatig actief, vooral als iets misgaat.','Je criticus staat bijna de hele dag aan en is hard. Dat is uitputtend, en wat hij zegt is geen feit over jou.'],
  steps:['Schrijf de zin op die je criticus het vaakst zegt, letterlijk.','Lees hem hardop voor alsof iemand hem tegen een vriend zegt. Merk wat dat met je doet.','Vraag de stem: waar ben je bang voor als ik niet naar je luister?','Vraag: wat zou ik voelen als ik mezelf hier niet om mocht veroordelen? Blijf een minuut bij dat gevoel.'],
  stuck:'Denk je: dit helpt toch niet, de stem heeft gewoon gelijk? Dan praat de criticus weer. Je hoeft niet te bewijzen dat hij ongelijk heeft. Alleen opmerken dat het een stem is, en niet jij, geeft al afstand.'},
 projectie:{n:'Projectie en schuld geven',w:'Wat je bij jezelf niet accepteert, zie en veroordeel je sterk bij anderen. Het ligt dan aan de ander. Dat beschermt je tegen schaamte of pijn, maar houdt je vast in conflicten en kost je invloed.',
  lv:['Bij spanning kijk je ook naar je eigen aandeel. Wat je bij anderen stoort, gebruik je als spiegel.','Soms zie je bij anderen sterk wat je bij jezelf lastig vindt. Dat is heel menselijk en een kans om jezelf beter te leren kennen.','Veel van wat je bij anderen stoort, kan iets over jezelf zeggen. Feedback voelt snel als een aanval en het ligt vaak aan de ander.'],
  steps:['Merk het oordeel op en schrijf het op: "hij is …", "zij moet …".','Vraag: wat voel ik in mijn lijf als ik dit denk? Waar zit het?','Maak de zin af: "als ik hier niet over zou oordelen, zou ik voelen dat …"','Vraag eerlijk: waar doe ik dit zelf ook, al is het in het klein?'],
  stuck:'Denk je: dit helpt toch niet, ik heb gewoon gelijk? Misschien. Het gaat er niet om wie gelijk heeft, maar om wat het oordeel jou kost. Kijk alleen of je één minuut nieuwsgierig kunt zijn.'},
 verdoving:{n:'Verdoven en wegduwen',w:'Iets anders gaan doen om een gevoel niet te voelen: scrollen, gamen, eten, druk zijn, of het snel positief praten. Het geeft even rust, maar het gevoel blijft wachten en komt later zwaarder terug.',
  lv:['Je laat gevoelens meestal toe en hoeft er weinig voor te vluchten.','Soms vlucht je in afleiding of duw je een gevoel weg.','Je vlucht vaak in afleiding of duwt gevoelens weg. Dat is ooit bescherming geweest; nu houdt het je op je plek vast.'],
  steps:['Merk het moment dat je naar je telefoon, eten of iets anders grijpt. Wacht tien seconden.','Vraag in die tien seconden: wat wil ik nu niet voelen?','Voel je niets? Begin bij iets wat je wel merkt: je voeten, je handen, je adem. Beweeg een beetje, schud je handen uit.','Vraag: als ik wél iets zou voelen, wat zou het zijn? Neem het eerste woord dat opkomt en blijf er een minuut bij.'],
  stuck:'Denk je: dit helpt toch niet, ik voel niks? Dat klopt misschien nu. Verdoving zakt niet in één keer. Tel het al als winst als je één keer tien seconden wacht voordat je wegvlucht.'},
 piekeren:{n:'Piekeren en malen',w:'Rondjes denken in plaats van voelen. Dezelfde zorgen of hetzelfde verhaal blijven terugkomen. Vaak zit er een gevoel onder dat je niet voelt, zoals angst of schaamte.',
  lv:['Je kunt over iets nadenken zonder erin te blijven hangen.','Soms blijven zorgen rondjes draaien in je hoofd.','Je hoofd maalt veel. Dat voelt als voorbereiding, maar het houdt je weg uit je lijf en kost je rust en slaap.'],
  steps:['Schrijf de gedachte op die steeds terugkomt. Op papier hoeft je hoofd hem niet vast te houden.','Sta op en loop een paar minuten, het liefst buiten.','Vraag niet "waarom", maar "wat voel ik?" en "waar voel ik het?" Blijf twee minuten bij die plek en adem erheen.','Kom pas daarna terug bij de gedachte, en vraag: kan ik hier nu iets aan doen? Zo ja, doe dat. Zo nee, laat hem op papier.'],
  stuck:'Denk je: dit helpt toch niet, ik moet het eerst snappen? Dat is precies het malen. Snappen komt vaak ná het voelen, niet ervoor.'},
 boosheid:{n:'Vastgezette boosheid',w:'Boosheid is levenskracht: ze wijst naar iets waar je om geeft, een grens die je nog niet trekt, of iets waar je bang voor bent. Je hoeft niet te kiezen tussen haar op iemand afreageren of haar inslikken. Er is een derde weg: haar voluit laten bewegen, zonder dat ze op iemand gericht is. Vast zit ze als je haar inslikt ("niks aan de hand"), als ze wegzakt in "ik ben er zo moe van", of als je haar op een ander loslaat om die te veranderen.',
  lv:['Je boosheid mag er zijn en beweegt: ze komt op, je voelt haar en er blijft helderheid over over wat jij wilt.','Soms slik je boosheid in, of richt je haar op iemand. Dan blijft ze smeulen en wordt ze irritatie of wrok.','Boosheid zit vast: je slikt haar in tot ze ontploft, of keert haar naar binnen (somber, moe, jezelf afkraken). De kracht en helderheid die erin zitten, kun je zo niet gebruiken.'],
  steps:['Merk de boosheid op in je lijf: hitte, een strakke kaak, gebalde handen. Zeg hardop: "ik ben boos!"','Laat haar ergens anders bewegen, niet op iemand: stampen, tegen een muur duwen, schreeuwen in de auto of in een kussen, een woedende brief schrijven die je verbrandt. Ga voluit, en laat een deel van je meekijken, als een acteur die een goede voorstelling geeft maar het verhaal ("het is allemaal zijn schuld") niet helemaal gelooft.','Ga door tot het verschuift naar helderheid en vastberadenheid over jezelf: "dit wil ik niet meer", in plaats van "hij moet veranderen". Zakt het weg in "ik ben er zo moe van"? Zoek dan de stevige kant: "ik heb iets te zeggen, en je gaat luisteren."','Pas daarna het gesprek. Zeg wat eronder zit en wat je wilt: "ik ben bang dat dit mislukt, en ik wil het niet alleen dragen", of "hier trek ik een grens." Zeg erbij dat je boosheid jouw taak is en niet de schuld van de ander.'],
  stuck:'Denk je: dit helpt toch niet, ik word er juist bozer van? Als boosheid lang heeft vastgezeten, komt ze in het begin vaker en harder. Dat is een achterstand die eruit moet. Op langere termijn word je juist minder vaak boos, en wat overblijft is rust en helderheid.'},
 vergelijken:{n:'Vergelijken en jaloezie',w:'Je meten aan anderen. Het kan je klein maken (ik ben minder) of hard (zij verdienen het niet). Onder jaloezie zit een verlangen dat je jezelf niet toestaat.',
  lv:['Je kunt anderen iets gunnen en ziet wat je zelf wilt.','Soms blijf je je lang vergelijken met anderen.','Vergelijken kost je veel: je voelt je minder waard of wordt bitter. Het verlangen eronder krijgt geen ruimte.'],
  steps:['Merk het moment dat je je vergelijkt. Noem het: "ik vergelijk."','Vraag: wat heeft die ander dat ik zelf wil? Schrijf het verlangen op.','Voel dat verlangen een minuut in je lijf, zonder het weg te praten.','Zet één kleine stap naar dat verlangen. Mute of unfollow wat je steeds triggert.'],
  stuck:'Denk je: dit helpt toch niet, zij hebben het gewoon beter? Misschien nu. Jaloezie wijst niet naar wat zij hebben, maar naar wat jij wilt.'},
 machteloos:{n:'Machteloosheid en hopeloosheid',w:'Het gevoel dat er niets te veranderen valt. Je geeft op voordat je begint en het lijkt alsof niets wat je doet ertoe doet. Het maakt je lusteloos en klein.',
  lv:['Je ziet meestal wat je wél kunt doen, ook als iets tegenzit.','Soms voelt het alsof je weinig invloed hebt.','Je voelt je vaak machteloos. Dat is zwaar en het is een gevoel, geen feit. Kleine stappen en mensen die met je meedenken helpen meer dan grote plannen. Duurt het lang, zoek dan hulp.'],
  steps:['Laat het gevoel eerst toe: "ik voel me machteloos." Voel waar het zit, vaak schouders of keel.','Maak een doel belachelijk klein: één glas water, één mail, vijf minuten naar buiten.','Schrijf elke avond één ding op dat je wél deed, hoe klein ook.','Vertel iemand hoe het gaat. Hoop komt vaak eerder terug via een ander dan via je eigen hoofd.'],
  stuck:'Denk je: dit helpt toch niet, niets helpt? Dat is precies wat machteloosheid zegt. Je hoeft er niet in te geloven. Doe één klein ding terwijl die gedachte er is.'},
 eenzaamheid:{n:'Eenzaamheid en niet gezien worden',w:'Het gevoel er alleen voor te staan, ook als er mensen om je heen zijn. Eenzaamheid wil je weer naar anderen laten reiken. Wie geleerd heeft alles alleen te doen, voelt haar vaak het sterkst.',
  lv:['Je voelt je meestal gezien en kunt jezelf zijn bij anderen.','Soms voel je je niet echt gezien of begrepen.','Je voelt je vaak niet gezien, ook als er mensen zijn. Dat maakt alles zwaarder, en het is een signaal om contact te zoeken, niet een bewijs dat je er niet bij hoort.'],
  steps:['Erken het: "ik voel me eenzaam." Dat is geen zwakte, het is een behoefte.','Kies één persoon die een beetje veilig voelt en stuur een klein bericht.','Laat in dat contact één echt ding zien: hoe het echt gaat, of wat je nodig hebt.','Zoek een plek waar je vaker dezelfde mensen ziet: een club, les of groep.'],
  stuck:'Denk je: dit helpt toch niet, niemand snapt me? Misschien snapt niet iedereen je. Begin bij één persoon en één echt zinnetje. Gezien worden begint bij iets laten zien.'}
};

const en={
 ui:{h:'What is blocking you now',
  p:'These are patterns that can hold you in place. At the top is what helps most to work on now, based on your answers and your place. Open one for an explanation and steps.',
  more:'Show the other {n} blocks',less:'Show only the most important',
  lvl:['plays little','plays sometimes','plays strongly'],rankTag:'common at your place',
  you:'For you',what:'What it is',steps:'Step by step',how:'Exercises and books',map:'View on the emotion map'},
 schaamte:{n:'Shame',w:'The feeling that something is wrong with who you are. That is different from guilt (I did something wrong). Shame says: I am wrong. It makes you look away, hide and make yourself small.',
  lv:['You are mostly kind to yourself. You can make mistakes without it touching your worth.','On bad days a mistake feels like proof that something is wrong with you.','There is a lot of shame: the feeling that something is wrong with who you are. That is heavy, and it is not the truth about you. Kindness helps, and often so does help from a professional.'],
  steps:['Notice the shame in your body: hot face, looking away, a pang in your stomach. Say softly: "this is shame."','Stay for a moment instead of looking away or distracting yourself. Breathe towards where you feel it.','Put a hand on your chest and look at the part of you that you are ashamed of, the way you would look at a child who tried their best.','If you can, tell one safe person. Shame shrinks fastest when someone accepts you while you show it.'],
  stuck:'Thinking "this won\'t help, I just am like this"? That is exactly what shame says. The goal is not to make the shame go away, but to stay with it for a minute without running.'},
 afwijzing:{n:'Fear of judgment and rejection',w:'Shame from outside: being afraid of what others think of you. You adapt, swallow your opinion or need and hide parts of yourself so you keep belonging.',
  lv:['You feel fairly free to show yourself as you are.','Other people\'s judgment sometimes weighs heavily. You then adapt to fit in.','The fear of rejection steers much of what you do. You hide parts of yourself to stay safe.'],
  steps:['Notice the moment you swallow something: an opinion, a no, a need. Name it to yourself: "now I am adapting."','Ask: what am I afraid of if I do say it? Feel that fear in your body for a minute.','This week, say one small thing you would normally swallow, to someone who feels safe. Start with "I notice that I …".','Notice what actually happens. Usually it is less bad than your fear predicted, and the contact becomes more real.'],
  stuck:'Thinking "this won\'t help, they will really think I\'m weird"? Maybe someone will. But whoever only loves your adapted version doesn\'t know you. Real contact starts with showing a little.'},
 schuld:{n:'Guilt',w:'The feeling that you did something wrong or fall short towards someone else. Healthy guilt points to something to repair. Stuck guilt lingers even when things are fine, or shows up as soon as you choose something for yourself.',
  lv:['Guilt mostly comes up when there really is something to repair, and then you let it go.','Sometimes guilt lingers or stops you from choosing for yourself.','Guilt is often stuck: you keep feeling guilty or don\'t choose for yourself so as not to shortchange someone else. That costs a lot of energy, and it usually doesn\'t help the other person.'],
  steps:['Write down what you feel guilty about, in one sentence.','Ask: did I actually do something wrong, or do I feel guilty because I want something for myself?','If you did something wrong: think of one small, concrete way to make it right, and do it.','If you want something for yourself: ask what you would feel without the guilt, and let that feeling exist in your body for a minute. Say: "I am allowed to choose, even if someone else doesn\'t like it."'],
  stuck:'Thinking "this won\'t help, I keep feeling guilty"? Guilt wants you to act. So choose deliberately: repair it, or let it go. Going round in circles is neither.'},
 zelfkritiek:{n:'Inner critic',w:'The voice in your head that keeps correcting and disapproving of you. It wants to protect you from rejection or failure, but makes you restless, tired and small. Often it talks in place of a feeling you would rather not feel.',
  lv:['You usually speak kindly to yourself. When the critic acts up, you can step back from it.','Your critic is regularly active, especially when something goes wrong.','Your critic is on almost all day and it is harsh. That is exhausting, and what it says is not a fact about you.'],
  steps:['Write down, word for word, the sentence your critic says most often.','Read it out loud as if someone said it to a friend. Notice what that does to you.','Ask the voice: what are you afraid of if I don\'t listen to you?','Ask: what would I feel if I weren\'t allowed to judge myself for this? Stay with that feeling for a minute.'],
  stuck:'Thinking "this won\'t help, the voice is simply right"? That is the critic talking again. You don\'t have to prove it wrong. Just noticing that it is a voice, and not you, already gives distance.'},
 projectie:{n:'Projection and blame',w:'What you don\'t accept in yourself, you strongly notice and judge in others. Then it is the other person\'s fault. That protects you from shame or pain, but keeps you stuck in conflicts and costs you influence.',
  lv:['When there is tension you also look at your own part. What bothers you in others, you use as a mirror.','Sometimes you strongly see in others what you find hard in yourself. That is very human and a chance to get to know yourself better.','Much of what bothers you in others may say something about you. Feedback quickly feels like an attack and it is often the other person\'s fault.'],
  steps:['Notice the judgment and write it down: "he is …", "she should …".','Ask: what do I feel in my body when I think this? Where is it?','Finish the sentence: "if I didn\'t judge this, I would feel that …"','Ask honestly: where do I do this myself, even in a small way?'],
  stuck:'Thinking "this won\'t help, I\'m simply right"? Maybe. It\'s not about who is right, but about what the judgment costs you. Just see whether you can be curious for one minute.'},
 verdoving:{n:'Numbing and pushing away',w:'Doing something else so you don\'t have to feel: scrolling, gaming, eating, staying busy, or quickly talking it positive. It gives a moment of calm, but the feeling keeps waiting and comes back heavier later.',
  lv:['You usually let feelings in and rarely need to run from them.','Sometimes you escape into distraction or push a feeling away.','You often escape into distraction or push feelings away. That was once a protection; now it holds you in place.'],
  steps:['Notice the moment you reach for your phone, food or something else. Wait ten seconds.','In those ten seconds, ask: what don\'t I want to feel right now?','Feel nothing? Start with something you do notice: your feet, your hands, your breath. Move a little, shake out your hands.','Ask: if I did feel something, what would it be? Take the first word that comes and stay with it for a minute.'],
  stuck:'Thinking "this won\'t help, I feel nothing"? That may be true right now. Numbness doesn\'t lift all at once. Count it as a win if you wait ten seconds once before escaping.'},
 piekeren:{n:'Worrying and overthinking',w:'Thinking in circles instead of feeling. The same worries or the same story keep coming back. Often there is a feeling underneath that you don\'t feel, like fear or shame.',
  lv:['You can think about something without getting stuck in it.','Sometimes worries keep going round in your head.','Your head churns a lot. It feels like preparation, but it keeps you out of your body and costs you rest and sleep.'],
  steps:['Write down the thought that keeps coming back. On paper, your head doesn\'t have to hold it.','Stand up and walk for a few minutes, preferably outside.','Don\'t ask "why", ask "what do I feel?" and "where do I feel it?" Stay with that spot for two minutes and breathe towards it.','Only then return to the thought, and ask: can I do something about this now? If so, do it. If not, leave it on paper.'],
  stuck:'Thinking "this won\'t help, I need to understand it first"? That is the overthinking. Understanding often comes after feeling, not before.'},
 boosheid:{n:'Stuck anger',w:'Anger is life force: it points to something you care about, a boundary you aren\'t drawing yet, or something you are afraid of. You don\'t have to choose between taking it out on someone and swallowing it. There is a third way: let it move fully, without aiming it at anyone. It gets stuck when you swallow it ("nothing\'s wrong"), when it sinks into "I\'m so tired of this", or when you unload it on someone to make them change.',
  lv:['Your anger is allowed and it moves: it comes up, you feel it, and what remains is clarity about what you want.','Sometimes you swallow anger, or aim it at someone. Then it smoulders and turns into irritation or resentment.','Anger is stuck: you swallow it until it explodes, or turn it inward (gloomy, tired, putting yourself down). That way you can\'t use the strength and clarity in it.'],
  steps:['Notice the anger in your body: heat, a tight jaw, clenched hands. Say out loud: "I am angry!"','Let it move somewhere else, not at someone: stomp, push against a wall, scream in the car or into a pillow, write a furious letter and burn it. Go all in, and let part of you watch, like an actor giving a good performance who doesn\'t fully believe the story ("it\'s all his fault").','Keep going until it shifts into clarity and determination about yourself: "I don\'t want this anymore", instead of "he has to change". Does it sink into "I\'m so tired of this"? Then find the firm side: "I have something to say, and you\'re going to listen."','Only then have the conversation. Say what is underneath and what you want: "I\'m afraid this will fail, and I don\'t want to carry it alone", or "this is where I draw a line." Add that your anger is your job, not the other person\'s fault.'],
  stuck:'Thinking "this won\'t help, it only makes me angrier"? When anger has been stuck for a long time, it comes more often and harder at first. That is a backlog coming out. In the long run you get angry less often, and what remains is calm and clarity.'},
 vergelijken:{n:'Comparing and jealousy',w:'Measuring yourself against others. It can make you small (I am less) or hard (they don\'t deserve it). Underneath jealousy is a desire you don\'t allow yourself.',
  lv:['You can be happy for others and see what you want yourself.','Sometimes you keep comparing yourself to others for a long time.','Comparing costs you a lot: you feel less worthy or become bitter. The desire underneath gets no room.'],
  steps:['Notice the moment you compare. Name it: "I am comparing."','Ask: what does that person have that I want? Write down the desire.','Feel that desire in your body for a minute, without talking it away.','Take one small step towards that desire. Mute or unfollow what keeps triggering you.'],
  stuck:'Thinking "this won\'t help, they simply have it better"? Maybe right now. Jealousy doesn\'t point to what they have, but to what you want.'},
 machteloos:{n:'Powerlessness and hopelessness',w:'The feeling that nothing can change. You give up before you start and it seems nothing you do matters. It makes you listless and small.',
  lv:['You usually see what you can do, even when things go wrong.','Sometimes it feels like you have little influence.','You often feel powerless. That is heavy and it is a feeling, not a fact. Small steps and people who think along with you help more than big plans. If it lasts long, seek help.'],
  steps:['Let the feeling in first: "I feel powerless." Feel where it sits, often shoulders or throat.','Make a goal ridiculously small: one glass of water, one email, five minutes outside.','Every evening, write down one thing you did do, however small.','Tell someone how you are doing. Hope often returns sooner through someone else than through your own head.'],
  stuck:'Thinking "this won\'t help, nothing helps"? That is exactly what powerlessness says. You don\'t have to believe it. Do one small thing while that thought is there.'},
 eenzaamheid:{n:'Loneliness and not being seen',w:'The feeling of being on your own, even when there are people around you. Loneliness wants you to reach out to others again. Whoever learned to do everything alone often feels it most.',
  lv:['You usually feel seen and can be yourself with others.','Sometimes you don\'t feel really seen or understood.','You often don\'t feel seen, even when people are around. That makes everything heavier, and it is a signal to seek contact, not proof that you don\'t belong.'],
  steps:['Acknowledge it: "I feel lonely." That is not weakness, it is a need.','Choose one person who feels a little safe and send a small message.','In that contact, show one real thing: how you are really doing, or what you need.','Find a place where you see the same people more often: a club, class or group.'],
  stuck:'Thinking "this won\'t help, nobody gets me"? Maybe not everyone does. Start with one person and one real sentence. Being seen starts with showing something.'}
};
return {rank,RANK,nl,en};
})();
