/* ---------- Engelska åk 9 ---------- */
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

// [direkt tal, indirekt med lucka, rätt, fel, förklaring]
const EN_REP=[
  ['Anna said, "I am tired."',"Anna said that ___ tired.","she was","I was|she were","I blir she och am blir was."],
  ['Tom said, "I like pizza."',"Tom said that ___ pizza.","he liked","I liked|he like","I blir he och presens blir preteritum: liked."],
  ['Lisa said, "I will call you."',"Lisa said that she ___ me.","would call","would called|will calls","will blir would, och efter would står grundform."],
  ['He said, "I can swim."',"He said that he ___ swim.","could","can to|could to","can blir could – utan to."],
  ['She asked, "Where do you live?"',"She asked me where ___.","I lived","did I live|do I live","I indirekta frågor är ordföljden som i en vanlig mening, utan do/did."],
  ['He asked, "Are you hungry?"',"He asked if ___ hungry.","I was","was I|am I","Indirekt ja/nej-fråga: if + vanlig ordföljd, och are blir was."],
  ['My mum said, "Close the window."',"My mum told me ___ the window.","to close","close|closing","Uppmaningar blir told + <b>to</b> + verb."],
  ['The teacher said, "Don\'t talk!"',"The teacher told us ___.","not to talk","don't talk|to not talked","Förbud blir told + <b>not to</b> + verb."],
  ['Sam said, "I have finished my homework."',"Sam said that he ___ his homework.","had finished","has finish|had finish","have finished blir had finished."],
  ['Mia said, "I saw a fox."',"Mia said that she ___ a fox.","had seen","has saw|had saw","Preteritum flyttas bakåt till had + particip: had seen."],
  ['He asked, "What time is it?"',"He asked what time ___.","it was","was it|is it","Indirekt fråga: vanlig ordföljd, it was."],
  ['They said, "We are going to the beach."',"They said that ___ going to the beach.","they were","we were|they was","we blir they och are blir were."],
  ['She asked, "Can you help me?"',"She asked if I ___ her.","could help","can helped|could helped","can blir could, och efter could står grundform."],
  ['Leo said, "I don\'t like spiders."',"Leo said that he ___ spiders.","didn't like","didn't liked|doesn't liked","don't like blir didn't like – grundform efter didn't."],
  ['Dad asked, "Why are you late?"',"Dad asked why ___ late.","I was","was I|am I","Indirekt fråga: vanlig ordföljd och tiden flyttas bakåt."],
  ['She said, "I\'m reading a book."',"She said that she ___ a book.","was reading","were reading|was read","am reading blir was reading."],
  ['The doctor said, "Stay in bed."',"The doctor told me ___ in bed.","to stay","stay|staying","Uppmaningar blir told + <b>to</b> + verb."],
  ['Ella asked, "Do you like music?"',"Ella asked ___ I liked music.","if","that|do","Ja/nej-frågor blir indirekta med <b>if</b> (eller whether)."],
  ['He said, "I must go."',"He said that he ___ go.","had to","musted|have to","must blir ofta had to i indirekt tal."],
  ['Grandma said, "I lived in Paris."',"Grandma said that she ___ in Paris.","had lived","has lived|had live","Preteritum blir had + particip: had lived."],
  ['Max asked, "Where is the station?"',"Max asked where the station ___.","was","were|did be","Indirekt fråga: subjekt före verb, och is blir was."],
  ['Kim said, "We will win."',"Kim said that they ___.","would win","would won|will wins","will blir would + grundform."]];
// [if-subjekt, verb, preteritum, particip, resten | huvudsubjekt, verb, particip, resten]
const EN_C3=[
  ["I","study","studied","studied","harder","I","pass","passed","the test"],
  ["we","leave","left","left","earlier","we","catch","caught","the train"],
  ["she","see","saw","seen","the sign","she","stop","stopped","in time"],
  ["you","ask","asked","asked","me","I","help","helped","you"],
  ["they","take","took","taken","a map","they","find","found","the way"],
  ["he","set","set","set","an alarm","he","wake","woken","up on time"],
  ["I","know","knew","known","about the party","I","come","come","too"],
  ["Tom","practise","practised","practised","more","he","win","won","the match"],
  ["we","buy","bought","bought","the tickets earlier","we","get","got","better seats"],
  ["she","eat","ate","eaten","breakfast","she","feel","felt","better"],
  ["you","call","called","called","me","I","pick","picked","you up"],
  ["they","listen","listened","listened","to the teacher","they","understand","understood","the task"]];
