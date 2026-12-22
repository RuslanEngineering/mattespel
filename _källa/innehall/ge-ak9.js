/* ---------- Geografi åk 9 ---------- */
const G9_KLIMAT = GE_rader(`
Vad är växthuseffekten? | gaser i atmosfären håller kvar värme | hål i ozonlagret | solen blir starkare | växthus värmer luften | Den naturliga växthuseffekten gör livet på jorden möjligt.
Vad är den förstärkta växthuseffekten? | människans utsläpp ökar uppvärmningen | naturens egen värme | solens fläckar | vulkaner kyler jorden | Utsläppen har ökat kraftigt sedan industrialiseringen.
Vilken växthusgas från människan påverkar klimatet mest totalt? | koldioxid | syre | kväve | helium | Den kommer mest från fossila bränslen.
Vilken växthusgas släpper kor och risodlingar ut? | metan | koldioxid | ozon | syre | Metan är kraftfull men försvinner snabbare än koldioxid.
Vad är Parisavtalets mål? | hålla uppvärmningen väl under 2 grader och sikta på 1,5 | stoppa all handel | sänka havet | förbjuda bilar 2020 | Avtalet slöts 2015.
Vad gör IPCC? | sammanställer forskning om klimatet | säljer utsläppsrätter | bygger vindkraft | mäter jordskalv | IPCC är FN:s klimatpanel.
Varför stiger havsnivån? | is på land smälter och varmt vatten tar mer plats | det regnar mer i havet | havsbotten sjunker överallt | isberg som flyter smälter | Flytande is höjer nästan inte nivån när den smälter.
Vad är albedo? | hur mycket solljus en yta reflekterar | hur salt vattnet är | hur hårt det blåser | hur djup snön är | Snö har högt albedo, mörkt hav lågt.
Vad är en självförstärkande återkoppling? | uppvärmning som leder till mer uppvärmning | att vädret upprepas | att utsläpp minskar av sig själva | att havet kyls | När is smälter tar mörkt hav upp mer värme.
Vad händer om permafrosten tinar? | metan och koldioxid frigörs | mer is bildas | luften blir kallare | marken blir till sten | Det förstärker uppvärmningen.
Vad är havsförsurning? | havet tar upp koldioxid och pH sjunker | havet blir sötare | havet blir varmare av salt | havet får mer syre | Koraller och musslor får svårt att bygga skal.
Vad är korallblekning? | koraller tappar sina alger när vattnet blir för varmt | koraller målas | koraller växer snabbare | koraller flyttar | Lång värme kan döda korallerna.
Vad är klimatanpassning? | förbereda sig för förändringar, till exempel bygga vallar | minska utsläppen | mäta temperaturen | flytta fabriker | Att minska utsläppen kallas utsläppsminskning eller mitigation.
Vad är en kolsänka? | något som tar upp mer koldioxid än det släpper ut | en kolgruva | en fabrik | ett hål i havet | Skog och hav är viktiga kolsänkor.
Var värms klimatet upp snabbast? | i Arktis | vid ekvatorn | i Sahara | i Australien | Det beror bland annat på att is och snö försvinner.
Vad är utsläppshandel? | företag köper och säljer rätter att släppa ut | handel med sopor | export av olja | böter för bilister | EU har ett system för utsläppsrätter.
Vad betyder nettonollutsläpp? | utsläppen är inte större än det som tas upp | inga människor kör bil | all industri stängs | utsläppen ökar långsamt | Sverige har mål om nettonoll senast 2045.
Varför drabbas fattiga länder ofta hårdast? | de har mindre resurser att skydda sig | de släpper ut mest | de saknar kust | de har kallt klimat | De har ofta bidragit minst till utsläppen.
Vad är en klimatflykting i dagligt tal? | någon som lämnar sitt hem på grund av klimatets effekter | någon som semestrar i värme | någon som forskar | någon som flyr skatt | Begreppet saknar egen status i flyktingkonventionen.
Vad är skillnaden mellan ozonlagret och växthuseffekten? | ozon skyddar mot UV-ljus och växthusgaser håller kvar värme | det är samma sak | ozon värmer havet | växthusgaser skyddar mot UV-ljus | De är två olika miljöfrågor.
`);
const G9_MAL = [["Ingen fattigdom",1],["Ingen hunger",2],["God hälsa och välbefinnande",3],["God utbildning för alla",4],["Jämställdhet",5],["Rent vatten och sanitet för alla",6],["Hållbar energi för alla",7],["Minskad ojämlikhet",10],["Hållbara städer och samhällen",11],["Hållbar konsumtion och produktion",12],["Bekämpa klimatförändringarna",13],["Hav och marina resurser",14],["Ekosystem och biologisk mångfald",15],["Fredliga och inkluderande samhällen",16]];
const G9_EXMAL = GE_rader(`
En by får en ny brunn. | Rent vatten och sanitet för alla
En skola öppnas för barn som aldrig gått i skola. | God utbildning för alla
Ett land förbjuder bottentrålning i ett havsområde. | Hav och marina resurser
En lag kräver lika lön för kvinnor och män. | Jämställdhet
Barn vaccineras mot mässling. | God hälsa och välbefinnande
En stad bygger ut kollektivtrafiken. | Hållbara städer och samhällen
Ett företag gör nya kläder av gamla. | Hållbar konsumtion och produktion
Ett kolkraftverk ersätts med solceller för att ge ren el. | Hållbar energi för alla
En skog skyddas för att rädda hotade arter. | Ekosystem och biologisk mångfald
Skolbarn får gratis lunch där många svälter. | Ingen hunger
`);
const G9_AGENDA = GE_rader(`
Hur många globala mål finns i Agenda 2030? | 17 | 5 | 10 | 30 | FN:s länder antog målen 2015.
Vilka är hållbarhetens tre delar? | ekologisk, social och ekonomisk | lokal, regional och global | sol, vind och vatten | mat, vatten och el | De tre delarna hör ihop.
Vad är social hållbarhet? | rättvisa, hälsa och trygghet för människor | låga utsläpp | hög vinst | många arter | Människors behov och rättigheter står i centrum.
Vad är ekologisk hållbarhet? | naturens system klarar sig på lång sikt | alla har jobb | alla kan rösta | priserna är låga | Vi får inte ta ut mer än naturen klarar.
`);
const G9_RISK = GE_rader(`
Vad är en naturrisk? | en naturhändelse som kan skada människor | ett dåligt väder | en park | ett djur i skogen | Den blir en katastrof när ett sårbart samhälle drabbas.
Vad betyder sårbarhet i geografi? | hur lätt ett samhälle skadas av en händelse | hur stark en jordbävning är | hur många turister som kommer | hur högt ett berg är | Fattigdom, dåliga hus och svag sjukvård ökar sårbarheten.
Vad är resiliens? | förmågan att stå emot och återhämta sig | att ge upp | att flytta utomlands | att bygga billigt | Övning, varning och bra hus ökar resiliensen.
Varför dör ofta färre i Japan än i fattigare länder vid lika starka skalv? | husen är jordbävningssäkra och folk övar | skalven känns mindre | det bor få människor där | Japan saknar kust | Rika länder kan satsa på skydd.
Vilken sorts skred kan drabba lermark i Sverige och Norge? | kvickleraskred | lavaström | sandstorm | lavin | I Gjerdrum i Norge 2020 och i Tuve 1977 gick kvicklera.
Vad ökar risken för översvämning i städer? | mycket asfalt som inte släpper igenom vatten | parker | gröna tak | dammar för regnvatten | Vattnet kan inte sjunka ner i marken.
Hur kan mangroveskog skydda kusten? | den bromsar vågor och storm | den värmer havet | den drar till sig regn | den höjer havet | När mangrove huggs ner blir kusten mer utsatt.
Vad kallas orkaner i västra Stilla havet? | tyfoner | tornador | monsuner | passader | I Indiska oceanen säger man cykloner.
Vad behövs för att en tropisk orkan ska bildas? | havsvatten som är minst cirka 26 grader | snö | torr öken | kallt djuphav | Orkanen får energi från det varma vattnet.
Vad är en tornado? | en smal roterande luftpelare från ett åskmoln | en flodvåg | en havsström | en sandöken | De är vanliga i centrala USA.
Vad är Sendai-ramverket? | FN:s plan för att minska katastrofrisker | ett japanskt tåg | ett klimatmål | en vulkan | Det antogs i Japan 2015.
Vad är torka? | lång period med ovanligt lite nederbörd | en varm dag | en öken | en kall vinter | Torka kan leda till missväxt och hunger.
Vad är Sahel? | ett torrt bälte söder om Sahara | en flod i Asien | en bergskedja | ett hav | Sahel är hårt drabbat av torka och konflikter.
Varför är Bangladesh utsatt för översvämningar? | landet är lågt och ligger i ett stort delta | det har höga berg | det saknar floder | det är en öken | Floderna Ganges och Brahmaputra möts där.
Vad är ett tidigt varningssystem? | teknik som varnar innan faran når fram | en brandstege | en väckarklocka | en karta över hotell | Efter tsunamin 2004 byggdes ett i Indiska oceanen.
Vad kan göra en skogsbrand värre? | torka, värme och blåst | regn | hög luftfuktighet | snö | Sverige hade stora bränder sommaren 2018.
Vad är risk i geografi? | sannolikhet och konsekvens tillsammans | bara hur ofta något händer | bara hur dyrt det blir | bara vädret | Något ovanligt kan vara en stor risk om följderna är svåra.
Vilken av dessa är en långsam katastrof? | ökenspridning | jordbävning | tsunami | lavin | Den sker under många år.
Vad är en sekundär effekt av en jordbävning? | brand, skred eller sjukdomar efteråt | själva skakningen | att plattan rör sig | att marken spricker direkt | Sekundära effekter kommer som följd av skalvet.
Varför bygger man hus på pålar i vissa områden? | för att klara översvämning | för att få utsikt | för att spara färg | för att undvika sol | Det är vanligt i Sydostasien.
`);
const G9_ENERGI = GE_rader(`
Vilken energikälla är fossil? | naturgas | vindkraft | solenergi | vågkraft | Olja, kol och naturgas är fossila.
Är kärnkraft fossil? | nej, men uran är en ändlig resurs | ja, den bygger på kol | ja, den släpper ut mest koldioxid | nej, den drivs av vind | Kärnkraft ger låga koldioxidutsläpp men radioaktivt avfall.
Vilken nackdel har vindkraft? | den ger el bara när det blåser | den släpper ut mycket koldioxid | den kräver kol | den behöver vatten | Därför behövs lagring eller annan kraft också.
Vilken nackdel har stora vattenkraftsdammar? | de påverkar fisk, natur och boende | de släpper ut kol | de fungerar bara på natten | de kräver uran | Dalar kan läggas under vatten.
Vilken energikälla används mest i världen totalt? | olja | vind | sol | geotermisk energi | Fossila bränslen står fortfarande för den största delen.
Hur får Sverige det mesta av sin el? | vattenkraft, kärnkraft och vindkraft | kol och olja | bara solceller | naturgas | Svensk el har låga koldioxidutsläpp.
Vad är geotermisk energi? | värme från jordens inre | energi från vågor | energi från växter | energi från vind | Island använder mycket geotermisk energi.
Vad är bioenergi? | energi från växter och organiskt avfall | energi från uran | energi från olja | energi från månen | Ved, pellets och biogas är exempel.
Vad är energieffektivisering? | få samma nytta med mindre energi | använda mer el | bygga fler kraftverk | stänga av allt | LED-lampor och isolering är exempel.
Vad är energifattigdom? | att sakna tillgång till el eller ren energi för matlagning | att ha dyr bil | att släcka lampan | att sälja olja | Många lagar mat över öppen eld, vilket skadar lungorna.
Vad är en ändlig resurs? | en resurs som kan ta slut | en resurs som växer snabbt | en resurs utan värde | en resurs i rymden | Olja, malm och uran är ändliga.
Vad är OPEC? | en organisation av oljeexporterande länder | ett klimatavtal | en bank | en vindpark | Medlemmarna kan påverka oljepriset.
Varför är energi en säkerhetsfråga? | länder kan bli beroende av andras energi | el är farligt | sol är gratis | kraftverk är fula | Kriget i Ukraina visade hur beroende Europa var av rysk gas.
Vilket land har störst total koldioxidutsläpp i dag? | Kina | Norge | Brasilien | Egypten | Räknat per person ligger flera andra länder högre.
Varför kan utsläpp räknas på flera sätt? | varor kan tillverkas i ett land och användas i ett annat | mätarna är trasiga | länder byter namn | luften står still | Konsumtionsbaserade utsläpp räknar med importerade varor.
Vad behövs för att lagra solel till natten? | batterier eller annan lagring | mer kol | större fönster | fler sladdar | Man kan också pumpa upp vatten i dammar.
Vad är en fördel med solceller? | de ger el utan utsläpp vid drift | de fungerar bäst på natten | de kräver bensin | de behöver ingen yta | Tillverkningen ger däremot vissa utsläpp.
Vilket bränsle ger mest koldioxid per energienhet av dessa? | kol | naturgas | olja | vind | Därför är det viktigt att fasa ut kolkraft.
Vad är fossilfritt stål? | stål som görs med vätgas och fossilfri el i stället för kol | stål utan järn | stål från havet | gammalt stål | Projekt för detta pågår i norra Sverige.
Vad är den största utmaningen med elbilars batterier? | metallerna kräver gruvor och återvinning | de går inte att ladda | de släpper ut avgaser | de är gjorda av olja | Litium, kobolt och nickel är vanliga.
`);
const G9_KONF = GE_rader(`
Vad är en resurskonflikt? | en konflikt om till exempel vatten, olja eller mark | en tävling i skolan | en rättegång om namn | en gräns utan länder | Brist och ojämn fördelning ökar risken.
Vilka länder är oense om en stor damm i Blå Nilen? | Etiopien, Sudan och Egypten | Kenya, Ghana och Mali | Indien, Kina och Nepal | Irak, Iran och Oman | Egypten är beroende av Nilens vatten.
Vilka floder rinner genom Turkiet, Syrien och Irak? | Eufrat och Tigris | Nilen och Niger | Ganges och Indus | Rhen och Donau | Dammar uppströms ger mindre vatten nedströms.
Vad menas med uppströms och nedströms? | närmare källan respektive närmare mynningen | norr och söder | djupt och grunt | varmt och kallt | Länder uppströms kan styra vattnet.
Vilken region vill flera länder styra när isen smälter? | Arktis | Sahara | Amazonas | Alperna | Där finns nya sjövägar, olja och gas.
Vilket avtal skyddar Antarktis för fred och forskning? | Antarktisfördraget | Parisavtalet | Kyotoprotokollet | Romfördraget | Fördraget undertecknades 1959.
Vad är konfliktmineraler? | mineraler som finansierar väpnade grupper | mineraler i mat | mineraler som exploderar | mineraler utan värde | Tenn, tantal, volfram och guld är exempel.
Vad är ett internflyktingskap? | att fly inom sitt eget land | att fly till ett annat land | att resa på semester | att bo i läger utomlands | De flesta som flyr stannar inom sitt land.
Vart tar sig de flesta flyktingar som lämnar sitt land? | till grannländer | till Nordamerika | till Norden | till Oceanien | Länder nära konflikten tar emot flest.
Vad är geopolitik? | hur geografi påverkar makt mellan länder | läran om stenar | lagar om trafik | kartritning | Läge, resurser och handelsvägar spelar roll.
Varför är Hormuzsundet viktigt? | mycket av världens olja fraktas där | där odlas kaffe | där går datumlinjen | där finns korallrev | Sundet ligger mellan Iran och Oman.
Vad är en ekonomisk zon till havs? | havsområde där ett land har rätt till resurserna | en hamnavgift | en fri badplats | en bank på en ö | Den kan sträcka sig 200 sjömil från kusten.
Vad är land grabbing? | företag eller stater tar över stora landområden | att köpa en tomt | att plocka bär | att rita gränser | Lokala bönder kan förlora sin mark.
Vad kan minska vattenkonflikter? | avtal om att dela vattnet | fler murar | större dammar utan samråd | mer bomull | Samarbete är vanligare än krig om vatten.
Vad är ett urfolks koppling till markfrågor? | de vill behålla rätten till mark de använt länge | de vill alltid sälja marken | de saknar kultur | de bor bara i städer | Samernas renbetesmark kan krocka med gruvor och vindkraft.
Vad är en stat utan kust kallad? | inlandsstat | östat | koloni | delstat | Bolivia, Mongoliet och Nepal är exempel.
Varför kan raka gränser i Afrika skapa problem? | de drogs av kolonialmakter utan hänsyn till folken | de är svåra att rita | de följer floder | de ändras varje år | Folkgrupper delades eller tvingades ihop.
Vad är FN:s uppgift i konflikter? | medla och ibland sända fredsbevarande styrkor | erövra land | sälja vapen | bestämma alla lagar | Säkerhetsrådet kan besluta om insatser.
Vad betyder intressekonflikt om mark? | olika grupper vill använda samma mark till olika saker | alla är överens | marken är tom | marken är förgiftad | Gruva, rennäring och turism kan vilja samma sak.
Vad är vattenstress? | att efterfrågan på vatten är stor jämfört med tillgången | att simma snabbt | att vatten kokar | att havet stormar | Mellanöstern och Nordafrika är hårt drabbade.
`);
const G9_METOD = GE_rader(`
primärkälla | uppgifter man själv samlar in, till exempel genom intervju
sekundärkälla | uppgifter som någon annan redan har samlat in
fältstudie | undersökning på plats ute i verkligheten
kvantitativ data | uppgifter i siffror
kvalitativ data | uppgifter i ord, till exempel åsikter
korrelation | att två saker varierar tillsammans utan att den ena måste orsaka den andra
orsakssamband | att en sak leder till en annan
geografiska informationssystem | datorprogram som kopplar data till platser på kartan
hypotes | ett antagande som man undersöker om det stämmer
tematisk karta | en karta som visar ett särskilt ämne
klimatdiagram | ett diagram med temperatur och nederbörd för en plats
konsekvenskedja | en beskrivning av hur en händelse leder vidare till nästa
`);
const GEN = {
  klimat(){ return GE_radH(G9_KLIMAT); },
  mal(){ const t = Math.random(), N = G9_MAL.map(x => x[0]); if (t < .15) return GE_radH(G9_AGENDA);
    if (t < .5) { const [e, m] = pick(G9_EXMAL); return GE_H(`Vilket globalt mål passar bäst?<br><i>${e}</i>`, m, N.filter(x => !["Ingen fattigdom","Minskad ojämlikhet","Bekämpa klimatförändringarna"].includes(x)), `Det hör till mål ${G9_MAL.find(x => x[0] === m)[1]}: <b>${m}</b>.`, "", 3); }
    return GE_H(...GE_par(G9_MAL.map(([n, i]) => [n, "Mål " + i]), a => `Vilket nummer har målet <b>${a}</b>?`, b => `Vad heter <b>${b}</b> i Agenda 2030?`, p => `<b>${p[1]}</b> är ${p[0]}.`), "", 3); },
  risk(){ return GE_radH(G9_RISK); },
  energi(){ return GE_radH(G9_ENERGI); },
  konflikt(){ return GE_radH(G9_KONF); },
  metod(){ return GE_begrepp(G9_METOD); }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"klimat", name:"Växthusplaneten", desc:"Klimatförändringar", color:"radial-gradient(circle at 30% 30%,#ffb089,#b3230f)", gens:["klimat"]},
  {id:"mal", name:"Målmånen", desc:"Globala målen, Agenda 2030", color:"radial-gradient(circle at 30% 30%,#ffe29a,#d68a1c)", gens:["mal"]},
  {id:"risk", name:"Riskringen", desc:"Naturrisker och sårbarhet", color:"radial-gradient(circle at 30% 30%,#d9d2e8,#6b5b95)", gens:["risk"]},
  {id:"energi", name:"Energistjärnan", desc:"Energikällor och utsläpp", color:"radial-gradient(circle at 30% 30%,#fff0b8,#d69a2e)", gens:["energi"]},
  {id:"konflikt", name:"Gränslandet", desc:"Resurser och konflikter", color:"radial-gradient(circle at 30% 30%,#a6e4ff,#1f6fd0)", gens:["konflikt"]},
  {id:"metod", name:"Forskarkometen", desc:"Geografisk metod", color:"radial-gradient(circle at 30% 30%,#a8f0c6,#1e8a55)", gens:["metod"]},
  {id:"storm", name:"Geostormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {klimat:"Klimatförändringar", mal:"Globala målen", risk:"Naturrisker och sårbarhet", energi:"Energi", konflikt:"Resurser och konflikter", metod:"Geografisk metod"};
