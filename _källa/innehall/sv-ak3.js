/* ---------- Svenska åk 3 ---------- */
const SV_ALT = (r, fel, n) => { const f = []; shuffle([...fel]).forEach(x => { if (x !== r && !f.includes(x) && f.length < n - 1) f.push(x); }); return shuffle([r, ...f]); };
const SV_ABC = "abcdefghijklmnopqrstuvwxyzåäö";
const SV_CMP = (a, b) => { for (let i = 0; i < Math.min(a.length, b.length); i++) { const d = SV_ABC.indexOf(a[i]) - SV_ABC.indexOf(b[i]); if (d) return d; } return a.length - b.length; };
// [mening med *ordet*, ordklass]
const SV_OK = [
  ["Katten *sover* i soffan.","Verb"],["Vi har en *stor* trädgård.","Adjektiv"],["Min *mormor* bakar bullar.","Substantiv"],["Hunden *springer* efter bollen.","Verb"],
  ["Elsa har en *röd* jacka.","Adjektiv"],["Jag läser en spännande *bok*.","Substantiv"],["Barnen *leker* på skolgården.","Verb"],["Det var en *kall* morgon.","Adjektiv"],
  ["*Fåglarna* sjunger i skogen.","Substantiv"],["Ali *skriver* ett brev.","Verb"],["Vi såg en *söt* kanin.","Adjektiv"],["Pappa lagar *maten*.","Substantiv"],
  ["Leo *simmar* i sjön.","Verb"],["Glassen var *god*.","Adjektiv"],["Vi åkte *tåg* till Malmö.","Substantiv"],["Moa *ritar* en drake.","Verb"],
  ["Lampan är *trasig*.","Adjektiv"],["Min *cykel* är blå.","Substantiv"],["Vi *sjunger* på musiken.","Verb"],["Han har *långt* hår.","Adjektiv"],
  ["*Solen* skiner idag.","Substantiv"],["Jag *dricker* mjölk.","Verb"],["Elefanten är *tung*.","Adjektiv"],["Läraren delade ut *pennor*.","Substantiv"],
  ["Hästen *galopperar* över ängen.","Verb"],["Vi bor i ett *gult* hus.","Adjektiv"],["Jag tappade min *mössa*.","Substantiv"],["Lisa *hoppar* hopprep.","Verb"],
  ["Filmen var *rolig*.","Adjektiv"],["Bilen stod i *garaget*.","Substantiv"],["Vi *åt* pannkakor igår.","Verb"],["Snigeln är *långsam*.","Adjektiv"]
];
const SV_SYN = [["glad","lycklig"],["ledsen","sorgsen"],["snabb","kvick"],["prata","tala"],["titta","kolla"],["börja","starta"],["arg","ilsken"],["rolig","kul"],
  ["vacker","fin"],["kompis","vän"],["snäll","vänlig"],["smart","klok"],["trött","sömnig"],["rädd","skrämd"],["kasta","slänga"],["laga","reparera"],
  ["gömma","dölja"],["svår","knepig"],["springa","löpa"],["skrika","vråla"],["enkel","lätt"],["lugn","stilla"]];
const SV_MOTS = [["bred","smal"],["frisk","sjuk"],["modig","feg"],["tidig","sen"],["fråga","svara"],["början","slut"],["glömma","minnas"],["sant","falskt"],
  ["framåt","bakåt"],["alltid","aldrig"],["öka","minska"],["billig","dyr"],["tyst","högljudd"],["bakom","framför"],["torr","blöt"],["mjuk","hård"],
  ["hämta","lämna"],["vakna","somna"],["inne","ute"],["sommar","vinter"],["vinna","förlora"],["ovanför","under"],["fin","ful"],["tillåten","förbjuden"]];
const SV_PLUR = [["bil","bilar"],["båt","båtar"],["hund","hundar"],["stol","stolar"],["fisk","fiskar"],["bok","böcker"],["flicka","flickor"],["gurka","gurkor"],
  ["blomma","blommor"],["katt","katter"],["sko","skor"],["tand","tänder"],["hand","händer"],["fot","fötter"],["mus","möss"],["gås","gäss"],["hus","hus"],
  ["barn","barn"],["lejon","lejon"],["äpple","äpplen"],["bi","bin"],["ko","kor"],["säng","sängar"],["pojke","pojkar"],["dag","dagar"],["stad","städer"],
  ["bild","bilder"],["park","parker"],["lampa","lampor"],["gata","gator"],["man","män"],["bror","bröder"]];
