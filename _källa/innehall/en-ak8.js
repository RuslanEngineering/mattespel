/* ---------- Engelska åk 8 ---------- */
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

const EN_COND=[
  ["If it rains tomorrow, we ___ at home.","will stay","would stay|stayed","Typ 1 (kan hända): if + presens → <b>will</b>."],
  ["If I ___ rich, I would buy a horse.","were","am|will be","Typ 2 (overkligt): if + <b>were</b>/preteritum → would."],
  ["If she studies, she ___ the test.","will pass","would pass|passed","Typ 1: if + presens → <b>will</b>."],
  ["If I ___ you, I would say sorry.","were","am|will be","<b>If I were you</b> = om jag vore du (typ 2)."],
  ["If we ___ the bus, we will be late.","miss","missed|will miss","Typ 1: efter if står <b>presens</b>, inte will."],
  ["If I had a dog, I ___ it every day.","would walk","will walk|walk","Typ 2: if + preteritum → <b>would</b>."],
  ["If he ___ more time, he would read more books.","had","has|will have","Typ 2: if + <b>preteritum</b> (had)."],
  ["If you ___ me, I will help you.","call","called|will call","Typ 1: efter if står <b>presens</b>."],
  ["What would you do if you ___ a million kronor?","won","win|will win","Typ 2: would … if + <b>preteritum</b>."],
  ["If it is sunny on Saturday, we ___ to the beach.","will go","would go|went","Typ 1: if + presens → <b>will</b>."],
  ["If I could fly, I ___ to Japan.","would fly","will fly|fly","Typ 2: overkligt → <b>would</b>."],
  ["If they ___ hurry, they will miss the start.","don't","didn't|won't","Typ 1: efter if står <b>presens</b>."],
  ["If my cat could talk, it ___ me about its day.","would tell","will tell|tells","Typ 2: overkligt → <b>would</b>."],
  ["If you ___ your homework now, you can play later.","finish","finished|will finish","Typ 1: efter if står <b>presens</b>."],
  ["If I lived in London, I ___ the red buses every day.","would take","will take|take","Typ 2: if + preteritum → <b>would</b>."],
  ["If we ___ in a big house, we would have a pool.","lived","live|will live","Typ 2: overkligt → <b>preteritum</b> efter if."],
  ["If you drop that glass, it ___.","will break","would break|broke","Typ 1: kan hända på riktigt → <b>will</b>."],
  ["She ___ happy if you visit her.","will be","would be|was","Typ 1: if + presens (visit) → <b>will</b>."],
  ["I would be very surprised if he ___ yes.","said","says|will say","Typ 2: would … if + <b>preteritum</b>."],
  ["If I ___ taller, I would play basketball.","were","am|will be","Typ 2: <b>If I were</b> …"],
  ["If you eat too much candy, you ___ a stomach ache.","will get","would get|got","Typ 1: if + presens → <b>will</b>."],
  ["If the sun ___ shining, we will have a picnic.","is","was|will be","Typ 1: efter if står <b>presens</b>."]];
const EN_PASS=[
  ["The Harry Potter books ___ by J.K. Rowling.","were written","wrote|are writing"],["English ___ in many countries.","is spoken","speaks|is speaking"],
  ["This bridge ___ in 1890.","was built","built|is building"],["The window ___ by a ball yesterday.","was broken","broke|is breaking"],
  ["Cars ___ in this factory.","are made","make|are making"],["The thief ___ by the police last night.","was caught","caught|is catching"],
  ["Bananas ___ to Sweden by ship.","are brought","bring|are bringing"],["The letter ___ yesterday.","was sent","sent|is sending"],
  ["Our classroom ___ every Friday.","is cleaned","cleans|is cleaning"],["The Mona Lisa ___ by Leonardo da Vinci.","was painted","painted|is painting"],
  ["Millions of photos ___ online every day.","are shared","share|are sharing"],["The cake ___ by my grandma.","was made","made|is making"],
  ["The match ___ because of the rain.","was cancelled","cancelled|is cancelling"],["The telephone ___ by Alexander Graham Bell.","was invented","invented|is inventing"],
  ["Football ___ all over the world.","is played","plays|is playing"],["The homework must ___ by Monday.","be done","do|done"],
  ["These shoes ___ in Italy.","were made","made|are making"],["Many trees ___ in the storm last week.","were destroyed","destroyed|are destroying"],
  ["The castle ___ by thousands of tourists every year.","is visited","visits|is visiting"],["The winner ___ tomorrow.","will be announced","will announce|announced"],
  ["Penicillin ___ by Alexander Fleming in 1928.","was discovered","discovered|is discovering"],["The emails ___ every morning.","are checked","check|are checking"]];
