/* ---------- Svenska åk 7 ---------- */
const SV_ALT = (r, fel, n) => { const f = []; shuffle([...fel]).forEach(x => { if (x !== r && !f.includes(x) && f.length < n - 1) f.push(x); }); return shuffle([r, ...f]); };
const SV_CAP = s => s[0].toUpperCase() + s.slice(1);
const SV_SATS = [
  [["Igår","A"],["spelade","P"],["vi","S"],["fotboll","O"]],[["Min syster","S"],["läser","P"],["en spännande bok","O"]],[["Elsa","S"],["har bakat","P"],["en tårta","O"]],
  [["Läraren","S"],["delade ut","P"],["proven","O"]],[["Vi","S"],["åt","P"],["pannkakor","O"],["till lunch","A"]],[["Mormor","S"],["stickar","P"],["en röd halsduk","O"]],
  [["Leo och Maja","S"],["bygger","P"],["en koja","O"]],[["Fotbollslaget","S"],["vann","P"],["finalen","O"]],[["Mina kompisar","S"],["spelar","P"],["dataspel","O"]],
  [["Ali","S"],["skrev","P"],["en dikt","O"]],[["På lördagar","A"],["städar","P"],["vi","S"],["huset","O"]],[["Katten","S"],["fångade","P"],["en mus","O"]],
  [["Hela klassen","S"],["såg","P"],["filmen","O"]],[["I morse","A"],["glömde","P"],["jag","S"],["mobilen","O"]],[["Brevbäraren","S"],["lämnade","P"],["ett paket","O"]],
  [["Tjejerna i laget","S"],["har vunnit","P"],["serien","O"]],[["Grannen","S"],["klipper","P"],["gräset","O"],["varje vecka","A"]],[["Rektorn","S"],["öppnade","P"],["den nya skolan","O"]],
  [["Min lillebror","S"],["tappade","P"],["sin glass","O"]],[["Efter lunch","A"],["läste","P"],["vi","S"],["en novell","O"]],[["Ugglan","S"],["jagar","P"],["möss","O"],["på natten","A"]],
  [["Vi","S"],["ska plantera","P"],["tomater","O"]],[["Pappa","S"],["lagade","P"],["cykeln","O"]],[["Publiken","S"],["älskade","P"],["konserten","O"]]];
const SV_SDNAMN = {S:"subjektet", P:"predikatet", O:"objektet", A:"adverbialet"};
const SV_SDFORKL = {S:"Subjektet är den som gör något. Fråga: vem/vad + predikat?", P:"Predikatet är verbet – det som händer.", O:"Objektet är den eller det som påverkas. Fråga: vem/vad + predikat + subjekt?", A:"Adverbialet anger var, när, hur eller varför."};
const SV_KLASSER = ["Substantiv","Verb","Adjektiv","Adverb","Pronomen","Preposition","Konjunktion","Räkneord","Interjektion"];
const SV_OK = [
  ["Vi köpte *tre* biljetter.","Räkneord"],["*Aj*, det gjorde ont!","Interjektion"],["Jag gillar äpplen *och* päron.","Konjunktion"],["Boken ligger *på* bordet.","Preposition"],
  ["Hon sprang *snabbt* hem.","Adverb"],["*Vi* ska åka till Kiruna.","Pronomen"],["Det var en *mörk* kväll.","Adjektiv"],["Hunden *skällde* hela natten.","Verb"],
  ["Min *granne* har en båt.","Substantiv"],["Det var hans *första* match.","Räkneord"],["*Hurra*, vi vann!","Interjektion"],["Vill du ha te *eller* kaffe?","Konjunktion"],
  ["Katten gömde sig *under* sängen.","Preposition"],["Vi ses *imorgon*.","Adverb"],["Kan du hjälpa *mig*?","Pronomen"],["Filmen var *spännande*.","Adjektiv"],
  ["Eleverna *diskuterade* frågan.","Verb"],["*Glädjen* var stor efter matchen.","Substantiv"],["Jag har läst *femtio* sidor.","Räkneord"],["*Oj*, vad mycket snö!","Interjektion"],
  ["Jag var trött, *men* jag fortsatte.","Konjunktion"],["Vi gick *genom* skogen.","Preposition"],["Hon pratar *ofta* om hästar.","Adverb"],["*Någon* har tagit min penna.","Pronomen"],
  ["Han har ett *ärligt* ansikte.","Adjektiv"],["Vi *simmade* över sjön.","Verb"],["*Vänskap* är viktigt.","Substantiv"],["Det här är min *andra* resa till Rom.","Räkneord"],
  ["*Hej*, hur mår du?","Interjektion"],["Vi stannade inne, *för* det regnade.","Konjunktion"],["Jag väntar *utanför* affären.","Preposition"],["Vi var *mycket* trötta.","Adverb"],
  ["*De* kom för sent.","Pronomen"],["Det var en *fantastisk* utsikt.","Adjektiv"],["Hon *har vunnit* tävlingen.","Verb"],["Vi såg en *regnbåge*.","Substantiv"]];
