/* ---------- Svenska åk 9 ---------- */
const SV_ALT = (r, fel, n) => { const f = []; shuffle([...fel]).forEach(x => { if (x !== r && !f.includes(x) && f.length < n - 1) f.push(x); }); return shuffle([r, ...f]); };
const SV_CAP = s => s[0].toUpperCase() + s.slice(1);
const SV_PLAIN = s => s.replace(/<[^>]+>/g, "");
const SV_STIL = {
  Liknelse:["Hon var snabb som en vessla.","Hans ögon lyste som stjärnor.","Han var stark som en björn.","Snön låg som ett vitt täcke över ängen.","Hon sov som en stock.","Tiden rann iväg som sand mellan fingrarna."],
  Metafor:["Hon är en riktig solstråle.","Livet är en resa.","Klassrummet var en djungel efter lektionen.","Han har ett hjärta av guld.","Tiden är pengar.","Staden är en myrstack i rusningstid."],
  Besjälning:["Vinden viskade i träden.","Solen log mot oss.","Det gamla huset suckade i stormen.","Regnet dansade på taket.","Månen vakade över staden.","Klockan tickade otåligt på väggen."],
  Allitteration:["Lilla Lisa läser långsamt.","Bästa bullarna bakas i Borås.","Stora starka stenar.","Mjuka mysiga mössor.","Sju sjösjuka sjömän.","Tusen tama tigrar."],
  Överdrift:["Jag har sagt det en miljon gånger!","Väskan vägde ett ton.","Jag är så hungrig att jag kan äta en häst.","Det tog en evighet att vänta på bussen.","Det var minst tusen människor i kön till kiosken.","Jag har världens längsta läxa."]};
const SV_STILFORKL = {Liknelse:"En liknelse jämför två saker med ord som <i>som</i> eller <i>likt</i>.", Metafor:"En metafor säger att något ÄR något annat – utan ordet <i>som</i>.", Besjälning:"Besjälning ger saker, djur eller natur mänskliga egenskaper.", Allitteration:"Allitteration betyder att flera ord i rad börjar med samma ljud.", Överdrift:"Överdrift (hyperbol) förstorar något kraftigt för att ge effekt."};
// [mening med *ord*, ordklass]
const SV_KS = [
  ["Jag tog jackan, *för* det var kallt.","Konjunktion"],["Tack *för* maten!","Preposition"],["Vi går ut *om* det slutar regna.","Subjunktion"],["Boken handlar *om* drakar.","Preposition"],
  ["Vi väntade *tills* bussen kom.","Subjunktion"],["Vi åkte *till* Göteborg.","Preposition"],["Hon är trött *men* glad.","Konjunktion"],["Jag stannade hemma *eftersom* jag var sjuk.","Subjunktion"],
  ["Vill du ha saft *eller* vatten?","Konjunktion"],["Han sa *att* han skulle komma.","Subjunktion"],["Jag ringer *när* jag är framme.","Subjunktion"],["Vi lekte *efter* skolan.","Preposition"],
  ["Hon läste *medan* han lagade mat.","Subjunktion"],["Det regnade, *så* vi stannade inne.","Konjunktion"],["Han är inte dum *utan* klok.","Konjunktion"],["Vi pratade *innan* filmen började.","Subjunktion"],
  ["Hon sprang *fastän* hon var trött.","Subjunktion"],["Vi gick *genom* parken.","Preposition"],["Jag köpte bröd *och* mjölk.","Konjunktion"],["Jag vet inte *om* hon kommer.","Subjunktion"],
  ["Han kom *före* mig.","Preposition"],["Vi åt *innan* vi gick.","Subjunktion"],["Hon har en katt *och* en hund.","Konjunktion"],["Vi stannar *ifall* det börjar regna.","Subjunktion"]];
