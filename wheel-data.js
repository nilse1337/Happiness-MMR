/* Emotiewiel + Zelfwaarde-dagboek: data (NL + EN).
   Wiel: 6 hoofdemoties → tweede laag → derde laag (naar het emotiewiel uit The Self-Worth Journal).
   Formaat kern: {k, c, nl, en, m:[[en, nl, rank|0, [[en, nl], [en, nl]]], ...]}
   rank = gekoppelde rank op de ladder (0 = geen koppeling). */
window.W=window.W||{};
W.wheel=[
{k:'fear',c:'#b48cf0',en:'Fear',nl:'Angst',m:[
 ['Scared','Bang',22,[['Helpless','Hulpeloos'],['Frightened','Bevreesd']]],
 ['Terror','Doodsangst',22,[['Panic','Paniek'],['Hysterical','Hysterisch']]],
 ['Insecure','Onzeker',21,[['Inferior','Minderwaardig'],['Inadequate','Tekortschietend']]],
 ['Nervous','Nerveus',14,[['Worried','Bezorgd'],['Anxious','Angstig']]],
 ['Horror','Afschuw',22,[['Mortified','Vernederd'],['Dread','Vrees']]]]},
{k:'anger',c:'#f2655f',en:'Anger',nl:'Boosheid',m:[
 ['Rage','Woede',19,[['Hate','Haat'],['Hostile','Vijandig']]],
 ['Exasperated','Getergd',10,[['Agitated','Opgefokt'],['Frustrated','Gefrustreerd']]],
 ['Irritable','Prikkelbaar',10,[['Aggravated','Geërgerd'],['Annoyed','Geïrriteerd']]],
 ['Envy','Afgunst',20,[['Resentful','Wrokkig'],['Jealous','Jaloers']]],
 ['Disgust','Walging',17,[['Contempt','Minachting'],['Revolted','Weerzin']]]]},
{k:'sadness',c:'#5f9cf0',en:'Sadness',nl:'Verdriet',m:[
 ['Suffering','Lijden',22,[['Agony','Kwelling'],['Hurt','Gekwetst']]],
 ['Sadness','Droefheid',22,[['Depressed','Neerslachtig'],['Sorrow','Smart']]],
 ['Disappointed','Teleurgesteld',12,[['Dismayed','Ontmoedigd'],['Displeased','Ontevreden']]],
 ['Shameful','Beschaamd',21,[['Regretful','Vol spijt'],['Guilty','Schuldig']]],
 ['Neglected','Verwaarloosd',21,[['Isolated','Geïsoleerd'],['Lonely','Eenzaam']]],
 ['Despair','Wanhoop',22,[['Grief','Rouw'],['Powerless','Machteloos']]]]},
{k:'surprise',c:'#45c2d2',en:'Surprise',nl:'Verrassing',m:[
 ['Stunned','Verbluft',0,[['Shocked','Geschokt'],['Dismayed','Ontsteld']]],
 ['Confused','Verward',13,[['Disillusioned','Ontgoocheld'],['Perplexed','Perplex']]],
 ['Amazed','Verbaasd',0,[['Astonished','Stomverbaasd'],['Awe-struck','Vol ontzag']]],
 ['Overcome','Overmand',11,[['Speechless','Sprakeloos'],['Astounded','Overdonderd']]],
 ['Moved','Ontroerd',0,[['Stimulated','Geïnspireerd'],['Touched','Geraakt']]]]},
{k:'joy',c:'#efe46e',en:'Joy',nl:'Vreugde',m:[
 ['Content','Tevreden',7,[['Pleased','Blij'],['Satisfied','Voldaan']]],
 ['Happy','Gelukkig',1,[['Amused','Geamuseerd'],['Delighted','Verrukt']]],
 ['Cheerful','Opgewekt',4,[['Jovial','Joviaal'],['Blissful','Gelukzalig']]],
 ['Proud','Trots',1,[['Triumphant','Triomfantelijk'],['Illustrious','Glorieus']]],
 ['Optimistic','Optimistisch',5,[['Eager','Gretig'],['Hopeful','Hoopvol']]],
 ['Enthusiastic','Enthousiast',3,[['Excited','Opgewonden'],['Zeal','Bezield']]],
 ['Elation','Uitgelaten',2,[['Euphoric','Euforisch'],['Jubilation','Jubelend']]],
 ['Enthralled','Gefascineerd',2,[['Enchanted','Betoverd'],['Rapture','Extase']]]]},
{k:'love',c:'#f0609a',en:'Love',nl:'Liefde',m:[
 ['Peaceful','Vredig',7,[['Satisfied','Vervuld'],['Relieved','Opgelucht']]],
 ['Tenderness','Tederheid',1,[['Compassionate','Meelevend'],['Caring','Zorgzaam']]],
 ['Desire','Verlangen',2,[['Infatuation','Verliefdheid'],['Passion','Passie']]],
 ['Longing','Hunkering',6,[['Attracted','Aangetrokken'],['Sentimental','Sentimenteel']]],
 ['Affectionate','Liefdevol',1,[['Fondness','Genegenheid'],['Romantic','Romantisch']]]]}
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