const SV_OKFORKL = {Substantiv:"namn på saker, personer, platser, känslor", Verb:"det som görs eller händer", Adjektiv:"beskriver hur något är", Adverb:"anger hur, var, när eller i vilken grad", Pronomen:"ersätter ett namn eller substantiv", Preposition:"lägesord före ett substantiv", Konjunktion:"binder ihop likvärdiga ord eller satser (och, men, eller, för, så)", Räkneord:"anger antal eller ordning", Interjektion:"utropsord"};
const SV_PREFIX = [["olycklig","o"],["omöjlig","o"],["orättvis","o"],["missförstå","miss"],["misslyckas","miss"],["förstora","för"],["betala","be"],["återvända","åter"],
  ["underskatta","under"],["överdriva","över"],["antiklimax","anti"],["ovänlig","o"],["missnöjd","miss"],["förlänga","för"],["bekämpa","be"],["återuppta","åter"],["olydig","o"],["överleva","över"]];
const SV_PREFALLA = ["o","miss","för","be","åter","under","över","anti","an","ur"];
const SV_SUFFIX = [["vänskap","skap"],["frihet","het"],["lycklig","lig"],["målning","ning"],["lärare","are"],["nordisk","isk"],["visdom","dom"],["rörelse","else"],
  ["läsbar","bar"],["sjukdom","dom"],["ensamhet","het"],["skrivare","are"],["ärlighet","het"],["hjältinna","inna"],["vänlig","lig"],["kunskap","skap"],["ledarskap","skap"],
  ["barndom","dom"],["ätbar","bar"],["dansare","are"],["tidning","ning"],["upplevelse","else"],["typisk","isk"]];
const SV_SUFALLA = ["skap","het","lig","ning","are","isk","dom","else","bar","inna","aktig","sam"];
const SV_LAN = {Engelska:["mejl","jobb","chatt","weekend","jeans","snacks","podcast","sajt","smoothie","deadline","team","streama"],
  Franska:["restaurang","trottoar","paraply","garage","frisör","byrå","fåtölj","parfym","toalett","nivå","adjö","buffé"],
  Tyska:["betala","krig","borgmästare","handel","stövel","språk","ärlig"],
  Latin:["museum","centrum","datum","minimum","fakta","kalender","student","maximum"],
  Italienska:["pizza","spaghetti","opera","piano","cello","konto","risotto"],
  Japanska:["sushi","karate","emoji","tsunami","origami","manga"]};
const SV_STAVA = [["egentligen","egentlien","ejentligen"],["intressant","intresant","interesant"],["parallell","paralell","parralell"],["faktiskt","faktist","fakstiskt"],
  ["restaurang","resturang","restorang"],["speciellt","spesiellt","speciält"],["kanske","kansje","kankse"],["absolut","apsolut","absulut"],["verkligen","verklien","värkligen"],
  ["tillsammans","tillsamans","tilsammans"],["självklart","sjävklart","självklat"],["överallt","överalt","överrallt"],["mycket","mykket","myket"],["toalett","toallett","tualett"],
  ["nyckel","nykel","nyckell"],["matematik","mattematik","matematick"],["diskussion","diskution","diskusion"],["biljett","biljet","bilett"],["också","ocksså","åkså"],
  ["jämföra","jemföra","jämnföra"],["medicin","medecin","medisin"],["fortfarande","fortfarrande","förtfarande"],["ingenjör","injenjör","ingengör"],["journalist","sjournalist","jurnalist"],
  ["choklad","schoklad","sjoklad"],["ishockey","ishocky","ishåckey"]];
// [vardagligt, neutralt, formellt]
const SV_STIL = [["käka","äta","förtära"],["kolla","titta","betrakta"],["snacka","prata","konversera"],["grej","sak","föremål"],["plugga","läsa","studera"],["kåk","hus","fastighet"],
  ["ungar","barn","minderåriga"],["fixa","ordna","organisera"],["sno","stjäla","tillgripa"],["jobba","arbeta","tjänstgöra"],["schysst","bra","förträfflig"],
  ["grabb","pojke","yngling"],["typ","ungefär","cirka"],["fett bra","mycket bra","utmärkt"],["tjafsa","bråka","tvista"]];

