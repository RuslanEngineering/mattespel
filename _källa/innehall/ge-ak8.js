/* ---------- Geografi åk 8 ---------- */
const G8_BEF = GE_rader(`
nativitet | antal födda per 1 000 invånare och år
mortalitet | antal döda per 1 000 invånare och år
migration | att människor flyttar mellan platser eller länder
emigration | att flytta ut från ett land
immigration | att flytta in till ett land
medellivslängd | hur gammal en person i genomsnitt väntas bli
fertilitet | hur många barn en kvinna i genomsnitt föder
befolkningstäthet | antal invånare per kvadratkilometer
demografi | läran om befolkningen och hur den förändras
folkökning | att befolkningen växer genom födslar eller inflyttning
flykting | en person som måste fly från förföljelse eller krig
befolkningspyramid | ett diagram över ålder och kön i en befolkning
`);
const G8_BEFR = GE_rader(`
Ungefär hur många människor lever på jorden? | över 8 miljarder | 800 miljoner | 3 miljarder | 80 miljarder | FN räknar med att vi passerade 8 miljarder i november 2022.
Vilket land har flest invånare i världen? | Indien | USA | Ryssland | Indonesien | Indien gick om Kina omkring 2023.
Hur ser en befolkningspyramid ut i ett land där det föds många barn? | bred bas och smal topp | smal bas och bred topp | helt rak | upp och ner | Många unga ger en bred bas.
Vad händer i den demografiska övergången? | både födelsetal och dödstal sjunker över tid | alla flyttar till landet | dödstalet stiger hela tiden | ingen flyttar | Först sjunker dödstalet och sedan födelsetalet.
Vad är en push-faktor? | något som får människor att lämna en plats | något som lockar till en plats | en transport | en gränskontroll | Krig, fattigdom och torka är push-faktorer.
Vad är en pull-faktor? | något som lockar människor till en plats | något som driver bort människor | en naturkatastrof | en tull | Jobb, trygghet och utbildning är pull-faktorer.
`);
const G8_STAD = GE_rader(`
Vad är urbanisering? | att en allt större andel bor i städer | att fler flyttar till landet | att städer rivs | att skog planteras | Mer än hälften av jordens befolkning bor i städer.
Vad kallas en stad med över 10 miljoner invånare? | megastad | förort | metropolby | småstad | Tokyo, Delhi och Shanghai är megastäder.
Vad är ett slumområde? | ett tätt område med dåliga bostäder och brist på vatten och avlopp | ett villaområde | ett industriområde | ett centrum med dyra hus | FN vill att alla ska ha säkra bostäder.
Vad är segregation i en stad? | att olika grupper bor åtskilda | att alla bor blandat | att staden växer | att bilar förbjuds | Det kan bero på inkomst eller bakgrund.
Vad är gentrifiering? | ett område rustas upp, blir dyrare och fattigare flyttar | ett område överges | en stad blir mindre | nya vägar byggs | Priserna stiger när området blir populärt.
Vad är infrastruktur? | vägar, järnvägar, el, vatten och nät | bara hus | bara parker | människor i en stad | Samhället behöver infrastruktur för att fungera.
Varför uppstod många gamla städer vid floder och kuster? | transporter och handel var lätta | det var kallare | marken var dyr | utsikten var fin | Vatten gav transport, mat och skydd.
Vad är förtätning? | man bygger mer inom staden | man river staden | man bygger längre ut | man planterar skog | Det sparar åkermark och ger kortare resor.
Vad är urban sprawl? | staden breder ut sig glest | staden krymper | staden byggs på höjden | staden blir en ö | Det ökar ofta bilåkandet.
Vad är pendling? | att resa regelbundet mellan hem och jobb | att flytta utomlands | att gå på semester | att byta jobb | Många pendlar från förorter till centrum.
Vad är en satellitstad? | en stad som är beroende av en större stad i närheten | en rymdstation | en stad utan vägar | en huvudstad | Många som bor där pendlar.
Vad är en värmeö? | staden är varmare än omgivningen | en ö i tropikerna | ett badhus | en vulkanö | Asfalt och hus lagrar värme.
Vad kan minska luftföroreningar i städer? | kollektivtrafik och cykelbanor | fler bilar | färre träd | större parkeringar | Mindre biltrafik ger renare luft.
Vad är landsbygdsavfolkning? | att många flyttar från landsbygden | att fler flyttar till landsbygden | att skog växer | att byar slås ihop | Skolor och affärer kan då läggas ner.
Vilken stad brukar räknas som en av världens största? | Tokyo | Oslo | Canberra | Bern | Tokyoområdet har över 35 miljoner invånare.
Var växer städerna snabbast i dag? | i Afrika och Asien | i Norden | i Oceanien | på Island | Där är befolkningen ung och många flyttar in.
Vad är en hamnstads största fördel? | billiga transporter till sjöss | mindre regn | bättre jord | färre invånare | Det mesta av världshandeln går med fartyg.
Vad är grön infrastruktur i en stad? | parker, träd och gröna tak | gröna hus | miljöbilar | golfbanor av plast | Den svalkar och tar hand om regnvatten.
Vad är informell sektor? | jobb utan kontrakt och skatt | statliga jobb | jobb på bank | jobb i skolan | Gatuförsäljare är ett exempel.
Vad är stadsplanering? | att bestämma hur marken i staden ska användas | att rita vykort | att städa gatorna | att räkna turister | Kommunerna gör detaljplaner i Sverige.
`);
const G8_HANDEL = GE_rader(`
globalisering | länder och människor knyts samman genom handel, resor och kommunikation
import | varor och tjänster som köps från andra länder
export | varor och tjänster som säljs till andra länder
tull | avgift på varor som passerar en gräns
frihandel | handel mellan länder utan tullar och hinder
multinationellt företag | företag som har verksamhet i flera länder
råvara | obearbetat material från naturen, som malm eller timmer
primärnäring | jordbruk, skogsbruk, fiske och gruvor
sekundärnäring | industri som förädlar råvaror till produkter
tertiärnäring | tjänster som vård, skola, handel och transport
outsourcing | att låta ett annat företag, ofta i ett annat land, göra arbetet
handelsbalans | skillnaden mellan ett lands export och import
monokultur | odling av bara en enda gröda på stora ytor
`);
const G8_LEV = GE_rader(`
Vad mäter HDI? | hälsa, utbildning och inkomst | bara inkomst | antal bilar | nederbörd | HDI betyder Human Development Index och tas fram av FN.
Vad är BNP? | värdet av allt som produceras i ett land under ett år | antal invånare | landets yta | landets skulder | BNP per person används för att jämföra länder.
Varför räcker inte BNP per person för att beskriva välfärd? | det visar inte hur pengarna är fördelade | det är alltid fel | det mäter bara skog | det räknar bara barn | Få kan ha mycket medan många har lite.
Vad är absolut fattigdom? | att inte ha råd med det nödvändigaste, som mat och bostad | att ha mindre än grannen | att sakna bil | att hyra sin bostad | Världsbanken har en gräns för extrem fattigdom.
Vad är relativ fattigdom? | att ha mycket mindre än de flesta i samma land | att svälta | att sakna hem | att bo på landet | Den finns även i rika länder.
Vad är läskunnighet? | andelen som kan läsa och skriva | antalet böcker | antalet skolor | betyg i språk | Läskunnighet är viktig för ett lands utveckling.
Vad visar barnadödlighet? | hur många barn som dör före fem års ålder | hur många barn som föds | hur många som går i skola | hur långa barn är | Siffran säger mycket om vård, mat och vatten.
Vad har hänt med extrem fattigdom i världen sedan 1990? | den har minskat mycket | den har fördubblats | den är oförändrad | den har försvunnit helt | Störst förändring har skett i Asien.
Varför är flickors skolgång viktig för utvecklingen? | den ger bättre hälsa, inkomst och färre barnäktenskap | den gör skolan dyrare | den ökar barnadödligheten | den påverkar inget | Utbildade föräldrar har ofta friskare barn.
Vad är bistånd? | stöd från ett land till ett annat | lån till bilköp | skatt på mat | handel med vapen | Det kan vara pengar, kunskap eller varor.
Vad är katastrofbistånd? | snabb hjälp med mat, vatten och vård | lån i 20 år | hjälp med reklam | stöd till idrott | Det ges efter till exempel jordbävningar och krig.
Vad är mikrolån? | små lån till människor som vill starta företag | lån till stora banker | lån mellan länder | studielån | Det kan räcka till en symaskin eller några djur.
Vad är undernäring? | att få i sig för lite energi eller näring | att äta för mycket | att bara dricka vatten | att äta grönt | Krig och torka är vanliga orsaker.
Vad är den vanligaste orsaken till hunger i dag? | fattigdom och konflikter | att jorden inte ger någon mat | för många affärer | för mycket regn överallt | Det produceras tillräckligt med mat i världen, men den är ojämnt fördelad.
Vad kallas länder med lägst inkomst och utveckling enligt FN? | minst utvecklade länder | industriländer | BRICS | G7 | Många av dem ligger i Afrika söder om Sahara.
Vad är korruption? | att missbruka makt för egen vinning | att handla rättvist | att betala skatt | att rösta | Korruption gör det svårare att bekämpa fattigdom.
Vad är kolonialism? | att ett land styr och utnyttjar ett annat område | att länder handlar fritt | att länder går med i FN | att folk röstar | Den påverkar gränser och ekonomi än i dag.
Vad ger rent vatten och toaletter för effekt? | färre sjukdomar | mer regn | fler vulkaner | lägre folkmängd | Smutsigt vatten sprider till exempel kolera.
Vad är jämställdhet? | att kvinnor och män har samma rättigheter och möjligheter | att alla är lika långa | att alla tjänar olika | att länder är lika stora | Det är mål nummer 5 i Agenda 2030.
Vad är en skuldfälla för ett land? | så stora lån att räntorna tränger ut skola och vård | för mycket export | för låg skatt på glass | för många turister | En del länder har fått skulder avskrivna.
`);
const G8_RES = GE_rader(`
Vilket land producerar mest kakao? | Elfenbenskusten | Brasilien | Indien | Kenya | Elfenbenskusten och Ghana står för en stor del av världens kakao.
Vilket land odlar mest kaffe? | Brasilien | Italien | Kina | Marocko | Vietnam är näst störst.
Vilket land har mycket av världens litium i saltöknar? | Chile | Sverige | Egypten | Japan | Litium behövs i batterier.
Vilket land bryter mest kobolt? | Kongo-Kinshasa | Norge | Spanien | Japan | Kobolt används i batterier, och arbetsvillkoren är ofta farliga.
Vilken region har störst oljereserver? | Mellanöstern | Norden | Sydeuropa | Centralamerika | Saudiarabien, Irak och Iran har mycket olja.
Vad används sällsynta jordartsmetaller till? | elektronik och vindkraftverk | bröd | papper | glasflaskor | Kina dominerar brytningen.
Vad är palmolja och varför diskuteras den? | en olja vars odlingar ofta ersätter regnskog | en sorts bensin | en parfym | en olja från fisk | Indonesien och Malaysia odlar mest.
Vad är den vanligaste orsaken till avskogning i Amazonas? | boskapsuppfödning | skidorter | snöskred | stadsparker | Skog röjs för bete och sojaodling.
Vad används mest sötvatten till i världen? | jordbruk | hushåll | badhus | industri | Jordbruket använder ungefär 70 %.
Hur mycket vatten går ungefär åt för att göra en bomulls-T-shirt? | cirka 2 700 liter | 5 liter | 50 liter | 1 miljon liter | Bomull är en törstig gröda.
Vad är virtuellt vatten? | vatten som gått åt för att producera en vara | vatten i datorspel | vatten i moln | havsvatten | Ett kilo nötkött kräver många tusen liter.
Vad är fördelen med containerfartyg? | stora mängder varor fraktas billigt | de är snabbast av allt | de behöver inga hamnar | de släpper inte ut något | Containern gjorde världshandeln mycket billigare.
Vilken kanal är viktigast för sjöfart mellan Asien och Europa? | Suezkanalen | Göta kanal | Panamakanalen | Kielkanalen | År 2021 fastnade fartyget Ever Given där.
Vilken exportvara är viktig för Sverige? | maskiner och fordon | bananer | olja ur egen mark | ris | Sverige exporterar också läkemedel, papper och stål.
Vad är risken när ett land exporterar nästan bara en råvara? | ekonomin blir sårbar när priset faller | priset stiger alltid | landet blir större | tullen försvinner | Därför försöker länder ha flera näringar.
Vad är förädling? | en råvara görs om till en mer värd produkt | en vara slängs | en vara hyrs ut | en råvara grävs ner | Timmer blir möbler, malm blir stål.
Vad är storskaligt jordbruk? | stora ytor med maskiner och få arbetare | en familjs trädgård | odling på balkong | jakt | Det ger stora skördar men kan skada den biologiska mångfalden.
Vad är självhushåll? | man odlar det man själv behöver | man handlar allt | man exporterar allt | man arbetar i fabrik | Det är vanligt i delar av Afrika och Asien.
Var tillverkas en stor del av världens kläder? | i Asien | i Norden | på Grönland | i Oceanien | Kina, Bangladesh och Vietnam är stora producenter.
Vad är cirkulär ekonomi? | material används om och om igen | varor slängs snabbt | pengar trycks | allt importeras | Laga, återanvänd och återvinn.
`);
const G8_KART = GE_rader(`
Vad är GIS? | system där data kopplas till kartor | en kompass | en vulkantyp | ett flygplan | GIS betyder geografiska informationssystem.
Vad är en koropletkarta? | karta där områden färgas efter ett värde | karta med höjdkurvor | karta över en skog | en rund karta | Mörkare färg betyder ofta högre värde.
Vad visar en karta med proportionella cirklar? | mängder – större cirkel är större värde | höjd över havet | temperatur | tidszoner | Den passar till exempel för folkmängd i städer.
Varför blir världskartor alltid förvrängda? | en rund yta görs platt | de trycks för litet | haven rör sig | färgen kryper | Man kan bevara form eller yta, men inte allt.
Vilket problem har Mercators projektion? | områden nära polerna ser för stora ut | Afrika ser för stort ut | haven saknas | länderna byter plats | Grönland ser lika stort ut som Afrika men är cirka 14 gånger mindre.
Vad är fjärranalys? | att samla data med satelliter och flygplan | att intervjua folk | att gräva i marken | att gissa | Man kan följa skövling, is och skördar.
`);
const GEN = {
  befolkning(){ return Math.random() < .75 ? GE_begrepp(G8_BEF) : GE_radH(G8_BEFR); },
  stad(){ return GE_radH(G8_STAD); },
  handel(){ return GE_begrepp(G8_HANDEL); },
  levnad(){ return GE_radH(G8_LEV); },
  resurser(){ return GE_radH(G8_RES); },
  kartor(){ if (Math.random() < .35) return GE_radH(G8_KART);
    const y = pick([10, 20, 50, 100, 200, 400]), t = pick([5, 10, 20, 25, 50, 80, 120, 300]), b = y * t;
    return GE_H(`Ett område är ${y} km² och har ${String(b).replace(/\B(?=(\d{3})+$)/g, " ")} invånare.<br>Vad är befolkningstätheten?`, `${t} inv/km²`, [t * 10, t / 5, t * 2, t + 15].map(x => `${fmt(x)} inv/km²`), `Dela invånarna med ytan: ${b} / ${y} = <b>${t} inv/km²</b>.`); }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"befolkning", name:"Befolkningsplaneten", desc:"Födda, döda och flyttar", color:"radial-gradient(circle at 30% 30%,#ffc6a8,#c4541f)", gens:["befolkning"]},
  {id:"stad", name:"Megastadsmånen", desc:"Urbanisering och stadsliv", color:"radial-gradient(circle at 30% 30%,#d9d2e8,#6b5b95)", gens:["stad"]},
  {id:"handel", name:"Handelsrutten", desc:"Globalisering och näringar", color:"radial-gradient(circle at 30% 30%,#ffe29a,#d68a1c)", gens:["handel"]},
  {id:"levnad", name:"Välfärdsstjärnan", desc:"Levnadsvillkor i världen", color:"radial-gradient(circle at 30% 30%,#ffb0c4,#c42a5b)", gens:["levnad"]},
  {id:"resurser", name:"Råvarubältet", desc:"Resurser och produktion", color:"radial-gradient(circle at 30% 30%,#d2f7a6,#4d9a2a)", gens:["resurser"]},
  {id:"kartor", name:"Datakartkometen", desc:"Tematiska kartor och täthet", color:"radial-gradient(circle at 30% 30%,#a6e4ff,#1f6fd0)", gens:["kartor"]},
  {id:"storm", name:"Geostormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {befolkning:"Befolkning", stad:"Städer", handel:"Handel och näringar", levnad:"Levnadsvillkor", resurser:"Resurser och produktion", kartor:"Kartor och befolkningstäthet"};
