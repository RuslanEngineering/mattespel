/* ---------- Engelska åk 3 ---------- */
function EN_three(c, pool){ return shuffle([c, ...shuffle(pool.filter(x=>x!==c)).slice(0,2)]); }
function EN_enList(ch){ return `«${ch[0]}», «${ch[1]}» eller «${ch[2]}»?`; }
function EN_svList(ch){ return `${ch[0]}, ${ch[1]} eller ${ch[2]}?`; }
// bank: [engelska, svenska, emoji eller null]
function EN_vocab(bank, q0){
  const it=pick(bank), en=it[0], sv=it[1], em=it[2];
  let m=rnd(0,2); if(m===0 && !em) m=rnd(1,2);
  if(m===0){ const ch=EN_three(en, bank.map(b=>b[0]));
    return {text:`<span style="font-size:1.6em">${em}</span><br>= ?`, small:true, say:`${q0} ${EN_enList(ch)}`, answer:en, choices:ch, hint:`${em} heter ${en} på engelska.`}; }
  if(m===1){ const ch=EN_three(en, bank.map(b=>b[0]));
    return {text:`🇸🇪 ${sv}<br>🇬🇧 ?`, small:true, say:`Vad heter ${sv} på engelska? ${EN_enList(ch)}`, answer:en, choices:ch, hint:`${sv} heter ${en} på engelska.`}; }
  const ch=EN_three(sv, bank.map(b=>b[1]));
  return {text:`🇬🇧 ${en}<br>🇸🇪 ?`, small:true, say:`Vad betyder «${en}» på svenska? ${EN_svList(ch)}`, answer:sv, choices:ch, hint:`${en} betyder ${sv} på svenska.`};
}

const EN_MONTHS=[["January","januari"],["February","februari"],["March","mars"],["April","april"],["May","maj"],["June","juni"],["July","juli"],["August","augusti"],["September","september"],["October","oktober"],["November","november"],["December","december"]].map(m=>[m[0],m[1],null]);
const EN_SEASONS=[["winter","vinter","❄️"],["spring","vår","🌷"],["summer","sommar","☀️"],["autumn","höst","🍂"]];
const EN_NUM20=["one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"];
const EN_CLOCKS=["🕐","🕑","🕒","🕓","🕔","🕕","🕖","🕗","🕘","🕙","🕚","🕛"];
const EN_PLURAL=[["cat","🐱"],["dog","🐶"],["apple","🍎"],["car","🚗"],["book","📕"],["ball","⚽"],["bird","🐦"],["star","⭐"],["tree","🌳"],["flower","🌸"],["frog","🐸"],["duck","🦆"],["hat","🎩"],["cake","🎂"],["egg","🥚"],["box","📦"],["bus","🚌"],["fox","🦊"],["dress","👗"],["watch","⌚"],["peach","🍑"]];
const EN_VERBS=[["run","springa","🏃"],["eat","äta","😋"],["sleep","sova","😴"],["swim","simma","🏊"],["jump","hoppa",null],["read","läsa","📖"],["write","skriva","✍️"],["sing","sjunga","🎤"],["dance","dansa","💃"],["drink","dricka","🥤"],["walk","gå","🚶"],["cry","gråta","😢"],["laugh","skratta","😂"],["climb","klättra","🧗"],["draw","rita","🎨"],["cook","laga mat","🍳"],["sit","sitta","🪑"],["play","leka",null],["talk","prata",null],["fly","flyga","✈️"]];
const EN_PHRASES=[
  ["How are you?","","I'm fine."],["What's your name?","","I'm Sam."],["How old are you?","","I'm nine."],
  ["Where do you live?","","In Malmö."],["Do you like pizza?","🍕","Yes, I do."],["Can you swim?","🏊","Yes, I can."],
  ["Is it a cat?","🐱","Yes, it is."],["What's this?","🍎","An apple."],["Thank you!","","You're welcome."],
  ["How many cats?","🐱🐱🐱","Three."],["What time is it?","🕑","Two o'clock."],["Have you got a dog?","🐶","Yes, I have."],
  ["What's your favourite colour?","","Blue."],["Where is the cat?","🐱🛏️","On the bed."],["Who is she?","👧","My sister."],
  ["What day is it today?","📅","It's Monday."],["Hello!","👋","Hi!"],["Goodbye!","👋","Bye!"],["Are you hungry?","","Yes, I am."]];