const EN_MODAL=[
  ["You ___ wear a seatbelt in the car. It's the law.","must","might|could","En lag eller regel → <b>must</b>."],
  ["You look tired. You ___ go to bed early.","should","mustn't|can't","Ett råd → <b>should</b>."],
  ["Take an umbrella. It ___ rain later.","might","must|shouldn't","Det kanske händer → <b>might</b>."],
  ["When I was five, I ___ already swim.","could","must|should","Kunde (förmåga i dåtid) → <b>could</b>."],
  ["You ___ run near the pool. It's dangerous!","mustn't","should|might","Ett förbud → <b>mustn't</b>."],
  ["I'm not sure, but Tom ___ be at home.","might","mustn't|can't","Osäkert → <b>might</b>."],
  ["___ you help me with my bag, please?","Could","Must|Should","En artig fråga → <b>Could</b> you …?"],
  ["Students ___ use phones during the test. It's not allowed.","mustn't","should|might","Inte tillåtet → <b>mustn't</b>."],
  ["You ___ see a doctor if your arm still hurts.","should","mustn't|couldn't","Ett råd → <b>should</b>."],
  ["We ___ go to the cinema tonight, but we haven't decided yet.","might","must|mustn't","Inte bestämt än → <b>might</b>."],
  ["I ___ find my keys yesterday, so I was late.","couldn't","mustn't|shouldn't","Kunde inte (dåtid) → <b>couldn't</b>."],
  ["You ___ eat so much candy. It's bad for your teeth.","shouldn't","couldn't|might","Ett råd att låta bli → <b>shouldn't</b>."],
  ["Everyone ___ wear a helmet on the building site.","must","might|could","En regel → <b>must</b>."],
  ["She ___ speak three languages when she was ten.","could","must|should","Förmåga i dåtid → <b>could</b>."],
  ["It's very cloudy. It ___ snow tonight.","might","mustn't|couldn't","Det kanske händer → <b>might</b>."],
  ["You ___ try the cake. It's delicious!","should","mustn't|couldn't","Ett råd/tips → <b>should</b>."],
  ["Visitors ___ feed the animals in the zoo.","mustn't","should|might","Ett förbud → <b>mustn't</b>."],
  ["I ___ come to your party. I'm not sure yet.","might","must|mustn't","Osäkert → <b>might</b>."],
  ["You ___ be quiet in the library.","must","mustn't|couldn't","En regel → <b>must</b>."],
  ["Excuse me, ___ you tell me the way to the station?","could","must|should","En artig fråga → <b>could</b> you …?"],
  ["He ___ be very rich. He has three big houses!","must","mustn't|couldn't","En säker slutsats → <b>must</b> be."]];
const EN_PV8=[["give up","Don't give up! You can do it.","ge upp"],["look after","She looks after her little brother.","ta hand om"],["look for","I'm looking for my keys.","leta efter"],["find out","I want to find out the truth.","ta reda på"],["turn on","Can you turn on the light?","sätta på"],["turn off","Turn off the TV, please.","stänga av"],["put on","Put on your jacket. It's cold.","ta på sig"],["take off","Take off your shoes, please.","ta av sig"],["wake up","I usually wake up at seven.","vakna"],["get up","I get up and have breakfast.","stiga upp"],["look forward to","I'm looking forward to the holiday.","se fram emot"],["run out of","We have run out of milk.","få slut på"],["break down","Our car broke down on the motorway.","gå sönder"],["come back","Please come back soon!","komma tillbaka"],["pick up","Can you pick me up at six?","hämta"],["grow up","I grew up in Kiruna.","växa upp"],["carry on","Carry on reading, please.","fortsätta"],["give back","Give back my pen!","lämna tillbaka"],["throw away","Don't throw away the box.","slänga"],["hurry up","Hurry up! We're late.","skynda sig"],["fill in","Fill in the form, please.","fylla i"],["sit down","Please sit down.","sätta sig"]];
const EN_IDIOM8=[["It's raining cats and dogs.","Det ösregnar."],["The test was a piece of cake.","Det var jättelätt."],["Break a leg!","Lycka till!"],["I'm feeling under the weather.","Jag är lite krasslig."],["I see her once in a blue moon.","Väldigt sällan."],["That phone costs an arm and a leg.","Den är jättedyr."],["I have to hit the books tonight.","Jag måste plugga."],["Don't spill the beans!","Avslöja inte hemligheten!"],["I'm going to hit the sack.","Jag ska gå och lägga mig."],["He's in hot water now.","Han är i knipa nu."],["Can you keep an eye on my bag?","Kan du hålla koll på väskan?"],["Let's call it a day.","Vi slutar för idag."],["She was on cloud nine.","Hon var jätteglad."],["Are you pulling my leg?","Skämtar du med mig?"],["Football is not my cup of tea.","Det är inte min grej."],["He will clean his room when pigs fly.","Han städar aldrig."],["I learned the poem by heart.","Jag lärde mig utantill."],["Make up your mind!","Bestäm dig!"],["He got cold feet before the show.","Han fegade ur."],["You hit the nail on the head.","Du träffade helt rätt."],["Tell me everything. I'm all ears.","Jag lyssnar noga."]];
const EN_SYN=[["big","large"],["begin","start"],["finish","end"],["happy","glad"],["fast","quick"],["smart","clever"],["difficult","hard"],["easy","simple"],["shout","yell"],["rich","wealthy"],["scared","afraid"],["choose","pick"],["quiet","silent"],["often","frequently"],["maybe","perhaps"],["help","assist"],["answer","reply"],["correct","right"],["sick","ill"],["gift","present"],["funny","amusing"],["buy","purchase"]];

