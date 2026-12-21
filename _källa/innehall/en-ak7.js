/* ---------- Engelska åk 7 ---------- */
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

const EN_PERF=[
  ["I ___ (visit) London last year.","visited","have visited|has visited","<b>last year</b> är avslutad tid → past simple."],
  ["We ___ (live) in this house since 2015.","have lived","lived|live","<b>since</b> + något som fortfarande pågår → present perfect."],
  ["She ___ (start) school in 2019.","started","has started|have started","<b>in 2019</b> är en avslutad tidpunkt → past simple."],
  ["Tom ___ (be) ill since Monday.","has been","was|is","Han blev sjuk i måndags och är fortfarande sjuk → present perfect."],
  ["I ___ (see) that film two days ago.","saw","have seen|has seen","<b>two days ago</b> är avslutad tid → past simple."],
  ["They ___ (know) each other for ten years, and they are still friends.","have known","knew|know","Det har pågått i tio år och pågår fortfarande → present perfect."],
  ["This is the first time I ___ (eat) sushi.","have eaten","ate|eat","Efter <b>This is the first time</b> används present perfect."],
  ["When I was five, I ___ (break) my arm.","broke","have broken|has broken","<b>When I was five</b> är avslutad tid → past simple."],
  ["Have you ever ___ (be) to Paris?","been","went|was","Present perfect bildas med have + particip: <b>been</b>."],
  ["My parents ___ (meet) in 2005.","met","have met|has met","<b>in 2005</b> är en avslutad tidpunkt → past simple."],
  ["I ___ (have) this bike for three years. I still love it.","have had","had|has","Du har cykeln fortfarande → present perfect."],
  ["We ___ (go) to Spain last summer.","went","have gone|have been","<b>last summer</b> är avslutad tid → past simple."],
  ["She ___ (play) the piano since she was six.","has played","played|plays","<b>since</b> + fortfarande → present perfect."],
  ["Yesterday it ___ (rain) all day.","rained","has rained|have rained","<b>Yesterday</b> är avslutad tid → past simple."],
  ["I ___ (write) three emails so far today.","have written","wrote|write","<b>so far today</b> – dagen är inte slut → present perfect."],
  ["Shakespeare ___ (write) many plays.","wrote","has written|have written","Shakespeare levde för länge sedan → avslutad tid → past simple."],
  ["Emma ___ (work) here for two years, and she still loves it.","has worked","worked|works","Hon jobbar här fortfarande → present perfect."],
  ["We ___ (not/see) Grandma since Christmas.","haven't seen","didn't see|don't see","<b>since Christmas</b> → present perfect."],
  ["Last night I ___ (sleep) for ten hours.","slept","have slept|has slept","<b>Last night</b> är avslutad tid → past simple."],
  ["The Titanic ___ (sink) in 1912.","sank","has sunk|have sunk","<b>in 1912</b> är avslutad tid → past simple."],
  ["I'm hungry. I ___ (not/eat) anything since breakfast.","haven't eaten","didn't eat|don't eat","<b>since breakfast</b> och fortfarande hungrig → present perfect."],
  ["Two weeks ago we ___ (buy) a new car.","bought","have bought|has bought","<b>Two weeks ago</b> är avslutad tid → past simple."]];
const EN_V3=[["go","went","gone"],["see","saw","seen"],["eat","ate","eaten"],["take","took","taken"],["write","wrote","written"],["give","gave","given"],["drink","drank","drunk"],["swim","swam","swum"],["sing","sang","sung"],["begin","began","begun"],["break","broke","broken"],["choose","chose","chosen"],["speak","spoke","spoken"],["forget","forgot","forgotten"],["fly","flew","flown"],["know","knew","known"],["drive","drove","driven"],["ride","rode","ridden"],["wear","wore","worn"],["buy","bought","bought"],["think","thought","thought"],["catch","caught","caught"],["come","came","come"],["run","ran","run"],["do","did","done"],["fall","fell","fallen"],["grow","grew","grown"],["throw","threw","thrown"],["hide","hid","hidden"]];
const EN_ADV=[
  ["Tom runs ___.","quickly","quick"],["He is a ___ runner.","quick","quickly"],
  ["The old man walks ___.","slowly","slow"],["The bus is very ___ today.","slow","slowly"],
  ["Please drive ___.","carefully","careful"],["Be ___ with the knife!","careful","carefully"],
  ["The music is too ___.","loud","loudly"],["They talked ___ in the classroom.","loudly","loud"],
  ["The library is very ___.","quiet","quietly"],["She closed the door ___.","quietly","quiet"],
  ["The children are ___ today.","happy","happily"],["The dog wagged its tail ___.","happily","happy"],
  ["She sings ___.","beautifully","beautiful"],["What a ___ day!","beautiful","beautifully"],
  ["He plays football very ___.","well","good"],["She is a ___ singer.","good","well"],
  ["I slept ___ last night.","badly","bad"],["That was a ___ idea.","bad","badly"],
  ["This test is ___.","easy","easily"],["She won the race ___.","easily","easy"],
  ["Dad was ___ with us.","angry","angrily"],["He shouted ___ at the dog.","angrily","angry"],
  ["He asked ___ for help.","politely","polite"],["She is a very ___ girl.","polite","politely"],
  ["We arrived home ___.","safely","safe"],["Is this bike ___ for kids?","safe","safely"],
  ["He laughed ___ before his speech.","nervously","nervous"],["I was ___ before the test.","nervous","nervously"]];
