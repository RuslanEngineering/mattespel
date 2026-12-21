/* ---------- Engelska åk 4 ---------- */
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

const EN_BE_SUBJ=[["I","am"],["You","are"],["He","is"],["She","is"],["It","is"],["We","are"],["They","are"],["Tom","is"],["My sister","is"],["The children","are"],["My friends","are"],["Anna and I","are"]];
const EN_BE_END=["happy","at school","in the garden","hungry","tired","from Sweden","very nice","at home today"];
const EN_HAVE_SUBJ=[["I","have"],["You","have"],["He","has"],["She","has"],["We","have"],["They","have"],["Tom","has"],["My dad","has"],["The cat","has"],["My cousins","have"]];
const EN_HAVE_END=["a red bike","two brothers","a big garden","long hair","a new phone","green eyes","a lot of books"];
const EN_PRON_NAMES=[["Anna","She","is"],["Tom","He","is"],["The dog","It","is"],["Tom and I","We","are"],["My parents","They","are"],["The book","It","is"],["Lisa and Max","They","are"],["My brother","He","is"],["My mum","She","is"],["The cats","They","are"],["You and I","We","are"],["Grandpa","He","is"]];
const EN_PRON_SV=[["jag","I"],["du","you"],["han","he"],["hon","she"],["den/det","it"],["vi","we"],["de","they"]];
const EN_QW=[
  ["___ is your name?","My name is Sara.","What"],["___ do you live?","I live in Umeå.","Where"],["___ is that boy?","He is my brother.","Who"],
  ["___ is your birthday?","It is in May.","When"],["___ are you sad?","Because my cat is ill.","Why"],["___ old are you?","I am ten.","How"],
  ["___ colour is your bike?","It is red.","What"],["___ is the cat?","It is under the bed.","Where"],["___ do you go to bed?","At nine o'clock.","When"],
  ["___ are you?","I'm fine, thank you.","How"],["___ is your favourite food?","Pizza!","What"],["___ are you late?","Because I missed the bus.","Why"],
  ["___ is my phone?","It's on the table.","Where"],["___ is coming to the party?","Emma and Leo.","Who"],["___ does school start?","At eight o'clock.","When"],
  ["___ many pets do you have?","Two.","How"],["___ do you laugh?","Because the film is funny.","Why"],["___ time is it?","It's three o'clock.","What"],
  ["___ do you go to school?","By bus.","How"],["___ is the party?","On Saturday.","When"],["___ is Grandma?","She is in the kitchen.","Where"],
  ["___ is your best friend?","Leo.","Who"]];
const EN_PREP_SUBJ=[["Katten","The cat"],["Bollen","The ball"],["Boken","The book"],["Hunden","The dog"],["Mobilen","The phone"]];
const EN_PREP_PLACE=[["bordet","the table"],["sängen","the bed"],["stolen","the chair"],["lådan","the box"]];
const EN_PREPS=[["på","on"],["under","under"],["bakom","behind"],["bredvid","next to"],["framför","in front of"],["i","in"]];
const EN_WORDS4=[["kitchen","kök"],["window","fönster"],["door","dörr"],["bedroom","sovrum"],["car","bil"],["house","hus"],["tree","träd"],["bird","fågel"],["shop","affär"],["money","pengar"],["friend","vän"],["hungry","hungrig"],["tired","trött"],["angry","arg"],["weather","väder"],["rain","regn"],["snow","snö"],["sun","sol"],["homework","läxa"],["breakfast","frukost"],["dinner","middag"],["bathroom","badrum"],["garden","trädgård"],["street","gata"],["beach","strand"],["forest","skog"],["sky","himmel"],["cheap","billig"],["expensive","dyr"],["always","alltid"],["never","aldrig"],["today","i dag"],["tomorrow","i morgon"],["yesterday","i går"]];

