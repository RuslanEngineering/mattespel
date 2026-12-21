/* ---------- Svenska åk 4 ---------- */
const SV_ALT = (r, fel, n) => { const f = []; shuffle([...fel]).forEach(x => { if (x !== r && !f.includes(x) && f.length < n - 1) f.push(x); }); return shuffle([r, ...f]); };
const SV_CAP = s => s[0].toUpperCase() + s.slice(1);
const SV_PLAIN = s => s.replace(/<[^>]+>/g, "");
const SV_OK = [
  ["Min *syster* spelar fiol.","Substantiv"],["*Hon* spelar fiol varje dag.","Pronomen"],["Hunden *skäller* på katten.","Verb"],["Vi bor i ett *gammalt* hus.","Adjektiv"],
  ["*Vi* ska åka till fjällen.","Pronomen"],["Ali *målade* en tavla.","Verb"],["Tavlan blev *färgglad*.","Adjektiv"],["Läraren gav *oss* en läxa.","Pronomen"],
  ["*Läraren* gav oss en läxa.","Substantiv"],["Kan du hjälpa *mig*?","Pronomen"],["Kaninen *hoppade* över staketet.","Verb"],["Det var en *mörk* natt.","Adjektiv"],
  ["*Mormor* stickar en tröja.","Substantiv"],["Jag gav *henne* en present.","Pronomen"],["Vi *badade* i havet.","Verb"],["Vattnet var *kallt*.","Adjektiv"],
  ["*De* bor i Kiruna.","Pronomen"],["Barnen byggde en *koja*.","Substantiv"],["Elsa *berättade* en saga.","Verb"],["Sagan var *spännande*.","Adjektiv"],
  ["*Du* är min bästa vän.","Pronomen"],["Jag har tappat min *nyckel*.","Substantiv"],["Fågeln *flög* över sjön.","Verb"],["Han har en *snabb* cykel.","Adjektiv"],
  ["Ge *honom* bollen!","Pronomen"],["*Glassen* smälte i solen.","Substantiv"],["Jag *glömde* min mössa.","Verb"],["Katten är *nyfiken*.","Adjektiv"],
  ["*Det* regnar ute.","Pronomen"],["Vi åt *pannkakor* till lunch.","Substantiv"],["Mamma *sjöng* en sång.","Verb"],["Det är en *liten* mus.","Adjektiv"]
];
// [infinitiv, presens, preteritum, supinum, komplement]
const SV_VERB = [["springa","springer","sprang","sprungit","till skolan"],["äta","äter","åt","ätit","pannkakor"],["skriva","skriver","skrev","skrivit","en saga"],
  ["läsa","läser","läste","läst","en bok"],["sova","sover","sov","sovit","länge"],["gå","går","gick","gått","till parken"],["se","ser","såg","sett","en film"],
  ["dricka","dricker","drack","druckit","saft"],["sjunga","sjunger","sjöng","sjungit","en sång"],["ta","tar","tog","tagit","bussen"],["komma","kommer","kom","kommit","hem sent"],
  ["flyga","flyger","flög","flugit","till Spanien"],["spela","spelar","spelade","spelat","fotboll"],["leka","leker","lekte","lekt","kurragömma"],["köpa","köper","köpte","köpt","en glass"],
  ["göra","gör","gjorde","gjort","läxan"],["ha","har","hade","haft","roligt"],["bli","blir","blev","blivit","glad"],["bära","bär","bar","burit","en tung väska"],
  ["sitta","sitter","satt","suttit","längst fram"],["ligga","ligger","låg","legat","i sängen"],["vinna","vinner","vann","vunnit","matchen"],["cykla","cyklar","cyklade","cyklat","till stranden"],
  ["simma","simmar","simmade","simmat","i sjön"],["bygga","bygger","byggde","byggt","en koja"],["titta","tittar","tittade","tittat","på tv"],["skratta","skrattar","skrattade","skrattat","högt"]];