const EN_FF=[
  ["eventually","Eventually, we found the key.","till slut","eventuellt","kanske"],
  ["actually","Actually, I don't like tea.","faktiskt","aktuellt","genast"],
  ["gift","Thank you for the birthday gift!","gåva","gift","brev"],
  ["sensible","It's sensible to wear a helmet.","förnuftigt","sensibelt","farligt"],
  ["fabric","This shirt is made of soft fabric.","tyg","fabrik","papper"],
  ["chef","The chef made a great pizza.","kock","chef","servitör"],
  ["brave","The brave girl saved the cat.","modig","bra","trött"],
  ["novel","She is reading a long novel.","roman","novell","tidning"],
  ["become","I want to become a doctor.","bli","bekomma","träffa"],
  ["barn","The cows sleep in the barn.","lada","barn","trädgård"],
  ["kind","It was kind of you to help me.","snällt","kind","konstigt"],
  ["glass","Can I have a glass of water?","glas","glass","kopp"],
  ["bad","The weather is bad today.","dåligt","bad","varmt"],
  ["stool","He sat on a stool in the kitchen.","pall","stol","soffa"],
  ["lecture","The professor gave a long lecture.","föreläsning","lektyr","läxa"],
  ["mist","There was a thick mist over the lake.","dimma","miss","is"],
  ["dress","She wore a red dress to the party.","klänning","matchställ","jacka"],
  ["billion","The Earth is about 4.5 billion years old.","miljard","biljon","miljon"],
  ["smell","What is that strange smell?","lukt","smäll","ljud"],
  ["personal","Can I ask you a personal question?","personlig","personal","rolig"],
  ["card","I got a birthday card from Grandma.","kort","karta","paket"],
  ["warehouse","The boxes are stored in a warehouse.","lager","varuhus","kontor"],
  ["costume","He wore a pirate costume to the party.","maskeraddräkt","kostym","hatt"]];
const EN_COUNT=["friends","books","apples","people","cars","questions","cousins","toys"];
const EN_UNCOUNT=["money","time","water","homework","sugar","milk","snow","information"];
const EN_READ=[
  ["Sam got up at seven. He ate an egg and ran to the bus.","What did Sam eat?","An egg.","A sandwich.|Nothing."],
  ["Mia has two cats and a dog. The dog is called Rex.","How many pets does Mia have?","Three.","Two.|One."],
  ["It was raining, so Leo took his umbrella.","Why did Leo take his umbrella?","Because it was raining.","Because it was sunny.|Because it was his birthday."],
  ["Emma is older than Lucas, but Lucas is taller.","Who is taller?","Lucas.","Emma.|They are the same."],
  ["The shop opens at nine and closes at five.","When does the shop close?","At five.","At nine.|At seven."],
  ["Noah forgot his homework, so the teacher was not happy.","Who forgot something?","Noah.","The teacher.|Nobody."],
  ["We went to the beach on Saturday. On Sunday we stayed at home.","Where were they on Sunday?","At home.","At the beach.|At school."],
  ["Lily loves maths, but she hates PE.","Which subject does Lily dislike?","PE.","Maths.|Both subjects."],
  ["Ella usually walks to school, but today she took the bus.","How did Ella get to school today?","By bus.","On foot.|By bike."],
  ["My brother is twelve. I am three years younger.","How old am I?","Nine.","Fifteen.|Twelve."],
  ["Ben wanted pizza, but the restaurant only had pasta.","What did Ben eat?","Pasta.","Pizza.|Nothing."],
  ["Sara has been to France twice, but never to Italy.","Which country has Sara never visited?","Italy.","France.|Both of them."],
  ["The film starts at 7:30. It is 7:15 now.","How many minutes until the film starts?","Fifteen.","Thirty.|Forty-five."],
  ["Alex lost his keys, but he found them later under the sofa.","Where were the keys?","Under the sofa.","In his bag.|On the table."],
  ["Anna is afraid of dogs, so she crossed the street when she saw one.","Why did Anna cross the street?","She saw a dog.","She saw a friend.|She was late."],
  ["Our team scored three goals, and the other team scored one.","Who won the match?","Our team.","The other team.|Nobody."],
  ["Max ate breakfast after he brushed his teeth.","What did Max do first?","He brushed his teeth.","He ate breakfast.|He went to bed."],
  ["The museum is free on Mondays. On other days, a ticket costs £5.","When can you visit for free?","On Mondays.","On Sundays.|Every day."],
  ["Liam's grandmother lives in Canada, so he only sees her in summer.","When does Liam see his grandmother?","In summer.","Every week.|At Christmas."],
  ["Zoe was tired because she had played football all afternoon.","Why was Zoe tired?","She had played football.","She had slept badly.|She was ill."],
  ["Oscar is good at drawing, but he is not good at singing.","What is Oscar bad at?","Singing.","Drawing.|Nothing."]];

