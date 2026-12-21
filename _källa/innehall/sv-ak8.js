/* ---------- Svenska åk 8 ---------- */
const SV_ALT = (r, fel, n) => { const f = []; shuffle([...fel]).forEach(x => { if (x !== r && !f.includes(x) && f.length < n - 1) f.push(x); }); return shuffle([r, ...f]); };
const SV_CAP = s => s[0].toUpperCase() + s.slice(1);
// [agent, verb aktiv, patient, verb passiv]  (små bokstäver; namn med stor)
const SV_AP = [["katten","jagar","musen","jagas"],["läraren","rättar","proven","rättas"],["polisen","stoppade","bilen","stoppades"],["eleverna","målade","väggen","målades"],
  ["kocken","lagar","maten","lagas"],["grannen","klipper","gräset","klipps"],["brandkåren","släckte","branden","släcktes"],["mamma","bakar","bullarna","bakas"],
  ["pappa","tvättar","bilen","tvättas"],["barnen","plockade","bären","plockades"],["Ali","skrev","berättelsen","skrevs"],["vinden","välte","trädet","vältes"],
  ["forskarna","upptäckte","kometen","upptäcktes"],["företaget","bygger","huset","byggs"],["publiken","hyllade","sångerskan","hyllades"],["kungen","öppnade","bron","öppnades"],
  ["klassen","städade","klassrummet","städades"],["domaren","varnade","spelaren","varnades"],["Elsa","vann","tävlingen","vanns"],["hunden","bet","brevbäraren","bets"]];
// [huvudsats, bisats, subjunktion eller null]
const SV_HB = [["Vi stannade inne","eftersom det regnade","eftersom"],["Jag ringer dig","när jag kommer hem","när"],["Hon sa","att hon var trött","att"],
  ["Vi går ut","om solen skiner","om"],["Jag vet inte","om hon kommer","om"],["Vi åt middag","innan vi gick på bio","innan"],["Han log","fastän han var ledsen","fastän"],
  ["Jag stannar här","tills du kommer tillbaka","tills"],["Ta på dig jackan","eftersom det är kallt","eftersom"],["Vi väntade","medan han packade","medan"],
  ["Han undrade","varför bussen var sen",null],["Läraren sa","att provet var lätt","att"],["Jag blir glad","när du ringer","när"],["Hon kom inte","eftersom hon var sjuk","eftersom"],
  ["Vi badar","om vattnet är varmt","om"],["Jag somnade","innan filmen var slut","innan"],["Vi får gå hem","när lektionen är slut","när"],["Hon sjöng","medan hon diskade","medan"],
  ["Det är bra","att du kom","att"],["Kalle frågade","om vi ville följa med","om"],["Jag har en kompis","som bor i Malmö",null],["Vi lekte ute","tills det blev mörkt","tills"],
  ["Han sprang hela vägen","trots att han var trött",null],["Jag läser en bok","som handlar om rymden",null]];
const SV_RET = {
  Logos:["Enligt en undersökning sover sju av tio tonåringar för lite.","Om vi cyklar i stället för att åka bil minskar utsläppen.","Skolan sparar 50 000 kronor om året om vi släcker lamporna på natten.",
    "Studier visar att elever som äter frukost orkar mer på förmiddagen.","Tre av fyra elever vill ha längre rast, enligt vår enkät.","Bussen kostar hälften så mycket som bilen per mil, alltså sparar du pengar.",
    "Statistiken visar att olyckorna minskade med 30 procent efter att hastigheten sänktes.","Eftersom alla elever har dator kan vi spara papper genom att lämna in digitalt."],
  Pathos:["Tänk dig den lilla hundvalpen som fryser ensam ute i kylan.","Vill du verkligen att dina barnbarn ska växa upp utan skogar?","Föreställ dig glädjen när hela klassen jublar tillsammans!",
    "Det är hjärtskärande att se djuren lida.","Känn hur skönt det är att vakna utvilad en solig morgon!","Ingen ska behöva känna sig ensam i matsalen – det gör ont att sitta själv.",
    "Tänk på alla barn som drömmer om att få gå i skolan.","Visst vill du se havet glittra rent och blått även i framtiden?"],
  Ethos:["Som läkare i tjugo år kan jag intyga att sömn är viktigt.","Jag har själv tränat fotboll i tio år, så jag vet vad jag pratar om.","Som rektor har jag ansvar för alla elever, och jag lovar att lyssna.",
    "Jag är tandläkare och rekommenderar att du borstar tänderna två gånger om dagen.","Den olympiska mästaren säger att träning varje dag är nyckeln.","Jag har arbetat som brandman i femton år och har sett vad som händer när brandvarnaren saknas.",
    "Som elevrådsordförande har jag pratat med hundratals elever om frågan.","Som skolsköterska i många år vet jag hur viktigt det är att äta frukost."]};