const SV_SYN = [["modig","tapper"],["glad","munter"],["ledsen","nedstämd"],["arg","ilsken"],["rädd","skrämd"],["smart","intelligent"],["konstig","märklig"],["enkel","lätt"],
  ["svår","besvärlig"],["snabb","kvick"],["tyst","ljudlös"],["trött","utmattad"],["börja","starta"],["hjälpa","bistå"],["laga","reparera"],["gömma","dölja"],
  ["kasta","slänga"],["prata","tala"],["vän","kamrat"],["mat","föda"],["resa","färd"],["fel","misstag"],["snäll","vänlig"],["rik","förmögen"],["prova","testa"],["stor","väldig"]];
// [ledtråd, rätt, fel1, fel2]
const SV_JLJUD = [["🎄 Snart är det ___.","jul","djul","gjul"],["❤️ Mitt ___ slår fort.","hjärta","järta","gjärta"],["💡 Tänd ett ___.","ljus","jus","hjus"],
  ["🐾 Vilket ___ gillar du bäst?","djur","jur","hjur"],["🌍 Vi planterar i ___en.","jord","djord","ljord"],["🚲 Cykeln har två ___.","hjul","gjul","ljul"],
  ["⛑️ Ta på dig ___en!","hjälm","jälm","gjälm"],["🆘 Kan du ___ mig?","hjälpa","jälpa","gjälpa"],["🌊 Sjön är ___.","djup","jup","gjup"],
  ["📝 Han ___ läxan igår.","gjorde","jorde","hjorde"],["🤔 Vad ska vi ___?","göra","jöra","hjöra"],["😊 Ja, ___!","gärna","järna","gjärna"],
  ["⚽ ___ mig bollen!","Ge","Je","Gje"],["👍 Jag ___ glass.","gillar","jillar","hjillar"],["🤸 Vi har ___ idag.","gymnastik","jymnastik","gjymnastik"],
  ["🤥 Man ska inte ___.","ljuga","juga","gjuga"],["🔊 Vilket konstigt ___!","ljud","jud","hjud"],["🦸 Hon är en ___.","hjälte","jälte","gjälte"],
  ["🧠 Tänk med ___n!","hjärna","järna","gjärna"],["🌴 Tigern bor i ___n.","djungel","jungel","gjungel"],["🧥 Ta på dig ___n.","jacka","djacka","gjacka"],
  ["🛎️ Vi får en ___ ikväll.","gäst","hjäst","gjäst"],["🐕 Hunden ___ katten.","jagar","gjagar","hjagar"],["🦌 En ___ stod i skogen.","hjort","jort","ljort"]];
const SV_SAMM = [["skol","gård"],["fotbolls","plan"],["glass","kiosk"],["regn","jacka"],["snö","boll"],["tand","borste"],["frukt","sallad"],["mellan","mål"],["cykel","hjälm"],
  ["buss","hållplats"],["mat","sal"],["klass","rum"],["bok","hylla"],["dator","spel"],["sommar","lov"],["kött","bullar"],["äppel","paj"],["barn","vagn"],
  ["hund","koja"],["fågel","bo"],["lek","plats"],["pann","kaka"],["jul","klapp"],["skol","väska"],["sjuk","hus"]];