const GEN = {
  satsdel(){
    const m = pick(SV_SATS), roll = pick(["S","P","O"]), r = m.find(d => d[1] === roll)[0];
    const s = m.map(d => d[0]).join(" "), mening = s[0].toUpperCase() + s.slice(1) + ".", N = SV_SDNAMN[roll];
    return {q:`Vad är <b>${N}</b> i meningen?<br><i>${mening}</i>`, text:true, say:`${mening} Vad är ${N} i meningen?`, choices:shuffle(m.map(d => d[0])), correct:r, explain:`${N[0].toUpperCase() + N.slice(1)} är ”${r}”. ${SV_SDFORKL[roll]}`};
  },
  ordklass(){
    const [m, k] = pick(SV_OK), w = m.match(/\*(.+?)\*/)[1], t = m.replace(/\*(.+?)\*/, "<b>$1</b>");
    return {q:`${t}<br>Vilken ordklass är <b>${w}</b>?`, text:true, say:`${m.replace(/\*/g, "")} Vilken ordklass är ordet ${w}?`, choices:SV_ALT(k, SV_KLASSER, 4), correct:k, explain:`${SV_CAP(w)} är ${k.toLowerCase()} – ${SV_OKFORKL[k]}.`};
  },
  ordbildning(){
    if (Math.random() < .5) { const [w, p] = pick(SV_PREFIX), fel = SV_PREFALLA.filter(x => !w.startsWith(x));
      return {q:`Vilket är <b>prefixet</b> i ordet <b>${w}</b>?`, text:true, say:`Vilket är prefixet i ordet ${w}?`, choices:SV_ALT(p + "-", fel.map(x => x + "-"), 4), correct:p + "-", explain:`${SV_CAP(w)} = ${p}- + ${w.slice(p.length)}. Ett prefix sätts före ordstammen och ändrar betydelsen.`}; }
    const [w, s] = pick(SV_SUFFIX), fel = SV_SUFALLA.filter(x => !w.endsWith(x));
    return {q:`Vilket är <b>suffixet</b> i ordet <b>${w}</b>?`, text:true, say:`Vilket är suffixet i ordet ${w}?`, choices:SV_ALT("-" + s, fel.map(x => "-" + x), 4), correct:"-" + s, explain:`${SV_CAP(w)} = ${w.slice(0, -s.length)} + -${s}. Ett suffix sätts efter ordstammen och gör ofta ett nytt ord av en annan ordklass.`};
  },
  lanord(){
    const sprak = Object.keys(SV_LAN), r = pick(sprak), w = pick(SV_LAN[r]);
    const tips = {Engelska:"Många nya ord inom teknik, musik och mode kommer från engelskan.", Franska:"På 1700-talet lånade svenskan många ord från franskan, ofta om mat, mode och boende.", Tyska:"Under medeltiden kom många ord från lågtyskan genom handeln med Hansan.", Latin:"Latinet var kyrkans och vetenskapens språk och har gett ord inom skola och vetenskap.", Italienska:"Från italienskan kommer många ord om musik, mat och bankväsen.", Japanska:"Japanska lånord handlar ofta om mat, kampsport och populärkultur."};
    return {q:`Från vilket språk kommer lånordet <b>${w}</b>?`, text:true, say:`Från vilket språk kommer lånordet ${w}?`, choices:SV_ALT(r, sprak, 4), correct:r, explain:`${SV_CAP(w)} kommer från ${r.toLowerCase()}. ${tips[r]}`};
  },
  stavning(){
    const [r, f1, f2] = pick(SV_STAVA);
    return {q:"Vilket ord är rätt stavat?", text:true, say:`Hur stavas ordet ${r}?`, choices:shuffle([r, f1, f2]), correct:r, explain:`Det stavas ${r}. Svåra ord får man lära sig utantill – läs mycket så fastnar stavningen!`};
  },
  stilniva(){
    const t = pick(SV_STIL), vard = Math.random() < .5, r = vard ? t[0] : t[2];
    return {q:`Vilket ord är mest <b>${vard ? "vardagligt" : "formellt"}</b>?`, text:true, say:`Vilket ord är mest ${vard ? "vardagligt" : "formellt"}?`, choices:shuffle([...t]), correct:r,
      explain:`Från vardagligt till formellt: ${t.join(" – ")}. Välj stilnivå efter mottagare och situation.`};
  }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"satsdel", name:"Satsdelsstationen", desc:"Subjekt, predikat och objekt", color:"radial-gradient(circle at 30% 30%,#8fd3ff,#2546c9)", gens:["satsdel"]},
  {id:"ordklass", name:"Ordklassorbiten", desc:"Alla nio ordklasser", color:"radial-gradient(circle at 30% 30%,#ffd6a6,#c96a2b)", gens:["ordklass"]},
  {id:"ordbildning", name:"Prefixpulsaren", desc:"Ordbildning med prefix och suffix", color:"radial-gradient(circle at 30% 30%,#b8f5c8,#2f9e5a)", gens:["ordbildning"]},
  {id:"lanord", name:"Lånordsmånen", desc:"Ord från andra språk", color:"radial-gradient(circle at 30% 30%,#fff0b8,#d6b25e)", gens:["lanord"]},
  {id:"stavning", name:"Stavningsstjärnan", desc:"Svåra ord", color:"radial-gradient(circle at 30% 30%,#ff9a7a,#b5371c)", gens:["stavning"]},
  {id:"stilniva", name:"Stilnebulosan", desc:"Formellt eller vardagligt", color:"radial-gradient(circle at 30% 30%,#e7d0ff,#7a3fc9)", gens:["stilniva"]},
  {id:"storm", name:"Ordstormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {satsdel:"Satsdelar", ordklass:"Ordklasser", ordbildning:"Ordbildning", lanord:"Lånord", stavning:"Stavning", stilniva:"Stilnivå"};