const SV_RETFORKL = {Logos:"Logos övertygar med fakta, siffror och logiska resonemang.", Pathos:"Pathos övertygar genom att väcka känslor.", Ethos:"Ethos övertygar genom talarens trovärdighet, erfarenhet eller expertis."};
const SV_HIST = [
  ["Under medeltiden kom många ord med handeln från Hansan. Från vilket språk?","Lågtyska",["Franska","Engelska","Arabiska"]],
  ["På 1700-talet var det fint att låna ord från vilket språk?","Franska",["Lågtyska","Engelska","Finska"]],
  ["Från vilket språk har svenskan fått flest lånord efter andra världskriget?","Engelska",["Franska","Latin","Lågtyska"]],
  ["Kristendomen förde med sig många ord från …","latin och grekiska",["engelska","franska","ryska"]],
  ["Vad kallas svenskan under medeltiden (ca 1225–1526)?","Fornsvenska",["Runsvenska","Nysvenska","Urnordiska"]],
  ["Vad kallas svenskan under vikingatiden?","Runsvenska",["Fornsvenska","Nysvenska","Nusvenska"]],
  ["Vad kallas den äldsta formen av nordiskt språk, ca 200–800 e.Kr.?","Urnordiska",["Fornsvenska","Nysvenska","Runsvenska"]],
  ["Vilken bok räknas som början på nysvenskan år 1526?","Nya testamentet",["Röda rummet","Nils Holgersson","Hávamál"]],
  ["Vilket språk är svenskan närmast släkt med?","Norska",["Finska","Ungerska","Estniska"]],
  ["Vilken språkfamilj tillhör svenskan?","Indoeuropeiska",["Finsk-ugriska","Semitiska","Sino-tibetanska"]],
  ["Svenskan är ett … språk.","nordgermanskt",["romanskt","slaviskt","keltiskt"]],
  ["Vad kallas runalfabetet?","Futhark",["Kyrilliska","Latinska alfabetet","Hieroglyfer"]],
  ["Vilket år fick Sverige en språklag som säger att svenska är huvudspråk?","2009",["1809","1526","1974"]],
  ["Vad kallas ord som funnits i språket sedan urminnes tider, till exempel mor och hus?","Arvord",["Lånord","Nyord","Slangord"]],
  ["Vad kallas nya ord som kommer in i språket, till exempel swisha?","Nyord",["Arvord","Dialektord","Lånord från latin"]],
  ["Hur stavades ordet vad före stavningsreformen 1906?","hvad",["vadh","quad","wad"]],
  ["Ord som pizza, spaghetti och piano kommer från …","italienska",["franska","spanska","latin"]],
  ["Ord som mejl, jobb och sajt kommer från …","engelska",["tyska","franska","latin"]],
  ["Ord som restaurang, paraply och trottoar kommer från …","franska",["italienska","engelska","lågtyska"]],
  ["Ord som museum, centrum och datum kommer från …","latin",["franska","engelska","spanska"]],
  ["Ord som betala, krig och borgmästare kommer från …","lågtyska",["franska","engelska","latin"]],
  ["Vilket av dessa är ett nationellt minoritetsspråk i Sverige?","Meänkieli",["Engelska","Tyska","Spanska"]],
  ["Vilket av dessa är ett nationellt minoritetsspråk i Sverige?","Samiska",["Franska","Polska","Engelska"]],
  ["Vilket av dessa är ett nationellt minoritetsspråk i Sverige?","Jiddisch",["Italienska","Tyska","Spanska"]],
  ["Vilket av dessa är ett nationellt minoritetsspråk i Sverige?","Romani chib",["Norska","Danska","Engelska"]]];