const GEN = {
  perfect(){ return EN_list(EN_PERF, "Past simple eller present perfect?"); },
  irreg3(){
    const v=pick(EN_V3), m=rnd(1,2), c=v[m];
    const ed=/e$/.test(v[0])?v[0]+"d":v[0]+"ed";
    const w=[ed, v[3-m], v[0]].filter(x=>x!==c).filter((x,i,a)=>a.indexOf(x)===i).slice(0,2);
    const s=m===1?`${v[0]} – ___ – ${v[2]}`:`${v[0]} – ${v[1]} – ___`;
    return {q:`Fyll i den saknade formen.<br><b>${s}</b>`, text:true, say:`Fyll i den saknade formen. «${v[0]}, ${m===1?"blank, "+v[2]:v[1]+", blank"}»`, choices:shuffle([c,...w]), correct:c, explain:`<b>${v[0]} – ${v[1]} – ${v[2]}</b>. ${m===1?"Andra formen är preteritum":"Tredje formen (particip) används efter have/has"}.`};
  },
  adv(){
    const it=pick(EN_ADV), isAdv=it[1]!=="well"&&it[1]!=="good"?/ly$/.test(it[1]):it[1]==="well";
    return EN_mc("Adjektiv eller adverb?", it[0], it[1], [it[2]], isAdv?`Ordet beskriver <b>hur</b> man gör något → adverb: <b>${it[1]}</b>.`:`Ordet beskriver en person eller sak → adjektiv: <b>${it[1]}</b>.`);
  },
  falsefriends(){
    const f=pick(EN_FF);
    return {q:`Vad betyder <b>${f[0]}</b> här?<br><i>${f[1]}</i>`, text:true, say:`Vad betyder «${f[0]}» här? «${f[1]}»`, choices:shuffle([f[2],f[3],f[4]]), correct:f[2], explain:`<b>${f[0]}</b> betyder ${f[2]} – inte ${f[3]}. Ett falskt vänord!`};
  },
  muchmany(){
    const cnt=Math.random()<.5, n=pick(cnt?EN_COUNT:EN_UNCOUNT), t=rnd(0,3);
    if(t===3) return EN_mc("Välj rätt.", `There ${cnt?"are":"is"} ___ ${n} here.`, "a lot of", [cnt?"much":"many"], `Jakande mening → <b>a lot of</b> passar bäst, och ${cnt?"much går inte med räknebara ord":"many går inte med oräknebara ord"}.`);
    const S=[`How ___ ${n} do you have?`, `There ${cnt?"aren't":"isn't"} ___ ${n} here.`, `We don't have ___ ${n}.`][t], c=cnt?"many":"much";
    return EN_mc("Välj much eller many.", S, c, [cnt?"much":"many"], cnt?`<b>${n}</b> går att räkna → <b>many</b>.`:`<b>${n}</b> går inte att räkna → <b>much</b>.`);
  },
  reading(){
    const r=pick(EN_READ);
    return {q:`Läs och svara.<br><i>${r[0]}</i><br><b>${r[1]}</b>`, text:true, say:`Läs och svara. «${r[0]} ${r[1]}»`, choices:shuffle([r[2],...r[3].split("|")]), correct:r[2], explain:`Svaret står i texten: ${r[2]}`};
  },
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"perfect", name:"Planet Perfect", desc:"Past simple eller present perfect", color:"radial-gradient(circle at 30% 30%,#a6e0ff,#2b6ac9)", gens:["perfect"]},
  {id:"irreg3", name:"Triple Star", desc:"Oregelbundna verb – tre former", color:"radial-gradient(circle at 30% 30%,#ffd8a8,#e8590c)", gens:["irreg3"]},
  {id:"adv", name:"Quickly Quasar", desc:"Adjektiv eller adverb", color:"radial-gradient(circle at 30% 30%,#c8ffb0,#2f9e44)", gens:["adv"]},
  {id:"falsefriends", name:"False Friend Nebula", desc:"Ord som lurar svenskar", color:"radial-gradient(circle at 30% 30%,#ffc2e0,#c2255c)", gens:["falsefriends"]},
  {id:"muchmany", name:"Much-Many Moon", desc:"much, many, a lot of", color:"radial-gradient(circle at 30% 30%,#e0d0ff,#6741d9)", gens:["muchmany"]},
  {id:"reading", name:"Reading Rocket", desc:"Läsförståelse", color:"radial-gradient(circle at 30% 30%,#fff3bf,#e67700)", gens:["reading"]},
  {id:"storm", name:"Word Storm", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true},
];
const TOPICS = {perfect:"Present perfect / past simple", irreg3:"Oregelbundna verb", adv:"Adjektiv och adverb", falsefriends:"False friends", muchmany:"much/many/a lot of", reading:"Läsförståelse"};
