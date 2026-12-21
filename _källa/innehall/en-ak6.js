/* ---------- Engelska åk 6 ---------- */
function EN_say(s){ return s.replace(/_{2,}/g,"blank").replace(/<[^>]+>/g,""); }
function EN_others(c, pool, n){ return shuffle(pool.filter(x=>x!==c).filter((x,i,a)=>a.indexOf(x)===i)).slice(0,n||2); }
// Lucka i engelsk mening: instr (svenska), s (engelska med ___), rätt, fel[], förklaring
function EN_mc(instr, s, c, wrong, ex){
  return {q:`${instr}<br><b>${s}</b>`, text:true, say:`${instr} «${EN_say(s)}»`, choices:shuffle([c,...wrong]), correct:c, explain:ex};
}
// Ordförråd åt båda hållen. bank: [engelska, svenska]
function EN_words(bank){
  const it=pick(bank), en=it[0], sv=it[1];
  if(Math.random()<.5) return {q:`Vad heter <b>${sv}</b> på engelska?`, text:true, say:`Vad heter ${sv} på engelska?`, choices:shuffle([en,...EN_others(en,bank.map(b=>b[0]))]), correct:en, explain:`${sv} heter <b>${en}</b> på engelska.`};
  return {q:`Vad betyder <b>${en}</b>?`, text:true, say:`Vad betyder «${en}»?`, choices:shuffle([sv,...EN_others(sv,bank.map(b=>b[1]))]), correct:sv, explain:`<b>${en}</b> betyder ${sv}.`};
}
// Lista med färdiga frågor: [mening, rätt, "fel1|fel2", förklaring]
function EN_list(arr, instr){ const it=pick(arr); return EN_mc(instr, it[0], it[1], it[2].split("|"), it[3]); }

const EN_REG=[["play","played","playd","football"],["watch","watched","watcht","a film"],["stop","stopped","stoped","the car"],["cry","cried","cryed","a lot"],["like","liked","likeed","the cake"],["visit","visited","visitted","Grandma"],["clean","cleaned","cleant","my room"],["study","studied","studyed","for the test"],["walk","walked","walkt","to school"],["plan","planned","pland","a party"],["dance","danced","danceed","all night"],["carry","carried","carryed","the bags"],["open","opened","openned","the window"],["jump","jumped","jumpt","into the lake"],["help","helped","helpt","my dad"]];
const EN_REG_TIME=["Yesterday","Last week","Last Saturday","Two days ago"];
const EN_REG_SUBJ=["I","we","Tom","my friends","she"];
const EN_IRR=[["go","went","goed|gone"],["see","saw","seed|seen"],["eat","ate","eated|eaten"],["buy","bought","buyed|boughted"],["take","took","taked|taken"],["come","came","comed|comes"],["give","gave","gived|given"],["write","wrote","writed|written"],["swim","swam","swimmed|swum"],["drink","drank","drinked|drunk"],["sing","sang","singed|sung"],["run","ran","runned|runs"],["sleep","slept","sleeped|slep"],["find","found","finded|fund"],["think","thought","thinked|thinks"],["teach","taught","teached|teaches"],["catch","caught","catched|cought"],["bring","brought","bringed|brang"],["make","made","maked|makes"],["say","said","sayed|says"],["tell","told","telled|tells"],["sit","sat","sitted|sits"],["get","got","getted|gets"],["have","had","haved|has"],["know","knew","knowed|known"],["fly","flew","flyed|flown"],["break","broke","breaked|broken"]];
// [adj, komparativ, superlativ, typ]  typ: s=kort, l=långt, i=oregelbundet
const EN_ADJ=[["big","bigger","biggest","s"],["small","smaller","smallest","s"],["tall","taller","tallest","s"],["old","older","oldest","s"],["young","younger","youngest","s"],["fast","faster","fastest","s"],["happy","happier","happiest","s"],["funny","funnier","funniest","s"],["easy","easier","easiest","s"],["hot","hotter","hottest","s"],["nice","nicer","nicest","s"],["long","longer","longest","s"],["cheap","cheaper","cheapest","s"],["good","better","best","i"],["bad","worse","worst","i"],["interesting","more interesting","most interesting","l"],["expensive","more expensive","most expensive","l"],["beautiful","more beautiful","most beautiful","l"],["dangerous","more dangerous","most dangerous","l"],["difficult","more difficult","most difficult","l"],["exciting","more exciting","most exciting","l"]];
// [substantiv, räknebart i plural?]
const EN_SOME_N=[["milk",0],["bread",0],["apples",1],["eggs",1],["cheese",0],["juice",0],["cookies",1],["books",1],["water",0],["bananas",1]];
const EN_DO_SUBJ=[["you",0],["he",1],["she",1],["they",0],["your brother",1],["Anna",1],["we",0],["Tom and Lisa",0]];
const EN_DO_VERB=["play football","watch TV","walk to school","read comics","eat breakfast","ride a bike","play the piano","help at home"];
const EN_WORDS6=[["airport","flygplats"],["ticket","biljett"],["suitcase","resväska"],["passport","pass"],["journey","resa"],["abroad","utomlands"],["map","karta"],["luggage","bagage"],["delicious","jättegod"],["thirsty","törstig"],["vegetables","grönsaker"],["dessert","efterrätt"],["meal","måltid"],["sad","ledsen"],["scared","rädd"],["proud","stolt"],["surprised","förvånad"],["nervous","nervös"],["bored","uttråkad"],["jealous","avundsjuk"],["worried","orolig"],["lonely","ensam"],["grateful","tacksam"],["embarrassed","generad"]];

