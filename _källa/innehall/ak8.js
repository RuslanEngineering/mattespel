/* ---------- Uppgifter åk 8 ---------- */
const alt = (correct, wrongs) => ({ choices: shuffle([...new Set([correct, ...wrongs])].slice(0, 4)), correct });
const par = n => n < 0 ? `(${fmt(n)})` : fmt(n);
const X = `<i>x</i>`;
const nz = (a,b) => { let v=rnd(a,b); while(v===0) v=rnd(a,b); return v; };
const fr = (n,d) => { if(d<0){n=-n;d=-d;} const g=gcd(Math.abs(n),d)||1; n/=g; d/=g; return d===1 ? fmt(n) : (n<0?"−":"")+frac(Math.abs(n),d); };
// Linjärt uttryck ax + b som text
const lin = (a,b,v="x") => { const vv=`<i>${v}</i>`; const A = a===1?vv : a===-1?`−${vv}` : a===0?"" : `${fmt(a)}${vv}`;
  if(a===0) return fmt(b); return b===0 ? A : `${A} ${b<0?"−":"+"} ${Math.abs(b)}`; };

const GEN = {
  alg(){
    const t=rnd(0,2);
    if(t===0){ const a=nz(-5,6), b=nz(-9,9), x=nz(-5,6); return {q:`Beräkna ${lin(a,b)} när ${X} = ${fmt(x)}`, text:true, answer:a*x+b, explain:`Byt ${X} mot ${par(x)}: ${fmt(a)}·${par(x)} ${b<0?"−":"+"} ${Math.abs(b)} = ${fmt(a*x+b)}`}; }
    if(t===1){ const a=rnd(2,7), b=rnd(1,9), c=rnd(1,6), d=rnd(1,9), minus=Math.random()<.5;
      const A=minus?a-c:a+c, B=minus?b-d:b+d;
      return {q:`Förenkla ${a}${X} + ${b} ${minus?"−":"+"} ${c}${X} ${minus?"−":"+"} ${d}`, text:true, ...alt(lin(A,B), [lin(A,minus?b+d:B), lin(minus?a+c:A,B), lin(A+B,0), lin(A,-B)]), explain:`Samla ${X}-termer: ${a}${X} ${minus?"−":"+"} ${c}${X} = ${lin(A,0)}. Samla tal: ${b} ${minus?"−":"+"} ${d} = ${fmt(B)}`}; }
    const a=rnd(2,6), b=nz(-8,8);
    return {q:`Multiplicera in: ${a}(${lin(1,b)})`, text:true, ...alt(lin(a,a*b), [lin(a,b), lin(1,a*b), lin(a,-a*b)]), explain:`${a}·${X} ${b<0?"−":"+"} ${a}·${Math.abs(b)} = ${lin(a,a*b)}`};
  },
  ekv(){
    const t=rnd(0,2), x=nz(-8,10);
    if(t===0){ const a=rnd(3,9), c=nz(-4,a-1); if(c===a) return GEN.ekv(); const b=rnd(-12,12), d=(a-c)*x+b;
      return {q:`${lin(a,b)} = ${lin(c,d)}`, answer:x, explain:`Flytta ${X}-termerna till vänster och talen till höger: ${lin(a-c,0)} = ${fmt(d-b)}, så ${X} = ${fmt(x)}`}; }
    if(t===1){ const a=rnd(2,5), b=nz(-6,6), c=rnd(1,a-1);
      return {q:`${a}(${lin(1,b)}) = ${c===1?"":c}${X} + ${fmt(a*b+(a-c)*x)}`.replace("+ −","− "), answer:x, explain:`Multiplicera in: ${lin(a,a*b)} = ${lin(c,a*b+(a-c)*x)}. ${lin(a-c,0)} = ${fmt((a-c)*x)}, så ${X} = ${fmt(x)}`}; }
    const a=rnd(2,9), k=rnd(2,9), c=pick([2,3,4]), b=k*c;
    return {q:`${X} / ${a} = ${b} / ${c}`, answer:a*k, explain:`${b}/${c} = ${k}. Multiplicera båda sidor med ${a}: ${X} = ${k}·${a} = ${a*k}`};
  },
  funk(){
    const t=rnd(0,3), k=nz(-4,5), m=rnd(-8,8);
    if(t===0){ const x=rnd(-4,6); return {q:`<i>y</i> = ${lin(k,m)}. Vad är <i>y</i> när ${X} = ${fmt(x)}?`, text:true, answer:k*x+m, explain:`<i>y</i> = ${fmt(k)}·${par(x)} ${m<0?"−":"+"} ${Math.abs(m)} = ${fmt(k*x+m)}`}; }
    if(t===1){ const x1=rnd(-4,2), x2=x1+rnd(1,4); return {q:`En rät linje går genom (${fmt(x1)}, ${fmt(k*x1+m)}) och (${fmt(x2)}, ${fmt(k*x2+m)}). Vad är lutningen <i>k</i>?`, text:true, answer:k, explain:`<i>k</i> = Δ<i>y</i>/Δ${X} = (${fmt(k*x2+m)} − ${par(k*x1+m)}) / (${fmt(x2)} − ${par(x1)}) = ${fmt(k*(x2-x1))}/${x2-x1} = ${fmt(k)}`}; }
    if(t===2) return {q:`Var skär linjen <i>y</i> = ${lin(k,m)} <i>y</i>-axeln? Ange <i>y</i>-värdet.`, text:true, answer:m, explain:`Linjen skär <i>y</i>-axeln där ${X} = 0, alltså i <i>m</i> = ${fmt(m)}`};
    return {q:`Vilken linje har lutningen ${fmt(k)} och skär <i>y</i>-axeln i ${fmt(m)}?`, text:true, ...alt(`<i>y</i> = ${lin(k,m)}`, [`<i>y</i> = ${lin(m||1,k)}`, `<i>y</i> = ${lin(-k,m)}`, `<i>y</i> = ${lin(k,-m||k+1)}`]), explain:`<i>y</i> = <i>k</i>${X} + <i>m</i> med <i>k</i> = ${fmt(k)} och <i>m</i> = ${fmt(m)}`};
  },
  pot(){
    const t=rnd(0,3);
    if(t===0){ const n=rnd(3,8), lead=rnd(11,99)/10, val=Math.round(lead*10)*10**(n-1);
      return {q:`${String(val).replace(/\B(?=(\d{3})+(?!\d))/g," ")} = ${fmt(lead)} · 10<sup>?</sup>`, answer:n, explain:`Flytta kommat ${n} steg: ${fmt(lead)} · 10<sup>${n}</sup>`}; }
    if(t===1){ const n=rnd(1,5); return {q:`0,${"0".repeat(n-1)}1 = 10<sup>?</sup>`, answer:-n, explain:`En ${["tiondel","hundradel","tusendel","tiotusendel","hundratusendel"][n-1]} = 10<sup>${fmt(-n)}</sup>`}; }
    if(t===2){ const a=rnd(2,9), m=rnd(2,7), n=rnd(2,7); return {q:`${a}<sup>${m}</sup> · ${a}<sup>${n}</sup> = ${a}<sup>?</sup>`, answer:m+n, explain:`Samma bas – addera exponenterna: ${m} + ${n} = ${m+n}`}; }
    const a=rnd(2,9), m=rnd(5,12), n=rnd(2,m-1);
    return Math.random()<.5 ? {q:`${a}<sup>${m}</sup> / ${a}<sup>${n}</sup> = ${a}<sup>?</sup>`, answer:m-n, explain:`Samma bas – subtrahera exponenterna: ${m} − ${n} = ${m-n}`}
      : {q:`(${a}<sup>${n}</sup>)<sup>3</sup> = ${a}<sup>?</sup>`, answer:3*n, explain:`Potens av potens – multiplicera exponenterna: ${n}·3 = ${3*n}`};
  },
  geo(){
    const t=rnd(0,2), [p,q,r]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[12,16,20]]);
    if(t===0) return {q:`En rätvinklig triangel har kateterna ${p} cm och ${q} cm. Hur lång är hypotenusan (cm)?`, text:true, answer:r, explain:`Pythagoras: ${p}² + ${q}² = ${p*p} + ${q*q} = ${r*r}. √${r*r} = ${r} cm`};
    if(t===1) return {q:`En rätvinklig triangel har hypotenusan ${r} cm och en katet ${p} cm. Hur lång är den andra kateten (cm)?`, text:true, answer:q, explain:`${r}² − ${p}² = ${r*r} − ${p*p} = ${q*q}. √${q*q} = ${q} cm`};
    const l=rnd(2,12), b=rnd(2,10), h=rnd(2,10);
    return {q:`Ett rätblock är ${l} cm långt, ${b} cm brett och ${h} cm högt. Vad är volymen (cm³)?`, text:true, answer:l*b*h, explain:`V = l · b · h = ${l}·${b}·${h} = ${l*b*h} cm³`};
  },
  sann(){
    const t=rnd(0,2);
    if(t===0){ const ev=pick([["ett udda tal",3],["en sexa",1],["mer än 4",2],["minst 3",4],["ett primtal",3]]);
      return {q:`Du kastar en vanlig tärning. Vad är sannolikheten att få ${ev[0]}?`, text:true, ...alt(fr(ev[1],6), [fr(ev[1],5), fr(6-ev[1]||1,6), fr(ev[1]+1,6), fr(1,ev[1]+1)]), explain:`${ev[1]} gynnsamma av 6 möjliga: ${ev[1]}/6${gcd(ev[1],6)>1?` = ${ev[1]/gcd(ev[1],6)}/${6/gcd(ev[1],6)}`:""}`}; }
    if(t===1){ const tot=pick([4,5,10,20,25]), r=rnd(1,tot-1);
      return {q:`I en påse finns ${r} röda och ${tot-r} blå kulor. Hur stor är sannolikheten i procent att dra en röd?`, text:true, answer:r*100/tot, explain:`${r}/${tot} = ${fmt(r/tot)} = ${fmt(r*100/tot)} %`}; }
    const p=rnd(1,19)*5;
    return {q:`Sannolikheten att det regnar i morgon är ${p} %. Hur stor är sannolikheten att det inte regnar (%)?`, text:true, answer:100-p, explain:`Komplementhändelse: 100 − ${p} = ${100-p} %`};
  }
};
const ALL = Object.keys(GEN);
const TOPICS = {alg:"Algebra", ekv:"Ekvationer", funk:"Linjära funktioner", pot:"Potenser", geo:"Pythagoras och volym", sann:"Sannolikhet"};

