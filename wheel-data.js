/* Emotiewiel + Zelfwaarde-dagboek: data (NL + EN).
   Wiel: 6 hoofdemoties → tweede laag → derde laag (naar het emotiewiel uit The Self-Worth Journal).
   Formaat kern: {k, c, nl, en, r?, m:[[en, nl, rank|0, [[en, nl, rank?], ...]], ...]}
   rank = gekoppelde rank op de cirkel (0 = geen koppeling). Een derde laag zonder eigen rank
   neemt de rank van de tweede laag over; r = rank van de hoofdemotie zelf (Verrassing heeft er geen).
   Lijsten alleen aanvullen aan het eind: bestaande indexen worden gebruikt in logboek, dagboek en W.arch.
   Aangevuld met de emotielijst van bylizet.nl (alleen de namen). */
window.W=window.W||{};
W.wheel=[
{k:'fear',c:'#b48cf0',en:'Fear',nl:'Angst',r:22,m:[
 ['Scared','Bang',22,[['Helpless','Hulpeloos'],['Frightened','Bevreesd'],['Terrified','Doodsbang'],['Threatened','Bedreigd'],['Shaky','Beverig']]],
 ['Terror','Doodsangst',22,[['Panic','Paniek'],['Hysterical','Hysterisch'],['Panicky','Paniekerig']]],
 ['Insecure','Onzeker',21,[['Inferior','Minderwaardig'],['Inadequate','Tekortschietend'],['Worthless','Waardeloos'],['Useless','Nutteloos'],['Dependent','Afhankelijk'],['Shy','Verlegen']]],
 ['Nervous','Nerveus',14,[['Worried','Bezorgd'],['Anxious','Angstig'],['Jittery','Zenuwachtig'],['Tense','Gespannen'],['Restless','Onrustig'],['Rushed','Gejaagd'],['Stifled','Benauwd']]],
 ['Horror','Afschuw',22,[['Mortified','Vernederd'],['Dread','Vrees'],['Horror','Horror']]],
 ['Uneasy','Ongemakkelijk',14,[['Discomfort','Ongemak'],['Ill at ease','Onbehaaglijk']]]]},
{k:'anger',c:'#f2655f',en:'Anger',nl:'Boosheid',r:17,m:[
 ['Rage','Woede',19,[['Hate','Haat'],['Hostile','Vijandig'],['Furious','Woedend'],['Angry','Boos',17],['Mad','Kwaad',17]]],
 ['Exasperated','Getergd',10,[['Agitated','Opgefokt'],['Frustrated','Gefrustreerd'],['Impatient','Ongeduldig'],['Worked up','Geagiteerd']]],
 ['Irritable','Prikkelbaar',10,[['Aggravated','Geërgerd'],['Annoyed','Geïrriteerd'],['Grumpy','Chagrijnig'],['On edge','Geprikkeld']]],
 ['Envy','Afgunst',20,[['Resentful','Wrokkig'],['Jealous','Jaloers']]],
 ['Disgust','Walging',17,[['Contempt','Minachting'],['Revolted','Weerzin']]],
 ['Blame','Schuld geven',15,[['Accusing','Verwijtend'],['Used','Gebruikt']]],
 ['Revenge','Wraak',18,[['Vengeful','Wraakzuchtig'],['Bitter','Verbitterd']]]]},
{k:'sadness',c:'#5f9cf0',en:'Sadness',nl:'Verdriet',r:22,m:[
 ['Suffering','Lijden',22,[['Agony','Kwelling'],['Hurt','Gekwetst'],['Aching','Smartelijk'],['Miserable','Miserabel']]],
 ['Sadness','Droefheid',22,[['Depressed','Neerslachtig'],['Sorrow','Smart'],['Depression','Depressie'],['Sad','Verdrietig'],['Sorrowful','Bedroefd'],['Mournful','Treurig'],['Glum','Triest'],['Gloomy','Somber']]],
 ['Disappointed','Teleurgesteld',12,[['Dismayed','Ontmoedigd'],['Displeased','Ontevreden'],['Unhappy','Ongelukkig'],['Pessimistic','Pessimistisch',9],['Discouraged','Moedeloos',16],['Dejected','Bedrukt',16]]],
 ['Shameful','Beschaamd',21,[['Regretful','Vol spijt'],['Guilty','Schuldig'],['Ashamed','Schaamtevol']]],
 ['Neglected','Verwaarloosd',21,[['Isolated','Geïsoleerd'],['Lonely','Eenzaam'],['Rejected','Afgewezen'],['Betrayed','Verraden']]],
 ['Despair','Wanhoop',22,[['Grief','Rouw'],['Powerless','Machteloos'],['Hopeless','Wanhopig'],['Distraught','Overstuur']]],
 ['Tired','Moe',16,[['Exhausted','Uitgeput'],['Listless','Futloos'],['Sleepy','Slaperig',8]]],
 ['Boredom','Verveling',8,[['Bored','Verveeld'],['Detached','Koel'],['Cold','Koud']]]]},
{k:'surprise',c:'#45c2d2',en:'Surprise',nl:'Verrassing',m:[
 ['Stunned','Verbluft',11,[['Shocked','Geschokt'],['Dismayed','Ontsteld'],['Startled','Geschrokken'],['Taken aback','Onthutst'],['Appalled','Ontzet'],['Bewildered','Verbijsterd']]],
 ['Confused','Verward',13,[['Disillusioned','Ontgoocheld'],['Perplexed','Perplex'],['Doubt','Twijfel']]],
 ['Amazed','Verbaasd',3,[['Astonished','Stomverbaasd'],['Awe-struck','Vol ontzag'],['Wonder','Verwonderd'],['Breathless','Ademloos'],['Admiration','Bewondering',1]]],
 ['Overcome','Overmand',11,[['Speechless','Sprakeloos'],['Astounded','Overdonderd'],['Overwhelmed','Overweldigd']]],
 ['Moved','Ontroerd',1,[['Stimulated','Geïnspireerd'],['Touched','Geraakt'],['Aesthetic appreciation','Esthetische waardering']]],
 ['Curious','Nieuwsgierig',3,[['Interest','Interesse'],['Intrigued','Benieuwd']]]]},
{k:'joy',c:'#efe46e',en:'Joy',nl:'Vreugde',r:1,m:[
 ['Content','Tevreden',7,[['Pleased','Blij'],['Satisfied','Voldaan'],['Gratified','Bevredigd'],['Comfortable','Comfortabel'],['Cosy','Behaaglijk'],['Pleasant','Plezierig'],['Smug','Zelfvoldaan']]],
 ['Happy','Gelukkig',1,[['Amused','Geamuseerd'],['Delighted','Verrukt'],['Overjoyed','Dolblij'],['Pleasure','Plezier'],['Fun','Vermaak'],['Heavenly','Zalig']]],
 ['Cheerful','Opgewekt',4,[['Jovial','Joviaal'],['Blissful','Gelukzalig'],['Playful','Jolig'],['Bubbly','Bruisend'],['Sparkling','Sprankelend'],['Lively','Levendig'],['Young','Jong']]],
 ['Proud','Trots',1,[['Triumphant','Triomfantelijk'],['Illustrious','Glorieus'],['Competent','Competent'],['Strong','Sterk'],['Confident','Zelfverzekerd'],['Worthy','Waardevol']]],
 ['Optimistic','Optimistisch',5,[['Eager','Gretig'],['Hopeful','Hoopvol',6],['Positive expectation','Positieve verwachting',4],['Belief','Geloof',4],['Carefree','Onbezorgd']]],
 ['Enthusiastic','Enthousiast',3,[['Excited','Opgewonden'],['Zeal','Bezield'],['Energetic','Energiek'],['Exuberant','Onstuimig']]],
 ['Elation','Uitgelaten',2,[['Euphoric','Euforisch'],['Jubilation','Jubelend'],['Ecstatic','Extatisch'],['Thrilled','Opgetogen']]],
 ['Enthralled','Gefascineerd',2,[['Enchanted','Betoverd'],['Rapture','Extase']]],
 ['Empowered','Krachtig',1,[['Empowerment','Empowerment'],['Freedom','Vrijheid'],['Knowledge','Kennis']]]]},
{k:'love',c:'#f0609a',en:'Love',nl:'Liefde',r:1,m:[
 ['Peaceful','Vredig',7,[['Satisfied','Vervuld'],['Relieved','Opgelucht'],['Calm','Kalm'],['Tranquil','Rustig'],['Relaxed','Ontspannen'],['Safe','Veilig'],['Still','Stil'],['Whole','Geïntegreerd']]],
 ['Tenderness','Tederheid',1,[['Compassionate','Meelevend'],['Caring','Zorgzaam'],['Gentle','Zacht'],['Mild','Zachtmoedig'],['Sympathy','Sympathie'],['Sensitive','Gevoelig'],['Empathic pain','Empathische pijn',12]]],
 ['Desire','Verlangen',2,[['Infatuation','Verliefdheid'],['Passion','Passie'],['Ardent','Vurig'],['Arousal','Opwinding'],['Sexual arousal','Seksuele opwinding']]],
 ['Longing','Hunkering',6,[['Attracted','Aangetrokken'],['Sentimental','Sentimenteel'],['Nostalgia','Nostalgie'],['Wistful','Weemoedig'],['Melancholy','Melancholiek',12]]],
 ['Affectionate','Liefdevol',1,[['Fondness','Genegenheid'],['Romantic','Romantisch'],['Adoration','Adoratie'],['Loved','Geliefd'],['Connected','Verbonden'],['Accepted','Geaccepteerd'],['Trusting','Vertrouwd']]],
 ['Grateful','Dankbaar',1,[['Appreciation','Waardering'],['Thankful','Erkentelijk']]]]}
];
/* Archetypes: volgorde = id. pillar verwijst naar W.<taal>.P */
W.arch=[
 {id:'care',pillar:'boundaries',core:'fear'},
 {id:'peace',pillar:'boundaries',core:'fear'},
 {id:'perf',pillar:'promises',core:'sadness',m:3},
 {id:'ctrl',pillar:'values',core:'fear'},
 {id:'avoid',pillar:'evidence',core:'sadness'},
 {id:'numb',pillar:'presence',core:'surprise',m:3}
];