const SV_KSFORKL = {Konjunktion:"Konjunktioner (och, men, eller, för, så, utan) binder ihop likvärdiga ord eller huvudsatser.", Subjunktion:"Subjunktioner (att, om, när, eftersom, medan, innan, tills, fastän) inleder en bisats.", Preposition:"Prepositioner står framför ett substantiv eller pronomen och visar läge eller förhållande."};
// [mening, rätt, fel, förklaring]
const SV_RIKT = [
  ["___ bor du?","Var","Vart","Var = på vilken plats (befintlighet)."],["___ ska du åka?","Vart","Var","Vart = till vilken plats (riktning)."],
  ["Jag vet inte ___ nycklarna är.","var","vart","Var = på vilken plats."],["___ tog bollen vägen?","Vart","Var","Vart = riktning, vart något tog vägen."],
  ["___ har du varit hela dagen?","Var","Vart","Var = plats där man befinner sig."],["Hon undrade ___ vi skulle gå.","vart","var","Vart = riktning, till vilken plats."],
  ["___ är du på väg?","Vart","Var","Vart = riktning."],["___ ligger biblioteket?","Var","Vart","Var = plats."],
  ["Erik cyklade till skolan med ___ nya cykel. (Eriks egen)","sin","hans","Sin syftar tillbaka på subjektet i samma sats (Erik)."],["Erik och ___ bror spelar fotboll.","hans","sin","Sin kan inte stå i själva subjektet – då blir det hans."],
  ["Sara lånade ut ___ penna till mig. (Saras egen)","sin","hennes","Sin syftar på subjektet Sara."],["Lisa älskar ___ katt. (Lisas egen)","sin","hennes","Sin syftar på subjektet Lisa."],
  ["Jag gillar Leo och ___ hund.","hans","sin","Subjektet är jag, inte Leo – därför hans."],["Ida visade mig ___ teckning. (Idas egen)","sin","hennes","Sin syftar på subjektet Ida."],
  ["Maja och ___ kompis gick på bio.","hennes","sin","Sin kan inte stå i själva subjektet – därför hennes."],["Hunden låg i ___ korg. (hundens egen)","sin","dess","Sin syftar på subjektet hunden."],
  ["Ring mig ___ du kommer hem.","när","då","När används om framtid och upprepade händelser."],["___ det regnar brukar vi spela spel.","När","Då","När används om sådant som upprepas."],
  ["Vi äter ___ pappa kommer hem.","när","då","När används om framtid."],["___ du har läst boken kan du låna ut den.","När","Då","När inleder en tidsbisats om framtiden."],
  ["Jag hjälper ___ med läxan.","dem","de","Dem är objektsform."],["___ som vill får gå ut.","De","Dem","De är subjektsform."],
  ["___ fint hus!","Vilket","Vilken","Hus är ett ett-ord: vilket hus."],["___ härlig dag!","Vilken","Vilket","Dag är ett en-ord: vilken dag."],
  ["Pelle tvättade ___ händer. (Pelles egna)","sina","hans","Sina syftar på subjektet Pelle."],["Eleverna packade ___ väskor. (elevernas egna)","sina","deras","Sina syftar på subjektet eleverna."]];
// [neutral/positiv, neutral/positiv, negativ]
const SV_KLANG = [["sparsam","ekonomisk","snål"],["nyfiken","intresserad","snokig"],["smal","slank","mager"],["självsäker","trygg","mallig"],["försiktig","varsam","feg"],
  ["omtänksam","hjälpsam","påflugen"],["lugn","avslappnad","slö"],["noggrann","ordentlig","petig"],["modig","djärv","dumdristig"],["livlig","energisk","stökig"],
  ["stolt","nöjd","högfärdig"],["bestämd","beslutsam","tjurig"],["samtala","prata","babbla"],["titta","betrakta","glo"],["vänlig","trevlig","inställsam"],
  ["snabb","rask","hafsig"],["smart","klok","beräknande"],["skämtsam","rolig","larvig"],["erfaren","kunnig","mossig"],["lekfull","glad","barnslig"],
  ["ärlig","uppriktig","burdus"],["engagerad","entusiastisk","fanatisk"]];