const MISSIONS = [
  {id:"alg8",  name:"Gravitationsbrunnen", desc:"Algebra och uttryck", color:"radial-gradient(circle at 50% 50%,#000 30%,#ff9d3d 42%,#5a1a00 70%)", gens:["alg"]},
  {id:"ekv8",  name:"Ackretionsskivan", desc:"Ekvationer", color:"radial-gradient(ellipse at 50% 50%,#000 25%,#ffd27a 38%,#a83c00 60%,#1a0a00 75%)", gens:["ekv"]},
  {id:"funk8", name:"Ljusbågen", desc:"Linjära funktioner", color:"radial-gradient(circle at 30% 30%,#e6f7ff,#3aa0ff)", gens:["funk"]},
  {id:"pot8",  name:"Pulsaren", desc:"Potenser och tiopotenser", color:"radial-gradient(circle at 50% 50%,#fff 10%,#7df0ff 30%,#1b2a6b 70%)", gens:["pot"]},
  {id:"geo8",  name:"Maskhålet", desc:"Pythagoras och volym", color:"radial-gradient(circle at 50% 50%,#1a0033 20%,#b05cff 50%,#ff6ad5 75%)", gens:["geo"]},
  {id:"sann8", name:"Händelsehorisonten", desc:"Sannolikhet", color:"radial-gradient(circle at 50% 50%,#000 35%,#ff5fa2 50%,#2a0a3a 75%)", gens:["sann"]},
  {id:"storm", name:"Kvasarstormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ffe066 35%,#ff3d7f 60%,#2b0057)", gens:ALL, storm:true},
];
const WIN = m => `Klarade ${m.name}!`;