const GEN = {
  be(){
    const s=pick(EN_BE_SUBJ), e=pick(EN_BE_END);
    const ex=s[1]==="am"?"Till <b>I</b> använder man alltid <b>am</b>.":s[1]==="is"?`<b>${s[0]}</b> är en enda person eller sak (han, hon, den) → <b>is</b>.`:`<b>${s[0]}</b> är du, vi, de eller flera → <b>are</b>.`;
    return EN_mc("Välj am, is eller are.", `${s[0]} ___ ${e}.`, s[1], ["am","is","are"].filter(x=>x!==s[1]), ex);
  },
  have(){
    const s=pick(EN_HAVE_SUBJ), e=pick(EN_HAVE_END);
    const ex=s[1]==="has"?`<b>${s[0]}</b> är han, hon eller den → <b>has</b>.`:`<b>${s[0]}</b> är jag, du, vi eller de → <b>have</b>.`;
    return EN_mc("Välj have eller has.", `${s[0]} ___ ${e}.`, s[1], [s[1]==="has"?"have":"has"], ex);
  },
  pron(){
    if(Math.random()<.3){ const p=pick(EN_PRON_SV), all=EN_PRON_SV.map(x=>x[1]);
      return {q:`Vad heter <b>${p[0]}</b> på engelska?`, text:true, say:`Vad heter ${p[0]} på engelska?`, choices:shuffle([p[1],...EN_others(p[1],all)]), correct:p[1], explain:`${p[0]} = <b>${p[1]}</b>.`}; }
    const p=pick(EN_PRON_NAMES), end=pick(["nice.","at home.","very happy.","in the garden."]);
    return EN_mc("Vilket pronomen passar?", `${p[0]} ${p[2]} here. ___ ${p[2]} ${end}`, p[1], EN_others(p[1],["He","She","It","We","They"]), `<b>${p[0]}</b> byts ut mot <b>${p[1]}</b>.`);
  },
  qwords(){
    const it=pick(EN_QW), c=it[2];
    const names={What:"vad",Where:"var",Who:"vem",When:"när",Why:"varför",How:"hur"};
    const ch=shuffle([c,...EN_others(c,Object.keys(names))]);
    return {q:`Välj rätt frågeord.<br><b>${it[0]}</b><br><i>– ${it[1]}</i>`, text:true, say:`Välj rätt frågeord. «${EN_say(it[0])} ${it[1]}»`, choices:ch, correct:c, explain:`<b>${c}</b> betyder ${names[c]} – och svaret "${it[1]}" passar till det.`};
  },
  prep(){
    const s=pick(EN_PREP_SUBJ), p=pick(EN_PREPS), pl=p[1]==="in"?EN_PREP_PLACE[3]:pick(EN_PREP_PLACE);
    const ch=shuffle([p[1],...EN_others(p[1],EN_PREPS.map(x=>x[1]))]);
    return {q:`Översätt det fetstilta ordet.<br>${s[0]} är <b>${p[0]}</b> ${pl[0]}.<br><b>${s[1]} is ___ ${pl[1]}.</b>`, text:true, say:`Översätt. ${s[0]} är ${p[0]} ${pl[0]}. «${s[1]} is blank ${pl[1]}.»`, choices:ch, correct:p[1], explain:`<b>${p[0]}</b> heter <b>${p[1]}</b> på engelska.`};
  },
  words(){ return EN_words(EN_WORDS4); },
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"be", name:"Planet Am-Is-Are", desc:"am, is, are", color:"radial-gradient(circle at 30% 30%,#a6e0ff,#2b6ac9)", gens:["be"]},
  {id:"have", name:"Moon Have", desc:"have och has", color:"radial-gradient(circle at 30% 30%,#ffe2a6,#d99a3a)", gens:["have"]},
  {id:"pron", name:"Pronoun Station", desc:"I, you, he, she, it, we, they", color:"radial-gradient(circle at 30% 30%,#c8ffb0,#2f9e44)", gens:["pron"]},
  {id:"qwords", name:"Question Comet", desc:"what, where, who, when, why, how", color:"radial-gradient(circle at 30% 30%,#ffc2e0,#c2255c)", gens:["qwords"]},
  {id:"prep", name:"Asteroid Under", desc:"in, on, under, behind …", color:"radial-gradient(circle at 30% 30%,#e0d0ff,#6741d9)", gens:["prep"]},
  {id:"words", name:"Word Nebula", desc:"Vardagsord", color:"radial-gradient(circle at 30% 30%,#fff3bf,#e67700)", gens:["words"]},
  {id:"storm", name:"Word Storm", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true},
];
const TOPICS = {be:"am, is, are", have:"have/has", pron:"Personliga pronomen", qwords:"Frågeord", prep:"Prepositioner", words:"Vardagsord"};
