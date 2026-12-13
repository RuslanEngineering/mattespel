/* ---------- Uppgifter åk 9 ---------- */
const alt = (correct, wrongs) => ({ choices: shuffle([...new Set([correct, ...wrongs])].slice(0, 4)), correct });
const par = n => n < 0 ? `(${fmt(n)})` : fmt(n);
const X = `<i>x</i>`;
const nz = (a,b) => { let v=rnd(a,b); while(v===0) v=rnd(a,b); return v; };
const fr = (n,d) => { if(d<0){n=-n;d=-d;} const g=gcd(Math.abs(n),d)||1; n/=g; d/=g; return d===1 ? fmt(n) : (n<0?"−":"")+frac(Math.abs(n),d); };
const sgn = (b, body) => `${b<0?"−":"+"} ${body}`;
// Andragradsuttryck x² + bx + c som text
const quad = (b,c) => { let s=`${X}<sup>2</sup>`; if(b) s+=` ${sgn(b, (Math.abs(b)===1?"":Math.abs(b))+X)}`; if(c) s+=` ${sgn(c, Math.abs(c))}`; return s; };
const fak = (a,b) => `(${X} ${sgn(a,Math.abs(a))})(${X} ${sgn(b,Math.abs(b))})`;

const GEN = {
  alg(){
    const t=rnd(0,3), a=rnd(1,9);
    if(t===0) return {q:`Utveckla (${X} + ${a})<sup>2</sup>`, text:true, ...alt(quad(2*a,a*a), [quad(0,a*a), quad(a,a*a), quad(2*a,2*a)]), explain:`Första kvadreringsregeln: (${X} + ${a})² = ${X}² + 2·${a}${X} + ${a}² = ${quad(2*a,a*a)}`};
    if(t===1) return {q:`Utveckla (${X} − ${a})<sup>2</sup>`, text:true, ...alt(quad(-2*a,a*a), [quad(0,-a*a), quad(-2*a,-a*a), quad(0,a*a)]), explain:`Andra kvadreringsregeln: (${X} − ${a})² = ${X}² − 2·${a}${X} + ${a}² = ${quad(-2*a,a*a)}`};
    if(t===2) return {q:`Utveckla (${X} + ${a})(${X} − ${a})`, text:true, ...alt(quad(0,-a*a), [quad(0,a*a), quad(-2*a,-a*a), quad(2*a,a*a)]), explain:`Konjugatregeln: (${X} + ${a})(${X} − ${a}) = ${X}² − ${a}² = ${quad(0,-a*a)}`};
    const p=nz(-6,6); let q=nz(-6,6); if(p+q===0) q=q+1||2;
    return {q:`Faktorisera ${quad(p+q,p*q)}`, text:true, ...alt(fak(p,q), [fak(-p,-q), fak(p+q,p*q===0?1:1), fak(p,-q)]), explain:`Sök två tal med produkten ${fmt(p*q)} och summan ${fmt(p+q)}: ${fmt(p)} och ${fmt(q)}`};
  },
  ekv(){
    const t=rnd(0,2);
    if(t===0){ const r=rnd(2,12); return {q:`${X}<sup>2</sup> = ${r*r}. Ange den positiva lösningen.`, text:true, answer:r, explain:`${X} = ±√${r*r} = ±${r}. Positiva lösningen: ${r}`}; }
    if(t===1){ const x=nz(-6,6), y=nz(-6,6), a=rnd(1,3), b=rnd(1,3);
      return {q:`Lös ekvationssystemet och ange ${X}:<br>${X} + <i>y</i> = ${fmt(x+y)}<br>${a+1}${X} − <i>y</i> = ${fmt((a+1)*x-y)}`, text:true, answer:x, explain:`Addera ekvationerna: ${a+2}${X} = ${fmt((a+2)*x)}, så ${X} = ${fmt(x)}`}; }
    const p=nz(-7,7); let q=nz(-7,7); if(p===q) q=p===7?-7:p+1;
    const two=(a,b)=>`${fmt(Math.min(a,b))} och ${fmt(Math.max(a,b))}`;
    const ok=two(-p,-q);
    return {q:`Lös ${fak(p,q)} = 0. Vilka är lösningarna?`, text:true, ...alt(ok, [two(p,q), two(-p,q), fmt(p*q)]), explain:`Nollproduktmetoden: en faktor måste vara 0. ${X} ${sgn(p,Math.abs(p))} = 0 ger ${X} = ${fmt(-p)}, och ${X} ${sgn(q,Math.abs(q))} = 0 ger ${X} = ${fmt(-q)}`};
  },
  funk(){
    const t=rnd(0,2);
    if(t===0){ const k=nz(-5,5), x0=nz(-6,6), m=-k*x0;
      return {q:`Var har <i>y</i> = ${fmt(k)===  "1"?"":fmt(k)===  "−1"?"−":fmt(k)}${X} ${sgn(m,Math.abs(m))} sitt nollställe? Ange ${X}.`, text:true, answer:x0, explain:`Sätt <i>y</i> = 0: ${fmt(k)}${X} = ${fmt(-m)}, så ${X} = ${fmt(x0)}`}; }
    if(t===1){ const a=nz(-3,3), c=rnd(-5,5), x=rnd(-3,3);
      return {q:`<i>f</i>(${X}) = ${a===1?"":a===-1?"−":fmt(a)}${X}<sup>2</sup> ${sgn(c,Math.abs(c))}. Beräkna <i>f</i>(${fmt(x)}).`, text:true, answer:a*x*x+c, explain:`<i>f</i>(${fmt(x)}) = ${fmt(a)}·${par(x)}² ${sgn(c,Math.abs(c))} = ${fmt(a)}·${x*x} ${sgn(c,Math.abs(c))} = ${fmt(a*x*x+c)}`}; }
    const c=rnd(10,80)*10, k=rnd(2,15)*5, n=rnd(2,12);
    return {q:`Ett gym kostar ${c} kr i startavgift och ${k} kr per besök. Hur mycket kostar ${n} besök totalt (kr)?`, text:true, answer:c+k*n, explain:`<i>y</i> = ${k}${X} + ${c}. Med ${X} = ${n}: ${k}·${n} + ${c} = ${c+k*n} kr`};
  },
  ekon(){
    const t=rnd(0,2);
    if(t===0){ const p=pick([2,3,4,5,10]), n=rnd(2,3), K=rnd(1,20)*1000, v=Math.round(K*(1+p/100)**n);
      const near=[Math.round(K*(1+p*n/100)), Math.round(K*(1+p/100)**(n+1)), Math.round(K*p*n/100)];
      const tus=s=>String(s).replace(/\B(?=(\d{3})+(?!\d))/g," ");
      return {q:`Du sätter in ${tus(K)} kr på ett konto med ${p} % ränta per år. Hur mycket finns efter ${n} år (avrundat till kronor)?`, text:true, ...alt(`${tus(v)} kr`, near.map(x=>`${tus(x)} kr`)), explain:`Ränta på ränta: ${tus(K)} · ${fmt(1+p/100)}<sup>${n}</sup> ≈ ${tus(v)} kr`}; }
    if(t===1){ const p=pick([10,20,25,50]), up=Math.random()<.5, f=(100+(up?p:-p))/100, v=Math.round(f*f*10000)/10000;
      return {q:`Ett pris ${up?"höjs":"sänks"} med ${p} % två år i rad. Vilken förändringsfaktor ger det totalt?`, text:true, answer:v, explain:`${fmt(f)}² = ${String(v).replace(".",",")}`}; }
    const now=rnd(4,40)*25, p=pick([20,25]); const old=now*100/(100-p);
    if(!Number.isInteger(old)) return GEN.ekon();
    return {q:`Efter en rabatt på ${p} % kostar en vara ${now} kr. Vad kostade den före rabatten (kr)?`, text:true, answer:old, explain:`${now} är ${100-p} % av ursprungspriset: ${now} / ${fmt((100-p)/100)} = ${old} kr`};
  },
  geo(){
    const t=rnd(0,3);
    if(t===0){ const r=rnd(1,6), h=rnd(2,12), v=Math.round(3.14*r*r*h);
      return {q:`En cylinder har radien ${r} cm och höjden ${h} cm. Vad är volymen avrundad till hela cm³? Använd π ≈ 3,14.`, text:true, answer:v, explain:`V = π·r²·h = 3,14·${r*r}·${h} ≈ ${v} cm³`}; }
    if(t===1){ const r=rnd(1,6)*1, h=rnd(1,4)*3, v=Math.round(3.14*r*r*h/3);
      return {q:`En kon har radien ${r} cm och höjden ${h} cm. Vad är volymen avrundad till hela cm³? Använd π ≈ 3,14.`, text:true, answer:v, explain:`V = π·r²·h/3 = 3,14·${r*r}·${h}/3 ≈ ${v} cm³`}; }
    if(t===2){ const k=rnd(2,5), s=rnd(2,9);
      return {q:`Två trianglar är likformiga. Den lilla har en sida som är ${s} cm, och den stora är ${k} gånger så stor. Hur lång är motsvarande sida i den stora (cm)?`, text:true, answer:s*k, explain:`Längdskala ${k}: ${s}·${k} = ${s*k} cm`}; }
    const k=rnd(2,4);
    return {q:`Två likformiga figurer har längdskalan 1:${k}. Hur många gånger större är den stora figurens area?`, text:true, answer:k*k, explain:`Areaskalan är längdskalan i kvadrat: ${k}² = ${k*k}`};
  },
  sann(){
    const t=rnd(0,3);
    if(t===0){ const n=rnd(2,4); return {q:`Du singlar slant ${n} gånger. Vad är sannolikheten att få krona varje gång?`, text:true, ...alt(fr(1,2**n), [fr(1,2*n), fr(n,2**n), fr(1,n+1)]), explain:`Multiplicera: (1/2)<sup>${n}</sup> = 1/${2**n}`}; }
    if(t===1){ const ev=pick([["två sexor",1,36,"1/6 · 1/6"],["summan 12",1,36,"bara 6+6"],["summan 7",6,36,"6 av 36 kombinationer"],["två lika",6,36,"6 av 36 kombinationer"]]);
      return {q:`Du kastar två tärningar. Vad är sannolikheten att få ${ev[0]}?`, text:true, ...alt(fr(ev[1],ev[2]), [fr(1,12), fr(1,6)===fr(ev[1],ev[2])?fr(2,36):fr(1,6), fr(2,6), fr(7,36)]), explain:`${ev[3]} → ${fr(ev[1],ev[2])}`}; }
    if(t===2){ const r=rnd(2,5), b=rnd(2,5), T=r+b;
      return {q:`En påse har ${r} röda och ${b} blå kulor. Du drar två kulor utan återläggning. Vad är sannolikheten att båda är röda?`, text:true, ...alt(fr(r*(r-1),T*(T-1)), [fr(r*r,T*T), fr(r,T), fr(r-1,T-1)]), explain:`${r}/${T} · ${r-1}/${T-1} = ${r*(r-1)}/${T*(T-1)}`}; }
    const p=rnd(1,9)/10;
    return {q:`Sannolikheten att en buss är försenad är ${fmt(p)}. Vad är sannolikheten att två bussar i rad båda är försenade?`, text:true, answer:r2(p*p), explain:`Oberoende händelser: ${fmt(p)} · ${fmt(p)} = ${fmt(p*p)}`};
  }
};
const ALL = Object.keys(GEN);
const TOPICS = {alg:"Algebra", ekv:"Ekvationer", funk:"Funktioner", ekon:"Procent och ekonomi", geo:"Volym och likformighet", sann:"Sannolikhet"};