/* Aanvulling uit het tweede emotiewiel (dec 2026). Alleen achteraan toegevoegd, zodat opgeslagen indexen blijven kloppen.
   Woorden die al bestonden (of hetzelfde betekenen) zijn niet opnieuw toegevoegd. */
(function(){
 const core=k=>W.wheel.find(c=>c.k===k), mid=(k,nl)=>core(k).m.find(m=>m[1]===nl);
 const leaves=(k,nl,ls)=>mid(k,nl)[3].push(...ls);
 core('anger').m.push(
  ['Aggressive','Agressief',19,[['Provoked','Uitgedaagd'],['Enraged','Razend']]],
  ['Distant','Afstandelijk',15,[['Withdrawn','Teruggetrokken'],['Suspicious','Wantrouwig']]],
  ['Critical','Kritisch',15,[['Skeptical','Sceptisch'],['Sarcastic','Sarcastisch'],['Judgmental','Oordelend']]],
  ['Humiliated','Gekrenkt',18,[['Ridiculed','Belachelijk gemaakt'],['Disrespected','Niet gerespecteerd']]],
  ['Disapproval','Afkeuring',17,[['Embarrassed','Gegeneerd'],['Aversion','Afkeer']]]);
 leaves('anger','Walging',[['Revulsion','Afgrijzen'],['Detestable','Verfoeilijk']]);
 core('fear').m.push(['Avoidance','Vermijding',14,[['Hesitant','Aarzelend'],['Evasive','Ontwijkend']]]);
 leaves('fear','Onzeker',[['Weak','Zwak'],['Insignificant','Onbelangrijk']]);
 leaves('sadness','Verwaarloosd',[['Ignored','Genegeerd'],['Victimized','Benadeeld'],['Abandoned','Verlaten'],['Excluded','Buitengesloten'],['Persecuted','Vervolgd']]);
 leaves('sadness','Droefheid',[['Empty','Leeg']]);
 leaves('sadness','Verveling',[['Apathetic','Apathisch'],['Indifferent','Onverschillig']]);
 leaves('surprise','Nieuwsgierig',[['Inquisitive','Onderzoekend']]);
 leaves('joy','Enthousiast',[['Stimulated','Gestimuleerd']]);
 leaves('joy','Trots',[['Important','Belangrijk'],['Respected','Gerespecteerd']]);
 leaves('joy','Krachtig',[['Courageous','Moedig'],['Provocative','Uitdagend']]);
 leaves('joy','Optimistisch',[['Open','Open']]);
 leaves('love','Liefdevol',[['Intimate','Intiem']]);
})();
