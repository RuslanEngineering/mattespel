/* ---------- Svenska åk 6 ---------- */
const SV_ALT = (r, fel, n) => { const f = []; shuffle([...fel]).forEach(x => { if (x !== r && !f.includes(x) && f.length < n - 1) f.push(x); }); return shuffle([r, ...f]); };
// meningar uppdelade i satsdelar: S = subjekt, P = predikat, O = objekt, A = adverbial
const SV_SATS = [
  [["Hunden","S"],["skäller","P"],["på brevbäraren","A"]],[["Igår","A"],["spelade","P"],["vi","S"],["fotboll","O"]],[["Min syster","S"],["läser","P"],["en spännande bok","O"]],
  [["Fåglarna","S"],["sjunger","P"],["i träden","A"]],[["Elsa","S"],["har bakat","P"],["en tårta","O"]],[["I skogen","A"],["bor","P"],["en gammal uggla","S"]],
  [["Läraren","S"],["delade ut","P"],["proven","O"]],[["Barnen","S"],["leker","P"],["på skolgården","A"]],[["Katten","S"],["sover","P"],["i soffan","A"]],
  [["Vi","S"],["åt","P"],["pannkakor","O"],["till lunch","A"]],[["Bussen","S"],["kom","P"],["för sent","A"]],[["Mormor","S"],["stickar","P"],["en röd halsduk","O"]],
  [["Efter maten","A"],["diskade","P"],["pappa","S"]],[["Solen","S"],["skiner","P"],["hela dagen","A"]],[["Leo och Maja","S"],["bygger","P"],["en koja","O"]],
  [["Tåget","S"],["har gått","P"]],[["Ikväll","A"],["tittar","P"],["familjen","S"],["på film","A"]],[["Den lilla musen","S"],["sprang","P"],["under sängen","A"]],
  [["Fotbollslaget","S"],["vann","P"],["finalen","O"]],[["Snön","S"],["smälter","P"],["i solen","A"]],[["I somras","A"],["simmade","P"],["jag","S"],["varje dag","A"]],
  [["Klassen","S"],["ska åka","P"],["till museet","A"]],[["Mina kompisar","S"],["spelar","P"],["dataspel","O"]],[["Hästen","S"],["galopperade","P"],["över ängen","A"]],
  [["Ali","S"],["skrev","P"],["en dikt","O"]],[["På lördagar","A"],["städar","P"],["vi","S"],["huset","O"]]];
const SV_SDNAMN = {S:"subjektet", P:"predikatet", O:"objektet", A:"adverbialet"};
const SV_SDFORKL = {S:"Subjektet är den eller det som gör något. Fråga: vem eller vad + predikatet?", P:"Predikatet är verbet – det som händer eller görs.", O:"Objektet är den eller det som påverkas av handlingen. Fråga: vem eller vad + predikatet + subjektet?", A:"Adverbialet berättar var, när, hur eller varför."};
// [mening, rätt ord, andra ord i meningen]
const SV_PREP = [["Bollen ligger under bordet.","under",["Bollen","ligger","bordet"]],["Vi åkte till Stockholm.","till",["Vi","åkte","Stockholm"]],
  ["Fågeln satt i trädet.","i",["Fågeln","satt","trädet"]],["Hon gick genom skogen.","genom",["Hon","gick","skogen"]],["Jag väntade bakom huset.","bakom",["Jag","väntade","huset"]],
  ["Lampan hänger över bordet.","över",["Lampan","hänger","bordet"]],["Cykeln står bredvid garaget.","bredvid",["Cykeln","står","garaget"]],
  ["Vi träffas efter skolan.","efter",["Vi","träffas","skolan"]],["Tavlan hänger på väggen.","på",["Tavlan","hänger","väggen"]],["Barnen sprang mot målet.","mot",["Barnen","sprang","målet"]],
  ["Hon kommer från Norge.","från",["Hon","kommer","Norge"]],["Jag sitter mellan Ali och Sara.","mellan",["Jag","sitter","Sara"]],["Vi pratade om filmen.","om",["Vi","pratade","filmen"]],
  ["Glaset står framför datorn.","framför",["Glaset","står","datorn"]],["Katten hoppade upp på bordet.","på",["Katten","hoppade","bordet"]],["Hunden simmade över sjön.","över",["Hunden","simmade","sjön"]]];
