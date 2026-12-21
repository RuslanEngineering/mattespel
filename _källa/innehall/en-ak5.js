/* ---------- Engelska åk 5 ---------- */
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

const EN_3RD_VERBS=[["play","plays","football after school"],["watch","watches","TV in the evening"],["go","goes","to school by bus"],["like","likes","ice cream"],["read","reads","comics"],["do","does","homework after dinner"],["have","has","breakfast at seven"],["fly","flies","to London every summer"],["study","studies","English on Mondays"],["wash","washes","the car on Sundays"],["live","lives","in Gothenburg"],["eat","eats","fish on Fridays"],["ride","rides","a horse at weekends"]];
const EN_3RD_HE=["He","She","My sister","Tom","Our teacher","My dad"];
const EN_3RD_THEY=["I","We","They","My friends","You"];
const EN_ING=[["dance","dancing","danceing"],["swim","swimming","swiming"],["run","running","runing"],["sit","sitting","siting"],["write","writing","writeing"],["make","making","makeing"],["read","reading",null],["play","playing",null],["eat","eating",null],["sleep","sleeping",null],["cry","crying",null],["sing","singing",null]];
const EN_ING_SUBJ=[["I","am"],["You","are"],["He","is"],["She","is"],["We","are"],["They","are"],["My brother","is"],["The children","are"]];
const EN_PL5=[["child","children","childs|childrens"],["man","men","mans|mens"],["woman","women","womans|womens"],["foot","feet","foots|feets"],["tooth","teeth","tooths|teeths"],["mouse","mice","mouses|mices"],["sheep","sheep","sheeps|sheepes"],["fish","fish","fishs|fishies"],["person","people","persons|peoples"],["goose","geese","gooses|geeses"],["knife","knives","knifes|knivs"],["wife","wives","wifes|wivs"],["leaf","leaves","leafs|leavs"],["half","halves","halfs|halfes"],["wolf","wolves","wolfs|wolfes"],["box","boxes","boxs|boxies"],["baby","babies","babys|babyes"],["city","cities","citys|cityes"],["potato","potatoes","potatos|potatoies"],["tomato","tomatoes","tomatos|tomatoies"],["bus","buses","buss|busies"],["glass","glasses","glasss|glassies"],["dish","dishes","dishs|dishies"],["watch","watches","watchs|watchies"],["party","parties","partys|partyes"]];
const EN_POSS_OWNER=[["I have","my"],["You have","your"],["Tom has","his"],["Anna has","her"],["We have","our"],["Lisa and Max have","their"]];
const EN_POSS_THING=["bike","dog","cat","house","ball","computer","kite","boat"];
const EN_HOURS=["one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
const EN_ORD=["first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth","eleventh","twelfth"];
const EN_MONTHS5=[["January","januari"],["February","februari"],["March","mars"],["April","april"],["May","maj"],["June","juni"],["July","juli"],["August","augusti"],["September","september"],["October","oktober"],["November","november"],["December","december"]];
const EN_WORDS5=[["roof","tak"],["floor","golv"],["stairs","trappa"],["wall","vägg"],["living room","vardagsrum"],["fridge","kylskåp"],["cupboard","skåp"],["cloudy","molnigt"],["windy","blåsigt"],["sunny","soligt"],["foggy","dimmigt"],["thunder","åska"],["lightning","blixt"],["rainbow","regnbåge"],["cinema","bio"],["library","bibliotek"],["swimming pool","simbassäng"],["skateboard","skateboard"],["hobby","hobby"],["guitar","gitarr"],["board game","brädspel"],["horse riding","ridning"],["free time","fritid"],["neighbour","granne"]].filter(w=>w[0]!==w[1]);

const GEN = {
  third(){
    const v=pick(EN_3RD_VERBS), he=Math.random()<.6, s=he?pick(EN_3RD_HE):pick(EN_3RD_THEY), c=he?v[1]:v[0];
    return EN_mc("Välj rätt form av verbet.", `${s} ___ ${v[2]}.`, c, [he?v[0]:v[1], v[0]==="have"?"having":v[0].replace(/e$/,"")+"ing"],
      he?`<b>${s}</b> är han/hon → verbet får <b>-s</b> i presens: ${v[1]}.`:`<b>${s}</b> är inte han/hon/den → inget -s: ${v[0]}.`);
  },
  ing(){
    const v=pick(EN_ING), s=pick(EN_ING_SUBJ), wb=s[1]==="is"?"are":"is";
    const wrong=[`${wb} ${v[1]}`, v[2]?`${s[1]} ${v[2]}`:(s[1]==="is"?v[0]+"s":v[0])];
    return EN_mc("Vad händer just nu? Välj rätt form.", `Look! ${s[0]} ___ (${v[0]}) right now.`, `${s[1]} ${v[1]}`, wrong,
      `Det händer just nu → <b>${s[1]}</b> + <b>${v[1]}</b>.${v[2]?" Lägg märke till stavningen.":""}`);
  },
  plural(){
    const p=pick(EN_PL5);
    return EN_mc("Välj rätt pluralform.", `one ${p[0]} – two ___`, p[1], p[2].split("|"), `Pluralen av <b>${p[0]}</b> är <b>${p[1]}</b>.`);
  },
  poss(){
    const o=pick(EN_POSS_OWNER), t=pick(EN_POSS_THING);
    return EN_mc("Välj rätt ord.", `${o[0]} a ${t}. It is ___ ${t}.`, o[1], EN_others(o[1],EN_POSS_OWNER.map(x=>x[1])), `${o[0].split(" ").slice(0,-1).join(" ")} → <b>${o[1]}</b> ${t}.`);
  },
  time(){
    if(Math.random()<.6){
      const h=rnd(1,12), t=rnd(0,3), nx=EN_HOURS[h%12], cur=EN_HOURS[h-1], pv=EN_HOURS[(h+10)%12];
      const mm=["00","15","30","45"][t];
      const opts=[[`${cur} o'clock`,`half past ${cur}`,`${nx} o'clock`],[`quarter past ${cur}`,`quarter to ${cur}`,`half past ${cur}`],[`half past ${cur}`,`half past ${pv}`,`half past ${nx}`],[`quarter to ${nx}`,`quarter past ${cur}`,`quarter to ${cur}`]][t];
      const ex=[`Hel timme → <b>o'clock</b>.`,`15 minuter efter → <b>quarter past</b> ${cur}.`,`Halv på engelska räknas från timmen som har varit: 7:30 = half past seven (inte halv åtta).`,`15 minuter kvar till ${nx} → <b>quarter to</b> ${nx}.`][t];
      return {q:`Hur säger man klockan på engelska?<br><b>${h}:${mm}</b>`, text:true, say:`Hur säger man klockan ${h}:${mm} på engelska?`, choices:shuffle(opts.slice()), correct:opts[0], explain:ex};
    }
    const d=rnd(1,12), m=pick(EN_MONTHS5), c=`the ${EN_ORD[d-1]} of ${m[0]}`;
    return {q:`Hur säger man datumet på engelska?<br><b>den ${d} ${m[1]}</b>`, text:true, say:`Hur säger man den ${d} ${m[1]} på engelska?`, choices:shuffle([c,`the ${EN_HOURS[d-1]} of ${m[0]}`,`the ${EN_ORD[d%12]} of ${m[0]}`]), correct:c, explain:`Datum säger man med ordningstal: ${d} → <b>${EN_ORD[d-1]}</b>.`};
  },
  words(){ return EN_words(EN_WORDS5); },
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"third", name:"Planet S", desc:"he plays, she goes", color:"radial-gradient(circle at 30% 30%,#a6e0ff,#2b6ac9)", gens:["third"]},
  {id:"ing", name:"Right-Now Rocket", desc:"am/is/are + -ing", color:"radial-gradient(circle at 30% 30%,#ffd8a8,#e8590c)", gens:["ing"]},
  {id:"plural", name:"Children Cluster", desc:"Oregelbunden plural", color:"radial-gradient(circle at 30% 30%,#c8ffb0,#2f9e44)", gens:["plural"]},
  {id:"poss", name:"My-Your Moon", desc:"my, your, his, her, our, their", color:"radial-gradient(circle at 30% 30%,#ffc2e0,#c2255c)", gens:["poss"]},
  {id:"time", name:"Clockwork Galaxy", desc:"Klockan och datum", color:"radial-gradient(circle at 30% 30%,#e0d0ff,#6741d9)", gens:["time"]},
  {id:"words", name:"Weather World", desc:"Hemmet, väder och fritid", color:"radial-gradient(circle at 30% 30%,#fff3bf,#e67700)", gens:["words"]},
  {id:"storm", name:"Word Storm", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true},
];
const TOPICS = {third:"Presens med -s", ing:"Presens progressiv (-ing)", plural:"Oregelbunden plural", poss:"Possessiva pronomen", time:"Tid och datum", words:"Hem, väder och fritid"};