const GEN = {
  cond(){ return EN_list(EN_COND, "Välj rätt form (if-sats)."); },
  passive(){
    const p=pick(EN_PASS), c=p[1];
    const ex=/^(is|are) /.test(c)?"Passiv presens: <b>is/are</b> + particip.":/^(was|were) /.test(c)?"Passiv dåtid: <b>was/were</b> + particip.":/^will/.test(c)?"Passiv framtid: <b>will be</b> + particip.":"Efter must: <b>be</b> + particip.";
    return EN_mc("Välj passiv form.", p[0], c, p[2].split("|"), ex+" Den som gör handlingen är inte subjekt.");
  },
  modal(){ return EN_list(EN_MODAL, "Välj rätt modalt hjälpverb."); },
  phrasal(){
    const p=pick(EN_PV8);
    return {q:`Vad betyder <b>${p[0]}</b>?<br><i>${p[1]}</i>`, text:true, say:`Vad betyder «${p[0]}»? «${p[1]}»`, choices:shuffle([p[2],...EN_others(p[2],EN_PV8.map(x=>x[2]))]), correct:p[2], explain:`<b>${p[0]}</b> betyder ${p[2]}.`};
  },
  idiom(){
    const p=pick(EN_IDIOM8);
    return {q:`Vad betyder det?<br><b>${p[0]}</b>`, text:true, say:`Vad betyder det? «${p[0]}»`, choices:shuffle([p[1],...EN_others(p[1],EN_IDIOM8.map(x=>x[1]))]), correct:p[1], explain:`Idiomet betyder: ${p[1]} Det går inte att översätta ord för ord.`};
  },
  syn(){
    const p=pick(EN_SYN), d=rnd(0,1), w=p[d], c=p[1-d];
    const pool=[]; EN_SYN.forEach(x=>{ if(x!==p) pool.push(x[d], x[1-d]); });
    return {q:`Vilket ord betyder ungefär samma sak som <b>${w}</b>?`, text:true, say:`Vilket ord betyder ungefär samma sak som «${w}»?`, choices:shuffle([c,...EN_others(c,pool)]), correct:c, explain:`<b>${w}</b> och <b>${c}</b> är synonymer – de betyder nästan samma sak.`};
  },
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"cond", name:"Planet If", desc:"If-satser typ 1 och 2", color:"radial-gradient(circle at 30% 30%,#a6e0ff,#2b6ac9)", gens:["cond"]},
  {id:"passive", name:"Passive Pulsar", desc:"Passiv form", color:"radial-gradient(circle at 30% 30%,#ffd8a8,#e8590c)", gens:["passive"]},
  {id:"modal", name:"Must-Might Moon", desc:"must, should, could, might", color:"radial-gradient(circle at 30% 30%,#c8ffb0,#2f9e44)", gens:["modal"]},
  {id:"phrasal", name:"Phrasal Galaxy", desc:"give up, look after …", color:"radial-gradient(circle at 30% 30%,#ffc2e0,#c2255c)", gens:["phrasal"]},
  {id:"idiom", name:"Idiom Island", desc:"Engelska idiom", color:"radial-gradient(circle at 30% 30%,#e0d0ff,#6741d9)", gens:["idiom"]},
  {id:"syn", name:"Synonym Station", desc:"Ord som betyder samma sak", color:"radial-gradient(circle at 30% 30%,#fff3bf,#e67700)", gens:["syn"]},
  {id:"storm", name:"Word Storm", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true},
];
const TOPICS = {cond:"If-satser (typ 1 och 2)", passive:"Passiv form", modal:"Modala hjälpverb", phrasal:"Phrasal verbs", idiom:"Idiom", syn:"Synonymer"};