const SV_ADV = [["Hon springer snabbt.","snabbt",["Hon","springer"]],["Vi ses imorgon.","imorgon",["Vi","ses"]],["Hunden skällde högt.","högt",["Hunden","skällde"]],
  ["Jag läser ofta serier.","ofta",["Jag","läser","serier"]],["Bussen kom sent.","sent",["Bussen","kom"]],["Vi åt glass igår.","igår",["Vi","åt","glass"]],
  ["Katten smög tyst.","tyst",["Katten","smög"]],["Hon sjunger vackert.","vackert",["Hon","sjunger"]],["Barnen lekte ute.","ute",["Barnen","lekte"]],
  ["Jag vaknade tidigt.","tidigt",["Jag","vaknade"]],["Elsa skrattade glatt.","glatt",["Elsa","skrattade"]],["Vi tränar alltid på måndagar.","alltid",["Vi","tränar","måndagar"]],
  ["Pappa kör försiktigt.","försiktigt",["Pappa","kör"]],["Mormor bor där.","där",["Mormor","bor"]],["Leo kom aldrig.","aldrig",["Leo","kom"]]];
const SV_DEDEM = [["___ som vill får följa med.","De"],["Jag hjälper gärna ___ som behöver hjälp.","dem"],["Det var ___ som ringde igår.","de"],
  ["Vi bjöd in alla, även ___ från parallellklassen.","dem"],["Om ___ kommer i tid hinner vi med bussen.","de"],["Läraren berömde ___ för det fina arbetet.","dem"],
  ["Jag undrar var ___ har gömt nyckeln.","de"],["___ flesta eleverna gillar idrott.","De"],["Har du frågat ___ om lov?","dem"],["Efter matchen firade ___ med glass.","de"],
  ["Tränaren lät ___ vila en stund.","dem"],["Vi såg ___ när ___ gick hem.","dem|de"],["Jag tror att ___ har rätt.","de"],["Mamma skjutsade ___ till träningen.","dem"],
  ["Jag fick ett brev från ___.","dem"],["Kommer ___ på festen?","de"],["Hon bad ___ att vara tysta.","dem"],["Ingen visste var ___ var.","de"],
  ["Ge boken till ___ som sitter längst fram.","dem"],["___ gamla träden blåste omkull.","De"],["Jag har känt ___ i flera år.","dem"],["Varför skrattar ___?","de"]];
// [rätt, fel]
const SV_SARSK = [["fotbollsträning","fotbolls träning"],["sjuksköterska","sjuk sköterska"],["mellanmål","mellan mål"],["klassresa","klass resa"],["skolbibliotek","skol bibliotek"],
  ["pepparkaka","peppar kaka"],["korvbröd","korv bröd"],["kanelbulle","kanel bulle"],["vattenflaska","vatten flaska"],["löparskor","löpar skor"],["tandkräm","tand kräm"],
  ["sommarstuga","sommar stuga"],["idrottshall","idrotts hall"],["kylskåp","kyl skåp"],["julafton","jul afton"],["mobiltelefon","mobil telefon"],["busschaufför","buss chaufför"],
  ["glasspinne","glass pinne"],["hundvalp","hund valp"],["fruktskål","frukt skål"],
  ["en söt katt","en sötkatt"],["ett högt träd","ett högträd"],["en rolig bok","en roligbok"],["en stark häst","en starkhäst"],["ett tungt paket","ett tungtpaket"],["en kall vinter","en kallvinter"]];
const SV_TEXT = [
  ["Det var en gång en liten räv som bodde i en mörk skog. En natt hörde han ett konstigt ljud …","Berättande"],
  ["Plötsligt smällde dörren igen. Maja vände sig om, men ingen var där.","Berättande"],
  ["När Leo vaknade på julafton låg det snö överallt. Han sprang ut i pyjamas.","Berättande"],
  ["Efter skolan cyklade Sara hem. Vid bron såg hon något glittra i vattnet.","Berättande"],
  ["Igelkotten är ett litet däggdjur med taggar på ryggen. Den äter mest insekter och maskar.","Beskrivande"],
  ["Rummet var litet med gula väggar. Under fönstret stod en säng med en blå filt.","Beskrivande"],
  ["Sverige har ungefär 100 000 sjöar. Den största sjön heter Vänern.","Beskrivande"],
  ["Hästen var stor och brun med en vit fläck i pannan och en lång, svart man.","Beskrivande"],
  ["Jag anser att skolan borde ha längre raster, eftersom eleverna då orkar mer på lektionerna.","Argumenterande"],
  ["Alla borde sortera sina sopor. För det första blir miljön bättre, och för det andra sparar vi resurser.","Argumenterande"],
  ["Läxor borde förbjudas! Barn behöver tid att vila och träffa sina vänner.","Argumenterande"],
  ["Skolmaten måste bli bättre. Därför föreslår jag att eleverna får vara med och bestämma menyn.","Argumenterande"],
  ["Häll mjölet i en skål. Tillsätt mjölk och ägg och vispa till en slät smet.","Instruerande"],
  ["Så här startar du datorn: tryck på knappen och vänta tills skärmen tänds.","Instruerande"],
  ["Regler: Varje spelare slår tärningen en gång. Den som får högst börjar.","Instruerande"],
  ["Vik pappret på mitten. Vik sedan ner hörnen mot mitten så att det blir en spets.","Instruerande"],
  ["Ett rop ekade över sjön. Ella grep tag i årorna och rodde så fort hon kunde mot ljudet.","Berättande"],
  ["Morfar log och plockade fram en gammal karta ur fickan. – Nu ska ni få höra, sa han.","Berättande"],
  ["Kiruna är Sveriges nordligaste stad. På sommaren går solen inte ner på flera veckor.","Beskrivande"],
  ["Fjärilen har fyra vingar som är täckta av små fjäll. Den suger nektar med sin långa tunga.","Beskrivande"],
  ["Vi måste rädda bina! Utan bin blir det mycket mindre frukt och grönsaker i världen.","Argumenterande"],
  ["Mobiler borde inte vara tillåtna på lektionerna, eftersom de stör koncentrationen.","Argumenterande"],
  ["Skölj händerna med vatten. Ta tvål och gnid i minst tjugo sekunder. Skölj sedan av.","Instruerande"],
  ["Plantera fröet en centimeter ner i jorden. Vattna lite varje dag och ställ krukan i solen.","Instruerande"]];