const SV_HISTFORKL = ["Lågtyskan kom till Sverige med Hansans köpmän under medeltiden.","På 1700-talet talade överklassen gärna franska, och många franska ord lånades in.","Efter andra världskriget har engelskan påverkat svenskan mest.","Med kristendomen kom ord som präst, kyrka och skola från latin och grekiska.","Fornsvenskan talades från ca 1225 till 1526.","Runsvenska kallas språket under vikingatiden, ca 800–1225.","Urnordiska talades ca 200–800 e.Kr. och skrevs med runor.","År 1526 kom Nya testamentet på svenska, och det räknas som nysvenskans början.","Svenska, norska och danska är så lika att man ofta förstår varandra.","Svenskan är ett indoeuropeiskt språk, liksom engelska, hindi och spanska.","Svenskan är ett nordgermanskt språk, liksom norskan, danskan och isländskan.","Futhark kallas runalfabetet efter de sex första runorna.","Språklagen från 2009 säger att svenska är huvudspråk i Sverige.","Arvord är ord som funnits i språket sedan urnordisk tid.","Nyord är nya ord som kommer in i språket, till exempel swisha.","Före 1906 stavades bland annat hvad, hvem och hvar med hv.","Pizza, spaghetti och piano är italienska lånord.","Mejl, jobb och sajt är engelska lånord.","Restaurang, paraply och trottoar är franska lånord.","Museum, centrum och datum är lånord från latin.","Betala, krig och borgmästare kom från lågtyskan under medeltiden.","Sveriges fem nationella minoritetsspråk är finska, meänkieli, samiska, romani chib och jiddisch."];
const SV_ARGT = [
  ["Mobiler borde vara förbjudna på lektionerna.","Utan mobilen blir det lättare att koncentrera sig.","Vissa menar att mobilen behövs för att söka information."],
  ["Skolan borde servera godare mat.","Om maten är god äter eleverna mer och orkar bättre.","Det finns de som tycker att god mat blir för dyrt."],
  ["Alla elever borde få gratis busskort.","Då kan fler ta sig till skolan på ett säkert sätt.","En del anser att det kostar kommunen för mycket."],
  ["Läxor borde tas bort helt.","Barn behöver fritid för att vila och umgås.","Vissa påstår att man lär sig mer med läxor."],
  ["Alla borde cykla mer.","Cykling är bra för både hälsan och miljön.","Några säger att det är för farligt att cykla i trafiken."],
  ["Skoldagen borde börja klockan nio.","Tonåringar lär sig bättre när de har fått sova ordentligt.","Somliga menar att skoldagen då slutar för sent."],
  ["Alla skolor borde ha en skolhund.","En hund kan få stressade elever att känna sig lugnare.","Visserligen kan vissa elever vara allergiska mot hundar."]];
const SV_ARGFR = [
  ["Vilket ord passar bäst för att inleda ett motargument?","Visserligen",["Dessutom","För det första","Därför"]],
  ["Vilket uttryck passar bäst för att lägga till ett nytt argument?","Dessutom",["Visserligen","Sammanfattningsvis","Å andra sidan"]],
  ["Vilket uttryck passar bäst i avslutningen?","Sammanfattningsvis",["För det första","Dessutom","Visserligen"]],
  ["Vad kallas den åsikt som en debattext vill övertyga om?","Tes",["Källa","Motargument","Ingress"]],
  ["Vad gör man med ett motargument i en bra debattext?","Bemöter det",["Gömmer det","Upprepar det","Struntar i det"]],
  ["Var brukar tesen presenteras i en debattext?","I inledningen",["I källförteckningen","I bildtexten","Efter avslutningen"]]];
