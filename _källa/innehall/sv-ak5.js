/* ---------- Svenska åk 5 ---------- */
const SV_ALT = (r, fel, n) => { const f = []; shuffle([...fel]).forEach(x => { if (x !== r && !f.includes(x) && f.length < n - 1) f.push(x); }); return shuffle([r, ...f]); };
const SV_PLAIN = s => s.replace(/<[^>]+>/g, "");
const SV_CAP = s => s[0].toUpperCase() + s.slice(1);
// [subjekt, infinitiv, presens, preteritum, supinum, komplement]
const SV_VERB = [["Hon","äta","äter","åt","ätit","frukost"],["Vi","skriva","skriver","skrev","skrivit","en berättelse"],["Jag","läsa","läser","läste","läst","en deckare"],
  ["Han","springa","springer","sprang","sprungit","ett lopp"],["De","bygga","bygger","byggde","byggt","en snögubbe"],["Elsa","sjunga","sjunger","sjöng","sjungit","i kören"],
  ["Ali","spela","spelar","spelade","spelat","basket"],["Mormor","baka","bakar","bakade","bakat","bullar"],["Vi","se","ser","såg","sett","en film"],
  ["Klassen","göra","gör","gjorde","gjort","ett experiment"],["Jag","dricka","dricker","drack","druckit","varm choklad"],["Leo","vinna","vinner","vann","vunnit","tävlingen"],
  ["Hunden","gräva","gräver","grävde","grävt","en grop"],["Pappa","köpa","köper","köpte","köpt","en ny cykel"],["Vi","resa","reser","reste","rest","till Gotland"],
  ["Moa","måla","målar","målade","målat","en tavla"],["Barnen","leka","leker","lekte","lekt","i parken"],["Jag","träffa","träffar","träffade","träffat","min kusin"],
  ["Han","flyga","flyger","flög","flugit","till London"],["Vi","städa","städar","städade","städat","rummet"]];
// [positiv, komparativ, superlativ]
const SV_ADJ = [["bra","bättre","bäst"],["dålig","sämre","sämst"],["gammal","äldre","äldst"],["ung","yngre","yngst"],["lång","längre","längst"],["stor","större","störst"],
  ["liten","mindre","minst"],["hög","högre","högst"],["låg","lägre","lägst"],["tung","tyngre","tyngst"],["många","fler","flest"],["glad","gladare","gladast"],
  ["snabb","snabbare","snabbast"],["varm","varmare","varmast"],["kall","kallare","kallast"],["rolig","roligare","roligast"],["vacker","vackrare","vackrast"],
  ["enkel","enklare","enklast"],["spännande","mer spännande","mest spännande"],["populär","populärare","populärast"],["mörk","mörkare","mörkast"]];
const SV_DEDEM = [["___ spelar fotboll varje dag.","De"],["Jag såg ___ i parken.","dem"],["Igår kom ___ hem sent.","de"],["Kan du hjälpa ___?","dem"],
  ["___ har en ny hund.","De"],["Vi lekte med ___ hela dagen.","dem"],["Läraren gav ___ en uppgift.","dem"],["Var bor ___?","de"],["Jag ringde ___ igår.","dem"],
  ["Mamma köpte glass till ___.","dem"],["___ stora husen ligger vid sjön.","De",1],["Tycker ___ om pizza?","de"],["Vi väntade på ___ vid busshållplatsen.","dem"],
  ["När ___ kom fram var det mörkt.","de"],["Jag vill inte störa ___.","dem"],["Har du träffat ___?","dem"],["Det var ___ som vann.","de"],["Ge ___ en chans!","dem"],
  ["Hunden sprang efter ___.","dem"],["Var är ___ nya böckerna?","de",1],["Jag känner ___ sedan länge.","dem"],["Sedan åkte ___ till stranden.","de"],
  ["Vi bjöd ___ på middag.","dem"],["___ två flickorna är syskon.","De",1]];