const SV_TEXTFORKL = {Berättande:"En berättande text berättar en händelse, ofta med personer, miljö och en handling som utvecklas.", Beskrivande:"En beskrivande text berättar hur något är eller ser ut – fakta eller detaljer.", Argumenterande:"En argumenterande text vill övertyga läsaren om en åsikt med hjälp av argument.", Instruerande:"En instruerande text förklarar steg för steg hur man gör något."};
const SV_IDIOM = [["hålla tummarna","önska någon lycka till","hålla i sina tummar","vara nervös"],["ha fjärilar i magen","vara pirrig och nervös","ha ätit något konstigt","älska insekter"],
  ["gå över ån efter vatten","krångla till något enkelt","bada i en å","vara mycket törstig"],["sitta i samma båt","ha samma problem","åka båt ihop","vara bästa vänner"],
  ["ta tjuren vid hornen","ta itu med problemet direkt","vara stark","jobba på en bondgård"],["ha huvudet på skaft","vara smart och snabbtänkt","vara lång","ha ont i huvudet"],
  ["lägga korten på bordet","berätta hela sanningen","sluta spela kort","duka bordet"],["göra en höna av en fjäder","överdriva något litet","pyssla med fjädrar","vara rädd för fåglar"],
  ["kasta yxan i sjön","ge upp","slänga skräp","gå och fiska"],["ha rent mjöl i påsen","inte ha gjort något fel","vara bra på att baka","vara ren och snygg"],
  ["smida medan järnet är varmt","passa på medan chansen finns","jobba som smed","laga mat snabbt"],["ha en skruv lös","vara lite tokig","vara dålig på att laga saker","ha tappat något"],
  ["klart som korvspad","helt självklart","väldigt otydligt","en sorts soppa"],["hänga läpp","vara sur och tjurig","vara trött","ha ont i munnen"],
  ["inte för allt smör i Småland","absolut inte","bara lite grann","gärna för smör"],["glida in på en räkmacka","få något utan att anstränga sig","halka i köket","äta räkor"],
  ["stå med skägget i brevlådan","bli påkommen","vänta på posten","ha långt skägg"],["ha många bollar i luften","göra många saker samtidigt","jonglera","spela fotboll"],
  ["vara ute och cykla","ha helt fel","motionera","vara på semester"],["hoppa i galen tunna","välja fel","bada i en tunna","vara glad"],
  ["ett slag i luften","något som inte gör nytta","en bra idé","en sorts boxning"],["ta sig en funderare","tänka efter","ta en paus","fråga någon"]];