const SV_ENETT = [["bil","en","bilen"],["katt","en","katten"],["hund","en","hunden"],["boll","en","bollen"],["stol","en","stolen"],["bok","en","boken"],
  ["flicka","en","flickan"],["sol","en","solen"],["fisk","en","fisken"],["säng","en","sängen"],["lampa","en","lampan"],["blomma","en","blomman"],
  ["hus","ett","huset"],["äpple","ett","äpplet"],["bord","ett","bordet"],["träd","ett","trädet"],["barn","ett","barnet"],["ägg","ett","ägget"],
  ["lejon","ett","lejonet"],["tåg","ett","tåget"],["öga","ett","ögat"],["öra","ett","örat"],["moln","ett","molnet"],["bi","ett","biet"]];
const SV_SJTJ = [["🐢","sköldpadda","sjöldpadda","shöldpadda"],["⭐","stjärna","sjärna","skjärna"],["🏥","sjukhus","skjukhus","stjukhus"],["🌊","sjö","shö","skjö"],
  ["🥄","sked","sjed","shed"],["👗","kjol","tjol","sjol"],["🍒","körsbär","tjörsbär","sjörsbär"],["⛪","kyrka","tjyrka","chyrka"],["🐥","kyckling","tjyckling","kjyckling"],
  ["🚢","skepp","sjepp","shepp"],["🍫","choklad","sjoklad","tjoklad"],["7️⃣","sju","schu","skju"],["🤒","sjuk","skjuk","schuk"],["👧","tjej","kjej","chej"],
  ["👔","skjorta","sjorta","schorta"],["🎤","sjunga","skjunga","schunga"],["❤️","kärlek","tjärlek","chärlek"],["🌧️","regn","reng","rengn"],["🛏️","säng","sängk","sägn"],
  ["💍","ring","rign","rinng"],["👑","kung","kugn","kungg"],["👼","ängel","ägnel","änngel"],["👅","tunga","tugna","tunnga"],["💰","pengar","pegnar","penngar"],["🎵","sång","sågn","sånng"]];
const SV_PUNKT = ["Vi ska åka till badhuset","Min katt heter Smulan","Det snöade hela natten","Jag har fått en ny tröja","Vi har matte efter lunch","Hunden sover i sin korg","Pappa jobbar på ett sjukhus","Jag tycker om att läsa"];
const SV_FRAGA = ["Vill du följa med till parken","Vem vann matchen","Hur många syskon har du","Var ligger min mössa","Kan du hjälpa mig","När slutar skolan idag","Vad ska vi äta till middag","Har du sett min hund"];
const SV_UTROP = ["Aj, det gör ont","Hjälp, jag ramlar","Hurra, vi vann","Grattis på födelsedagen","Akta dig för bilen","Oj, vad stor den är","Vilken härlig dag","Stopp, vänta på mig"];
const SV_ORD = ["anka","apa","arm","banan","bok","boll","bord","dator","docka","drake","fisk","fjäril","flagga","glass","gris","groda","hatt","hus","häst","igelkott",
  "jacka","jul","kaka","kanin","katt","ko","lampa","lejon","mus","mössa","nyckel","näsa","orm","ost","penna","pizza","räv","ros","sol","sko","stol","tand","tiger","tomat","tåg","uggla","vante","väska","äpple","ägg","öga","örn"];