// [mening med _, rätt, fel...]
const SV_TECKEN = [["Vi köpte mjölk_ bröd och ost.", ",", [".","?",":"]],["_ Kan jag låna din penna? frågade Ali.", "–", [",",".",":"]],
  ["_ Vi ses imorgon! ropade Elin.", "–", [",",".","?"]],["Ta med följande till utflykten_ matsäck, vatten och regnjacka.", ":", [",","?","!"]],
  ["När vi kom hem_ åt vi middag.", ",", [".","?",":"]],["Hon var trött_ men hon spelade klart matchen.", ",", [".","?",":"]],
  ["– Vad heter du_ frågade läraren.", "?", [",",":","."]],["– Aj_ ropade Leo när han slog i tån.", "!", [".",":","?"]],
  ["Vi har tre katter_ Misse, Sotis och Tiger.", ":", [".","?","!"]],["Min bror, som är tio år_ spelar fiol.", ",", [".","?",":"]],
  ["Vilken färg gillar du bäst_", "?", [".",",",":"]],["– Jag vet inte om jag hinner_ sa Sara.", ",", [":","?","."]],
  ["Om det regnar_ stannar vi inne.", ",", [".","?",":"]],["Hon har två husdjur_ en hund och en kanin.", ":", [".","?","!"]],
  ["Jag gillar glass_ men jag gillar inte godis.", ",", [".","?",":"]],["Hurra_ Vi vann matchen!", "!", [",",":","?"]],
  ["Eftersom det var kallt_ tog jag på mig mössan.", ",", [".","?",":"]],["– Kommer du ut och leker_ undrade Moa.", "?", [",",".",":"]],
  ["_ Ja, jag kommer! svarade Noah.", "–", [",",".",":"]],["Vi ska åka till Göteborg_ Malmö och Lund.", ",", [".","?","!"]],
  ["– Akta dig_ skrek Leo.", "!", [".","?",":"]],["Innan vi går hem_ måste vi städa.", ",", [".","?",":"]]];
const SV_TNAMN = {",":"kommatecken", ".":"punkt", "?":"frågetecken", "!":"utropstecken", ":":"kolon", "–":"talstreck"};
const SV_TFORKL = {",":"Kommatecken skiljer uppräkningar och satser åt.", "?":"Frågor slutar med frågetecken.", "!":"Utrop och starka känslor får utropstecken.", ":":"Kolon används före en uppräkning eller förklaring.", "–":"I dialog börjar repliken med talstreck."};
// homonymer: [ord, {betydelser}, [mening, rätt nyckel]...]
const SV_HOM = [
  {b:{a:"ett stort havsdjur", b:"när man röstar"}, m:[["Vi såg en <b>val</b> långt ute i havet.","a"],["Snart är det <b>val</b> till riksdagen.","b"]]},
  {b:{a:"spelkort", b:"inte lång"}, m:[["Vi spelade <b>kort</b> hela kvällen.","a"],["Det var en <b>kort</b> film.","b"]]},
  {b:{a:"en flygmaskin", b:"en idé om vad man ska göra", c:"en spelplan"}, m:[["<b>Planet</b> lyfte från Arlanda.","a"],["Vi har en <b>plan</b> för helgen.","b"],["Fotbollslaget tränade på <b>planen</b>.","c"]]},
  {b:{a:"en maträtt", b:"att något stämmer"}, m:[["Fiskgratäng är en god <b>rätt</b>.","a"],["Du har <b>rätt</b>, det var jag som tog den.","b"]]},
  {b:{a:"små frukter i skogen", b:"håller och tar med sig"}, m:[["Vi plockade <b>bär</b> i skogen.","a"],["Han <b>bär</b> en tung ryggsäck.","b"]]},
  {b:{a:"bollen gick in", b:"måltider"}, m:[["Hon gjorde två <b>mål</b> i matchen.","a"],["Man bör äta tre <b>mål</b> mat om dagen.","b"]]},
  {b:{a:"en vattenkran", b:"en lyftmaskin"}, m:[["Vattnet rann ur <b>kranen</b>.","a"],["En stor <b>kran</b> lyfte balkarna.","b"]]},
  {b:{a:"en klang eller not", b:"tusen kilo"}, m:[["Hon sjöng en hög <b>ton</b>.","a"],["Lastbilen väger tio <b>ton</b>.","b"]]},
  {b:{a:"en del av havet in mot land", b:"att lägga dubbelt"}, m:[["Båten låg i en lugn <b>vik</b>.","a"],["<b>Vik</b> pappret på mitten.","b"]]},
  {b:{a:"ett djur som bräker", b:"har lov att"}, m:[["Bonden har tjugo <b>får</b>.","a"],["<b>Får</b> jag gå ut och leka?","b"]]},
  {b:{a:"en hårslinga", b:"något som täcker en burk"}, m:[["Hon hade en <b>lock</b> i pannan.","a"],["Skruva på <b>locket</b> på burken.","b"]]},
  {b:{a:"filmjölk", b:"ett körfält", c:"en datafil"}, m:[["Jag åt <b>fil</b> med flingor.","a"],["Bilen bytte <b>fil</b> på motorvägen.","b"],["Spara <b>filen</b> i datorn.","c"]]},
  {b:{a:"presenter", b:"lätta slag med handen"}, m:[["Tomten kom med många <b>klappar</b>.","a"],["Hästen fick några <b>klappar</b> på halsen.","b"]]},
  {b:{a:"ett stearinljus", b:"inte mörk"}, m:[["Vi tände ett <b>ljus</b> på bordet.","a"],["Hon har en <b>ljus</b> jacka.","b"]]}
];
// skalor från svagast till starkast
const SV_SKALA = [["sval","kall","iskall"],["ljummen","varm","het"],["glad","lycklig","överlycklig"],["irriterad","arg","rasande"],["orolig","rädd","skräckslagen"],
  ["sömnig","trött","utmattad"],["stor","jättestor","gigantisk"],["le","skratta","gapskratta"],["viska","prata","skrika"],["gå","springa","rusa"],
  ["duggregn","regn","skyfall"],["bris","blåst","storm"],["gilla","älska","dyrka"],["ledsen","olycklig","förtvivlad"],["sugen","hungrig","utsvulten"],["bra","jättebra","fantastisk"]];