const SV_KK = {
  Tendens:["Ett godisföretag skriver att godis är nyttigt för barn.","En politiker skriver om hur bra det egna partiets förslag är.","Ett bilföretag har gjort en undersökning som visar att deras bil är säkrast.","En spelfirma påstår att deras spel gör dig smartare.","En fiskeklubb skriver att fiske är den bästa hobbyn som finns."],
  Tid:["En faktatext om datorer är skriven 1998.","En karta över din kommun är från 1970.","Ett vittne berättar om en olycka hon såg för trettio år sedan.","Du läser en tjugo år gammal artikel om de populäraste mobilapparna.","En reseguide om Paris är från 1985."],
  Äkthet:["En bild sprids på nätet och verkar visa en haj som simmar på en motorväg.","Ett mejl påstår sig komma från din bank, men avsändaradressen ser konstig ut.","Ett citat sägs komma från en känd forskare, men ingen källa anges.","En video ser ut att vara redigerad i efterhand.","Ett konto som säger sig tillhöra en känd idrottsstjärna har bara tre följare."],
  Beroende:["Tre nyhetssajter har alla bara kopierat samma pressmeddelande.","Din kompis berättar något han hört av en kompis, som hört det av en annan.","Ett vittne berättar vad hennes granne sa att han hade sett.","Två bloggar säger samma sak, men båda hänvisar till samma okända källa.","En reporter återger vad en person sagt, som i sin tur hört det från någon annan."]};
const SV_KKFORKL = {Tendens:"Tendens: källan har ett intresse av att vinkla informationen åt ett visst håll.", Tid:"Tid: informationen kan vara inaktuell – ju närmare händelsen, desto bättre.", Äkthet:"Äkthet: är källan verkligen den den utger sig för att vara?", Beroende:"Beroende: källan bygger på andra källor (andrahandsuppgifter) eller har kopierat dem."};
const SV_SATS = [
  [["Igår","A"],["spelade","P"],["vi","S"],["fotboll","O"]],[["Min syster","S"],["läser","P"],["en spännande bok","O"]],[["Läraren","S"],["delade ut","P"],["proven","O"],["på morgonen","A"]],
  [["Vi","S"],["åt","P"],["pannkakor","O"],["till lunch","A"]],[["Mormor","S"],["stickar","P"],["en röd halsduk","O"],["varje kväll","A"]],[["På lördagar","A"],["städar","P"],["vi","S"],["huset","O"]],
  [["I morse","A"],["glömde","P"],["jag","S"],["mobilen","O"]],[["Grannen","S"],["klipper","P"],["gräset","O"],["varje vecka","A"]],[["Efter lunch","A"],["läste","P"],["vi","S"],["en novell","O"]],
  [["Ugglan","S"],["jagar","P"],["möss","O"],["på natten","A"]],[["Pappa","S"],["lagade","P"],["cykeln","O"],["i garaget","A"]],[["Hela publiken","S"],["sjöng","P"],["refrängen","O"],["högt","A"]],
  [["Elsa","S"],["har skrivit","P"],["en dikt","O"],["om hösten","A"]],[["Under sommarlovet","A"],["byggde","P"],["barnen","S"],["en flotte","O"]],[["Katten","S"],["fångade","P"],["en mus","O"],["i ladan","A"]],
  [["Plötsligt","A"],["såg","P"],["Ali","S"],["en älg","O"]],[["Tränaren","S"],["berömde","P"],["laget","O"],["efter matchen","A"]],[["Vi","S"],["ska besöka","P"],["mormor","O"],["på söndag","A"]],
  [["Ikväll","A"],["lagar","P"],["jag","S"],["middag","O"]],[["Rektorn","S"],["öppnade","P"],["skolan","O"],["i augusti","A"]]];
const SV_SDNAMN = {S:"subjektet", P:"predikatet", O:"objektet", A:"adverbialet"};
const SV_SDFORKL = {S:"Subjektet är den som utför handlingen: vem/vad + predikat?", P:"Predikatet är det böjda verbet (och eventuella hjälpverb).", O:"Objektet påverkas av handlingen: vem/vad + predikat + subjekt?", A:"Adverbialet anger tid, plats, sätt eller orsak."};