const WORLDS = [
  { id:"en3_manader", icon:"📅", name:"Månader och årstider", desc:"January, summer …", gen(){
      const t=rnd(0,3);
      if(t<=1) return EN_vocab(EN_MONTHS, "");
      if(t===2) return EN_vocab(EN_SEASONS, "Vilken årstid är det på engelska?");
      const i=rnd(0,11), a=EN_MONTHS[i][0], n=EN_MONTHS[(i+1)%12][0];
      const ch=shuffle([n, EN_MONTHS[(i+11)%12][0], EN_MONTHS[(i+2)%12][0]]);
      return {text:`${a} → ?`, small:true, say:`Vilken månad kommer efter «${a}»? ${EN_enList(ch)}`, answer:n, choices:ch, hint:`Efter ${a} kommer ${n}.`};
  }},
  { id:"en3_tal", icon:"🔟", name:"Talen till 20", desc:"eleven, twelve … twenty", gen(){
      const t=rnd(0,2);
      if(t===0){ const a=rnd(2,10), b=rnd(Math.max(1,11-a),Math.min(10,20-a)), s=a+b, c=EN_NUM20[s-1];
        const ch=EN_three(c, [EN_NUM20[s-2], EN_NUM20[s===20?17:s]]);
        return {text:`${a} + ${b} = ?`, small:true, say:`Hur mycket är ${a} plus ${b}? Svara på engelska. ${EN_enList(ch)}`, answer:c, choices:ch, hint:`${a} + ${b} = ${s}, och ${s} heter ${c}.`}; }
      const n=rnd(1,20), c=EN_NUM20[n-1], pool=EN_NUM20.filter((x,i)=>Math.abs(i+1-n)<=3);
      if(t===1){ const ch=EN_three(c, pool);
        return {text:`${n} = ?`, small:true, say:`Vad heter ${n} på engelska? ${EN_enList(ch)}`, answer:c, choices:ch, hint:`${n} heter ${c}.`}; }
      const ch=EN_three(String(n), pool.map(x=>String(EN_NUM20.indexOf(x)+1)));
      return {text:`${c} = ?`, small:true, say:`Vilket tal är «${c}»? ${EN_svList(ch)}`, answer:String(n), choices:ch, hint:`${c} är ${n}.`};
  }},
  { id:"en3_klocka", icon:"🕒", name:"Klockan", desc:"It's three o'clock", gen(){
      const h=rnd(1,12), c=EN_NUM20[h-1];
      if(Math.random()<.5){ const ch=EN_three(c, EN_NUM20.slice(0,12));
        return {text:`<span style="font-size:1.5em">${EN_CLOCKS[h-1]}</span> ${h}:00<br>It's ___ o'clock.`, small:true, say:`Vad är klockan? «It's blank o'clock.» ${EN_enList(ch)}`, answer:c, choices:ch, hint:`Klockan ${h} heter ${c} o'clock.`}; }
      const ch=EN_three(`${h}:00`, EN_NUM20.slice(0,12).map((x,i)=>`${i+1}:00`));
      return {text:`It's ${c} o'clock.<br>⏰ ?`, small:true, say:`Vad är klockan? «It's ${c} o'clock.» ${EN_svList(ch)}`, answer:`${h}:00`, choices:ch, hint:`${c} är ${h}.`};
  }},
  { id:"en3_plural", icon:"🐱", name:"En eller många", desc:"one cat – two cats", gen(){
      const it=pick(EN_PLURAL), w=it[0], n=rnd(2,5), es=/(x|s|ch|sh)$/.test(w);
      const pl=es?w+"es":w+"s", wrong=es?w+"s":w+"es";
      const ch=shuffle([pl, w, wrong]);
      return {text:`${it[1].repeat(n)}<br>${EN_NUM20[n-1]} ___`, small:true, say:`Välj rätt ord. «${EN_NUM20[n-1]} blank.» ${EN_enList(ch)}`, answer:pl, choices:ch, hint:es?`Ord som slutar på x, s, ch eller sh får -es: ${pl}.`:`När det är fler än en lägger man till -s: ${pl}.`};
  }},
  { id:"en3_verb", icon:"🏃", name:"Vad gör de?", desc:"run, eat, sleep …", gen(){ return EN_vocab(EN_VERBS, "Vad gör man? Säg det på engelska."); }},
  { id:"en3_fraser", icon:"💬", name:"Prata engelska", desc:"How are you? – I'm fine.", gen(){
      const it=pick(EN_PHRASES), ch=EN_three(it[2], EN_PHRASES.map(p=>p[2]));
      return {text:`${it[1]?it[1]+"<br>":""}${it[0]}`, small:true, say:`Vad svarar du? «${it[0]}» ${EN_enList(ch)}`, answer:it[2], choices:ch, hint:`Ett bra svar på ${it[0]} är: ${it[2]}`};
  }},
];