const GEN = {
  satsdel(){
    const m = pick(SV_SATS), roll = pick(["S","P"]), r = m.find(d => d[1] === roll)[0];
    const s = m.map(d => d[0]).join(" "), mening = s[0].toUpperCase() + s.slice(1) + ".";
    return {q:`Vad är <b>${SV_SDNAMN[roll]}</b> i meningen?<br><i>${mening}</i>`, text:true, say:`${mening} Vad är ${SV_SDNAMN[roll]} i meningen?`, choices:shuffle(m.map(d => d[0])), correct:r, explain:`${SV_SDNAMN[roll][0].toUpperCase() + SV_SDNAMN[roll].slice(1)} är ”${r}”. ${SV_SDFORKL[roll]}`};
  },
  prepadv(){
    if (Math.random() < .5) { const [m, r, o] = pick(SV_PREP);
      return {q:`Vilket ord är en <b>preposition</b>?<br><i>${m}</i>`, text:true, say:`${m} Vilket ord är en preposition?`, choices:shuffle([r, ...o]), correct:r, explain:`”${r}” är en preposition – ett lägesord som visar var något är eller hur saker hänger ihop.`}; }
    const [m, r, o] = pick(SV_ADV);
    return {q:`Vilket ord är ett <b>adverb</b>?<br><i>${m}</i>`, text:true, say:`${m} Vilket ord är ett adverb?`, choices:shuffle([r, ...o]), correct:r, explain:`”${r}” är ett adverb – det berättar hur, var, när eller hur ofta något händer.`};
  },
  dedem(){
    const [m, r] = pick(SV_DEDEM), stor = m.startsWith("___");
    if (r.includes("|")) { const [a, b] = r.split("|"), c = `${a} – ${b}`;
      return {q:m.replace(/___/g, "<b>___</b>"), text:true, say:`${m.replace(/___/g, "…")} Vilka ord ska stå i luckorna?`, choices:shuffle(["dem – de","de – dem","de – de","dem – dem"]), correct:c, explain:`Vi såg dem (oss) när de (vi) gick hem.`}; }
    return {q:m.replace("___", "<b>___</b>"), text:true, say:`${m.replace("___", "…")} De eller dem?`, choices:stor ? ["De","Dem"] : ["de","dem"], correct:r,
      explain:r.toLowerCase() === "de" ? `Det ska vara ${r}: det är subjekt (vi-form) eller står framför adjektiv/räkneord.` : `Det ska vara ${r}: det är objekt eller står efter preposition (oss-form).`};
  },
  sarskrivning(){
    const [r, f] = pick(SV_SARSK), adj = r.includes(" ");
    const fel = adj ? [f] : [f, r.replace(f.split(" ")[0], f.split(" ")[0] + "-")];
    return {q:"Vilket är rätt skrivet?", text:true, say:"Vilket av alternativen är rätt skrivet?", choices:shuffle([r, ...fel]), correct:r,
      explain:adj ? `Ett adjektiv och ett substantiv skrivs isär: ${r}.` : `Sammansatta ord skrivs ihop: ${r}. Särskrivning kan ändra betydelsen.`};
  },
  texttyp(){
    const [t, r] = pick(SV_TEXT);
    return {q:`Vilken texttyp är det?<br><i>${t}</i>`, text:true, say:`${t} Vilken texttyp är det?`, choices:shuffle(["Berättande","Beskrivande","Argumenterande","Instruerande"]), correct:r, explain:SV_TEXTFORKL[r]};
  },
  idiom(){
    const [u, r, f1, f2] = pick(SV_IDIOM);
    return {q:`Vad betyder <b>${u}</b>?`, text:true, say:`Vad betyder uttrycket ${u}?`, choices:shuffle([r, f1, f2]), correct:r, explain:`Uttrycket ”${u}” betyder: ${r}.`};
  }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"satsdel", name:"Satsdelssatelliten", desc:"Subjekt och predikat", color:"radial-gradient(circle at 30% 30%,#8fd3ff,#2546c9)", gens:["satsdel"]},
  {id:"prepadv", name:"Lägesordsplaneten", desc:"Prepositioner och adverb", color:"radial-gradient(circle at 30% 30%,#b8f5c8,#2f9e5a)", gens:["prepadv"]},
  {id:"dedem", name:"De-dem-dimman", desc:"De eller dem?", color:"radial-gradient(circle at 30% 30%,#d9d2c5,#8a7f70)", gens:["dedem"]},
  {id:"sarskrivning", name:"Ihopkometen", desc:"Särskrivning", color:"radial-gradient(circle at 30% 30%,#e7d0ff,#7a3fc9)", gens:["sarskrivning"]},
  {id:"texttyp", name:"Textgalaxen", desc:"Berättande, beskrivande, argumenterande, instruerande", color:"radial-gradient(circle at 30% 30%,#ffd6a6,#c96a2b)", gens:["texttyp"]},
  {id:"idiom", name:"Idiomasteroiden", desc:"Idiom och uttryck", color:"radial-gradient(circle at 30% 30%,#fff0b8,#d6b25e)", gens:["idiom"]},
  {id:"storm", name:"Ordstormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {satsdel:"Satsdelar", prepadv:"Prepositioner och adverb", dedem:"De eller dem", sarskrivning:"Särskrivning", texttyp:"Texttyper", idiom:"Idiom"};