const SV_ENKLA = ["katt","glad","springa","bord","snabb","lampa","skriva","fönster","grön","penna","hoppa","tröja","mjuk","sjunga","flicka","stol","kall","skog"];
// [uttryck, rätt betydelse, fel1, fel2]
const SV_UTTR = [["ta det med en nypa salt","inte tro på allt","äta salt mat","vara snål"],["ha tummen mitt i handen","vara klumpig","vara stark","ha ont i handen"],
  ["gå som katten kring het gröt","undvika att säga något rakt ut","vara hungrig","gå väldigt långsamt"],["lova guld och gröna skogar","lova mer än man kan hålla","vara rik","gilla naturen"],
  ["ha is i magen","vara lugn","ha ont i magen","frysa"],["ha en räv bakom örat","vara listig","gilla djur","höra dåligt"],
  ["slå två flugor i en smäll","klara två saker på en gång","jaga insekter","bli arg"],["kasta in handduken","ge upp","börja städa","gå och bada"],
  ["det är ingen ko på isen","det är ingen fara","det är kallt ute","korna är ute"],["borta bra men hemma bäst","det är skönast hemma","man ska aldrig resa","resor är tråkiga"],
  ["bättre sent än aldrig","bra att det blev av till slut","man ska alltid komma sent","nu är det för sent"],["prata i nattmössan","prata strunt","prata i sömnen","viska"],
  ["få kalla fötter","ångra sig av rädsla","frysa om fötterna","springa iväg"],["ha ben i näsan","vara tuff och bestämd","ha näsblod","vara förkyld"],
  ["ta sig vatten över huvudet","ta på sig för mycket","simma långt","duscha"],["gråta krokodiltårar","låtsas vara ledsen","vara rädd för djur","gråta mycket"],
  ["ha många järn i elden","hålla på med många saker","vara smed","laga mat"],["ana ugglor i mossen","misstänka att något är fel","se fåglar","gå vilse i skogen"],
  ["lätt som en plätt","väldigt lätt","god som en pannkaka","lätt att väga"],["sätta sig på tvären","vägra göra som andra vill","sitta snett","sova dåligt"],
  ["byta fot","ändra åsikt","köpa nya skor","börja dansa"],["vara på styva linan","vara kaxig","gå på lina","vara sträng"]];

