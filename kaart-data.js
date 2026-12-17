/* Emotiekaart + Lichaamskaart: gedeelde data (NL + EN).
   Alle teksten zijn in eigen woorden samengevat uit openbare bronnen van Joe Hudson (Art of Accomplishment)
   en Dr. K (HealthyGamerGG). Er staan geen letterlijke transcripten in. Elke verbinding verwijst naar haar bron(nen).
   De chakra-lens is een leeshulp van deze site, geen uitspraak van Joe Hudson of Dr. K. */
window.KAART=(function(){

/* ---------- bronnen ---------- */
const AOA='https://www.artofaccomplishment.com/podcast/';
const src={
 shame:{who:'joe',t:'The Anatomy of Shame (Emotion Series #8)',u:AOA+'the-anatomy-of-shame-emotion-series-8-2'},
 anger1:{who:'joe',t:'The Wisdom of Anger, deel I (Emotion Series #3)',en:'The Wisdom of Anger, Part I (Emotion Series #3)',u:AOA+'the-wisdom-of-anger-part-i-emotion-series-3-3'},
 anger2:{who:'joe',t:'The Wisdom of Anger, deel II (Emotion Series #4)',en:'The Wisdom of Anger, Part II (Emotion Series #4)',u:AOA+'the-wisdom-of-anger-part-ii-emotion-series-4-3'},
 fear:{who:'joe',t:'Fear: A Path to Authenticity (Emotion Series #5)',u:'https://artofaccomplishment.com/podcast/fear-a-path-to-authenticity-emotion-series-5-3'},
 anxiety:{who:'joe',t:'Anxiety: A Signpost to Unmet Needs (Emotion Series #6)',u:AOA+'anxiety-a-signpost-to-unmet-needs-emotion-series-6-3'},
 overwhelm:{who:'joe',t:'What Can I Do About Overwhelm? (Emotion Series #10)',u:AOA+'what-can-i-do-about-overwhelm-emotion-series-10'},
 stages:{who:'joe',t:'Stages of Emotional Development (Emotion Series #1)',u:AOA+'stages-of-emotional-development-emotion-series-1-3'},
 feel:{who:'joe',t:'Feel over Figure (Master Class Series #5)',u:AOA+'feel-over-figure-master-class-series-5-3'},
 fluid:{who:'joe',t:'Emotional Fluidity',u:AOA+'emotional-fluidity'},
 oblig:{who:'joe',t:'Love and Obligation',u:AOA+'love-and-obligation'},
 critic:{who:'joe',t:'Who Is the Voice in Your Head?',u:'https://artofaccomplishment.com/podcast/who-is-the-voice-in-your-head-3'},
 sabot:{who:'joe',t:'The Hidden Mechanics of Self-Sabotage',u:AOA+'the-hidden-mechanics-of-self-sabotage'},
 lessons:{who:'joe',t:'50 lessons on how to be more emotionally intelligent (blog)',u:'https://blog.artofaccomplishment.com/p/50-lessons-on-how-to-be-more-emotionally'},
 helpless:{who:'joe',t:'The one emotion every high-performer avoids (blog)',u:'https://blog.artofaccomplishment.com/p/the-one-emotion-every-high-performer'},
 grat:{who:'joe',t:'How Does Gratitude Create Better Teams? (blog)',u:'https://blog.artofaccomplishment.com/p/how-does-gratitude-create-better-91e'},
 mw:{who:'joe',t:'Modern Wisdom #1045 met Joe Hudson (transcript via SingjuPost)',en:'Modern Wisdom #1045 with Joe Hudson (transcript via SingjuPost)',u:'https://singjupost.com/modern-wisdom-w-joe-hudson-on-living-with-an-open-heart-transcript/'},
 seen:{who:'aoa',t:'The Desire To Be Seen (Brett Kistler & Tara Howley, Art of Accomplishment)',u:AOA+'the-desire-to-be-seen'},
 kunsup:{who:'drk',t:'How to Unsuppress Emotions (Healthy Gamer Webinar #6)',u:'https://youtu.be/70669ZJdmWg',tr:'https://rosetta.to/u/healthygamergg/how-to-unsuppress-emotions-healthy-gamer-webinar-6'},
 kshame:{who:'drk',t:'Why Shame is the Raid Boss of Emotions',u:'https://www.youtube.com/watch?v=wSDTYTIJVrs',tr:'https://rosetta.to/u/healthygamergg/why-shame-is-the-raid-boss-of-emotions'}
};

/* ---------- chakra's (leeslens) ---------- */
const chakras=[
 {k:'crown',c:'#c9a7ff',nl:['Kruin','Sahasrara','Eenheid, overgave, betekenis.','Wat verandert er als ik dit niet persoonlijk maak, maar zie als iets wat door mij heen beweegt?'],en:['Crown','Sahasrara','Unity, surrender, meaning.','What changes if I stop making this personal and see it as something moving through me?']},
 {k:'eye',c:'#7b86ec',nl:['Derde oog','Ajna','Waarnemen, inzicht, het verhaal en de identiteit erachter doorzien. Dit is de ingang van Dr. K.','Welk verhaal of welke identiteit houdt dit gevoel in stand, en kan ik daar met wat afstand naar kijken?'],en:['Third eye','Ajna','Observing, insight, seeing through the story and identity behind it. This is Dr. K\'s entry point.','Which story or identity keeps this feeling going, and can I look at it from a little distance?']},
 {k:'throat',c:'#47aeda',nl:['Keel','Vishuddha','Uiten, eerlijk zijn, gezien worden.','Wat wil hier gezegd worden, en tegen wie?'],en:['Throat','Vishuddha','Expression, honesty, being seen.','What wants to be said here, and to whom?']},
 {k:'heart',c:'#3fbf8a',nl:['Hart','Anahata','Liefde, verbinding, compassie. Dit is de ingang van Joe Hudson.','Kan ik dit gevoel met liefde ontmoeten in plaats van het te willen repareren?'],en:['Heart','Anahata','Love, connection, compassion. This is Joe Hudson\'s entry point.','Can I meet this feeling with love instead of trying to fix it?']},
 {k:'solar',c:'#f2d25c',nl:['Zonnevlecht','Manipura','Wil, kracht, grenzen en eigenwaarde.','Waar geef ik hier mijn kracht weg, of duw ik juist te hard?'],en:['Solar plexus','Manipura','Will, power, boundaries and self-worth.','Where am I giving my power away here, or pushing too hard?']},
 {k:'sacral',c:'#f79232',nl:['Heiligbeen','Svadhisthana','Verlangen, genot en de stroom van gevoel.','Wat wil ik eigenlijk, en sta ik mezelf toe dat te voelen?'],en:['Sacral','Svadhisthana','Desire, pleasure and the flow of feeling.','What do I actually want, and do I let myself feel it?']},
 {k:'root',c:'#ec4472',nl:['Wortel','Muladhara','Veiligheid, overleven en erbij horen.','Gaat dit eigenlijk over veilig zijn of erbij horen?'],en:['Root','Muladhara','Safety, survival and belonging.','Is this really about being safe or belonging?']}
];

/* ---------- emoties en toestanden ----------
   [id, NL, EN, familie, NL-uitleg, EN-uitleg] */
const F={shame:'#b07ce8',anger:'#f2655f',fear:'#5f9cf0',sad:'#45c2d2',light:'#f2d25c',state:'#c9c3da'};
const nodes=[
 ['schaamte','Schaamte','Shame','shame','Volgens Joe de afwezigheid van liefde; schaamte zet andere emoties stil.','To Joe, the absence of love; shame makes other emotions stagnate.'],
 ['schuld','Schuldgevoel','Guilt','shame','Een stilstaande emotie die vaak wordt ingezet om iemand iets te laten doen.','A stagnant emotion often used to make someone do something.'],
 ['moeten','Moeten (verplichting)','Obligation ("have to")','shame','Het gevoel dat je iets moet, in plaats van dat je het wilt.','The feeling that you have to, instead of want to.'],
 ['gene','Gêne','Embarrassment','shame','Volgens Dr. K een lichtere vorm van schaamte.','To Dr. K, a lighter form of shame.'],
 ['zelfkritiek','Zelfkritiek','Self-criticism','shame','De innerlijke stem die je bijstuurt, vaak uit bescherming.','The inner voice that corrects you, often out of protection.'],
 ['oordeel','Oordeel','Judgment','shame','Volgens Joe vaak een manier om een emotie niet te hoeven voelen.','To Joe, often a way to avoid feeling an emotion.'],
 ['superioriteit','Superioriteit','Superiority','shame','Je beter voelen dan anderen; een teken van weggedrukt gevoel.','Feeling better than others; a sign of suppressed feeling.'],
 ['identiteit','Identiteit (ego)','Identity (ego)','shame','Wie je denkt te zijn. Dr. K noemt dit ahamkara.','Who you think you are. Dr. K calls it ahamkara.'],
 ['woede','Woede','Anger','anger','Laat zien dat je ergens om geeft of dat een grens wordt overschreden.','Shows you care about something or that a boundary is crossed.'],
 ['frustratie','Frustratie','Frustration','anger','Volgens Dr. K een lichtere vorm van woede.','To Dr. K, a lighter form of anger.'],
 ['passief','Passieve agressie','Passive aggression','anger','Woede die zijwaarts naar buiten komt.','Anger that leaks out sideways.'],
 ['afgunst','Afgunst','Envy','anger','Een wegwijzer naar wat je jezelf niet toestaat te willen.','A pointer to what you won\'t let yourself want.'],
 ['angst','Angst','Fear','fear','Een trillende, schreeuwende energie; ook een weg naar vrijheid.','A shaky, screaming energy; also a path to freedom.'],
 ['onrust','Onrust (anxiety)','Anxiety','fear','Een teken van een behoefte die niet vervuld wordt.','A sign of a need that is not being met.'],
 ['overweldiging','Overweldiging','Overwhelm','fear','Een vorm van angst: te veel gevoel tegelijk.','A form of fear: too much feeling at once.'],
 ['machteloos','Machteloosheid','Helplessness','fear','Misschien de diepste vorm van angst, en bevrijdend om te voelen.','Perhaps the deepest form of fear, and freeing to feel.'],
 ['stress','Stress','Stress','fear','Volgens Dr. K een paraplu waaronder andere emoties schuilen.','To Dr. K, an umbrella that hides other emotions.'],
 ['afwijzing','Afwijzing','Rejection','fear','De angst om buitengesloten of verlaten te worden.','The fear of being shut out or left.'],
 ['controle','Controle','Control','fear','Proberen veilig te voelen door alles in de hand te houden.','Trying to feel safe by keeping everything in hand.'],
 ['vastzitten','Vastzitten','Feeling trapped','fear','Het gevoel dat je geen kant op kunt.','The feeling that there is no way out.'],
 ['verdriet','Verdriet','Sadness','sad','Als je het niet wegduwt, kan het overgaan in diepe vreugde.','When not resisted, it can turn into deep joy.'],
 ['rouw','Rouw','Grief','sad','Een mengsel van woede, verdriet en angst rond verlies.','A blend of anger, sadness and fear around loss.'],
 ['somberheid','Somberheid','Depression','sad','Vaak weggedrukte woede of verdriet; langdurige dreiging van binnenuit.','Often suppressed anger or sadness; a prolonged threat from within.'],
 ['eenzaamheid','Eenzaamheid','Loneliness','sad','Het gevoel er alleen voor te staan.','The feeling of being alone in it.'],
 ['verlatenheid','Verlatenheid','Abandonment','sad','Het gemis van liefde die er niet was.','The missing of love that wasn\'t there.'],
 ['hopeloos','Hopeloosheid','Hopelessness','sad','Het gevoel dat er niets te veranderen valt.','The feeling that nothing can change.'],
 ['verdoving','Verdoving','Numbness','state','Niet meer voelen; het lichaam lijkt weg te vallen.','Not feeling anymore; the body seems to fade away.'],
 ['verstand','Malen (verstand)','Overthinking (intellect)','state','Rondjes denken in plaats van voelen.','Thinking in circles instead of feeling.'],
 ['liefde','Liefde','Love','light','Een open, ruim gevoel. Joe ziet het als het medicijn voor schaamte.','An open, expansive feeling. Joe sees it as the medicine for shame.'],
 ['vreugde','Vreugde','Joy','light','Komt vanzelf als de zwaardere emoties mogen bewegen.','Arrives by itself once heavier emotions are allowed to move.'],
 ['opwinding','Opwinding','Excitement','light','Angst die niet wordt tegengehouden.','Fear that isn\'t held back.'],
 ['helderheid','Helderheid','Clarity','light','Waar woede uitkomt als ze vrij mag bewegen: weten wat je wilt.','Where anger ends up when free to move: knowing what you want.'],
 ['kracht','Kracht','Empowerment','light','Je eigen kracht weer voelen.','Feeling your own strength again.'],
 ['compassie','Compassie','Compassion','light','Mededogen dat vanzelf komt als gevoel stroomt.','Kindness that arrives by itself when feeling flows.'],
 ['vrijheid','Vrijheid','Freedom','light','Ruimte die ontstaat als je niets meer wegduwt.','Space that opens when you stop pushing things away.'],
 ['verwondering','Verwondering','Wonder','light','Nieuwsgierig kijken zonder het antwoord al te weten.','Curious looking without already knowing the answer.'],
 ['dankbaarheid','Dankbaarheid','Gratitude','light','Waarderen wat er is, ook als je bang bent dat het misgaat.','Appreciating what is, even when you fear it will go wrong.'],
 ['genot','Genot','Pleasure','light','Volledig kunnen genieten, van eten tot intimiteit.','Being able to fully enjoy, from food to intimacy.'],
 ['verlangen','Verlangen (willen)','Desire (wanting)','light','Het eerlijke gevoel van iets willen.','The honest feeling of wanting something.'],
 ['zorg','Zorg (erom geven)','Care','light','Iets belangrijk vinden; wat onder veel woede ligt.','Finding something important; what lies under much anger.'],
 ['gezien','Gezien willen worden','Wanting to be seen','state','Het verlangen erkend en gewaardeerd te worden.','The longing to be recognised and valued.'],
 ['grenzen','Grenzen','Boundaries','state','Waar jij ophoudt en de ander begint.','Where you end and the other begins.'],
 ['behoefte','Onvervulde behoefte','Unmet need','state','Iets wat je nodig hebt en niet krijgt.','Something you need and are not getting.'],
 ['veiligheid','Veiligheid','Safety','state','Je veilig voelen in jezelf.','Feeling safe inside yourself.']
];

/* ---------- verbindingen ----------
   E(a, b, bronnen, lenzen ('h' = hart/Joe, 'e' = derde oog/Dr. K), chakra's, lichaamsdeel, NL[titel, uitleg, probeer], EN[...]) */
const edges=[];
const E=(a,b,s,l,c,p,nl,en)=>edges.push({a,b,s,l,c,p,nl,en});

E('schaamte','liefde',['shame'],'h',['heart'],'hart',
 ['Schaamte smelt met liefde','Joe noemt schaamte de afwezigheid van liefde. Tegelijk is het een teken van je goedheid: je schaamt je alleen over iets omdat je om anderen geeft. Schaamte verdwijnt niet door analyseren, maar door liefde te brengen waar eerst verlating was.','Kies iets kleins waar je je voor schaamt. Leg een hand op je borst en kijk ernaar zoals je naar een kind zou kijken dat zijn best deed.'],
 ['Shame melts with love','Joe calls shame the absence of love. At the same time it is a sign of your goodness: you only feel ashamed because you care about others. Shame does not go away through analysis, but by bringing love where there used to be abandonment.','Pick something small you feel ashamed of. Put a hand on your chest and look at it the way you would look at a child who tried their best.']);
E('schaamte','moeten',['oblig','shame'],'h',['solar'],'borst',
 ['Moeten en schaamte zijn familie','Volgens Joe liggen verplichting en schaamte heel dicht bij elkaar. Schaamte is hoe je omgeving je leert wat je hoort te doen en te zijn. Merk je dat je iets "moet", dan zit er vaak een oude schaamte onder: als ik het niet doe, ben ik niet goed.','Zeg een "ik moet" hardop en vervang het daarna door "ik wil" of "ik kies". Voel wat er in je borst gebeurt.'],
 ['"Have to" and shame are family','Joe says obligation and shame are very closely related. Shame is how your surroundings teach you what you should do and be. When you notice you "have to" do something, there is often an old shame beneath it: if I don\'t, I\'m not good.','Say one "I have to" out loud, then replace it with "I want to" or "I choose to". Notice what happens in your chest.']);
E('schuld','moeten',['oblig'],'h',['solar'],null,
 ['Schuld zet aan tot doen','Joe maakt een helder onderscheid: schuldgevoel wordt gebruikt om iemand iets te laten doen, schaamte om iemand iets te laten zijn. Allebei maken ze van liefde een verplichting.','Wanneer heb je laatst iets gedaan uit schuldgevoel? Wat had je gedaan als je het uit liefde had mogen kiezen?'],
 ['Guilt pushes you to act','Joe makes a clear distinction: guilt is used to make someone do something, shame to make someone be something. Both turn love into obligation.','When did you last do something out of guilt? What would you have done if you could have chosen it from love?']);
E('schuld','schaamte',['oblig'],'h',['solar'],'maag',
 ['Twee stilstaande emoties','Joe noemt schuld en schaamte stilstaande emoties: ze bewegen niet vanzelf door je heen zoals woede of verdriet, maar laten je gevoel vastlopen. Daardoor blijven ze hangen.','Vraag jezelf: welke emotie zou hier stromen als de schuld of schaamte even opzij stapt? Woede? Verdriet?'],
 ['Two stagnant emotions','Joe calls guilt and shame stagnant emotions: they do not move through you by themselves like anger or sadness do, but make your feeling get stuck. That is why they linger.','Ask yourself: which emotion would flow here if the guilt or shame stepped aside for a moment? Anger? Sadness?']);
E('moeten','liefde',['oblig'],'h',['heart'],'borst',
 ['Verplichting knijpt liefde af','Joe zegt dat je niet tegelijk verplichting en liefde voor iemand kunt voelen. Wie zich verantwoordelijk gaat voelen voor het geluk van een ander, merkt vaak dat de liefde verdwijnt. Wat je krijgt is liefde voor je prestatie, niet voor wie je bent.','Denk aan een relatie waarin je veel "moet". Wat zou je vandaag doen als je alleen uit liefde handelde?'],
 ['Obligation squeezes love','Joe says you cannot feel obligation and love for someone at the same time. When you start feeling responsible for another person\'s happiness, the love often disappears. What you get is love for your performance, not for who you are.','Think of a relationship with a lot of "have to". What would you do today if you acted only from love?']);
E('moeten','verlangen',['oblig'],'h',['sacral'],null,
 ['Moeten duwt weg wat je wilt','Volgens Joe duwt verplichting juist weg wat je zoekt, of dat nu geld, liefde of goede prestaties zijn. Ondernemers en artiesten die het volhouden, voelen een verlangen en geen plicht. Nee zeggen kan je weer in contact brengen met wat je echt wilt.','Kies één taak die als plicht voelt. Zoek het stukje dat je er eigenlijk wel aan wilt.'],
 ['"Have to" pushes away what you want','According to Joe, obligation pushes away the very thing you seek, whether that\'s money, love or performance. Entrepreneurs and artists who last feel a want, not a duty. Saying no can reconnect you with what you truly want.','Pick one task that feels like a duty. Find the part of it you actually want.']);
E('moeten','zelfkritiek',['oblig'],'h',['solar'],null,
 ['De criticus laat je moeten','Een kritische innerlijke stem laat je volgens Joe uit verplichting tegenover jezelf handelen. Om dat te doen moet je je zelfliefde afknijpen.','Hoor je vandaag "je moet"? Vraag die stem: waar ben je bang voor als ik het niet doe?'],
 ['The critic makes you "have to"','A critical inner voice, says Joe, makes you act out of obligation towards yourself. To do that, you have to cut off your self-love.','Hear a "you have to" today? Ask that voice: what are you afraid of if I don\'t?']);
E('moeten','angst',['oblig'],'h',['root'],null,
 ['Soms is moeten gewoon angst','Joe beschrijft dat een deel van wat als verplichting voelt eigenlijk angst is, bijvoorbeeld voor de gevolgen. Als je de angst voelt in plaats van hem te managen, verliest het "moeten" zijn greep.','Maak de zin af: "Als ik dit niet doe, dan ben ik bang dat …"'],
 ['Sometimes "have to" is just fear','Joe describes how part of what feels like obligation is actually fear, for example of the consequences. When you feel the fear instead of managing it, the "have to" loses its grip.','Finish the sentence: "If I don\'t do this, I\'m afraid that …"']);
E('schaamte','verdoving',['shame','fluid'],'h',['sacral'],'benen',
 ['Schaamte zet alles stil','Joe zegt dat schaamte alle emoties stilzet en je emotionele beweeglijkheid blokkeert. Het voelt kaal en vast in het lichaam, en je aandacht trekt zich ervan terug.','Merk je een dof, leeg gevoel? Vraag je af of er schaamte onder zit, en wat je zou voelen als die er niet was.'],
 ['Shame freezes everything','Joe says shame stops all emotions and blocks your emotional fluidity. It feels barren and stuck in the body, and your attention pulls away from it.','Notice a dull, empty feeling? Ask whether there is shame beneath it, and what you would feel without it.']);
E('schaamte','genot',['shame','fluid'],'h',['sacral'],'bekken',
 ['Schaamte remt genieten','Wie zich schaamt voor seks of eten, kan er volgens Joe niet echt van genieten: je laat het genot niet volledig binnen. Naarmate emoties weer mogen stromen, verandert ook je seksualiteit.','Eet vandaag één hap heel langzaam. Merk of er een stemmetje is dat zegt dat genieten niet mag.'],
 ['Shame blocks enjoyment','If you feel ashamed about sex or food, Joe says you cannot truly enjoy them: you don\'t let the pleasure fully in. As emotions are allowed to flow again, your sexuality changes too.','Eat one bite very slowly today. Notice whether a little voice says enjoying isn\'t allowed.']);
E('schaamte','controle',['shame'],'h',['root'],'schouders',
 ['Controle om veilig te voelen','Joe beschrijft mensen die controleren om zich veilig te voelen als heel star: hun schouders zijn als stenen en ze zijn afgesneden van hun lijf. Die controle beschermt vaak tegen schaamte.','Laat je schouders drie keer bewust zakken op een uitademing. Wat moet je loslaten om dat toe te laten?'],
 ['Control to feel safe','Joe describes people who control in order to feel safe as very rigid: their shoulders are like rocks and they are cut off from their body. That control often protects against shame.','Let your shoulders drop three times on an exhale. What do you have to let go of to allow that?']);
E('schaamte','woede',['anger1','anger2','mw','kunsup'],'he',['solar'],'keel',
 ['Schaamte rond woede','Joe zegt dat niet de woede het probleem is, maar de schaamte eromheen. Schaamte leert je dat woede niet veilig is, waardoor je haar inslikt of er juist mee kwetst, en daarna weer schaamte voelt. Dr. K merkt op dat na afwijzing schaamte en angst vaak verstopt zitten en dat je dan vooral woede laat zien.','Vraag bij je volgende irritatie: waar schaam ik me voor als ik dit laat zien?'],
 ['Shame around anger','Joe says the problem is not anger itself, but the shame around it. Shame teaches you that anger is unsafe, so you swallow it or hurt with it, and then feel shame again. Dr. K notes that after rejection, shame and fear are often hidden and anger is what shows.','At your next irritation, ask: what am I ashamed of if I show this?']);
E('schaamte','zelfkritiek',['shame','critic'],'h',['eye'],'hoofd',
 ['Rondjes draaien in schaamte','Het hoofd draait volgens Joe vaak rondjes in schaamte en herhaalt hetzelfde verhaal. Je kunt dan precies opsommen wat er mis is met je, zonder dat er iets verandert. Het helpt meer om de overtuigingen in dat verhaal te vinden, zoals "ik ben niet goed van mezelf".','Schrijf de zin op die je criticus het vaakst zegt. Welke overtuiging over jezelf zit erin?'],
 ['Spinning in shame','The mind, Joe says, often spins in shame and repeats the same story. You can list exactly what is wrong with you, and nothing changes. It helps more to find the beliefs inside that story, such as "I am not inherently good".','Write down the sentence your critic says most often. Which belief about yourself is in it?']);
E('schaamte','verlatenheid',['shame'],'h',['heart'],'hart',
 ['Liefde waar verlating was','Joe beschrijft het werk met schaamte als liefde brengen naar de plek waar je jezelf ooit in de steek liet. Schaamte markeert waar je geleerd hebt een deel van jezelf af te wijzen.','Welk deel van jezelf liet je als kind achter omdat het niet mocht? Wat zou je er nu tegen zeggen?'],
 ['Love where there was abandonment','Joe describes working with shame as bringing love to the place where you once abandoned yourself. Shame marks where you learned to reject a part of yourself.','Which part of yourself did you leave behind as a child because it wasn\'t allowed? What would you say to it now?']);
E('woede','zorg',['anger1'],'h',['heart'],null,
 ['Woede laat zien wat je liefhebt','Voor Joe is woede een signaal dat je ergens om geeft. Onder de woede zit iets wat je dierbaar is.','Bij je volgende boosheid: maak de zin af "Ik ben boos, omdat ik geef om …"'],
 ['Anger shows what you love','For Joe, anger signals that you care about something. Beneath the anger is something dear to you.','At your next anger, finish the sentence "I\'m angry because I care about …"']);
E('woede','grenzen',['anger1'],'h',['solar'],null,
 ['Een grens wordt overschreden','Woede vertelt je volgens Joe dat een grens wordt overschreden, of dat je niet goed voor jezelf zorgt. Wie denkt "ik zou hier geen last van moeten hebben", slaat die grens vaak over.','Waar zei je deze week "het is wel goed" terwijl het niet goed was?'],
 ['A boundary is being crossed','Anger tells you, Joe says, that a boundary is being crossed, or that you are not taking care of yourself. If you think "I shouldn\'t mind this", you often skip that boundary.','Where did you say "it\'s fine" this week when it wasn\'t?']);
E('woede','angst',['anger1','anger2','kunsup'],'he',['root'],null,
 ['Angst onder woede','Joe ziet vaak angst onder woede liggen, samen met zorg. Als woede vrij mag bewegen, kan ze overgaan in verdriet en daarna in angst. Dr. K zegt dat vooral mannen leren alleen woede te tonen, terwijl angst en schaamte verborgen blijven.','Vraag als je boos bent: als ik niet boos was, waar zou ik dan bang voor zijn?'],
 ['Fear under anger','Joe often sees fear beneath anger, together with care. When anger can move freely, it may turn into sadness and then fear. Dr. K says men in particular learn to show only anger, while fear and shame stay hidden.','When angry, ask: if I weren\'t angry, what would I be afraid of?']);
E('woede','vastzitten',['anger1'],'h',['root'],null,
 ['Woede en klem zitten','Bij woede hoort volgens Joe vaak een gevoel van klem zitten. Dat gevoel is meestal ouder dan de situatie en komt uit vroege ervaringen waarin je echt geen kant op kon.','Waar voel je je nu klem zitten? Is dat gevoel nieuw, of ken je het van vroeger?'],
 ['Anger and feeling trapped','Anger, Joe says, often comes with a sense of being trapped. That feeling is usually older than the situation and comes from early experiences where you truly had no way out.','Where do you feel trapped right now? Is the feeling new, or do you know it from long ago?']);
E('woede','somberheid',['anger1','anger2','feel','lessons'],'h',['solar'],'rug',
 ['Ingehouden woede lijkt op somberheid','Joe zegt dat weggedrukte woede op depressie kan lijken, en dat woede laten bewegen een van de snelste manieren is om somberheid te helpen. Wie zich bevroren of somber voelt, houdt vaak woede in.','Ga ergens alleen staan, adem stevig en laat met je stem en lijf wat boosheid bewegen, zonder iemand te raken.'],
 ['Held-back anger looks like depression','Joe says suppressed anger can look like depression, and that letting anger move is one of the quickest ways to help low mood. Feeling frozen or depressed often means anger is being held back.','Stand somewhere alone, breathe strongly and let some anger move through your voice and body, without hurting anyone.']);
E('woede','helderheid',['anger2','feel'],'h',['solar'],null,
 ['Woede eindigt in helderheid','Als woede gezond beweegt, eindig je volgens Joe in helderheid en vastberadenheid. Krijg je die helderheid niet, dan is woede misschien niet de juiste emotie, of zit je vast in het verhaal.','Na een boze bui: schrijf in één zin op wat je nu wel helder ziet over wat jij wilt.'],
 ['Anger ends in clarity','When anger moves in a healthy way, Joe says you end up in clarity and determination. If that clarity doesn\'t come, anger may not be the right emotion, or you are stuck in the story.','After an angry spell, write in one sentence what you now see clearly about what you want.']);
E('woede','kracht',['anger1'],'h',['solar'],null,
 ['Van onmacht naar kracht','Weggedrukte woede maakt je volgens Joe machteloos. Woede die goed geuit wordt geeft helderheid en kracht, en herstelt zelfs het contact met de ander.','Zeg vandaag één ding duidelijk dat je normaal inslikt, rustig en zonder aanval.'],
 ['From powerless to powerful','Suppressed anger, Joe says, leaves you disempowered. Anger expressed well brings clarity and empowerment, and even restores connection with the other person.','Today, clearly say one thing you would normally swallow, calmly and without attacking.']);
E('woede','passief',['anger1','anger2'],'h',['throat'],'keel',
 ['Woede die zijwaarts lekt','Wie woede inhoudt, laat haar vaak zijwaarts lekken als passieve agressie: kleine steken, verdrietig zijn naar iemand toe, of schuld aanpraten. Joe noemt dat woede die toch zijn weg zoekt.','Merk je een sarcastische opmerking? Vraag je af wat je eigenlijk recht had willen zeggen.'],
 ['Anger leaking sideways','When anger is held back, it often leaks sideways as passive aggression: little digs, being sad at someone, or guilt-tripping. Joe calls that anger finding its way out anyway.','Notice a sarcastic remark? Ask yourself what you actually wanted to say directly.']);
E('schuld','passief',['anger2'],'h',['throat'],null,
 ['Schuld aanpraten is verkapte woede','Joe noemt iemand schuldig laten voelen een schoolvoorbeeld van passieve agressie: de woede wordt niet uitgesproken, maar via schuld overgedragen.','Hoor je jezelf zeggen "na alles wat ik voor je doe"? Wat is de eerlijke boosheid daaronder?'],
 ['Guilt-tripping is disguised anger','Joe calls making someone feel guilty a classic example of passive aggression: the anger isn\'t spoken, but passed on through guilt.','Hear yourself say "after everything I do for you"? What is the honest anger beneath it?']);
E('woede','verdriet',['anger2','kunsup'],'he',['heart'],null,
 ['Van woede naar verdriet','Als woede niet wordt tegengehouden, kan ze overgaan in verdriet. Joe ziet emoties als iets wat door je heen beweegt. Dr. K wijst erop dat veel mensen hebben geleerd alleen woede te tonen, waardoor het verdriet eronder verborgen blijft.','Na boosheid: blijf even zitten en merk of er iets zachters of verdrietigs opkomt.'],
 ['From anger to sadness','When anger isn\'t held back, it can turn into sadness. Joe sees emotions as something that moves through you. Dr. K points out that many people learned to show only anger, so the sadness beneath stays hidden.','After anger, sit for a moment and notice whether something softer or sadder arises.']);
E('woede','compassie',['anger2'],'h',['heart'],null,
 ['Compassie komt vanzelf','Joe zegt dat compassie vanzelf naar boven komt als woede gezond kan bewegen. Je hoeft compassie niet af te dwingen door je woede weg te drukken.','Probeer niet meteen begripvol te zijn. Laat eerst je boosheid toe en kijk wat er daarna vanzelf komt.'],
 ['Compassion arrives by itself','Joe says compassion naturally comes up once anger can move in a healthy way. You don\'t have to force compassion by pushing your anger away.','Don\'t try to be understanding right away. First allow your anger and see what comes by itself afterwards.']);
E('woede','machteloos',['anger2'],'h',['root'],null,
 ['Onder woede: machteloosheid','Onder woede kan volgens Joe angst, pijn, machteloosheid of rouw liggen. Woede is soms de laag die je beschermt tegen dat zachtere gevoel.','Vraag jezelf: waar heb ik hier geen invloed op, en kan ik dat even voelen?'],
 ['Beneath anger: helplessness','Beneath anger, Joe says, there may be fear, hurt, helplessness or grief. Anger is sometimes the layer that protects you from that softer feeling.','Ask yourself: what do I have no influence over here, and can I feel that for a moment?']);
E('woede','afwijzing',['anger2','kunsup'],'he',['root'],'schouders',
 ['Bang voor afwijzing na woede','Wie vroeger werd afgewezen om zijn boosheid, heeft een lichaam dat bang is voor afwijzing. Joe ziet het letterlijk: ogen worden groot, de rug buigt en mensen zakken in elkaar. Het lichaam laten weten dat het nu veilig is, hoort bij het werk. Dr. K beschrijft dat na een afwijzing vooral woede zichtbaar is, terwijl schaamte en angst eronder verborgen blijven.','Zeg tegen jezelf, met een hand op je bovenrug of schouder: "het is nu veilig om dit te voelen."'],
 ['Afraid of rejection after anger','If you were rejected for your anger as a child, your body is afraid of rejection. Joe sees it literally: eyes widen, the back bends and people collapse. Letting the body know it is safe now is part of the work. Dr. K describes how after rejection it is mostly anger that shows, while shame and fear stay hidden underneath.','With a hand on your upper back or shoulder, tell yourself: "it\'s safe to feel this now."']);
E('woede','liefde',['anger2'],'h',['heart'],null,
 ['Liefde of aandacht door woede','Als kind werd je liefde afgenomen als je boos was, of kreeg je juist aandacht door je woede. Volgens Joe bepaalt dat hoe je nu met woede omgaat.','Wat gebeurde er vroeger thuis als jij boos werd? Herken je dat in hoe je nu reageert?'],
 ['Love or attention through anger','As a child, love was either removed when you were angry, or you got attention through your anger. According to Joe, that shapes how you deal with anger now.','What happened at home when you got angry as a child? Do you recognise it in how you react now?']);
E('woede','vrijheid',['anger2'],'h',['crown'],null,
 ['Opluchting na woede','Woede die helemaal mag bewegen geeft volgens Joe een grote vrijheid. De helderheid aan het eind voelt als opluchting, en spanning die je erover voelde lost op.','Merk na een uiting van woede hoe je lijf voelt. Is er meer ruimte dan ervoor?'],
 ['Relief after anger','Anger that is allowed to fully move brings, Joe says, a great sense of freedom. The clarity at the end feels like relief, and the tension you felt about it dissolves.','After expressing anger, notice how your body feels. Is there more space than before?']);
E('angst','opwinding',['feel'],'h',['sacral'],'maag',
 ['Angst wordt opwinding','Volgens Joe wordt angst die je niet tegenhoudt opwinding. Weerstane angst maakt je onrustig en bevroren; toegelaten angst geeft energie.','Voor iets spannends: zeg hardop "ik ben opgewonden" en adem diep in je buik.'],
 ['Fear becomes excitement','According to Joe, fear you don\'t resist becomes excitement. Resisted fear leaves you anxious and frozen; allowed fear gives energy.','Before something scary, say out loud "I\'m excited" and breathe deep into your belly.']);
E('onrust','opwinding',['lessons'],'h',['sacral'],null,
 ['Onrust als ingehouden opwinding','Joe merkt op dat onrust vaak opwinding is die wordt ingehouden. De energie is er al, alleen mag ze niet stromen.','Beweeg de onrust: spring, schud of dans een minuut en merk of er opwinding onder zit.'],
 ['Anxiety as held-back excitement','Joe notes that anxiety is often excitement being held back. The energy is already there; it just isn\'t allowed to flow.','Move the anxiety: jump, shake or dance for a minute and notice whether there is excitement beneath it.']);
E('angst','machteloos',['fear','helpless'],'h',['root'],'schouders',
 ['De diepste vorm van angst','Joe noemt machteloosheid misschien wel de diepste vorm van angst, en tegelijk een heel bevrijdende emotie om te voelen. Mensen die hard presteren rennen er vaak voor weg: alles rust op hun schouders.','Zeg zachtjes: "hier kan ik niets aan doen." Voel wat er in je schouders gebeurt.'],
 ['The deepest form of fear','Joe calls helplessness perhaps the deepest form of fear, and at the same time a very freeing emotion to feel. High performers often run from it: everything rests on their shoulders.','Say softly: "there is nothing I can do about this." Feel what happens in your shoulders.']);
E('machteloos','vrijheid',['fear'],'h',['crown'],null,
 ['Machteloosheid bevrijdt','Wie machteloosheid echt toelaat, merkt volgens Joe dat het juist vrijheid geeft. Je hoeft niet langer alles te managen.','Noem drie dingen waar je geen controle over hebt. Probeer bij elk uit te ademen alsof je iets neerlegt.'],
 ['Helplessness frees','When you really allow helplessness, Joe says, it actually brings freedom. You no longer have to manage everything.','Name three things you have no control over. With each, exhale as if you were putting something down.']);
E('angst','vrijheid',['fear'],'h',['crown'],null,
 ['Angst als weg naar vrijheid','Joe ziet angst als een van de meest directe wegen naar vrijheid en flow. Wie angst omarmt in plaats van ontwijkt, kan er zelfs naar uitkijken.','Kies één kleine angst deze week en ga er bewust naartoe, met aandacht voor je lijf.'],
 ['Fear as a path to freedom','Joe sees fear as one of the most direct paths to freedom and flow. When you embrace fear instead of avoiding it, you may even start looking forward to it.','Pick one small fear this week and move towards it on purpose, paying attention to your body.']);
E('angst','verwondering',['fear'],'h',['crown'],'ogen',
 ['Geen verwondering in angst','Volgens Joe is verwondering bijna onmogelijk als je in angst zit. Angst vernauwt; verwondering opent.','Kijk een minuut naar iets gewoons alsof je het voor het eerst ziet. Merk of je ademhaling verandert.'],
 ['No wonder inside fear','According to Joe, wonder is almost impossible when you are in fear. Fear narrows; wonder opens.','Look at something ordinary for a minute as if seeing it for the first time. Notice if your breathing changes.']);
E('angst','controle',['fear','lessons'],'h',['solar'],null,
 ['Machtsstrijd is angst','Joe zegt: wie in een machtsstrijd zit, is bang. Hij noemt het bekende dramadriehoek daarom een angstdriehoek. Zwart-witdenken is volgens hem ook een teken dat angst de baas is.','Zit je in een discussie die je wilt winnen? Vraag: waar ben ik bang voor als ik verlies?'],
 ['A power struggle is fear','Joe says: anyone in a power struggle is scared. That is why he calls the well-known drama triangle a fear triangle. Binary, black-and-white thinking is also a sign that fear is running the show.','In a discussion you want to win? Ask: what am I afraid of if I lose?']);
E('angst','identiteit',['fear'],'h',['eye'],null,
 ['Wat je bent, moet je beschermen','Alles waar je je identiteit in legt, zoals reputatie of status, moet volgens Joe beschermd worden. Daar ontstaat angst. Ook authentiek zijn voelt eng omdat je bang bent voor de gevolgen.','Welk beeld van jezelf verdedig je het hardst? Wat zou er gebeuren als dat beeld een deukje kreeg?'],
 ['What you identify with must be defended','Anything you put your identity into, like reputation or status, must, says Joe, be protected. That is where fear arises. Being authentic feels scary because you fear the consequences.','Which image of yourself do you defend hardest? What would happen if it got a dent?']);
E('angst','eenzaamheid',['fear'],'h',['heart'],null,
 ['Alleen in je angst','Een deel van angst is volgens Joe het gevoel dat je er alleen in staat. Angst delen met iemand die er gewoon bij kan zijn, verandert de beleving.','Vertel iemand vandaag waar je bang voor bent, zonder dat die persoon iets hoeft op te lossen.'],
 ['Alone in your fear','Part of fear, Joe says, is the feeling that you are alone in it. Sharing fear with someone who can simply be with you changes the experience.','Tell someone today what you are afraid of, without them having to fix anything.']);
E('angst','behoefte',['fear','anxiety'],'h',['root'],null,
 ['Angst wijst naar behoeften','Joe ziet angst en onrust als signalen dat er behoeften zijn die niet vervuld worden.','Maak de zin af: "Wat ik nu eigenlijk nodig heb, is …"'],
 ['Fear points to needs','Joe sees fear and anxiety as signals that some needs are not being met.','Finish the sentence: "What I actually need right now is …"']);
E('onrust','behoefte',['anxiety'],'h',['root'],'rug',
 ['Onrust is een wegwijzer','Joe beschrijft onrust als een teken van een onvervulde behoefte, en als het samenknijpen van levenskracht in je zenuwstelsel. Je hoeft onrust niet weg te krijgen; je kunt haar uitnodigen en zelfs liefhebben.','Leg een hand op je onderrug, adem rustig en vraag de onrust: wat heb je nodig?'],
 ['Anxiety is a signpost','Joe describes anxiety as a sign of an unmet need, and as a constriction of life force in your nervous system. You don\'t have to get rid of anxiety; you can invite it and even love it.','Put a hand on your lower back, breathe calmly and ask the anxiety: what do you need?']);
E('onrust','schaamte',['anxiety'],'h',['solar'],null,
 ['Schaamte over je onrust','Veel mensen schamen zich voor hun onrust, en dat maakt het zwaarder. Joe zegt ook: hoe minder authentiek je leeft, hoe meer schaamte je opbouwt.','Zeg tegen jezelf: "het is oké dat ik onrustig ben." Merk of er iets ontspant.'],
 ['Shame about your anxiety','Many people feel ashamed of their anxiety, which makes it heavier. Joe also says: the less authentically you live, the more shame you build up.','Tell yourself: "it\'s okay that I\'m anxious." Notice whether something relaxes.']);
E('onrust','vreugde',['anxiety'],'h',['sacral'],null,
 ['Onrust knijpt vreugde af','Joe zegt dat veel samenknijpen van levenskracht eigenlijk het samenknijpen van vreugde is. Onder de onrust kan plezier zitten dat niet mocht.','Doe vandaag vijf minuten iets puur voor je plezier en merk wat de onrust doet.'],
 ['Anxiety squeezes joy','Joe says much of the constriction of life force is really a constriction of joy. Beneath the anxiety may be pleasure that wasn\'t allowed.','Do something purely for fun for five minutes today and notice what the anxiety does.']);
E('onrust','genot',['anxiety','sabot'],'h',['sacral'],'maag',
 ['Bang om je goed te voelen','Joe beschrijft genotsangst: zodra het goed gaat, wacht je op het moment dat het misgaat. Voor het lichaam is een bepaald niveau van je goed voelen eng, net als succes. Succes en falen geven dezelfde opwinding.','Als het goed gaat: adem in en geniet bewust drie tellen langer dan je gewend bent.'],
 ['Afraid of feeling good','Joe describes pleasure anxiety: as soon as things go well, you wait for the moment it goes wrong. To the body, a certain level of feeling good is scary, just like success. Success and failure carry the same arousal.','When things go well, breathe in and consciously enjoy it three seconds longer than usual.']);
E('overweldiging','angst',['overwhelm','lessons'],'h',['root'],'rug',
 ['Overweldiging is angst','Joe noemt overweldiging een vorm van angst. Je systeem raakt overspoeld door de hoeveelheid emoties die niet door je heen mogen, en schiet in vechten, vluchten of bevriezen.','Adem vier tellen in en zes tellen uit, vijf keer. Joe zegt dat rustige, gelijkmatige adem je uit overweldiging kan halen.'],
 ['Overwhelm is fear','Joe calls overwhelm a form of fear. Your system gets flooded by the amount of emotion that isn\'t allowed through, and goes into fight, flight or freeze.','Breathe in for four counts and out for six, five times. Joe says calm, even breathing can bring you out of overwhelm.']);
E('overweldiging','veiligheid',['overwhelm'],'h',['root'],null,
 ['Niet veilig in jezelf','Overweldiging is volgens Joe een teken dat je je niet veilig voelt in jezelf. De vraag is niet hoe je minder doet, maar hoe je je veilig gaat voelen.','Vraag jezelf: wat zou me nu, in dit moment, een beetje veiliger laten voelen?'],
 ['Not safe inside yourself','Overwhelm, Joe says, is a sign you don\'t feel safe inside yourself. The question is not how to do less, but how to feel safe.','Ask yourself: what would make me feel a little safer right now?']);
E('overweldiging','machteloos',['overwhelm'],'h',['solar'],null,
 ['Van overweldiging naar moedeloosheid','Joe beschrijft hoe mensen die verantwoordelijk zijn zonder zeggenschap beginnen met overweldiging en eindigen in moedeloosheid.','Waar ben je verantwoordelijk voor zonder dat je er iets over te zeggen hebt? Kun je dat benoemen?'],
 ['From overwhelm to despondency','Joe describes how people who carry responsibility without authority start with overwhelm and end in despondency.','What are you responsible for without having a say in it? Can you name it?']);
E('overweldiging','liefde',['overwhelm'],'h',['heart'],'hart',
 ['Te veel liefde binnenlaten','Joe vertelt dat je soms overweldiging creëert om een gemis niet te hoeven voelen, zoals de goedkeuring van een ouder. Ook kan overweldiging betekenen dat je bang bent zoveel liefde binnen te laten.','Als je het druk maakt: is er een gemis dat je liever niet voelt?'],
 ['Letting too much love in','Joe shares that you sometimes create overwhelm so you don\'t have to feel an absence, such as a parent\'s approval. Overwhelm can also mean you\'re scared to let that much love in.','When you keep yourself busy: is there an absence you\'d rather not feel?']);
E('verdriet','vreugde',['feel','fear','stages'],'h',['heart'],'hart',
 ['Verdriet wordt vreugde','Joe zegt dat verdriet dat je niet weerstaat overgaat in diepe vreugde. Wie verdrietig mag zijn, komt er met meer vreugde uit. Positieve emoties komen vanzelf als de zware mogen bewegen.','Zet muziek op die je raakt en laat tranen toe als ze komen. Merk hoe je je een uur later voelt.'],
 ['Sadness becomes joy','Joe says sadness that isn\'t resisted turns into deep joy. Those who allow sadness come out with more joy. Positive emotions arrive by themselves once heavy ones can move.','Put on music that moves you and let tears come if they do. Notice how you feel an hour later.']);
E('verdriet','somberheid',['feel','mw'],'h',['heart'],null,
 ['Weerstaan verdriet wordt somberheid','Volgens Joe lijkt verdriet dat je wegduwt op depressie. Het is de weerstand die pijn doet, niet het verdriet zelf.','Vraag: is er iets waar ik nog niet om gehuild heb?'],
 ['Resisted sadness becomes depression','According to Joe, sadness you push away looks like depression. It is the resistance that hurts, not the sadness itself.','Ask: is there something I haven\'t cried about yet?']);
E('rouw','verdriet',['feel','overwhelm'],'h',['heart'],null,
 ['Rouw is een mengsel','Joe beschrijft rouw als een mengsel van woede, verdriet en angst. Bij verlies is er rouw, en die mag je gewoon ervaren.','Welke van de drie voel je nu het sterkst bij je verlies: woede, verdriet of angst?'],
 ['Grief is a blend','Joe describes grief as a blend of anger, sadness and fear. With loss there is grief, and you can simply let yourself experience it.','Which of the three do you feel most strongly about your loss right now: anger, sadness or fear?']);
E('rouw','liefde',['mw'],'h',['heart'],'hart',
 ['Een gebroken hart vergroot je liefde','Joe zegt dat elke keer dat je hart openbreekt, je vermogen om lief te hebben groter wordt. Een gesloten hart doet juist pijn.','Denk aan een verlies. Wat heeft het je geleerd over hoeveel je kunt liefhebben?'],
 ['A broken heart grows your love','Joe says every time your heart breaks open, your capacity to love increases. A closed heart is what hurts.','Think of a loss. What did it teach you about how much you can love?']);
E('liefde','verdoving',['mw','fluid'],'h',['heart'],'hart',
 ['Een gesloten hart voelt niets','Een gesloten hart betekent volgens Joe dat je probeert niet te voelen. Een open hart betekent dat je alles voelt. Wie verdooft, merkt dat zijn lijf langzaam lijkt te verdwijnen.','Leg een hand op je hart en vraag: wat probeer ik vandaag niet te voelen?'],
 ['A closed heart feels nothing','A closed heart, Joe says, means you are trying not to feel. An open heart means you feel everything. When you numb, your body seems to slowly fade away.','Put a hand on your heart and ask: what am I trying not to feel today?']);
E('zelfkritiek','gezien',['lessons'],'h',['throat'],null,
 ['Zelfkritiek wil gezien worden','Joe merkt op dat constante zelfkritiek vaak voortkomt uit het verlangen om als waardevol gezien te worden. Mensen die zich de hele dag bekritiseren zijn bovendien vaak uitgeput.','Vraag je criticus: door wie wil je eigenlijk gezien worden?'],
 ['Self-criticism wants to be seen','Joe notes that constant self-criticism often comes from wanting to be seen as valuable. People who criticise themselves all day are often exhausted, too.','Ask your critic: who do you actually want to be seen by?']);
E('zelfkritiek','somberheid',['critic'],'h',['solar'],null,
 ['Negatieve zelfpraat en somberheid','Joe noemt constante negatieve zelfpraat een kenmerk van lichte depressie.','Tel vandaag hoe vaak je iets lelijks tegen jezelf zegt. Alleen tellen, niet oordelen.'],
 ['Negative self-talk and low mood','Joe names constant negative self-talk as a feature of low-level depression.','Count today how often you say something unkind to yourself. Just count, don\'t judge.']);
E('zelfkritiek','liefde',['critic'],'h',['heart'],null,
 ['De criticus houdt van je','Volgens Joe houdt de innerlijke criticus eigenlijk van je: hij probeert je uit de problemen te houden. Kwetsbaar reageren ("au, dat doet pijn als je dat zegt") werkt beter dan rebelleren.','Antwoord je criticus vandaag eens met: "au, dat doet pijn." Wat gebeurt er?'],
 ['The critic loves you','According to Joe, the inner critic actually loves you: it is trying to keep you out of trouble. Responding vulnerably ("ow, that hurts when you say that") works better than rebelling.','Answer your critic today with: "ow, that hurts." What happens?']);
E('zelfkritiek','angst',['critic'],'h',['eye'],'hoofd',
 ['De stem maakt je bang','De stem in je hoofd creëert volgens Joe angst in je systeem. Die angst maakt je onrustig en laat je in zwart-wit denken. Onder de stem zit vaak de angst om het fout te doen.','Merk een gedachte op als "dit gaat mis". Zeg erachter: "en dat is angst."'],
 ['The voice makes you afraid','The voice in your head, Joe says, creates fear in your system. That fear makes you anxious and pushes you into black-and-white thinking. Beneath the voice is often the fear of being wrong.','Notice a thought like "this will go wrong". Add: "and that\'s fear."']);
E('oordeel','gezien',['lessons'],'h',['throat'],null,
 ['Oordelen over opscheppers','Joe merkt op: wie anderen veroordeelt om hun opscheppen, worstelt vaak met zijn eigen verlangen om gezien te worden.','Over wie oordeel je snel? Wat zou jij willen laten zien als het mocht?'],
 ['Judging show-offs','Joe notes: if you judge others for showing off, you are often struggling with your own desire to be seen.','Who do you judge quickly? What would you want to show if you were allowed?']);
E('oordeel','verdoving',['feel'],'h',['eye'],null,
 ['Een oordeel onderdrukt gevoel','Joe zegt dat elk oordeel een manier is om een emotie te onderdrukken. Het oordeel komt in de plaats van het voelen.','Bij je volgende oordeel: welke emotie zou je voelen als je niet oordeelde?'],
 ['A judgment suppresses feeling','Joe says every judgment is a way to suppress an emotion. The judgment replaces the feeling.','At your next judgment: which emotion would you feel if you weren\'t judging?']);
E('superioriteit','vreugde',['lessons'],'h',['crown'],null,
 ['Superioriteit en vreugde gaan niet samen','Volgens Joe kan iemand niet tegelijk diep vreugdevol zijn en zich superieur voelen. Je beter voelen dan anderen wijst op een gevoel dat je wegdrukt.','Merk je dat je neerkijkt op iemand? Vraag: wat voel ik zelf liever niet?'],
 ['Superiority and joy don\'t mix','According to Joe, nobody can be deeply joyful and feel superior at the same time. Feeling better than others points to a feeling you are pushing down.','Notice yourself looking down on someone? Ask: what would I rather not feel myself?']);
E('verlangen','afgunst',['seen'],'h',['sacral'],null,
 ['Afgunst wijst naar verlangen','In een aflevering van Art of Accomplishment noemt mede-host Brett Kistler afgunst een goede wegwijzer naar wat je jezelf niet toestaat te willen.','Op wie ben je jaloers? Wat zegt dat over wat jij eigenlijk wilt?'],
 ['Envy points to desire','In an Art of Accomplishment episode, co-host Brett Kistler calls envy a great pointer to what you won\'t let yourself want.','Who are you jealous of? What does that say about what you actually want?']);
E('gezien','schaamte',['seen','kshame'],'he',['throat'],'borst',
 ['Gezien willen worden en schaamte','In Art of Accomplishment beschrijft Tara Howley dat onder het verlangen om gezien te worden vaak schaamte zit, met tegelijk een drang om onzichtbaar te blijven: je beschermt je hart en borst of spant je buik aan. Dr. K zegt dat schaamte van binnenuit komt, ook al voelt het alsof het van buiten komt. Daardoor ga je goedkeuring van anderen najagen.','Merk je dat je bevestiging zoekt? Leg een hand op je buik en vraag: wat vind ik zelf van mij?'],
 ['Wanting to be seen and shame','On Art of Accomplishment, Tara Howley describes how beneath the desire to be seen there is often shame, together with an urge to stay unseen: you guard your heart and chest or clench your gut. Dr. K says shame comes from within, even though it feels as if it comes from outside. That is why you start chasing approval from others.','Notice yourself seeking approval? Put a hand on your belly and ask: what do I think of me?']);
E('liefde','gezien',['seen'],'h',['heart'],null,
 ['Gezien worden en liefde','Gezien worden hangt samen met meer liefde willen, en met die erkenning ook weer kunnen geven, zo bespreken Brett Kistler en Tara Howley.','Laat vandaag iemand concreet weten wat je in die persoon ziet.'],
 ['Being seen and love','Being seen is tied to wanting more love, and to being able to give that recognition back, as Brett Kistler and Tara Howley discuss.','Tell someone today, concretely, what you see in them.']);
E('dankbaarheid','angst',['grat'],'h',['heart'],null,
 ['Bang voor dankbaarheid','Joe beschrijft dat mensen zich verzetten tegen dankbaarheid omdat ze bang zijn onvoorbereid te zijn als het misgaat. Ons brein let van nature meer op wat fout gaat dan op wat goed gaat.','Schrijf drie dingen op waar je dankbaar voor bent, en merk of er een "ja, maar" opkomt.'],
 ['Afraid of gratitude','Joe describes how people resist gratitude because they fear being unprepared if things go wrong. Our brain naturally focuses more on what goes wrong than on what goes right.','Write down three things you are grateful for, and notice whether a "yes, but" comes up.']);
E('machteloos','eenzaamheid',['helpless'],'h',['heart'],'schouders',
 ['Er alleen voor staan','Joe verbindt machteloosheid met het gevoel dat je er alleen voor staat, vooral onder druk: het rust allemaal op jouw schouders.','Wat draag je nu alleen dat je met iemand zou kunnen delen?'],
 ['Being on your own','Joe links helplessness to the feeling of being on your own, especially under pressure: it all rests on your shoulders.','What are you carrying alone right now that you could share with someone?']);
E('machteloos','verlatenheid',['feel'],'h',['heart'],null,
 ['Je creëert wat je niet wilt voelen','Joe vertelt dat hij steeds mensen aantrok die hem emotioneel verlieten, omdat hij machteloosheid en verlating niet wilde voelen. Wat je vermijdt, maak je opnieuw.','Welk patroon blijft terugkomen in je relaties? Welk gevoel probeer je daarmee te vermijden?'],
 ['You recreate what you avoid feeling','Joe shares that he kept attracting people who emotionally abandoned him, because he did not want to feel helplessness and abandonment. What you avoid, you recreate.','Which pattern keeps returning in your relationships? Which feeling are you trying to avoid?']);
E('verlangen','vrijheid',['mw'],'h',['sacral'],null,
 ['Willen zonder weerstand','Joe zegt dat als je verlangen voelt zonder je ertegen te verzetten, je systeem ontspant en opengaat.','Zeg hardop iets wat je graag wilt, zonder "maar" erachter. Merk wat je lijf doet.'],
 ['Wanting without resistance','Joe says when you feel desire without resisting it, your system relaxes and opens.','Say out loud something you want, without a "but" after it. Notice what your body does.']);
E('verstand','verdoving',['feel','kunsup'],'he',['eye'],'hoofd',
 ['Malen in plaats van voelen','Joe zegt: als je steeds dezelfde gedachte blijft herhalen, is er een emotie die je niet voelt. Dr. K voegt toe dat emoties en logica elkaar remmen, en dat te veel analyseren van je gevoel je juist minder bewust maakt van wat je voelt.','Merk je dat je maalt? Stop, en zoek in je lijf waar het gevoel zit en hoe dicht het voelt.'],
 ['Overthinking instead of feeling','Joe says: if you keep looping on the same thought, there is an emotion you are not feeling. Dr. K adds that emotions and logic inhibit each other, and that over-analysing your feelings actually makes you less aware of what you feel.','Notice yourself looping? Stop, and find where the feeling is in your body and how dense it is.']);
/* Dr. K */
E('schaamte','identiteit',['kshame'],'e',['eye'],'hoofd',
 ['Een schaamtefabriek','Dr. K beschrijft kernschaamte niet als een voorbijgaande emotie zoals woede of angst, maar als een identiteitsstructuur die steeds nieuwe schaamte aanmaakt. Die identiteit noemt hij, met een term uit de Indiase filosofie, ahamkara: het ego. Je pakt het aan door de identiteit erachter te onderzoeken.','Maak de zin af: "Ik schaam me omdat ik iemand ben die …" Kijk dan naar die identiteit alsof het een kledingstuk is.'],
 ['A shame factory','Dr. K describes core shame not as a passing emotion like anger or fear, but as an identity structure that keeps producing new shame. He calls that identity, with a term from Indian philosophy, ahamkara: the ego. You work with it by examining the identity behind it.','Finish the sentence: "I\'m ashamed because I\'m someone who …" Then look at that identity as if it were a piece of clothing.']);
E('superioriteit','identiteit',['kshame'],'e',['eye'],null,
 ['Niet speciaal en niet waardeloos','Dr. K vertelt hoe succes en falen twee kanten zijn van dezelfde identiteit. Wie zich speciaal voelt bij succes, voelt zich waardeloos bij falen. Zijn conclusie: je bent geen van beide.','Zeg zachtjes: "ik ben niet speciaal en niet waardeloos." Merk welk deel het moeilijkst te geloven is.'],
 ['Neither special nor worthless','Dr. K explains how success and failure are two sides of the same identity. If you feel special when you succeed, you feel worthless when you fail. His conclusion: you are neither.','Say softly: "I am neither special nor worthless." Notice which half is hardest to believe.']);
E('frustratie','woede',['kunsup'],'e',['solar'],null,
 ['Frustratie is lichte woede','Dr. K noemt frustratie een lichtere vorm van woede. Door het een andere naam te geven merk je soms niet dat het gewoon boosheid is die aandacht vraagt.','Vervang vandaag eens "ik ben gefrustreerd" door "ik ben een beetje boos". Klopt dat?'],
 ['Frustration is light anger','Dr. K calls frustration a lighter form of anger. Giving it another name sometimes hides that it is simply anger asking for attention.','Today, replace "I\'m frustrated" with "I\'m a little angry". Does it fit?']);
E('gene','schaamte',['kunsup'],'e',['solar'],'maag',
 ['Gêne is lichte schaamte','Dr. K noemt gêne een lichtere vorm van schaamte. Een rood hoofd of een steek in je maag kan dus een klein schaamtemoment zijn.','Wanneer voelde je je deze week ongemakkelijk? Wat zegt het over wat jij "hoort" te zijn?'],
 ['Embarrassment is light shame','Dr. K calls embarrassment a lighter form of shame. A red face or a pang in your stomach may be a small moment of shame.','When did you feel awkward this week? What does it say about what you think you "should" be?']);
E('stress','angst',['kunsup'],'e',['root'],'borst',
 ['Stress verbergt angst','Dr. K ziet stress als een parapluwoord. Daaronder kan angst zitten, en die merk je aan lichamelijke signalen zoals een beklemd gevoel op je borst.','Zeg je "ik ben gestrest"? Vraag: ben ik eigenlijk bang, en waarvoor?'],
 ['Stress hides fear','Dr. K sees stress as an umbrella word. Beneath it there may be fear, which you notice through body signals like a tight chest.','Saying "I\'m stressed"? Ask: am I actually afraid, and of what?']);
E('stress','schaamte',['kunsup'],'e',['solar'],'maag',
 ['Stress verbergt schaamte','Onder de paraplu van stress kan volgens Dr. K ook schaamte zitten. Een put in je maag kan een aanwijzing zijn.','Onder je stress: is er iets waarvan je bang bent dat het laat zien dat je niet goed genoeg bent?'],
 ['Stress hides shame','Under the umbrella of stress there may also, says Dr. K, be shame. A pit in your stomach can be a clue.','Under your stress: is there something you fear will show you aren\'t good enough?']);
E('stress','machteloos',['kunsup'],'e',['solar'],null,
 ['Stress verbergt machteloosheid','Dr. K noemt machteloosheid als een van de emoties die zich achter stress kunnen verstoppen.','Waar heb je geen invloed op in wat je stress geeft?'],
 ['Stress hides powerlessness','Dr. K names powerlessness as one of the emotions that can hide behind stress.','What in your stress is outside your influence?']);
E('stress','hopeloos',['kunsup'],'e',['root'],null,
 ['Stress verbergt hopeloosheid','Ook hopeloosheid kan volgens Dr. K schuilgaan onder het woord stress. Door het juiste woord te vinden weet je beter wat je nodig hebt.','Maak de zin af: "Ik heb het gevoel dat het nooit verandert, omdat …"'],
 ['Stress hides hopelessness','Hopelessness can also, according to Dr. K, hide under the word stress. Finding the right word tells you better what you need.','Finish the sentence: "I feel it will never change, because …"']);
E('verdoving','vreugde',['kunsup'],'e',['sacral'],null,
 ['Wie één emotie onderdrukt, onderdrukt ze allemaal','Volgens Dr. K leert je brein bij onderdrukken het gevoel in het algemeen zachter te zetten. Wie verdriet of angst wegdrukt, voelt daardoor ook minder vreugde.','Merk je dat niets je echt raakt? Vraag je af welk gevoel je als eerste bent gaan wegdrukken.'],
 ['Suppress one emotion, suppress them all','According to Dr. K, when you suppress, your brain learns to turn feeling down in general. If you push away sadness or fear, you also feel less joy.','Notice that nothing really touches you? Ask which feeling you first started pushing away.']);

/* ---------- lichaamskaart ----------
   id, NL-naam, EN-naam, chakra, emoties, bronnen, NL-tekst (alinea's), EN-tekst */
const body=[
 {id:'hoofd',c:'crown',e:['verstand','zelfkritiek','oordeel','identiteit'],s:['feel','critic','kunsup','kshame'],
  nl:['Hoofd','Malen en de innerlijke stem',['Joe Hudson: als je steeds dezelfde gedachte blijft herhalen, is er een emotie die je niet voelt. De stem in je hoofd maakt angst en zwart-wit denken.','Dr. K: emoties en logica remmen elkaar. Te veel analyseren van wat je voelt maakt je juist minder bewust. Kernschaamte ziet hij als een identiteit (ahamkara) die je kunt onderzoeken.']],
  en:['Head','Looping and the inner voice',['Joe Hudson: if you keep looping on the same thought, there is an emotion you are not feeling. The voice in your head creates fear and binary thinking.','Dr. K: emotions and logic inhibit each other. Over-analysing what you feel makes you less aware. He sees core shame as an identity (ahamkara) you can examine.']]},
 {id:'ogen',c:'eye',e:['angst','woede','verwondering'],s:['fear','critic'],
  nl:['Ogen & voorhoofd','Kijken, schrikken en het derde oog',['Joe Hudson beschrijft angst met grote ogen en een open mond, en woede met toegeknepen ogen en een gesloten mond.','In een aflevering over de innerlijke stem merkt een gast op dat veel mensen spanning rond de ogen dragen. Het punt tussen de wenkbrauwen is de plek van het derde oog, de lens van Dr. K: van een afstandje waarnemen.']],
  en:['Eyes & forehead','Seeing, startle and the third eye',['Joe Hudson describes fear with big eyes and an open mouth, and anger with tight eyes and a closed mouth.','In an episode about the inner voice, a guest notes that many people carry tension around their eyes. The point between the eyebrows is the third eye, Dr. K\'s lens: observing from a little distance.']]},
 {id:'kaak',c:'throat',e:['woede','angst'],s:['fear','anger2'],
  nl:['Kaak & mond','Geluid laten komen',['Bij woede sluit de mond, bij angst gaat hij open. Joe zegt: tijdens angst wil je schreeuwen, erna wil je trillen.','Woede laat je volgens Joe het best los met je lijf, je stem en je geluid, niet alleen met praten.']],
  en:['Jaw & mouth','Letting sound come',['With anger the mouth closes, with fear it opens. Joe says: during fear you want to scream, afterwards you want to shake.','According to Joe, anger is best released with your body, your voice and your sounds, not just by talking.']]},
 {id:'keel',c:'throat',e:['woede','passief','machteloos'],s:['fluid','anger2','fear'],
  nl:['Keel','Wat niet gezegd wordt',['Joe vertelt over iemand met aanhoudende keelklachten: nadat die persoon in contact kwam met woede, veranderde de pijn in de keel.','Bij machteloosheid beschrijft Joe het gevoel van niet kunnen spreken of willen schreeuwen. Woede die je inslikt kan zijwaarts lekken als passieve agressie.']],
  en:['Throat','What goes unsaid',['Joe tells of someone with ongoing throat trouble: after that person got in touch with anger, the pain in their throat changed.','With helplessness, Joe describes the sense of being unable to speak or wanting to scream. Anger you swallow can leak sideways as passive aggression.']]},
 {id:'schouders',c:'solar',e:['controle','schaamte','machteloos','afwijzing','eenzaamheid'],s:['shame','helpless','anger2'],
  nl:['Schouders & bovenrug','Alles dragen en star blijven',['Joe beschrijft mensen die controleren om zich veilig te voelen: hun schouders zijn als stenen en ze zijn afgesneden van hun lijf. Die controle hangt samen met schaamte.','Wie alles alleen draagt ("het rust op mijn schouders") ontloopt volgens Joe vaak machteloosheid. Bij angst voor afwijzing na woede ziet hij de rug letterlijk buigen en mensen ineenzakken.','Let op: een uitspraak van Joe die de bovenrug direct aan kritisch zijn koppelt, hebben we nog niet in een controleerbaar transcript gevonden. Daarom staat die hier niet als feit.']],
  en:['Shoulders & upper back','Carrying it all and staying rigid',['Joe describes people who control in order to feel safe: their shoulders are like rocks and they are cut off from their body. That control is tied to shame.','Carrying everything alone ("it all rests on my shoulders") often means, says Joe, avoiding helplessness. With fear of rejection after anger, he sees the back literally bend and people collapse.','Note: we have not yet found a statement by Joe in a verifiable transcript that links the upper back directly to being critical. That is why it is not presented here as fact.']]},
 {id:'armen',c:'heart',e:['moeten'],s:['oblig'],
  nl:['Bovenarmen','Waar moeten zit',['In een coachingsessie over liefde en verplichting vraagt Joe waar de verplichting in het lijf zit. Het antwoord: in de borst en de bovenarmen. Verplichting spant volgens Joe de spieren aan en maakt je minder beweeglijk, terwijl liefde ruim en open voelt.']],
  en:['Upper arms','Where "have to" lives',['In a coaching session about love and obligation, Joe asks where the obligation sits in the body. The answer: in the chest and upper arms. Obligation, Joe says, tightens the muscles and makes you less responsive, while love feels expansive and open.']]},
 {id:'borst',c:'heart',e:['moeten','stress','overweldiging','gezien','onrust'],s:['oblig','kunsup','seen','overwhelm','kshame'],
  nl:['Borst & adem','Beklemming en ademruimte',['Verplichting wordt in de borst gevoeld (Joe, Love and Obligation). Dr. K noemt een beklemd gevoel op de borst als lichamelijke aanwijzing voor een emotie. Tara Howley beschrijft hoe mensen die gezien willen worden hun hart en borst beschermen.','Adem: Joe zegt dat langzame, gelijkmatige ademhaling je uit overweldiging kan halen. Dr. K raadt aan in de sensatie te ademen en weer uit te ademen, en noemt ademtechnieken zoals nadi shuddhi bij schaamte.']],
  en:['Chest & breath','Tightness and breathing room',['Obligation is felt in the chest (Joe, Love and Obligation). Dr. K names a tight chest as a physical clue to an emotion. Tara Howley describes how people who want to be seen guard their heart and chest.','Breath: Joe says slow, even breathing can bring you out of overwhelm. Dr. K suggests breathing into the sensation and out again, and mentions breathing techniques such as nadi shuddhi for shame.']]},
 {id:'hart',c:'heart',e:['liefde','rouw','verdoving','vreugde','schaamte'],s:['mw','fluid','shame'],
  nl:['Hart','Open of gesloten',['Joe noemt het hart je emotionele beleving: vreugde, liefde en tederheid. Als zijn hart zich sluit, doet het pijn. Een gesloten hart betekent dat je probeert niet te voelen; een open hart voelt alles.','Elke keer dat je hart openbreekt, wordt je vermogen om lief te hebben groter. En schaamte smelt volgens Joe met liefde.']],
  en:['Heart','Open or closed',['Joe calls the heart your emotional experience: joy, love and tenderness. When his heart closes down, it hurts. A closed heart means you are trying not to feel; an open heart feels everything.','Every time your heart breaks open, your capacity to love grows. And shame, Joe says, melts with love.']]},
 {id:'maag',c:'solar',e:['schaamte','gene','stress','opwinding','gezien'],s:['shame','kunsup','seen','sabot'],
  nl:['Maag & buik','De steek van schaamte',['Joe herinnert zich uit zijn jeugd een trap in zijn maag van schaamte. Het lichaam vertelt je volgens hem sneller dat je je schaamt dan je hoofd.','Dr. K noemt een put in je maag als aanwijzing voor een emotie. Tara Howley beschrijft het aanspannen van de buik. En Joe zegt dat winnen een opgewonden staat is in de buik, die mensen soms liever niet voelen.']],
  en:['Stomach & belly','The kick of shame',['Joe remembers a childhood kick of shame in his stomach. The body, he says, tells you that you\'re ashamed faster than your mind ever will.','Dr. K names a pit in your stomach as a clue to an emotion. Tara Howley describes clenching the gut. And Joe says winning is an aroused state in the gut that people sometimes would rather not feel.']]},
 {id:'rug',c:'root',e:['onrust','overweldiging','somberheid','veiligheid'],s:['anxiety','overwhelm','lessons','mw'],
  nl:['Onderrug & zenuwstelsel','Vechten, vluchten, bevriezen',['Joe noemt onrust het samenknijpen van levenskracht op het niveau van het zenuwstelsel. Bij overweldiging staat je systeem in vechten, vluchten of bevriezen.','Bevriezen of somberheid wijst volgens Joe vaak op ingehouden woede. Depressie beschrijft hij als langdurige dreiging, waarbij de aanval uiteindelijk van binnenuit komt. Een kalm zenuwstelsel heeft juist gezag in een ruimte.']],
  en:['Lower back & nervous system','Fight, flight, freeze',['Joe calls anxiety a constriction of life force at the level of the nervous system. In overwhelm your system is in fight, flight or freeze.','Freezing or low mood, Joe says, often points to held-back anger. He describes depression as a prolonged threat, where the attack eventually comes from within. A calm nervous system, by contrast, carries authority in a room.']]},
 {id:'bekken',c:'sacral',e:['genot','schaamte','verlangen'],s:['shame','fluid'],
  nl:['Bekken','Genieten en intimiteit',['Wie zich schaamt voor seks of eten, kan er volgens Joe niet volledig van genieten. Naarmate emoties weer mogen stromen, veranderen ook je seksualiteit en je genot.']],
  en:['Pelvis','Pleasure and intimacy',['If you feel ashamed of sex or food, Joe says you cannot fully enjoy them. As emotions are allowed to flow again, your sexuality and pleasure change too.']]},
 {id:'benen',c:'root',e:['angst','verdoving','machteloos'],s:['stages','fear','fluid'],
  nl:['Benen & spieren','Trillen en loslaten',['Joe zegt dat onderdrukte emotie in je spieren wordt vastgehouden: om een gevoel tegen te houden moet je een spier aanspannen. Jarenlang vasthouden kan leiden tot chronische pijn en stress.','Na angst wil je lichaam trillen. Joe wijst op honden die zich na schrik uitschudden om hun spieren los te laten. Wie verdooft, merkt dat het lichaam lijkt te verdwijnen.']],
  en:['Legs & muscles','Shaking and letting go',['Joe says suppressed emotion is held in your muscles: to stop a feeling you have to tighten a muscle. Holding for years can lead to chronic pain and stress.','After fear your body wants to shake. Joe points to dogs that shake themselves off after a scare to release their muscles. When you numb, the body seems to fade away.']]}
];

return {src,chakras,F,nodes,edges,body};
})();
