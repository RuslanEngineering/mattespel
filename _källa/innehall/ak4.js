/* ---------- Uppgifter åk 4 ----------
   Varje generator returnerar {q, text?, answer (tal) ELLER choices+correct, explain} */
const tus = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const alt = (correct, wrongs) => ({ choices: shuffle([...new Set([correct, ...wrongs])].slice(0, 4)), correct });

const GEN = {
  mult(){
    const t=rnd(0,3);
    if(t===0){ const a=rnd(2,10), b=rnd(2,10); return {q:`${a} · ${b}`, answer:a*b, explain:`${a}·${b} = ${a*b}`}; }
    if(t===1){ const a=rnd(2,99), m=pick([10,100]); return {q:`${a} · ${m}`, answer:a*m, explain:`Gånger ${m}: lägg till ${m===10?"en nolla":"två nollor"} → ${tus(a*m)}`}; }
    if(t===2){ const a=rnd(2,9)*10, b=rnd(2,9); return {q:`${a} · ${b}`, answer:a*b, explain:`${a/10}·${b} = ${a/10*b}, och gånger 10 blir ${a*b}`}; }
    const a=rnd(11,29), b=rnd(2,6);
    return {q:`${a} · ${b}`, answer:a*b, explain:`Dela upp: ${a-a%10}·${b} + ${a%10}·${b} = ${(a-a%10)*b} + ${(a%10)*b} = ${a*b}`};
  },
  div(){
    const t=rnd(0,2);
    if(t===0){ const b=rnd(2,10), q=rnd(2,10); return {q:`${b*q} / ${b}`, answer:q, explain:`${q}·${b} = ${b*q}`}; }
    if(t===1){ const b=pick([10,100]), q=rnd(2,60); return {q:`${tus(b*q)} / ${b}`, answer:q, explain:`Delat med ${b}: ta bort ${b===10?"en nolla":"två nollor"} → ${q}`}; }
    const b=rnd(3,9), q=rnd(2,9), rest=rnd(1,b-1), a=b*q+rest;
    return {q:`${a} / ${b}`, ...alt(`${q} rest ${rest}`, [`${q+1} rest ${rest}`, `${q} rest ${rest===1?2:rest-1}`, `${q-1} rest ${rest}`]),
      explain:`${q}·${b} = ${b*q}, och ${a} − ${b*q} = ${rest} blir över.`};
  },
  tal(){
    const t=rnd(0,3);
    if(t===0){ const n=rnd(1000,9999), p=pick([["tusentals",1000],["hundratals",100],["tiotals",10],["ental",1]]);
      const d=Math.floor(n/p[1])%10;
      return {q:`Vilken är ${p[0]}siffran i ${tus(n)}?`, text:true, answer:d, explain:`Tusental – hundratal – tiotal – ental: i ${tus(n)} är ${p[0]}siffran ${d}.`}; }
    if(t===1){ const n=rnd(1001,9999), to=pick([10,100,1000]), r=Math.round(n/to)*to;
      return {q:`Avrunda ${tus(n)} till närmaste ${to===10?"tiotal":to===100?"hundratal":"tusental"}.`, text:true, answer:r, explain:`Titta på siffran till höger om avrundningssiffran: 5 eller mer avrundas uppåt. Svaret är ${tus(r)}.`}; }
    if(t===2){ const a=rnd(1000,6000), b=rnd(100,3000), plus=Math.random()<.5;
      return plus ? {q:`${tus(a)} + ${tus(b)}`, answer:a+b, explain:`Ställ upp och addera ental, tiotal, hundratal och tusental: ${tus(a+b)}`}
                  : {q:`${tus(a+b)} − ${tus(b)}`, answer:a, explain:`Ställ upp och subtrahera: ${tus(a)}`}; }
    const base=rnd(1,9)*1000+rnd(0,9)*100, nums=[...new Set([base+rnd(10,99), base+rnd(1,9)*10, base+rnd(100,899), base-rnd(1,9)*100])].slice(0,4);
    const max=Math.max(...nums);
    return {q:`Vilket tal är störst?`, ...alt(tus(max), nums.map(tus)), explain:`Jämför tusentalen först, sedan hundratalen, sedan tiotalen. ${tus(max)} är störst.`};
  },
  frac(){
    const t=rnd(0,3);
    if(t===0){ const d=pick([2,3,4,5,10]), n=rnd(1,d-1), tot=d*rnd(2,9);
      return {q:`${frac(n,d)} av ${tot}`, answer:tot/d*n, explain:`${tot} / ${d} = ${tot/d}, och ${tot/d}·${n} = ${tot/d*n}`}; }
    if(t===1){ const d=rnd(2,10); return {q:`Hur många ${frac(1,d)} är en hel?`, text:true, answer:d, explain:`${d} st ${d}-delar blir en hel: ${frac(d,d)} = 1`}; }
    if(t===2){ const d=rnd(4,12); let a=rnd(1,d-1), b=rnd(1,d-1); while(b===a) b=rnd(1,d-1);
      const big=Math.max(a,b);
      return {q:`Vilket bråk är störst?`, ...alt(frac(big,d), [frac(a,d), frac(b,d)]), explain:`Samma nämnare – det största täljaren vinner: ${big}/${d}.`}; }
    let ds=[2,3,4,5,6,8,10].sort(()=>Math.random()-.5).slice(0,3); const small=Math.max(...ds), bigd=Math.min(...ds);
    return {q:`Vilket bråk är störst?`, ...alt(frac(1,bigd), ds.map(d=>frac(1,d))), explain:`Ju fler delar en hel delas i, desto mindre blir varje del. ${frac(1,bigd)} är störst och ${frac(1,small)} minst.`};
  },
  mat(){
    const pairs=[["m","cm",100],["km","m",1000],["kg","g",1000],["l","dl",10],["dm","cm",10],["cm","mm",10],["h","min",60],["min","s",60]];
    const p=pick(pairs), a=rnd(2,9);
    if(Math.random()<.5) return {q:`${a} ${p[0]} = ? ${p[1]}`, answer:a*p[2], explain:`1 ${p[0]} = ${p[2]} ${p[1]}, så ${a} ${p[0]} = ${a*p[2]} ${p[1]}`};
    if(p[0]==="m" && Math.random()<.5){ const c=rnd(5,95); return {q:`${a} m ${c} cm = ? cm`, answer:a*100+c, explain:`${a} m = ${a*100} cm. ${a*100} + ${c} = ${a*100+c} cm`}; }
    return {q:`${tus(a*p[2])} ${p[1]} = ? ${p[0]}`, answer:a, explain:`${p[2]} ${p[1]} = 1 ${p[0]}, så ${tus(a*p[2])} ${p[1]} = ${a} ${p[0]}`};
  },
  geo(){
    const t=rnd(0,3), l=rnd(3,12), b=rnd(2,l);
    if(t===0) return {q:`En rektangel är ${l} cm lång och ${b} cm bred. Vad är omkretsen (cm)?`, text:true, answer:2*l+2*b, explain:`Omkrets = alla sidor: ${l} + ${b} + ${l} + ${b} = ${2*l+2*b} cm`};
    if(t===1) return {q:`En rektangel är ${l} cm lång och ${b} cm bred. Vad är arean (cm²)?`, text:true, answer:l*b, explain:`Area = längd · bredd = ${l}·${b} = ${l*b} cm²`};
    if(t===2){ const s=rnd(2,10); return {q:`En kvadrat har sidan ${s} cm. Vad är arean (cm²)?`, text:true, answer:s*s, explain:`${s}·${s} = ${s*s} cm²`}; }
    const v=pick([["en rät vinkel",90],["en rak vinkel",180],["ett helt varv",360]]);
    return {q:`Hur många grader är ${v[0]}?`, text:true, answer:v[1], explain:`${v[0][0].toUpperCase()+v[0].slice(1)} är ${v[1]}°.`};
  }
};
const ALL = Object.keys(GEN);
const TOPICS = {mult:"Multiplikation", div:"Division", tal:"Tal upp till 10 000", frac:"Bråk", mat:"Enheter", geo:"Geometri"};