const EN_FORMAL=[["buy","purchase"],["help","assist"],["ask for","request"],["find out","discover"],["need","require"],["tell","inform"],["start","commence"],["kids","children"],["get","receive"],["enough","sufficient"],["try","attempt"],["answer","respond"],["show","demonstrate"],["about","approximately"],["end","conclude"],["keep","retain"]];
const EN_FORMAL_PHR=[["Dear Mr Smith,","Hi Mr Smith!","Hey Smithy!"],["I wish to apply for the job.","I wanna get the job.","Gimme the job, please."],["Yours sincerely,","See ya!","Bye for now!"],["Could you please help me?","Help me, will ya?","Gimme a hand!"],["I apologise for the delay.","Sorry I'm late!","Oops, my bad!"],["Thank you for your reply.","Thanks a lot!","Cheers, mate!"],["I look forward to your reply.","Write back soon!","Talk soon!"],["Please find the file attached.","Here's the file!","Check out the file!"],["I am writing to complain.","I'm so annoyed!","This is rubbish!"],["Would you mind closing the door?","Shut the door!","Door, please!"]];
const EN_LINK=[
  ["It was raining. ___, we went for a walk.","However","Therefore|Because","<b>However</b> = ändå/dock – något oväntat."],
  ["She studied hard. ___, she passed the exam.","Therefore","However|Although","<b>Therefore</b> = därför – ett resultat."],
  ["___ it was cold, we went swimming.","Although","Because|Therefore","<b>Although</b> = fast/trots att."],
  ["I stayed at home ___ I was ill.","because","although|however","<b>because</b> = eftersom – en orsak."],
  ["He is rich. ___, he isn't happy.","However","Therefore|Because","<b>However</b> visar en motsats."],
  ["The road was icy, ___ we drove slowly.","so","although|unless","<b>so</b> = så – en följd."],
  ["___ the rain, the match continued.","Despite","Although|Because","<b>Despite</b> + substantiv = trots."],
  ["You can't go out ___ you finish your homework.","unless","because|so","<b>unless</b> = om inte."],
  ["The film was too long. ___, it was boring.","Moreover","Although|Unless","<b>Moreover</b> = dessutom – lägger till något."],
  ["She was tired, ___ she kept working.","but","so|because","<b>but</b> = men – en motsats."],
  ["We missed the bus. ___, we were late for school.","As a result","However|Although","<b>As a result</b> = som en följd."],
  ["___ he is only ten, he can speak four languages.","Although","Because|Therefore","<b>Although</b> = fast/trots att."],
  ["I'll call you ___ I get home.","when","although|unless","<b>when</b> = när."],
  ["Bring a jacket ___ it gets cold.","in case","although|therefore","<b>in case</b> = ifall."],
  ["You should eat vegetables ___ they are healthy.","because","although|however","<b>because</b> = eftersom."],
  ["My brother loves football, ___ I prefer tennis.","whereas","because|therefore","<b>whereas</b> = medan – jämför två saker."],
  ["First, mix the flour and eggs. ___, add the milk.","Then","Although|Because","<b>Then</b> = sedan – ordningsföljd."],
  ["___ the bad weather, the plane landed safely.","In spite of","Although|Because","<b>In spite of</b> + substantiv = trots."],
  ["The shop was closed, ___ we went home.","so","although|unless","<b>so</b> = så – en följd."],
  ["He didn't study. ___, he failed the test.","Consequently","However|Although","<b>Consequently</b> = följaktligen."],
  ["I didn't go to the party ___ I was invited.","even though","because|so","<b>even though</b> = trots att."],
  ["___ you hurry, you'll miss the train.","Unless","Because|Although","<b>Unless</b> = om inte."]];