const WORLDS = [
  { id:"sv3_ordklass", icon:"🏷️", name:"Ordklasser", desc:"Substantiv, verb eller adjektiv?", gen(){
      const [m, k] = pick(SV_OK), w = m.match(/\*(.+?)\*/)[1], t = m.replace(/\*(.+?)\*/, "<b>$1</b>");
      return {text:`${t}<br>Vilken ordklass är <b>${w}</b>?`, small:true, say:`${m.replace(/\*/g, "")} Vilken ordklass är ordet ${w}?`, answer:k, choices:shuffle(["Substantiv","Verb","Adjektiv"]),
        hint:"Substantiv = sak, djur, person. Verb = något man gör. Adjektiv = beskriver hur något är."};
  }},
  { id:"sv3_synonym", icon:"🤝", name:"Synonymer", desc:"Ord som betyder samma", gen(){
      const p = pick(SV_SYN), [w, r] = Math.random() < .5 ? p : [p[1], p[0]];
      return {text:`Vad betyder samma som<br><b>${w}</b>?`, small:true, say:`Vilket ord betyder ungefär samma sak som ${w}?`, answer:r, choices:SV_ALT(r, SV_SYN.filter(x => x !== p).flat(), 3), hint:"En synonym är ett annat ord som betyder ungefär samma sak."};
  }},
  { id:"sv3_motsats", icon:"↔️", name:"Motsatser", desc:"Vad är motsatsen?", gen(){
      const p = pick(SV_MOTS), [w, r] = Math.random() < .5 ? p : [p[1], p[0]];
      return {text:`Motsatsen till<br><b>${w}</b>?`, small:true, say:`Vad är motsatsen till ${w}?`, answer:r, choices:SV_ALT(r, SV_MOTS.filter(x => x !== p).flat(), 3), hint:"Motsatsen betyder det helt motsatta."};
  }},
  { id:"sv3_enett", icon:"🐾", name:"En, ett och många", desc:"Hur böjer man ordet?", gen(){
      if (Math.random() < .5) {
        const [w, r] = pick(SV_PLUR), art = ["hus","barn","lejon","äpple","bi"].includes(w) ? "ett" : "en", st = /[ae]$/.test(w) ? w.slice(0, -1) : w;
        const fel = [st + "ar", st + "er", st + "or", w + "s"].filter(x => x !== r);
        return {text:`${art} ${w} – två …?`, small:true, say:`${art} ${w}. Hur säger man när det är två?`, answer:r, choices:SV_ALT(r, fel, 3), hint:"Säg högt: en … två … Vilket låter rätt?"};
      }
      const [w, a, d] = pick(SV_ENETT), o = a === "en" ? "ett" : "en", r = `${a} ${w}`;
      return {text:"Vilket är rätt?", small:true, say:`Heter det en ${w} eller ett ${w}?`, answer:r, choices:shuffle([r, `${o} ${w}`, `${a} ${d}`]), hint:"Prova med ”den här” eller ”det här”: den här bilen → en bil, det här huset → ett hus."};
  }},
  { id:"sv3_ljud", icon:"🌀", name:"Kluriga ljud", desc:"Sje-, tje- och ng-ljud", gen(){
      const [e, r, f1, f2] = pick(SV_SJTJ);
      return {text:`<span style="font-size:1.6em">${e}</span><br>Hur stavas ordet?`, small:true, say:`Hur stavas ordet ${r}?`, answer:r, choices:shuffle([r, f1, f2]),
        hint:"Sje-ljudet kan stavas sj, sk, skj, stj eller ch. Tje-ljudet kan stavas tj, k eller kj. Ng-ljudet skrivs ofta ng, men gn i regn."};
  }},
  { id:"sv3_tecken", icon:"❗", name:"Skiljetecken", desc:"Punkt, frågetecken eller utropstecken?", gen(){
      const t = rnd(0, 2), m = pick([SV_PUNKT, SV_FRAGA, SV_UTROP][t]), a = [".", "?", "!"][t];
      return {text:`${m} __`, small:true, say:`${m}. Vilket tecken ska stå sist?`, answer:a, choices:shuffle([".", "?", "!"]), hint:"Berättar = punkt. Frågar = frågetecken. Ropar, varnar eller visar starka känslor = utropstecken."};
  }},
  { id:"sv3_abc", icon:"🔠", name:"ABC-ordning", desc:"Vilket ord kommer först?", gen(){
      let ord;
      if (Math.random() < .5) { const b = pick("bfhkmpst".split("")), s = shuffle(SV_ORD.filter(w => w[0] === b)); ord = s.slice(0, 3); }
      if (!ord || ord.length < 3) ord = shuffle([...SV_ORD]).slice(0, 3);
      const f = [...ord].sort(SV_CMP)[0];
      return {text:"Vilket ord kommer först i alfabetet?", small:true, say:"Vilket ord kommer först i alfabetet?", answer:f, choices:shuffle(ord), hint:"Om orden börjar på samma bokstav, titta på den andra bokstaven."};
  }}
];