const GEN = {
  stilfigur(){
    const typer = Object.keys(SV_STIL), r = pick(typer), m = pick(SV_STIL[r]);
    return {q:`Vilken stilfigur används?<br><i>${m}</i>`, text:true, say:`${m} Vilken stilfigur används?`, choices:SV_ALT(r, typer, 4), correct:r, explain:SV_PLAIN(SV_STILFORKL[r])};
  },
  konjunktion(){
    const [m, k] = pick(SV_KS), w = m.match(/\*(.+?)\*/)[1], t = m.replace(/\*(.+?)\*/, "<b>$1</b>");
    return {q:`${t}<br>Vilken ordklass är <b>${w}</b>?`, text:true, say:`${m.replace(/\*/g, "")} Vilken ordklass är ordet ${w}?`, choices:["Konjunktion","Subjunktion","Preposition"], correct:k, explain:SV_KSFORKL[k]};
  },
  sprakriktighet(){
    const [m, r, f, fk] = pick(SV_RIKT);
    return {q:`Vilket ord passar i luckan?<br><i>${m.replace("___", "<b>___</b>")}</i>`, text:true, say:`${m.replace("___", "…")} Vilket ord passar?`, choices:shuffle([r, f]), correct:r,
      explain:`${m.replace("___", r).replace(/ \(.*\)$/, "")} ${fk}`};
  },
  ordval(){
    const t = pick(SV_KLANG), r = t[2];
    return {q:"Vilket ord har mest <b>negativ</b> klang?", text:true, say:"Vilket ord har mest negativ klang?", choices:shuffle([...t]), correct:r,
      explain:`${SV_CAP(t[0])} och ${t[1]} är neutrala eller positiva, men ${r} låter negativt. Ordval påverkar hur läsaren uppfattar något.`};
  },
  kallkritik(){
    const k = Object.keys(SV_KK), r = pick(k), m = pick(SV_KK[r]);
    return {q:`Vilket källkritiskt kriterium är viktigast här?<br><i>${m}</i>`, text:true, say:`${m} Vilket källkritiskt kriterium är viktigast här?`, choices:shuffle([...k]), correct:r, explain:SV_KKFORKL[r]};
  },
  satsdel(){
    const m = pick(SV_SATS), roller = ["S","P","O","A"].filter(x => m.filter(d => d[1] === x).length === 1), roll = pick(roller), r = m.find(d => d[1] === roll)[0];
    const s = m.map(d => d[0]).join(" "), mening = s[0].toUpperCase() + s.slice(1) + ".", N = SV_SDNAMN[roll];
    return {q:`Vad är <b>${N}</b> i meningen?<br><i>${mening}</i>`, text:true, say:`${mening} Vad är ${N} i meningen?`, choices:shuffle(m.map(d => d[0])), correct:r, explain:`${N[0].toUpperCase() + N.slice(1)} är ”${r}”. ${SV_SDFORKL[roll]}`};
  }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"stilfigur", name:"Metaformånen", desc:"Litterära stilfigurer", color:"radial-gradient(circle at 30% 30%,#e7d0ff,#7a3fc9)", gens:["stilfigur"]},
  {id:"konjunktion", name:"Bindeordsbältet", desc:"Konjunktion, subjunktion eller preposition", color:"radial-gradient(circle at 30% 30%,#b8f5c8,#2f9e5a)", gens:["konjunktion"]},
  {id:"sprakriktighet", name:"Språkriktighetsringen", desc:"Var/vart, sin/hans, när/då", color:"radial-gradient(circle at 30% 30%,#8fd3ff,#2546c9)", gens:["sprakriktighet"]},
  {id:"ordval", name:"Nyansnovan", desc:"Ordval och klang", color:"radial-gradient(circle at 30% 30%,#ffd6a6,#c96a2b)", gens:["ordval"]},
  {id:"kallkritik", name:"Källkritikkometen", desc:"Tid, äkthet, beroende och tendens", color:"radial-gradient(circle at 30% 30%,#ff9a7a,#b5371c)", gens:["kallkritik"]},
  {id:"satsdel", name:"Satsdelssupernovan", desc:"Satsdelar – repetition", color:"radial-gradient(circle at 30% 30%,#fff0b8,#d6b25e)", gens:["satsdel"]},
  {id:"storm", name:"Ordstormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {stilfigur:"Stilfigurer", konjunktion:"Konjunktion och subjunktion", sprakriktighet:"Språkriktighet", ordval:"Ordval och nyanser", kallkritik:"Källkritik", satsdel:"Satsdelar"};
