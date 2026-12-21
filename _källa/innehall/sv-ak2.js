/* ---------- Svenska åk 2 ---------- */
const SV_ALT = (r, fel, n) => { const f = []; shuffle([...fel]).forEach(x => { if (x !== r && !f.includes(x) && f.length < n - 1) f.push(x); }); return shuffle([r, ...f]); };
const SV_ABC = "abcdefghijklmnopqrstuvwxyzåäö";
const SV_CMP = (a, b) => { for (let i = 0; i < Math.min(a.length, b.length); i++) { const d = SV_ABC.indexOf(a[i]) - SV_ABC.indexOf(b[i]); if (d) return d; } return a.length - b.length; };
const SV_ORD = ["apa","banan","cykel","docka","elefant","fisk","glass","hund","igelkott","jacka","katt","lampa","mus","näsa","orm","penna","räv","sol","tomat","uggla","vante","zebra","åsna","ägg","öga",
  "anka","boll","citron","drake","eld","fjäril","gris","häst","is","jordgubbe","kanin","lejon","morot","nyckel","ost","päron","ros","snigel","tand","ugn","val","yxa","år","äpple","öra"];
const SV_RIM = [["katt","hatt","natt","skratt"],["hus","mus","lus","ljus"],["sol","stol","kjol"],["bil","pil","fil","stil"],["boll","troll","noll"],
  ["sko","ko","bo"],["hand","sand","strand","land"],["gris","is","ris","pris"],["säng","äng","sväng"],["ben","sten","ren"],["hår","får","sår","tår"],
  ["tåg","våg","råg"],["bok","krok","kok"],["glass","vass","pass","klass"],["fisk","disk","visk"],["kul","jul","ful","gul"],["dag","lag","slag"]];
const SV_SAMM = [["sol","ros"],["fot","boll"],["snö","gubbe"],["regn","båge"],["tand","borste"],["glass","bil"],["jul","gran"],["påsk","ägg"],["bok","hylla"],
  ["klass","rum"],["sov","rum"],["is","bit"],["sand","låda"],["hand","duk"],["kyl","skåp"],["bad","kar"],["lek","plats"],["regn","rock"],["rygg","säck"],
  ["katt","unge"],["snö","boll"],["fot","spår"],["mat","säck"],["sol","stol"]];
const SV_MOTS = [["stor","liten"],["varm","kall"],["ljus","mörk"],["glad","ledsen"],["snabb","långsam"],["hög","låg"],["lång","kort"],["full","tom"],["våt","torr"],
  ["upp","ner"],["in","ut"],["dag","natt"],["mjuk","hård"],["öppen","stängd"],["ren","smutsig"],["tjock","smal"],["stark","svag"],["rik","fattig"],
  ["först","sist"],["skratta","gråta"],["sova","vakna"],["ge","ta"],["köpa","sälja"],["vinna","förlora"],["ny","gammal"]];
const SV_DUBB = [["🐱","katt","kat","kaat"],["🚌","buss","bus","buus"],["🍦","glass","glas","glaas"],["⚽","boll","bol","booll"],["🎩","hatt","hat","haatt"],
  ["🧢","mössa","mösa","möösa"],["🪆","docka","doka","dokka"],["👧","flicka","flika","flikka"],["🍎","äpple","äple","epple"],["🍌","banan","bannan","banaan"],
  ["🐭","mus","muss","muus"],["☀️","sol","soll","sool"],["🚗","bil","bill","biil"],["🐸","groda","grodda","grooda"],["🎈","ballong","balong","ballongg"],
  ["🏠","hus","huss","huus"],["🐷","gris","griss","griis"],["🐑","lamm","lam","laamm"],["🎂","tårta","tårrta","tåårta"],["🦁","lejon","lejjon","leejon"],
  ["🐰","kanin","kannin","kaniin"],["🪑","stol","stoll","stool"],["🧸","nalle","nale","naalle"],["💧","droppe","drope","drooppe"],["🥕","morot","morrot","moroot"],
  ["🐔","höna","hönna","hööna"],["🐿️","ekorre","ekore","eckorre"],["🦊","räv","rävv","rääv"],["🐞","nyckelpiga","nykelpiga","nyckelpigga"]];
const SV_PUNKT = ["Jag har en röd cykel","Katten sover i soffan","Vi ska åka till mormor","Solen skiner idag","Min bror heter Leo","Det regnar ute",
  "Hunden springer i parken","Jag gillar glass","Vi spelar fotboll på rasten","Mamma läser en bok","Fåglarna sjunger i träden","Jag har tappat en tand",
  "Elsa ritar en häst","Bussen kommer klockan åtta","Vi äter pannkakor till lunch","Snön är vit och kall"];
const SV_FRAGA = ["Vad heter du","Var bor du","Hur gammal är du","Vill du leka med mig","Har du en hund","När börjar skolan","Vem har tagit min penna",
  "Kan du simma","Varför är himlen blå","Vilken färg gillar du bäst","Ska vi gå ut","Är du hungrig","Hur mår du idag","Vart ska bussen åka","Får jag låna din sudd","Vad är klockan"];
