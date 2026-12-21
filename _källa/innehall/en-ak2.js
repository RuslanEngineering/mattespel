/* ---------- Engelska åk 2 ---------- */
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

const EN_FAMILY=[["mother","mamma",null],["father","pappa",null],["sister","syster",null],["brother","bror",null],["grandma","mormor/farmor","👵"],["grandpa","morfar/farfar","👴"],["baby","bebis","👶"],["family","familj","👪"],["son","son",null],["daughter","dotter",null],["parents","föräldrar",null],["cousin","kusin",null],["twins","tvillingar",null],["child","barn","🧒"]];
const EN_FOOD=[["bread","bröd","🍞"],["milk","mjölk","🥛"],["cheese","ost","🧀"],["egg","ägg","🥚"],["fish","fisk","🐟"],["meat","kött","🥩"],["rice","ris","🍚"],["carrot","morot","🥕"],["potato","potatis","🥔"],["soup","soppa","🍲"],["cake","tårta","🎂"],["ice cream","glass","🍦"],["water","vatten","💧"],["butter","smör","🧈"],["chicken","kyckling","🍗"],["pancake","pannkaka","🥞"],["sausage","korv","🌭"],["salad","sallad","🥗"],["tomato","tomat","🍅"],["cookie","kaka","🍪"]];
const EN_CLOTHES=[["shirt","skjorta","👔"],["trousers","byxor","👖"],["dress","klänning","👗"],["skirt","kjol",null],["shoes","skor","👟"],["socks","strumpor","🧦"],["cap","keps","🧢"],["gloves","handskar","🧤"],["scarf","halsduk","🧣"],["jacket","jacka","🧥"],["boots","stövlar","👢"],["sweater","tröja",null],["glasses","glasögon","👓"],["swimsuit","baddräkt","🩱"],["hat","hatt","🎩"]];
const EN_DAYS=[["Monday","måndag",null],["Tuesday","tisdag",null],["Wednesday","onsdag",null],["Thursday","torsdag",null],["Friday","fredag",null],["Saturday","lördag",null],["Sunday","söndag",null]];
const EN_SCHOOL=[["pen","bläckpenna","🖊️"],["pencil","blyertspenna","✏️"],["book","bok","📕"],["ruler","linjal","📏"],["scissors","sax","✂️"],["eraser","sudd",null],["backpack","ryggsäck","🎒"],["chair","stol","🪑"],["desk","skolbänk",null],["teacher","lärare","🧑‍🏫"],["computer","dator","💻"],["glue","lim",null],["paper","papper","📄"],["crayon","krita","🖍️"],["school","skola","🏫"],["clock","klocka","🕐"],["classroom","klassrum",null]];
const EN_OPP=[["big","small"],["hot","cold"],["fast","slow"],["happy","sad"],["tall","short"],["up","down"],["day","night"],["open","closed"],["wet","dry"],["full","empty"],["hard","soft"],["clean","dirty"],["good","bad"],["in","out"],["loud","quiet"],["first","last"],["old","new"],["black","white"],["yes","no"],["heavy","light"]];

const WORLDS = [
  { id:"en2_familj", icon:"👪", name:"Familjen", desc:"mother, father, sister …", gen(){ return EN_vocab(EN_FAMILY, "Vem är det här på engelska?"); }},
  { id:"en2_mat", icon:"🍞", name:"Maten", desc:"bread, milk, cheese …", gen(){ return EN_vocab(EN_FOOD, "Vad heter maten på engelska?"); }},
  { id:"en2_klader", icon:"👕", name:"Kläderna", desc:"shirt, shoes, socks …", gen(){ return EN_vocab(EN_CLOTHES, "Vad heter plagget på engelska?"); }},
  { id:"en2_dagar", icon:"📅", name:"Veckodagarna", desc:"Monday, Tuesday …", gen(){
      if(Math.random()<.6) return EN_vocab(EN_DAYS, "");
      const i=rnd(0,6), a=EN_DAYS[i][0], n=EN_DAYS[(i+1)%7][0];
      const ch=EN_three(n, EN_DAYS.map(d=>d[0]).filter(d=>d!==a));
      return {text:`${a} → ?`, small:true, say:`Vilken dag kommer efter «${a}»? ${EN_enList(ch)}`, answer:n, choices:ch, hint:`Efter ${a} kommer ${n}.`};
  }},
  { id:"en2_skola", icon:"✏️", name:"Skolsakerna", desc:"pen, book, ruler …", gen(){ return EN_vocab(EN_SCHOOL, "Vad heter det här på engelska?"); }},
  { id:"en2_motsats", icon:"↔️", name:"Motsatserna", desc:"big – small, hot – cold", gen(){
      const p=pick(EN_OPP), d=rnd(0,1), w=p[d], o=p[1-d];
      const pool=[]; EN_OPP.forEach(q=>{ if(q!==p) pool.push(q[0],q[1]); });
      const ch=EN_three(o, pool);
      return {text:`${w} ↔ ?`, small:true, say:`Vad är motsatsen till «${w}»? ${EN_enList(ch)}`, answer:o, choices:ch, hint:`Motsatsen till ${w} är ${o}.`};
  }},
];