const GEN = {
  pastreg(){
    const v=pick(EN_REG), t=pick(EN_REG_TIME), s=pick(EN_REG_SUBJ), S=t==="Two days ago"?`${s[0].toUpperCase()+s.slice(1)} ___ (${v[0]}) ${v[3]} two days ago.`:`${t} ${s} ___ (${v[0]}) ${v[3]}.`;
    const wrong=[v[2], (s==="Tom"||s==="she")?v[0].replace(/(ch|sh|s|x)$/,"$1e").replace(/([^aeiou])y$/,"$1ie")+"s":v[0]];
    return EN_mc("Skriv verbet i preteritum (dåtid).", S, v[1], wrong, `Det har redan hänt → preteritum: <b>${v[1]}</b>.${/(pped|nned|ied)$/.test(v[1])?" Lägg märke till stavningen.":""}`);
  },
  pastirr(){
    const v=pick(EN_IRR);
    return {q:`Vad är preteritum (dåtid) av <b>${v[0]}</b>?`, text:true, say:`Vad är preteritum av «${v[0]}»?`, choices:shuffle([v[1],...v[2].split("|")]), correct:v[1], explain:`<b>${v[0]}</b> är oregelbundet: preteritum är <b>${v[1]}</b>.`};
  },
  comp(){
    const a=pick(EN_ADJ), sup=Math.random()<.5;
    let c, w, ex;
    if(!sup){ c=a[1]; w=a[3]==="l"?[a[0]+"er",a[2]]:a[3]==="i"?[a[0]+"er","more "+a[0]]:["more "+a[0],a[2]];
      ex=a[3]==="l"?`Långa adjektiv: <b>more</b> + adjektivet.`:a[3]==="i"?`<b>${a[0]}</b> är oregelbundet: ${a[0]} – ${a[1]} – ${a[2]}.`:`Korta adjektiv får <b>-er</b>: ${a[1]}.`;
      return EN_mc("Välj rätt form.", `${a[0]} – ___ – the ${a[2]}`, c, w, ex); }
    c=a[2]; w=a[3]==="l"?[a[0]+"est",a[1]]:a[3]==="i"?[a[0]+"est","most "+a[0]]:["most "+a[0],a[1]];
    ex=a[3]==="l"?`Långa adjektiv: <b>most</b> + adjektivet.`:a[3]==="i"?`<b>${a[0]}</b> är oregelbundet: ${a[0]} – ${a[1]} – ${a[2]}.`:`Korta adjektiv får <b>-est</b>: the ${a[2]}.`;
    return EN_mc("Välj rätt form.", `${a[0]} – ${a[1]} – the ___`, c, w, ex);
  },
  some(){
    const n=pick(EN_SOME_N), pl=n[1], t=rnd(0,3);
    const S=[`There ${pl?"are":"is"} ___ ${n[0]} in the kitchen.`, `There ${pl?"aren't":"isn't"} ___ ${n[0]} in the kitchen.`, `${pl?"Are":"Is"} there ___ ${n[0]} in the fridge?`, `We have ___ ${n[0]} for you.`][t];
    const c=(t===0||t===3)?"some":"any";
    const ex=["Jakande mening → <b>some</b>.","Nekande mening → <b>any</b>.","Vanlig fråga → <b>any</b>.","Jakande mening → <b>some</b>."][t];
    return EN_mc("Välj some eller any.", S, c, [c==="some"?"any":"some"], ex);
  },
  dodid(){
    const s=pick(EN_DO_SUBJ), v=pick(EN_DO_VERB), past=Math.random()<.4;
    const tm=past?pick(["yesterday","last week","last summer"]):pick(["every day","on Saturdays","after school"]);
    const c=past?"Did":s[1]?"Does":"Do";
    const ex=past?`<b>${tm}</b> visar dåtid → <b>Did</b>.`:s[1]?`<b>${s[0]}</b> är han/hon → <b>Does</b>.`:`<b>${s[0]}</b> är du/vi/de → <b>Do</b>.`;
    return EN_mc("Välj Do, Does eller Did.", `___ ${s[0]} ${v} ${tm}?`, c, ["Do","Does","Did"].filter(x=>x!==c), ex);
  },
  words(){ return EN_words(EN_WORDS6); },
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"pastreg", name:"Planet Past Tense", desc:"Regelbundna verb: -ed", color:"radial-gradient(circle at 30% 30%,#a6e0ff,#2b6ac9)", gens:["pastreg"]},
  {id:"pastirr", name:"Irregular Asteroids", desc:"go – went, see – saw", color:"radial-gradient(circle at 30% 30%,#ffd8a8,#e8590c)", gens:["pastirr"]},
  {id:"comp", name:"Bigger-Biggest Star", desc:"Komparation", color:"radial-gradient(circle at 30% 30%,#c8ffb0,#2f9e44)", gens:["comp"]},
  {id:"some", name:"Some-Any Satellite", desc:"some och any", color:"radial-gradient(circle at 30% 30%,#ffc2e0,#c2255c)", gens:["some"]},
  {id:"dodid", name:"Question Quasar", desc:"Frågor med do, does, did", color:"radial-gradient(circle at 30% 30%,#e0d0ff,#6741d9)", gens:["dodid"]},
  {id:"words", name:"Travel Terminal", desc:"Resor, mat och känslor", color:"radial-gradient(circle at 30% 30%,#fff3bf,#e67700)", gens:["words"]},
  {id:"storm", name:"Word Storm", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true},
];
const TOPICS = {pastreg:"Preteritum – regelbundna verb", pastirr:"Preteritum – oregelbundna verb", comp:"Komparation", some:"some/any", dodid:"Frågor med do/does/did", words:"Resor, mat och känslor"};