const EN_PV9=[["put up with","I can't put up with the noise.","stå ut med"],["come up with","She came up with a great idea.","komma på"],["look up to","He looks up to his older sister.","se upp till"],["get along with","I get along with my classmates.","komma överens med"],["run into","I ran into an old friend in town.","stöta på"],["turn down","She turned down the job offer.","tacka nej till"],["put off","Don't put off your homework.","skjuta upp"],["call off","The match was called off.","ställa in"],["figure out","I can't figure out this puzzle.","lista ut"],["make up","He made up a funny story.","hitta på"],["take after","She takes after her mother.","brås på"],["point out","The teacher pointed out my mistake.","påpeka"],["carry out","The scientists carried out a test.","genomföra"],["fall out","They fell out over a game.","bli osams"],["show off","Stop showing off!","göra sig till"],["give in","Finally, my parents gave in.","ge med sig"],["set up","They set up a new company.","starta"],["look into","The police will look into it.","undersöka"],["cut down on","I should cut down on sugar.","dra ner på"],["the last straw","That was the last straw!","sista droppen"],["get the hang of","I'm getting the hang of it.","få kläm på"],["beat around the bush","Stop beating around the bush!","gå som katten kring het gröt"],["a blessing in disguise","The rain was a blessing in disguise.","tur i oturen"],["the tip of the iceberg","This is just the tip of the iceberg.","toppen av isberget"],["bite the bullet","I'll bite the bullet and call her.","bita ihop"],["on the fence","I'm still on the fence about it.","tveksam"]];
const EN_WF=[
  ["Her ___ (kind) surprised everyone.","kindness","kindly|unkind"],["I was ___ (happy) when my team lost.","unhappy","happiness|happily"],
  ["The ___ (happy) of children is important.","happiness","unhappy|happily"],["He answered the question ___ (correct).","correctly","correction|incorrect"],
  ["This tool is very ___ (use). I use it every day.","useful","usage|using"],["The ___ (decide) was difficult.","decision","decisive|decided"],
  ["She is a famous ___ (science).","scientist","scientific|sciences"],["Please be ___ (care) with the glass.","careful","carefully|carefulness"],
  ["It is ___ (possible) to fly without wings.","impossible","possibility|possibly"],["The ___ (dark) in the room scared him.","darkness","darkly|darken"],
  ["He is very ___ (friend).","friendly","friendship|friends"],["We need more ___ (inform).","information","informative|informing"],
  ["She had a happy ___ (child) in the country.","childhood","childish|children"],["She speaks English ___ (fluent).","fluently","fluency|fluent"],
  ["It was a ___ (danger) situation.","dangerous","danger|dangerously"],["I'm in complete ___ (agree) with you.","agreement","agreeable|agreeing"],
  ["He was ___ (patient) and couldn't wait.","impatient","patience|patiently"],["Our ___ (friend) is very important to me.","friendship","friendly|befriend"],
  ["Her ___ (beautiful) amazed everyone.","beauty","beautifully|beautify"],["The ___ (lose) of the match made us sad.","loss","lost|lose"],
  ["He drove ___ (careless) and crashed.","carelessly","careless|carelessness"],["What is the ___ (long) of the bridge?","length","long|longer"],
  ["The ___ (strong) of the team is their defence.","strength","strongly|stronger"],["It was a very ___ (excite) game.","exciting","excited|excitement"],
  ["I was ___ (excite) about the trip.","excited","exciting|excitement"]];
function EN_wfType(w){ return /(ness|ion|ist|ity|hood|ment|ship|ty|ss|th)$/.test(w)?"ett substantiv":/ly$/.test(w)&&w!=="friendly"?"ett adverb":"ett adjektiv"; }

