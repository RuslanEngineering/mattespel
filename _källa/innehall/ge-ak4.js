/* ---------- Geografi åk 4 ---------- */
const G4_LAND = [["Skåne","Götaland"],["Blekinge","Götaland"],["Halland","Götaland"],["Småland","Götaland"],["Öland","Götaland"],["Gotland","Götaland"],["Västergötland","Götaland"],["Östergötland","Götaland"],["Bohuslän","Götaland"],["Dalsland","Götaland"],
  ["Uppland","Svealand"],["Södermanland","Svealand"],["Västmanland","Svealand"],["Närke","Svealand"],["Värmland","Svealand"],["Dalarna","Svealand"],
  ["Gästrikland","Norrland"],["Hälsingland","Norrland"],["Härjedalen","Norrland"],["Medelpad","Norrland"],["Jämtland","Norrland"],["Ångermanland","Norrland"],["Västerbotten","Norrland"],["Norrbotten","Norrland"],["Lappland","Norrland"]];
const G4_STLA = [["Malmö","Skåne"],["Karlskrona","Blekinge"],["Halmstad","Halland"],["Växjö","Småland"],["Visby","Gotland"],["Linköping","Östergötland"],["Uppsala","Uppland"],["Örebro","Närke"],["Karlstad","Värmland"],["Falun","Dalarna"],["Gävle","Gästrikland"],["Sundsvall","Medelpad"],["Östersund","Jämtland"],["Umeå","Västerbotten"],["Luleå","Norrbotten"],["Kiruna","Lappland"]];
const G4_VATTEN = GE_rader(`
Vilken är Sveriges största sjö? | Vänern | Vättern | Mälaren | Hjälmaren | Vänern är störst i Sverige och även störst inom EU.
Vilken är Sveriges näst största sjö? | Vättern | Vänern | Siljan | Storsjön | Vättern är lång, smal och djup.
Vid vilken stor sjö ligger Jönköping? | Vättern | Vänern | Mälaren | Siljan | Jönköping ligger vid Vätterns södra spets.
Vid vilken stor sjö ligger Karlstad? | Vänern | Vättern | Mälaren | Hjälmaren | Karlstad ligger där Klarälven rinner ut i Vänern.
Vilken sjö ligger väster om Stockholm? | Mälaren | Vänern | Siljan | Storsjön | I Stockholm möter Mälaren Östersjön.
I vilket landskap ligger sjön Siljan? | Dalarna | Skåne | Småland | Jämtland | Siljan ligger i Dalarna, i en krater efter ett meteoritnedslag.
Vid vilken sjö ligger Östersund? | Storsjön | Siljan | Vänern | Vättern | Storsjön i Jämtland sägs ha ett eget odjur.
Vilken älv rinner genom Göteborg? | Göta älv | Dalälven | Ume älv | Torne älv | Göta älv rinner från Vänern till havet i Göteborg.
Vilken älv rinner genom Umeå? | Umeälven | Göta älv | Klarälven | Dalälven | Umeå har fått sitt namn efter älven.
Vilken älv bildar gräns mot Finland? | Torne älv | Ångermanälven | Göta älv | Dalälven | Torne älv rinner längs gränsen vid Haparanda.
Vad heter havet mellan Sverige och Finland i norr? | Bottniska viken | Kattegatt | Skagerrak | Öresund | Bottniska viken är den norra delen av Östersjön.
Vad heter havet mellan Sverige och Danmarks fastland (Jylland)? | Kattegatt | Bottenviken | Ålands hav | Norska havet | Kattegatt ligger utanför Halland.
Vad heter sundet mellan Malmö och Köpenhamn? | Öresund | Kattegatt | Kalmarsund | Skagerrak | Öresundsbron går över Öresund.
Vad heter sundet mellan Öland och fastlandet? | Kalmarsund | Öresund | Skagerrak | Kattegatt | Ölandsbron går över Kalmarsund.
Vilken sorts vatten har Östersjön? | bräckt vatten | bara sötvatten | mycket salt vatten | destillerat vatten | Bräckt vatten är en blandning av sött och salt.
Vad kallas platsen där en älv börjar? | källa | mynning | delta | sund | Källan är början, mynningen är slutet.
Vad kallas platsen där en älv rinner ut i havet? | mynning | källa | fors | damm | Vid mynningen möter älven havet.
Vad kallas en grupp med många öar? | skärgård | halvö | fjord | delta | Stockholm har en stor skärgård.
Vad är en halvö? | land med vatten på tre sidor | land med vatten runt om | en sjö med en ö | ett berg i havet | En halvö sitter ihop med fastlandet på en sida.
Vilken kanal går från Vänern mot Östersjön? | Göta kanal | Suezkanalen | Panamakanalen | Kielkanalen | Göta kanal går från Vänern via Vättern till Östersjön.
Vilken ö är Sveriges näst största? | Öland | Gotland | Orust | Ven | Gotland är störst och Öland näst störst.
`);
const G4_RES = GE_rader(`
Vad bryter man i Kiruna? | järnmalm | kol | guld | salt | I Kiruna finns en av världens största underjordiska järnmalmsgruvor.
Vad tillverkas av järnmalm? | stål | glas | papper | plast | Malmen blir järn och sedan stål.
Vad tillverkas av granar och tallar? | papper och plank | stål | glas | bensin | Skogen ger timmer och pappersmassa.
Vad får vi från vattenkraftverk? | el | dricksvatten | fisk | bensin | Rinnande vatten driver turbiner som ger el.
Var ligger de flesta stora vattenkraftverken? | i Norrland | i Skåne | på Gotland | på Öland | De stora älvarna finns i norr.
Vilket landskap kallas Sveriges kornbod? | Skåne | Lappland | Härjedalen | Dalsland | Skåne har bördig jord och odlar mycket säd.
Varför kan man odla mer i Skåne än i Norrland? | längre växtsäsong och bördig jord | mer snö | fler berg | mindre sol | Växterna hinner växa längre i söder.
Vilken gruva i Dalarna är ett världsarv? | Falu koppargruva | Kirunagruvan | Zinkgruvan | Aitikgruvan | Falu gruva gav koppar och röd färg.
Vilken färg kommer från Falu gruva? | falurött | havsblått | solgult | grangrönt | Falu rödfärg syns på många svenska hus.
Vad är en naturresurs? | något användbart från naturen | en fabrik | en affär | en maskin | Skog, malm och vatten är naturresurser.
Vilken resurs är förnybar? | skog | olja | kol | järnmalm | Skogen växer upp igen om man planterar ny.
Vilken resurs är inte förnybar? | olja | vind | sol | rinnande vatten | Olja tar miljontals år att bildas.
Vad använder ett vindkraftverk? | vind | vatten | kol | olja | Vinden snurrar bladen.
Vad heter bergskedjan i väster? | Skanderna | Alperna | Uralbergen | Pyrenéerna | Skanderna kallas också fjällkedjan.
Vad formade Sveriges landskap för länge sedan? | inlandsisen | vulkaner | dinosaurier | ökenvindar | Isen slipade berg och lämnade åsar och stenblock.
Vad heter marken som höjer sig efter istiden? | landhöjning | jordbävning | erosion | översvämning | Isen tryckte ner marken. Nu reser den sig sakta.
Vad kallas en lång rygg av grus och sten från istiden? | rullstensås | sanddyn | vulkan | fjord | Åsarna bildades av smältvattnet från isen.
Vad kallas stora stenar som isen flyttade? | flyttblock | rullsten | grus | malm | Flyttblocken kan ligga mitt i skogen.
Vad heter gränsen ovanför vilken inga träd växer? | trädgränsen | polcirkeln | ekvatorn | snöbollen | På kalfjället är det för kallt för träd.
Var i Sverige kan man se midnattssol? | norr om polcirkeln | i Skåne | på Öland | i Småland | Där går solen inte ner mitt i sommaren.
Vilka har bedrivit renskötsel i norr sedan länge? | samerna | danskarna | vikingarna i Skåne | smålänningarna | Samerna är Sveriges urfolk.
`);
const G4_NORD = GE_rader(`
Vad heter Norges huvudstad? | Oslo | Bergen | Trondheim | Köpenhamn | Oslo ligger längst in i Oslofjorden.
Vad heter Danmarks huvudstad? | Köpenhamn | Århus | Oslo | Odense | Köpenhamn ligger på ön Själland.
Vad heter Finlands huvudstad? | Helsingfors | Åbo | Tammerfors | Tallinn | På finska heter staden Helsinki.
Vad heter Islands huvudstad? | Reykjavik | Akureyri | Oslo | Nuuk | Där bor de flesta islänningar.
Vad heter Nordens högsta berg på fastlandet? | Galdhøpiggen | Kebnekaise | Himmelbjerget | Hekla | Galdhøpiggen i Norge är 2 469 meter.
Vad heter Grönlands huvudstad? | Nuuk | Reykjavik | Tórshavn | Oslo | Grönland hör till Danmark men styr mycket själv.
Vad heter Färöarnas huvudstad? | Tórshavn | Nuuk | Bergen | Mariehamn | Färöarna ligger i Atlanten och hör till Danmark.
Vad heter Ålands huvudort? | Mariehamn | Visby | Åbo | Tórshavn | På Åland talar man svenska, men öarna hör till Finland.
Vad är en geysir? | en het källa som sprutar vatten | en glaciär | en fjord | en valart | På Island värms vattnet av jordens inre.
Hur värmer man många hus på Island? | med varmt vatten ur jorden | med kol | med olja | med ved | Det kallas geotermisk energi.
Vad är en fjord? | en djup havsvik mellan berg | en hög vulkan | en platt ö | en stor skog | Fjordarna grävdes ut av is.
Vad har gjort Norge rikt sedan 1970-talet? | olja och gas | guld | bomull | kaffe | Oljan finns under havets botten.
Vilket nordiskt land är plattast? | Danmark | Norge | Sverige | Island | Danmarks högsta punkt är bara cirka 170 meter.
Vad odlar och föder man mycket upp i Danmark? | säd och grisar | ris och bufflar | vindruvor och får | bananer | Danmark har mycket åkermark.
Vilket nordiskt land gränsar längst till Ryssland? | Finland | Norge | Sverige | Danmark | Finlands gräns mot Ryssland är över 1 300 km.
Vilken fisk odlas det mycket av i Norge? | lax | gädda | abborre | ål | Laxen odlas i kassar i fjordarna.
Vilket hav ligger väster om Norge? | Norska havet | Östersjön | Bottenviken | Medelhavet | Norska havet är en del av Atlanten.
Vilken varm havsström gör Norges kust isfri? | Golfströmmen | Humboldtströmmen | Labradorströmmen | Ekvatorströmmen | Golfströmmen för med sig varmt vatten över Atlanten.
Vilket språk är inte nära släkt med svenska? | finska | norska | danska | isländska | Finska hör till en annan språkfamilj.
Vad heter nordiska ländernas samarbete? | Nordiska rådet | FN | Nato | EU | Nordiska rådet bildades 1952.
Vad är störst i Norden till ytan? | Grönland | Sverige | Finland | Island | Grönland är världens största ö.
`);
const G4_TECKEN = GE_rader(`
Vad visar kartans skala? | hur mycket kartan är förminskad | var norr är | vem som ritat kartan | hur gammal kartan är | 1:10 000 betyder att allt är 10 000 gånger större i verkligheten.
Vad förklarar kartans symboler? | teckenförklaringen | skalan | kompassen | registret | Teckenförklaringen visar vad färger och tecken betyder.
Vad visar höjdkurvor på en karta? | hur högt marken ligger | hur varmt det är | var folk bor | var vägarna går | Täta kurvor betyder brant mark.
Hur ser branta backar ut med höjdkurvor? | kurvorna ligger tätt | kurvorna ligger glest | det finns inga kurvor | kurvorna är blå | Ju tätare kurvor, desto brantare.
Vilken karta visar länder och gränser? | politisk karta | väderkarta | geologisk karta | orienteringskarta | En politisk karta visar länder, gränser och städer.
Vilken karta visar bara ett ämne, till exempel nederbörd? | tematisk karta | politisk karta | jordglob | flygfoto | Tematiska kartor har ett särskilt tema.
Vad slår man upp i registret i en atlas? | var en plats finns | vad en symbol betyder | vem som bor där | vad maten kostar | Registret anger sida och ruta.
`);
const GEN = {
  stader(){ const [s, b, f] = GE_stad(Object.keys(GE_STADER)); 
    if (Math.random() < .6) return GE_H("Vilken stad är den röda pricken?", s, f, `Den röda pricken är <b>${s}</b>.`, b);
    const x = GE_par(G4_STLA, a => `I vilket landskap ligger <b>${a}</b>?`, a => `Vilken stad ligger i <b>${a}</b>?`, p => `<b>${p[0]}</b> ligger i <b>${p[1]}</b>.`); return GE_H(...x); },
  landskap(){ const [l, d] = pick(G4_LAND); return GE_H(`I vilken landsdel ligger <b>${l}</b>?`, d, ["Götaland","Svealand","Norrland"], `<b>${l}</b> hör till <b>${d}</b>.`, "", 3); },
  vatten(){ return GE_radH(G4_VATTEN); },
  resurser(){ return GE_radH(G4_RES); },
  karta(){ const t = Math.random(); if (t < .3) return GE_radH(G4_TECKEN);
    if (t < .6) { const x = GE_ruta(); return GE_H(`I vilken ruta finns ${x.sak[1]}?`, x.ratt, x.fel, `Bokstaven först, sedan siffran: <b>${x.ratt}</b>.`, x.bild); }
    return GE_skala([1000, 10000, 100000], 9); },
  norden(){ return GE_radH(G4_NORD); }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"stader", name:"Prickplaneten", desc:"Svenska städer på kartan", color:"radial-gradient(circle at 30% 30%,#ffb3a0,#c4391f)", gens:["stader"]},
  {id:"landskap", name:"Landskapsmånen", desc:"25 landskap, 3 landsdelar", color:"radial-gradient(circle at 30% 30%,#d2f7a6,#4d9a2a)", gens:["landskap"]},
  {id:"vatten", name:"Sjöstjärnan", desc:"Sjöar, älvar och hav", color:"radial-gradient(circle at 30% 30%,#a6e4ff,#1f6fd0)", gens:["vatten"]},
  {id:"resurser", name:"Malmasteroiden", desc:"Naturresurser och istiden", color:"radial-gradient(circle at 30% 30%,#e0d0bf,#7d5a3c)", gens:["resurser"]},
  {id:"karta", name:"Kartkometen", desc:"Rutnät, tecken och skala", color:"radial-gradient(circle at 30% 30%,#fff0b8,#d69a2e)", gens:["karta"]},
  {id:"norden", name:"Norrskensringen", desc:"Nordens länder", color:"radial-gradient(circle at 30% 30%,#c9ffe9,#2aa584)", gens:["norden"]},
  {id:"storm", name:"Geostormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {stader:"Svenska städer", landskap:"Landskap och landsdelar", vatten:"Sjöar, älvar och hav", resurser:"Naturresurser och istiden", karta:"Läsa kartan", norden:"Norden"};