const MISSIONS = [
  {id:"alg9",  name:"Vintergatans kant", desc:"Kvadreringsregler och faktorisering", color:"radial-gradient(circle at 50% 50%,#fff8d6 5%,#c9a6ff 35%,#251a5a 75%)", gens:["alg"]},
  {id:"ekv9",  name:"Magellanska molnen", desc:"Ekvationssystem och andragrad", color:"radial-gradient(circle at 30% 30%,#e8f0ff,#6c7fd9)", gens:["ekv"]},
  {id:"funk9", name:"Andromedagalaxen", desc:"Funktioner", color:"radial-gradient(ellipse at 50% 50%,#fff 5%,#ffc8a3 25%,#8a4fd6 55%,#120a30 80%)", gens:["funk"]},
  {id:"ekon9", name:"Triangelgalaxen", desc:"Procent och ränta", color:"radial-gradient(circle at 30% 30%,#d6fff1,#19a37b)", gens:["ekon"]},
  {id:"geo9",  name:"Sombrerogalaxen", desc:"Volym och likformighet", color:"radial-gradient(ellipse at 50% 50%,#fff 8%,#ffd27a 25%,#2a1a0a 45%,#8a6a3a 60%,#0a0a1a 80%)", gens:["geo"]},
  {id:"sann9", name:"Universums ände", desc:"Sannolikhet", color:"radial-gradient(circle at 50% 50%,#000 20%,#38d9f5 45%,#ff5fa2 70%,#000 90%)", gens:["sann"]},
  {id:"storm", name:"Big Bang", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 50% 50%,#fff,#ffe066 25%,#ff5f3d 50%,#3a00a8 80%)", gens:ALL, storm:true},
];
const WIN = m => `Framme vid ${m.name}!`;
