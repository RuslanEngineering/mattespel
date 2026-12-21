/* ---------- Svenska åk 1 ---------- */
const SV_ALT = (r, fel, n) => { const f = []; shuffle([...fel]).forEach(x => { if (x !== r && !f.includes(x) && f.length < n - 1) f.push(x); }); return shuffle([r, ...f]); };
const SV_ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ";
const SV_BILDORD = [
  ["🐱","katt"],["🐶","hund"],["🍎","äpple"],["🐟","fisk"],["☀️","sol"],["🌙","måne"],["🚗","bil"],["🏠","hus"],
  ["🐮","ko"],["🐷","gris"],["🦆","anka"],["🍌","banan"],["🐭","mus"],["🐸","groda"],["🦁","lejon"],["🐍","orm"],
  ["🥚","ägg"],["🍦","glass"],["🌳","träd"],["⭐","stjärna"],["🐝","bi"],["🦉","uggla"],["🐻","björn"],["🍓","jordgubbe"],
  ["🔑","nyckel"],["🐰","kanin"],["🍕","pizza"],["🎈","ballong"],["🐘","elefant"],["🦊","räv"],["🐴","häst"],["🌹","ros"],
  ["⛵","båt"],["🐌","snigel"],["🦋","fjäril"],["👁️","öga"],["👂","öra"],["🧀","ost"],["🥕","morot"],["🍐","päron"],
  ["🦓","zebra"],["🐑","får"],["🐳","val"],["☂️","paraply"],["🦷","tand"],["🦔","igelkott"],["🦀","krabba"],["🐧","pingvin"],
  ["🍞","bröd"],["🎁","paket"],["🥛","mjölk"],["🔥","eld"],["🌈","regnbåge"],["👑","krona"],["🐊","krokodil"],["🐒","apa"],
  ["🍪","kaka"],["✏️","penna"],["📖","bok"],["🐞","nyckelpiga"],["🐀","råtta"],["🍉","vattenmelon"],["🦈","haj"],["🐿️","ekorre"]
];
const SV_RIM = [
  ["katt","hatt","natt","skratt"],["hus","mus","lus","ljus"],["sol","stol","kjol"],["bil","pil","fil"],["boll","troll","noll"],
  ["sko","ko","bo"],["hand","sand","strand","land"],["gris","is","ris","pris"],["säng","äng","sväng"],["ben","sten","ren"],
  ["hår","får","sår","tår"],["tåg","våg","råg"],["bok","krok"],["glass","vass","pass"],["fisk","disk","visk"]
];
const SV_STAV = [
  ["🏠","hus",1],["🚗","bil",1],["🐱","katt",1],["☀️","sol",1],["🐟","fisk",1],["⚽","boll",1],["🐶","hund",1],["🐭","mus",1],["⛵","båt",1],["🌳","träd",1],["🍦","glass",1],["🐮","ko",1],
  ["🐰","kanin",2],["🍌","banan",2],["🐒","apa",2],["🦆","anka",2],["💡","lampa",2],["✏️","penna",2],["🐸","groda",2],["🥕","morot",2],["🍐","päron",2],["🎈","ballong",2],["🚲","cykel",2],
  ["🐘","elefant",3],["🐊","krokodil",3],["☂️","paraply",3],["🍓","jordgubbe",3],["🥔","potatis",3],["🐿️","ekorre",3],["🍍","ananas",3],["🍅","tomater",3],
  ["🚁","helikopter",4],["🍉","vattenmelon",4],["🦎","salamander",4]
];
const SV_LASORD = [["🐱","katt"],["🐶","hund"],["🏠","hus"],["🚗","bil"],["☀️","sol"],["🐟","fisk"],["⚽","boll"],["🐭","mus"],["🐮","ko"],["⛵","båt"],["🌳","träd"],["🍦","glass"],["📖","bok"],["🥚","ägg"],["🐷","gris"],["🌹","ros"],["👟","sko"],["🦷","tand"],["🍎","äpple"],["🐸","groda"],["🌙","måne"],["🎁","paket"],["🔥","eld"],["🐻","björn"],["🦊","räv"],["🐝","bi"],["🍞","bröd"],["🐴","häst"],["🧀","ost"],["🐑","får"]];
const SV_LIKA = { katt:["hatt","kalt","natt"], hund:["hand","mund","sund"], hus:["mus","has","hos"], bil:["pil","bal","fil"], sol:["sal","stol","kol"], fisk:["disk","fist","risk"], boll:["bol","troll","ball"], mus:["hus","mos","lus"], ko:["sko","kå","bo"], båt:["bål","båk","gåt"], träd:["trä","tråd","träl"], glass:["gas","klass","glas"], bok:["bak","krok","kok"], ägg:["egg","ägd","agg"], gris:["is","gräs","ris"], ros:["rås","nos","dos"], sko:["ko","sky","sjo"], tand:["tänd","sand","land"], äpple:["äple","appel","äpla"], groda:["grada","gröda","goda"], måne:["mane","måna","mina"], paket:["päket","pakat","raket"], eld:["ell","ild","elk"], björn:["bjärn","börn","barn"], räv:["rav","räk","väv"], bi:["by","bu","bil"], bröd:["brud","bord","röd"], häst:["hast","hörn","hätt"], ost:["ast","oss","kost"], får:["för","fåt","hår"] };
const SV_GRANN = (a, fel) => { const p = [...new Set(fel.filter(x => x && x !== a))]; while (p.length < 2) { const x = SV_ABC[rnd(0, 28)]; if (x !== a && !p.includes(x)) p.push(x); } return p; };
const SV_VOK = "AEIOUYÅÄÖ".split(""), SV_KONS = "BDFGHJKLMNPRSTV".split("");

