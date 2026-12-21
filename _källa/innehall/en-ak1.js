/* ---------- Engelska åk 1 – ord med bilder ---------- */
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

const EN_COLORS=[["red","röd","🔴"],["blue","blå","🔵"],["green","grön","🟢"],["yellow","gul","🟡"],["purple","lila","🟣"],["brown","brun","🟤"],["black","svart","⚫"],["white","vit","⚪"],["pink","rosa",null],["grey","grå",null]];
const EN_NUMBERS=[["one","1","1️⃣"],["two","2","2️⃣"],["three","3","3️⃣"],["four","4","4️⃣"],["five","5","5️⃣"],["six","6","6️⃣"],["seven","7","7️⃣"],["eight","8","8️⃣"],["nine","9","9️⃣"],["ten","10","🔟"]];
const EN_ANIMALS=[["cat","katt","🐱"],["dog","hund","🐶"],["cow","ko","🐮"],["horse","häst","🐴"],["pig","gris","🐷"],["sheep","får","🐑"],["bird","fågel","🐦"],["fish","fisk","🐟"],["mouse","mus","🐭"],["rabbit","kanin","🐰"],["duck","anka","🦆"],["frog","groda","🐸"],["lion","lejon","🦁"],["bear","björn","🐻"],["elephant","elefant","🐘"],["monkey","apa","🐵"],["snake","orm","🐍"],["hen","höna","🐔"],["owl","uggla","🦉"],["fox","räv","🦊"],["turtle","sköldpadda","🐢"]];
const EN_GREET=[["hello","hej",null],["goodbye","hej då",null],["thank you","tack",null],["please","snälla",null],["yes","ja",null],["no","nej",null],["sorry","förlåt",null],["good morning","god morgon",null],["good night","god natt",null],["see you","vi ses",null],["welcome","välkommen",null],["how are you","hur mår du",null],["my name is","jag heter",null],["excuse me","ursäkta",null],["I'm fine","jag mår bra",null]];
const EN_FRUIT=[["apple","äpple","🍎"],["banana","banan","🍌"],["orange","apelsin","🍊"],["pear","päron","🍐"],["grapes","vindruvor","🍇"],["strawberry","jordgubbe","🍓"],["lemon","citron","🍋"],["cherry","körsbär","🍒"],["watermelon","vattenmelon","🍉"],["pineapple","ananas","🍍"],["peach","persika","🍑"],["coconut","kokosnöt","🥥"],["blueberry","blåbär","🫐"]];
const EN_BODY=[["eye","öga","👁️"],["ear","öra","👂"],["nose","näsa","👃"],["mouth","mun","👄"],["foot","fot","🦶"],["leg","ben","🦵"],["tooth","tand","🦷"],["tongue","tunga","👅"],["brain","hjärna","🧠"],["heart","hjärta","❤️"],["head","huvud",null],["knee","knä",null],["neck","hals",null],["back","rygg",null],["face","ansikte",null],["hair","hår",null]];

const WORLDS = [
  { id:"en1_farger", icon:"🎨", name:"Färgerna", desc:"red, blue, green …", gen(){ return EN_vocab(EN_COLORS, "Vilken färg är det här på engelska?"); }},
  { id:"en1_siffror", icon:"🔢", name:"Siffrorna", desc:"one, two, three … ten", gen(){ return EN_vocab(EN_NUMBERS, "Vilket tal är det här på engelska?"); }},
  { id:"en1_djur", icon:"🐶", name:"Djuren", desc:"cat, dog, cow …", gen(){ return EN_vocab(EN_ANIMALS, "Vilket djur är det här på engelska?"); }},
  { id:"en1_halsa", icon:"👋", name:"Hej och tack", desc:"hello, goodbye, thank you", gen(){ return EN_vocab(EN_GREET, ""); }},
  { id:"en1_frukt", icon:"🍎", name:"Frukterna", desc:"apple, banana, pear …", gen(){ return EN_vocab(EN_FRUIT, "Vilken frukt är det här på engelska?"); }},
  { id:"en1_kropp", icon:"👃", name:"Kroppen", desc:"eye, ear, nose …", gen(){ return EN_vocab(EN_BODY, "Vad heter det här på engelska?"); }},
];