const GEN = {
  reported(){
    const r=pick(EN_REP);
    return {q:`Gör om till indirekt tal.<br><i>${r[0]}</i><br><b>${r[1]}</b>`, text:true, say:`Gör om till indirekt tal. «${r[0].replace(/"/g,"")}» «${EN_say(r[1])}»`, choices:shuffle([r[2],...r[3].split("|")]), correct:r[2], explain:r[4]};
  },
  cond3(){
    const c=pick(EN_C3), ifPart=Math.random()<.5;
    const S=s=>s[0].toUpperCase()+s.slice(1);
    if(ifPart) return EN_mc("Välj rätt form (if-sats typ 3).", `If ${c[0]} ___ (${c[1]}) ${c[4]}, ${c[5]} would have ${c[7]} ${c[8]}.`, `had ${c[3]}`, [c[2]===`had ${c[3]}`?c[1]:c[2], `would have ${c[3]}`], `Typ 3 (det hände inte): if + <b>had + particip</b>.`);
    return EN_mc("Välj rätt form (if-sats typ 3).", `If ${c[0]} had ${c[3]} ${c[4]}, ${c[5]} ___ (${c[6]}) ${c[8]}.`, `would have ${c[7]}`, [`will ${c[6]}`, `had ${c[7]}`], `Typ 3 (det hände inte): huvudsatsen får <b>would have + particip</b>.`);
  },
  formal(){
    if(Math.random()<.3){ const p=pick(EN_FORMAL_PHR);
      return {q:`Vilket är mest formellt?`, text:true, say:`Vilket är mest formellt? «${p[0]}» «${p[1]}» «${p[2]}»`, choices:shuffle(p.slice()), correct:p[0], explain:`<b>${p[0]}</b> passar i ett formellt brev eller mejl. De andra är vardagliga.`}; }
    const p=pick(EN_FORMAL), toF=Math.random()<.5, w=toF?p[0]:p[1], c=toF?p[1]:p[0];
    return {q:`Vilket ${toF?"formellt":"vardagligt"} ord betyder samma sak som <b>${w}</b>?`, text:true, say:`Vilket ${toF?"formellt":"vardagligt"} ord betyder samma sak som «${w}»?`, choices:shuffle([c,...EN_others(c,EN_FORMAL.map(x=>x[toF?1:0]))]), correct:c, explain:`<b>${p[0]}</b> (vardagligt) = <b>${p[1]}</b> (formellt).`};
  },
  linking(){ return EN_list(EN_LINK, "Välj rätt sambandsord."); },
  phrasal(){
    const p=pick(EN_PV9);
    return {q:`Vad betyder <b>${p[0]}</b>?<br><i>${p[1]}</i>`, text:true, say:`Vad betyder «${p[0]}»? «${p[1]}»`, choices:shuffle([p[2],...EN_others(p[2],EN_PV9.map(x=>x[2]))]), correct:p[2], explain:`<b>${p[0]}</b> betyder ${p[2]}.`};
  },
  wordform(){
    const w=pick(EN_WF);
    return EN_mc("Välj rätt ordform.", w[0], w[1], w[2].split("|"), `Här behövs ${EN_wfType(w[1])}: <b>${w[1]}</b>.`);
  },
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"reported", name:"Echo Planet", desc:"Indirekt tal (reported speech)", color:"radial-gradient(circle at 30% 30%,#a6e0ff,#2b6ac9)", gens:["reported"]},
  {id:"cond3", name:"Black Hole If", desc:"If-satser typ 3", color:"radial-gradient(circle at 30% 30%,#ffd8a8,#e8590c)", gens:["cond3"]},
  {id:"formal", name:"Formal Space Station", desc:"Formellt och informellt språk", color:"radial-gradient(circle at 30% 30%,#c8ffb0,#2f9e44)", gens:["formal"]},
  {id:"linking", name:"Linking Lightyear", desc:"however, therefore, although …", color:"radial-gradient(circle at 30% 30%,#ffc2e0,#c2255c)", gens:["linking"]},
  {id:"phrasal", name:"Idiom Island", desc:"Phrasal verbs och idiom", color:"radial-gradient(circle at 30% 30%,#e0d0ff,#6741d9)", gens:["phrasal"]},
  {id:"wordform", name:"Word Forge", desc:"Ordbildning: happy – unhappiness", color:"radial-gradient(circle at 30% 30%,#fff3bf,#e67700)", gens:["wordform"]},
  {id:"storm", name:"Word Storm", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true},
];
const TOPICS = {reported:"Indirekt tal", cond3:"If-satser typ 3", formal:"Formellt/informellt", linking:"Sambandsord", phrasal:"Phrasal verbs och idiom", wordform:"Ordbildning"};