const WORLDS = [
  { id:"sv1_forsta", icon:"🔤", name:"Första ljudet", desc:"Vilken bokstav börjar ordet på?", gen(){
      const [e, w] = pick(SV_BILDORD), b = w[0].toUpperCase();
      return {text:`<span style="font-size:1.6em">${e}</span><br>Vilken bokstav börjar ordet på?`, small:true,
        say:`Vilken bokstav börjar ordet ${w} på?`, answer:b, choices:SV_ALT(b, "ABDEFGHIJKLMNOPRSTUVÅÄÖ".split(""), 3), hint:`Säg ordet långsamt: ${w}. Lyssna på det första ljudet.`};
  }},
  { id:"sv1_vokal", icon:"🎵", name:"Vokaler", desc:"Vokal eller konsonant?", gen(){
      if (Math.random() < .5) { const v = pick(SV_VOK);
        return {text:"🎵 Vilken är en vokal?", small:true, say:"Vilken av bokstäverna är en vokal?", answer:v, choices:SV_ALT(v, SV_KONS, 3), hint:"Vokalerna är A, E, I, O, U, Y, Å, Ä och Ö. Dem kan man sjunga länge!"}; }
      const k = pick(SV_KONS);
      return {text:"🥁 Vilken är en konsonant?", small:true, say:"Vilken av bokstäverna är en konsonant?", answer:k, choices:SV_ALT(k, SV_VOK, 3), hint:"Alla bokstäver som inte är vokaler är konsonanter. Vokalerna är A, E, I, O, U, Y, Å, Ä, Ö."};
  }},
  { id:"sv1_rim", icon:"🎶", name:"Rimord", desc:"Vad rimmar?", gen(){
      const g = pick(SV_RIM), [w, r] = shuffle([...g]).slice(0, 2);
      const fel = SV_RIM.filter(x => x !== g).flat();
      return {text:`Vad rimmar på<br><b>${w}</b>?`, small:true, say:`Vilket ord rimmar på ${w}?`, answer:r, choices:SV_ALT(r, fel, 3), hint:`Ord som rimmar slutar på samma ljud. Säg ${w} och lyssna på slutet.`};
  }},
  { id:"sv1_stavelse", icon:"👏", name:"Klappa ord", desc:"Hur många stavelser?", gen(){
      const [e, w, n] = pick(SV_STAV), a = String(n);
      return {text:`<span style="font-size:1.4em">${e}</span><br>${w}<br>👏 Hur många?`, small:true, say:`Klappa ordet ${w}. Hur många stavelser har det?`, answer:a, choices:SV_ALT(a, ["1","2","3","4"], 3), hint:"Klappa en gång för varje del av ordet, till exempel ba-nan = 2 klapp."};
  }},
  { id:"sv1_lasord", icon:"📖", name:"Läs ordet", desc:"Vilket ord passar bilden?", gen(){
      const [e, w] = pick(SV_LASORD);
      return {text:`<span style="font-size:1.8em">${e}</span><br>Vilket ord passar?`, small:true, say:"Titta på bilden. Vilket ord passar till bilden?", answer:w, choices:SV_ALT(w, SV_LIKA[w], 3), hint:"Ljuda ordet bokstav för bokstav och lyssna om det blir rätt."};
  }},
  { id:"sv1_alfabet", icon:"🔡", name:"Alfabetet", desc:"Vilken bokstav kommer sedan?", gen(){
      if (Math.random() < .5) { const i = rnd(0, SV_ABC.length - 2), b = SV_ABC[i], a = SV_ABC[i + 1];
        const fel = [SV_ABC[i - 1], SV_ABC[i + 2], SV_ABC[i + 3], SV_ABC[rnd(0, 28)]].filter(Boolean);
        return {text:`${b} ➜ ?`, small:true, say:`Vilken bokstav kommer efter ${b}?`, answer:a, choices:SV_ALT(a, SV_GRANN(a, fel), 3), hint:"Sjung alfabetet: A, B, C, D … och stanna vid bokstaven."}; }
      const i = rnd(1, SV_ABC.length - 1), b = SV_ABC[i], a = SV_ABC[i - 1];
      const fel = [SV_ABC[i + 1], SV_ABC[i - 2], SV_ABC[i - 3], SV_ABC[rnd(0, 28)]].filter(Boolean);
      return {text:`? ➜ ${b}`, small:true, say:`Vilken bokstav kommer före ${b}?`, answer:a, choices:SV_ALT(a, SV_GRANN(a, fel), 3), hint:"Sjung alfabetet och lyssna på vilken bokstav som kommer precis innan."};
  }},
  { id:"sv1_storliten", icon:"🐘", name:"Stor och liten", desc:"Hitta lilla bokstaven", gen(){
      const B = pick(SV_ABC.split("")), b = B.toLowerCase();
      const lika = {B:["d","p","q"], D:["b","p","q"], P:["q","b","d"], Q:["p","b","d"], M:["n","w","u"], N:["m","u","h"], U:["n","v","y"], I:["l","j","t"], L:["i","t","j"], J:["i","l","y"], Å:["ä","a","ö"], Ä:["å","a","ö"], Ö:["o","ä","å"], O:["ö","a","c"], A:["å","ä","o"], E:["a","c","o"], G:["q","y","p"], H:["n","k","b"]};
      const fel = lika[B] || SV_ABC.toLowerCase().split("");
      return {text:`<span style="font-size:1.5em">${B}</span><br>Vilken är lilla bokstaven?`, small:true, say:`Stora ${B}. Vilken är lilla bokstaven?`, answer:b, choices:SV_ALT(b, fel, 3), hint:"Varje bokstav har en stor och en liten form, till exempel A och a."};
  }}
];