// [förled, efterled, rätt sammansättning]
const SV_FOG = [["fotboll","plan","fotbollsplan"],["arbete","dag","arbetsdag"],["skola","gård","skolgård"],["vecka","dag","veckodag"],["människa","kropp","människokropp"],
  ["gata","kök","gatukök"],["jul","klapp","julklapp"],["kärlek","brev","kärleksbrev"],["frihet","kamp","frihetskamp"],["hund","mat","hundmat"],["olycka","fall","olycksfall"],
  ["födelse","dag","födelsedag"],["tidning","papper","tidningspapper"],["pojke","namn","pojknamn"],["hjärta","slag","hjärtslag"],["säkerhet","bälte","säkerhetsbälte"],
  ["ungdom","gård","ungdomsgård"],["läkare","besök","läkarbesök"],["skida","backe","skidbacke"],["sol","sken","solsken"],["barn","vagn","barnvagn"],["flicka","rum","flickrum"]];

const GEN = {
  aktivpassiv(){
    const [ag, va, pa, vp] = pick(SV_AP), akt = `${SV_CAP(ag)} ${va} ${pa}.`, pas = `${SV_CAP(pa)} ${vp} av ${ag}.`;
    if (Math.random() < .5) { const isP = Math.random() < .5, m = isP ? pas : akt;
      return {q:`Står meningen i aktiv eller passiv form?<br><i>${m}</i>`, text:true, say:`${m} Står meningen i aktiv eller passiv form?`, choices:["Aktiv form","Passiv form"], correct:isP ? "Passiv form" : "Aktiv form",
        explain:isP ? `Passiv form: den som utsätts för handlingen står först och verbet slutar på -s (${vp}).` : `Aktiv form: den som utför handlingen (${ag}) är subjekt.`}; }
    const fel = [`${SV_CAP(pa)} ${va} ${ag}.`, `${SV_CAP(ag)} ${vp} av ${pa}.`, `${SV_CAP(pa)} ${vp} ${ag}.`];
    return {q:`Vilken mening är <b>passiv form</b> av:<br><i>${akt}</i>`, text:true, say:`Vilken mening är passiv form av: ${akt}`, choices:shuffle([pas, ...fel]), correct:pas,
      explain:`Aktiv: ${akt} Passiv: ${pas} Objektet blir subjekt och verbet får -s.`};
  },
  huvudbisats(){
    const [hs, bs, sub] = pick(SV_HB), m = `${hs} ${bs}.`, t = rnd(0, 2);
    if (t === 0) return {q:`Vilken del är en <b>bisats</b>?<br><i>${m}</i>`, text:true, say:`${m} Vilken del är en bisats?`, choices:shuffle([hs, bs]), correct:bs,
      explain:`”${bs}” är bisatsen – den kan inte stå ensam som en mening. ”${hs}” är huvudsatsen.`};
    if (t === 1 && sub) { const ord = hs.split(" ").filter(w => w.toLowerCase() !== sub), fel = shuffle(ord).slice(0, 2);
      return {q:`Vilket ord är en <b>subjunktion</b>?<br><i>${m}</i>`, text:true, say:`${m} Vilket ord är en subjunktion?`, choices:shuffle([sub, ...fel]), correct:sub,
        explain:`”${sub}” är en subjunktion – den inleder bisatsen ”${bs}”.`}; }
    const visaBs = Math.random() < .5, frag = visaBs ? bs : hs;
    return {q:`Är detta en huvudsats eller en bisats?<br><i>${frag}</i>`, text:true, say:`${frag}. Är detta en huvudsats eller en bisats?`, choices:["Huvudsats","Bisats"], correct:visaBs ? "Bisats" : "Huvudsats",
      explain:visaBs ? `”${bs}” är en bisats – den kan inte stå ensam utan behöver en huvudsats.` : `”${hs}” är en huvudsats – den kan stå ensam som en egen mening.`};
  },
  retorik(){
    const r = pick(Object.keys(SV_RET)), m = pick(SV_RET[r]);
    return {q:`Vilket övertalningsmedel används?<br><i>${m}</i>`, text:true, say:`${m} Vilket övertalningsmedel används?`, choices:["Ethos","Pathos","Logos"], correct:r, explain:SV_RETFORKL[r]};
  },
  sprakhistoria(){
    const i = rnd(0, SV_HIST.length - 1), [q, r, fel] = SV_HIST[i];
    return {q, text:true, say:q, choices:shuffle([r, ...fel]), correct:r, explain:SV_HISTFORKL[Math.min(i, SV_HISTFORKL.length - 1)]};
  },
  argument(){
    if (Math.random() < .25) { const [q, r, fel] = pick(SV_ARGFR);
      return {q, text:true, say:q, choices:shuffle([r, ...fel]), correct:r, explain:{Visserligen:"Visserligen visar att du tar upp en annan åsikt – som du sedan bemöter.", Dessutom:"Dessutom används för att lägga till ytterligare ett argument.", Sammanfattningsvis:"Sammanfattningsvis signalerar att texten avrundas.", Tes:"Tesen är den åsikt som texten vill övertyga läsaren om.", "Bemöter det":"Ett bra motargument bemöts – du visar varför din tes ändå håller.", "I inledningen":"Tesen presenteras oftast redan i inledningen och upprepas i avslutningen."}[r]}; }
    const tx = pick(SV_ARGT), i = rnd(0, 2), typ = ["Tes","Argument","Motargument"][i];
    return {q:`Vad är detta i en debattext om ämnet?<br><i>${tx[i]}</i>`, text:true, say:`${tx[i]} Är detta en tes, ett argument eller ett motargument?`, choices:["Tes","Argument","Motargument"], correct:typ,
      explain:{Tes:"Tesen är åsikten som texten vill övertyga om.", Argument:"Ett argument stöder tesen – det förklarar varför.", Motargument:"Ett motargument är en åsikt som talar emot tesen."}[typ]};
  },
  sammansattning(){
    const [a, b, r] = pick(SV_FOG), stam = a.replace(/[ae]$/, "");
    const fel = [a + b, a + "s" + b, stam + b, stam + "s" + b, stam + "e" + b, stam + "o" + b, stam + "u" + b].filter((x, i, s) => x !== r && s.indexOf(x) === i);
    if (Math.random() < .25) return {q:`Vilket är <b>efterledet</b> (huvudordet) i <b>${r}</b>?`, text:true, say:`Vilket är efterledet i ${r}?`, choices:shuffle([b, a, r.slice(0, -b.length)].filter((x, i, s) => s.indexOf(x) === i)), correct:b,
      explain:`Efterledet ${b} är huvudordet – en ${r} är en sorts ${b}.`};
    return {q:`Sätt ihop: <b>${a}</b> + <b>${b}</b>`, text:true, say:`Hur blir sammansättningen av ${a} och ${b}?`, choices:SV_ALT(r, fel, 4), correct:r,
      explain:`Det blir ${r}. Ibland behövs ett fogeljud (s, e, o, u) eller så försvinner en bokstav i förledet.`};
  }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"aktivpassiv", name:"Passivpolstjärnan", desc:"Aktiv och passiv form", color:"radial-gradient(circle at 30% 30%,#8fd3ff,#2546c9)", gens:["aktivpassiv"]},
  {id:"huvudbisats", name:"Bisatsbältet", desc:"Huvudsats och bisats", color:"radial-gradient(circle at 30% 30%,#b8f5c8,#2f9e5a)", gens:["huvudbisats"]},
  {id:"retorik", name:"Retorikringen", desc:"Ethos, pathos och logos", color:"radial-gradient(circle at 30% 30%,#ff9a7a,#b5371c)", gens:["retorik"]},
  {id:"sprakhistoria", name:"Runstensplaneten", desc:"Språkhistoria och lånord", color:"radial-gradient(circle at 30% 30%,#d9d2c5,#8a7f70)", gens:["sprakhistoria"]},
  {id:"argument", name:"Debattdvärgen", desc:"Tes, argument och motargument", color:"radial-gradient(circle at 30% 30%,#fff0b8,#d6b25e)", gens:["argument"]},
  {id:"sammansattning", name:"Fogemånen", desc:"Sammansättningar och fogar", color:"radial-gradient(circle at 30% 30%,#e7d0ff,#7a3fc9)", gens:["sammansattning"]},
  {id:"storm", name:"Ordstormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {aktivpassiv:"Aktiv och passiv", huvudbisats:"Huvudsats och bisats", retorik:"Retorik", sprakhistoria:"Språkhistoria", argument:"Argumenterande text", sammansattning:"Sammansättningar"};