const GEN = {
  ordklass(){
    const [m, k] = pick(SV_OK), w = m.match(/\*(.+?)\*/)[1], t = m.replace(/\*(.+?)\*/, "<b>$1</b>");
    const ex = {Substantiv:"ett namn på en sak, ett djur, en person eller en plats", Verb:"något man gör eller något som händer", Adjektiv:"ett ord som beskriver hur något är", Pronomen:"ett ord som står i stället för ett namn eller substantiv"};
    return {q:`${t}<br>Vilken ordklass är <b>${w}</b>?`, text:true, say:`${m.replace(/\*/g, "")} Vilken ordklass är ordet ${w}?`, choices:shuffle(["Substantiv","Verb","Adjektiv","Pronomen"]), correct:k, explain:`${SV_CAP(w)} är ${k.toLowerCase()} – ${ex[k]}.`};
  },
  tempus(){
    const [inf, pres, pret, sup, kompl] = pick(SV_VERB), all = [inf, pres, pret, sup], bojn = `${inf} – ${pres} – ${pret} – har ${sup}`;
    const t = rnd(0, 3);
    if (t === 0) return {q:`Vad är <b>preteritum</b> (dåtid) av <b>${inf}</b>?`, text:true, say:`Vad är preteritum av ${inf}?`, choices:shuffle([...all]), correct:pret, explain:`Preteritum talar om vad som hände: ${bojn}.`};
    if (t === 1) return {q:`Vad är <b>presens</b> (nutid) av <b>${inf}</b>?`, text:true, say:`Vad är presens av ${inf}?`, choices:shuffle([...all]), correct:pres, explain:`Presens talar om vad som händer nu: ${bojn}.`};
    if (t === 2) return {q:`Igår ___ hon ${kompl}. <i>(${inf})</i>`, text:true, say:`Fyll i rätt form av ${inf}: Igår … hon ${kompl}.`, choices:shuffle([...all]), correct:pret, explain:`Igår = dåtid, alltså preteritum: ${pret}.`};
    return {q:`Imorgon ___ hon ${kompl}. <i>(${inf})</i>`, text:true, say:`Fyll i rätt form av ${inf}: Imorgon … hon ${kompl}.`, choices:shuffle([...all]), correct:pres, explain:`Om framtiden använder man ofta presens tillsammans med ett tidsord: Imorgon ${pres} hon ${kompl}.`};
  },
  synonym(){
    const p = pick(SV_SYN), [w, r] = Math.random() < .5 ? p : [p[1], p[0]];
    return {q:`Vilket ord betyder ungefär samma som <b>${w}</b>?`, text:true, say:`Vilket ord betyder ungefär samma som ${w}?`, choices:SV_ALT(r, SV_SYN.filter(x => x !== p).flat(), 4), correct:r, explain:`${SV_CAP(w)} och ${r} är synonymer – de betyder ungefär samma sak.`};
  },
  jljud(){
    const [led, r, f1, f2] = pick(SV_JLJUD), hel = led.replace("___", r);
    return {q:`${led}<br>Vilket ord ska stå i luckan?`, text:true, say:`${SV_PLAIN(hel).replace(/^\S+\s/, "")} Hur stavas ordet ${r}?`, choices:shuffle([r, f1, f2]), correct:r,
      explain:`Det stavas ${r}. J-ljudet kan stavas j, g, gj, hj, lj eller dj – de ovanliga stavningarna får man lära sig utantill.`};
  },
  samman(){
    if (Math.random() < .3) {
      const [a, b] = pick(SV_SAMM), r = a + b;
      return {q:"Vilket ord är ett <b>sammansatt ord</b>?", text:true, say:"Vilket ord är ett sammansatt ord?", choices:SV_ALT(r, SV_ENKLA, 4), correct:r, explain:`${r} är sammansatt av ${a} och ${b}.`};
    }
    const [a, b] = pick(SV_SAMM), r = a + b;
    return {q:"Vilket är rätt skrivet?", text:true, say:`Hur skriver man ordet ${r} rätt?`, choices:shuffle([r, `${a} ${b}`, `${a}-${b}`]), correct:r,
      explain:`Sammansatta ord skrivs ihop: ${r}. Skriver man isär blir det särskrivning, och då kan betydelsen ändras.`};
  },
  uttryck(){
    const [u, r, f1, f2] = pick(SV_UTTR);
    return {q:`Vad betyder uttrycket <b>${u}</b>?`, text:true, say:`Vad betyder uttrycket ${u}?`, choices:shuffle([r, f1, f2]), correct:r, explain:`Uttrycket ”${u}” betyder: ${r}. Uttryck ska inte tolkas ordagrant!`};
  }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"ordklass", name:"Ordklassplaneten", desc:"Substantiv, verb, adjektiv och pronomen", color:"radial-gradient(circle at 30% 30%,#ffd6a6,#c96a2b)", gens:["ordklass"]},
  {id:"tempus", name:"Verbvulkanen", desc:"Presens och preteritum", color:"radial-gradient(circle at 30% 30%,#ff9a7a,#b5371c)", gens:["tempus"]},
  {id:"synonym", name:"Synonymsnurran", desc:"Ord som betyder samma sak", color:"radial-gradient(circle at 30% 30%,#b8f5c8,#2f9e5a)", gens:["synonym"]},
  {id:"jljud", name:"J-ljudsjärnan", desc:"Stavning av j-ljudet", color:"radial-gradient(circle at 30% 30%,#8fd3ff,#2546c9)", gens:["jljud"]},
  {id:"samman", name:"Ihopmånen", desc:"Sammansatta ord och särskrivning", color:"radial-gradient(circle at 30% 30%,#e7d0ff,#7a3fc9)", gens:["samman"]},
  {id:"uttryck", name:"Uttrycksnebulosan", desc:"Ordspråk och uttryck", color:"radial-gradient(circle at 30% 30%,#fff0b8,#d6b25e)", gens:["uttryck"]},
  {id:"storm", name:"Ordstormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {ordklass:"Ordklasser", tempus:"Verbets tempus", synonym:"Synonymer", jljud:"J-ljudet", samman:"Sammansatta ord", uttryck:"Ordspråk och uttryck"};