const MISSIONS = [
  {id:"mult4", name:"Uppskjutningsrampen", desc:"Multiplikation", color:"radial-gradient(circle at 30% 30%,#ffd9a0,#e06b2c)", gens:["mult"]},
  {id:"div4",  name:"Rymdstationen", desc:"Division", color:"radial-gradient(circle at 30% 30%,#e6f0ff,#7d8fb3)", gens:["div"]},
  {id:"tal4",  name:"Satelliten", desc:"Tal upp till 10 000", color:"radial-gradient(circle at 30% 30%,#c6fff0,#20a58a)", gens:["tal"]},
  {id:"frac4", name:"Månbanan", desc:"Bråk", color:"radial-gradient(circle at 30% 30%,#fff7d6,#c9b26b)", gens:["frac"]},
  {id:"mat4",  name:"Kratern", desc:"Enheter och mätning", color:"radial-gradient(circle at 30% 30%,#d8d8d8,#6b6b6b)", gens:["mat"]},
  {id:"geo4",  name:"Månbasen", desc:"Omkrets, area och vinklar", color:"radial-gradient(circle at 30% 30%,#ffffff,#b8c4d6)", gens:["geo"]},
  {id:"storm", name:"Meteorregnet", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ffb347 45%,#7a2bd1)", gens:ALL, storm:true},
];
const WIN = m => `Framme vid ${m.name}!`;