const SV_SUBST = ["katt","bil","hus","bok","boll","stol","äpple","flicka","pojke","tröja","träd","blomma","hund","fönster","penna","lampa","säng","sko","cykel","glass"];
const SV_VERB = ["springa","äta","sova","hoppa","läsa","skriva","simma","sjunga","leka","rita","dansa","skratta","gråta","titta","dricka","bada","klättra","måla","cykla","baka"];

const WORLDS = [
  { id:"sv2_abc", icon:"🔤", name:"ABC-ordning", desc:"Vilket ord kommer först?", gen(){
      const ord = []; shuffle([...SV_ORD]).forEach(w => { if (ord.length < 3 && !ord.some(o => o[0] === w[0])) ord.push(w); });
      const f = [...ord].sort(SV_CMP)[0];
      return {text:"Vilket ord kommer först i alfabetet?", small:true, say:"Vilket ord kommer först i alfabetet?", answer:f, choices:shuffle(ord), hint:"Titta på första bokstaven i varje ord. Vilken bokstav kommer först i alfabetet?"};
  }},
  { id:"sv2_rim", icon:"🎶", name:"Rimstugan", desc:"Vilket ord rimmar inte?", gen(){
      const g = pick(SV_RIM), [a, b] = shuffle([...g]).slice(0, 2), x = pick(SV_RIM.filter(y => y !== g).flat());
      return {text:"Vilket ord rimmar <b>inte</b>?", small:true, say:"Två ord rimmar. Vilket ord rimmar inte?", answer:x, choices:shuffle([a, b, x]), hint:`${a} och ${b} slutar på samma ljud. Det tredje ordet gör inte det.`};
  }},
  { id:"sv2_samman", icon:"🧩", name:"Ordbygget", desc:"Sätt ihop två ord", gen(){
      const [a, b] = pick(SV_SAMM), r = a + b, o = pick(SV_SAMM.filter(p => p[0] !== a && p[1] !== b));
      return {text:`<b>${a}</b> + <b>${b}</b> = ?`, small:true, say:`Sätt ihop ${a} och ${b}. Vilket ord blir det?`, answer:r, choices:shuffle([r, b + a, a + o[1]]), hint:"Det första ordet kommer först, sedan kommer det andra. Skriv ihop dem utan mellanrum."};
  }},
  { id:"sv2_motsats", icon:"↔️", name:"Motsatser", desc:"Vad är motsatsen?", gen(){
      const p = pick(SV_MOTS), [w, r] = Math.random() < .5 ? p : [p[1], p[0]];
      return {text:`Motsatsen till<br><b>${w}</b>?`, small:true, say:`Vad är motsatsen till ${w}?`, answer:r, choices:SV_ALT(r, SV_MOTS.filter(x => x !== p).flat(), 3), hint:`Motsats betyder det helt motsatta. Tänk: ${w} – …?`};
  }},
  { id:"sv2_dubbel", icon:"✌️", name:"Dubbelt eller inte", desc:"Lång eller kort vokal", gen(){
      const [e, r, f1, f2] = pick(SV_DUBB);
      return {text:`<span style="font-size:1.6em">${e}</span><br>Vilket ord är rätt stavat?`, small:true, say:`Vilket ord är rätt stavat? ${r}.`, answer:r, choices:shuffle([r, f1, f2]), hint:"Kort vokal: dubbla konsonanten efter, som i katt. Lång vokal: en konsonant, som i sol."};
  }},
  { id:"sv2_tecken", icon:"❓", name:"Punkt eller frågetecken", desc:"Hur slutar meningen?", gen(){
      const fr = Math.random() < .5, m = pick(fr ? SV_FRAGA : SV_PUNKT), a = fr ? "?" : ".";
      return {text:`${m} __`, small:true, say:`${m}. Ska det vara punkt eller frågetecken?`, answer:a, choices:shuffle([".", "?", ","]), hint:"Frågar meningen något? Då blir det frågetecken. Annars blir det punkt."};
  }},
  { id:"sv2_ordklass", icon:"🏃", name:"Sak eller gör", desc:"Substantiv eller verb?", gen(){
      if (Math.random() < .5) { const v = pick(SV_VERB);
        return {text:"Vilket ord är ett <b>verb</b>?", small:true, say:"Vilket ord är ett verb, alltså något man gör?", answer:v, choices:SV_ALT(v, SV_SUBST, 3), hint:"Verb är något man gör. Kan du säga jag ska … framför ordet?"}; }
      const s = pick(SV_SUBST);
      return {text:"Vilket ord är ett <b>substantiv</b>?", small:true, say:"Vilket ord är ett substantiv, alltså en sak, ett djur eller en person?", answer:s, choices:SV_ALT(s, SV_VERB, 3), hint:"Substantiv är saker, djur och personer. Kan du säga en eller ett framför ordet?"};
  }}
];