const GEN = {
  tempus(){
    const [s, inf, pres, pret, sup, k] = pick(SV_VERB);
    const F = {Presens:pres, Preteritum:pret, Perfekt:`har ${sup}`, Futurum:pick([`ska ${inf}`, `kommer att ${inf}`])};
    const t = pick(Object.keys(F));
    const forkl = `${inf}: presens ${pres}, preteritum ${pret}, perfekt har ${sup}, futurum ska ${inf}`;
    if (Math.random() < .55) return {q:`${s} <b>${F[t]}</b> ${k}.<br>Vilket tempus?`, text:true, say:`${s} ${F[t]} ${k}. Vilket tempus står verbet i?`, choices:["Presens","Preteritum","Perfekt","Futurum"], correct:t, explain:`${F[t]} är ${t.toLowerCase()}. ${SV_CAP(forkl)}.`};
    const opts = [pres, pret, `har ${sup}`, `ska ${inf}`], r = t === "Futurum" ? `ska ${inf}` : F[t];
    return {q:`Skriv i <b>${t.toLowerCase()}</b>: ${s} ___ ${k}. <i>(${inf})</i>`, text:true, say:`Vilken form är ${t.toLowerCase()}? ${s} … ${k}.`, choices:shuffle(opts), correct:r, explain:`${SV_CAP(t)}: ${s} ${r} ${k}.`};
  },
  komparation(){
    const [p, k, s] = pick(SV_ADJ), mer = k.startsWith("mer");
    const fel = (k === p + "are" || mer) ? [] : [`${p}are`, `${p}ast`];
    if (Math.random() < .5) return {q:`Vad är <b>komparativ</b> av <b>${p}</b>?`, text:true, say:`Vad är komparativ av ${p}?`, choices:SV_ALT(k, [p, s, ...fel], 4), correct:k, explain:`${SV_CAP(p)} – ${k} – ${s}. Komparativ använder man när man jämför två.`};
    return {q:`Vad är <b>superlativ</b> av <b>${p}</b>?`, text:true, say:`Vad är superlativ av ${p}?`, choices:SV_ALT(s, [p, k, ...fel.reverse()], 4), correct:s, explain:`${SV_CAP(p)} – ${k} – ${s}. Superlativ använder man när något är mest av alla.`};
  },
  dedem(){
    const [m, r, art] = pick(SV_DEDEM), stor = m.startsWith("___"), ch = stor ? ["De","Dem"] : ["de","dem"];
    const sub = r.toLowerCase() === "de";
    return {q:m.replace("___", "<b>___</b>"), text:true, say:`${m.replace("___", "…")} Ska det vara de eller dem?`, choices:ch, correct:r,
      explain:art ? `Det ska vara ${r}. Framför adjektiv eller räkneord + substantiv i bestämd form skriver man de: de stora husen.` : sub ? `Det ska vara ${r}. Prova med vi/oss: här passar vi – då blir det de.` : `Det ska vara ${r}. Prova med vi/oss: här passar oss – då blir det dem.`};
  },
  tecken(){
    const [m, r, fel] = pick(SV_TECKEN);
    return {q:`Vilket tecken ska stå i luckan?<br>${m.replace("_", "<b>_</b>")}`, text:true, say:"Vilket skiljetecken ska stå i luckan?", choices:shuffle([r, ...fel]), correct:r,
      explain:`Det ska vara ${SV_TNAMN[r]}: ${m.replace("_", r)} ${SV_TFORKL[r]}`};
  },
  homonym(){
    const h = pick(SV_HOM), [m, k] = pick(h.m), r = h.b[k], ord = m.match(/<b>(.+?)<\/b>/)[1];
    const andra = Object.values(h.b).filter(x => x !== r), extra = pick(SV_HOM.filter(x => x !== h)).b.a;
    const ch = shuffle([r, ...andra, ...(andra.length < 2 ? [extra] : [])]);
    return {q:`${m}<br>Vad betyder <b>${ord}</b> här?`, text:true, say:`${SV_PLAIN(m)} Vad betyder ${ord} i den meningen?`, choices:ch, correct:r, explain:`Här betyder ${ord} ${r}. Samma ord kan betyda olika saker – sammanhanget avgör.`};
  },
  nyans(){
    const sk = pick(SV_SKALA), stark = Math.random() < .5, r = stark ? sk[2] : sk[0];
    return {q:`Vilket ord är <b>${stark ? "starkast" : "svagast"}</b>?`, text:true, say:`Vilket ord är ${stark ? "starkast" : "svagast"}?`, choices:shuffle([...sk]), correct:r,
      explain:`Från svagast till starkast: ${sk.join(" – ")}.`};
  }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"tempus", name:"Tidsmaskinen", desc:"Presens, preteritum, perfekt och futurum", color:"radial-gradient(circle at 30% 30%,#ff9a7a,#b5371c)", gens:["tempus"]},
  {id:"komparation", name:"Störst-stjärnan", desc:"Adjektivets komparation", color:"radial-gradient(circle at 30% 30%,#fff0b8,#d6b25e)", gens:["komparation"]},
  {id:"dedem", name:"De-dem-dvärgen", desc:"De eller dem?", color:"radial-gradient(circle at 30% 30%,#b8f5c8,#2f9e5a)", gens:["dedem"]},
  {id:"tecken", name:"Teckentornet", desc:"Kommatecken, kolon och talstreck", color:"radial-gradient(circle at 30% 30%,#8fd3ff,#2546c9)", gens:["tecken"]},
  {id:"homonym", name:"Dubbelmånen", desc:"Ord med flera betydelser", color:"radial-gradient(circle at 30% 30%,#e7d0ff,#7a3fc9)", gens:["homonym"]},
  {id:"nyans", name:"Nyansnebulosan", desc:"Synonymer – svag eller stark?", color:"radial-gradient(circle at 30% 30%,#ffd6a6,#c96a2b)", gens:["nyans"]},
  {id:"storm", name:"Ordstormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {tempus:"Verbets tempus", komparation:"Komparation", dedem:"De eller dem", tecken:"Skiljetecken", homonym:"Ord med flera betydelser", nyans:"Synonymer och nyanser"};
