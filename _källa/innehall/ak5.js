/* ---------- Uppgifter ----------
   Varje generator returnerar {q, text?, answer (tal) ELLER choices+correct, explain} */
const GEN = {
  mult(){
    if(Math.random()<.25){ const a=rnd(11,25), b=rnd(2,9);
      return {q:`${a} · ${b}`, answer:a*b, explain:`${a}·${b} = ${Math.floor(a/10)*10}·${b} + ${a%10}·${b} = ${Math.floor(a/10)*10*b} + ${(a%10)*b} = ${a*b}`}; }
    if(Math.random()<.15){ const a=rnd(2,9), b=pick([10,100]); return {q:`${a} · ${b}`, answer:a*b, explain:`Gånger ${b} – lägg till ${b===10?"en nolla":"två nollor"}: ${a*b}`}; }
    const a=rnd(2,10), b=rnd(2,10);
    return {q:`${a} · ${b}`, answer:a*b, explain:`${a}·${b} = ${a*b}`};
  },
  div(){
    if(Math.random()<.25){ const b=rnd(2,6), q=rnd(11,25); return {q:`${b*q} / ${b}`, answer:q, explain:`${b}·${q} = ${b*q}, alltså ${b*q}/${b} = ${q}`}; }
    if(Math.random()<.2){ const b=rnd(3,9), q=rnd(2,9), rest=rnd(1,b-1), a=b*q+rest;
      return {q:`${a} / ${b} = ? <span style="font-size:.6em">(hela delen)</span>`, choices:shuffle([`${q} rest ${rest}`,`${q+1} rest ${rest}`,`${q} rest ${rest===1?2:rest-1}`,`${q-1} rest ${rest}`].filter((v,i,s)=>s.indexOf(v)===i)), correct:`${q} rest ${rest}`, explain:`${b}·${q} = ${b*q}, och ${a}−${b*q} = ${rest} blir över.`}; }
    const b=rnd(2,10), q=rnd(2,10);
    return {q:`${b*q} / ${b}`, answer:q, explain:`${b}·${q} = ${b*q}`};
  },
  dec(){
    const t=rnd(0,4);
    if(t===0){ const a=rnd(1,59)/10, b=rnd(1,39)/10; return {q:`${fmt(a)} + ${fmt(b)}`, answer:r2(a+b), explain:`Räkna tiondelar: ${Math.round(a*10)} + ${Math.round(b*10)} = ${Math.round(a*10+b*10)} tiondelar = ${fmt(a+b)}`}; }
    if(t===1){ const a=rnd(20,99)/10, b=rnd(1,Math.round(a*10)-1)/10; return {q:`${fmt(a)} − ${fmt(b)}`, answer:r2(a-b), explain:`${Math.round(a*10)} − ${Math.round(b*10)} = ${Math.round(a*10-b*10)} tiondelar = ${fmt(a-b)}`}; }
    if(t===2){ const a=rnd(1,999)/100, m=pick([10,100]); return {q:`${fmt(a)} · ${m}`, answer:r2(a*m), explain:`Gånger ${m}: flytta kommat ${m===10?"ett":"två"} steg åt höger → ${fmt(a*m)}`}; }
    if(t===3){ const a=rnd(1,999)/10, m=pick([10,100]); return {q:`${fmt(a)} / ${m}`, answer:r2(a/m), explain:`Delat med ${m}: flytta kommat ${m===10?"ett":"två"} steg åt vänster → ${fmt(a/m)}`}; }
    const w=rnd(0,3), d=rnd(1,9);
    const opts=shuffle([w+d/10, w+(d*10+rnd(1,9))/100 - (d>1?0.1:0), w+d/100]).map(r2).filter((v,i,s)=>s.indexOf(v)===i);
    const max=Math.max(...opts);
    return {q:`Vilket tal är störst?`, choices:opts.map(fmt), correct:fmt(max), explain:`Jämför tiondelarna först, sedan hundradelarna. ${fmt(max)} är störst.`};
  },
  frac(){
    const t=rnd(0,4);
    if(t===0){ const d=pick([2,3,4,5,10]), n=rnd(1,d-1), tot=d*rnd(2,9);
      return {q:`${frac(n,d)} av ${tot}`, answer:tot/d*n, explain:`${tot}/${d} = ${tot/d}, och ${tot/d}·${n} = ${tot/d*n}`}; }
    if(t===1){ const d=rnd(2,6), n=rnd(1,d-1), k=rnd(2,5);
      return {q:`${frac(n,d)} = ${frac("?",d*k)}`, answer:n*k, explain:`Nämnaren ${d}·${k} = ${d*k}, så täljaren blir ${n}·${k} = ${n*k}`}; }
    if(t===2){ const d=rnd(5,12), a=rnd(1,d-2), b=rnd(1,d-a-1);
      return {q:`${frac(a,d)} + ${frac(b,d)} = ${frac("?",d)}`, answer:a+b, explain:`Samma nämnare – addera täljarna: ${a}+${b} = ${a+b}`}; }
    if(t===3){ const p=pick([[1,2,.5],[1,4,.25],[3,4,.75],[1,5,.2],[2,5,.4],[1,10,.1],[3,10,.3],[7,10,.7]]);
      return {q:`${frac(p[0],p[1])} = ? <span style="font-size:.55em">(i decimalform)</span>`, answer:p[2], explain:`${p[0]}/${p[1]} = ${fmt(p[2])}`}; }
    // vilket bråk är störst
    let fs; do{ fs=[0,1,2].map(()=>{const d=rnd(2,10); return [rnd(1,d-1),d];}); }
      while(new Set(fs.map(f=>r2(f[0]/f[1]))).size<3);
    const best=fs.reduce((a,b)=>a[0]/a[1]>b[0]/b[1]?a:b);
    return {q:`Vilket bråk är störst?`, choices:fs.map(f=>frac(f[0],f[1])), correct:frac(best[0],best[1]), explain:`I decimalform: ${fs.map(f=>`${f[0]}/${f[1]} ≈ ${fmt(Math.round(f[0]/f[1]*100)/100)}`).join(", ")}`};
  },
  pct(){
    const t=rnd(0,2);
    if(t===0){ const p=pick([10,20,25,50,75]), tot=rnd(1,20)*20;
      const how={10:`dela med 10`,20:`dela med 5`,25:`dela med 4`,50:`dela med 2`,75:`dela med 4 och ta gånger 3`}[p];
      return {q:`${p} % av ${tot}`, answer:tot*p/100, explain:`${p} % – ${how}: ${tot*p/100}`}; }
    if(t===1){ const pairs=[["50 %",frac(1,2)],["25 %",frac(1,4)],["75 %",frac(3,4)],["10 %",frac(1,10)],["20 %",frac(1,5)]];
      const p=pick(pairs); const wrong=shuffle(pairs.filter(x=>x!==p)).slice(0,2).map(x=>x[1]);
      return {q:`${p[0]} = ?`, choices:shuffle([p[1],...wrong]), correct:p[1], explain:`${p[0]} betyder ${p[0].replace(" %","")} hundradelar = ${p[1]}`}; }
    const price=rnd(2,30)*20, p=pick([10,25,50]); const item=pick(["En skateboard","Ett par skor","Ett spel","En hoodie","En boll"]);
    return {q:`${item} kostar ${price} kr. Det är ${p} % rabatt. Vad blir det nya priset (kr)?`, text:true, answer:price-price*p/100, explain:`${p} % av ${price} = ${price*p/100} kr. ${price} − ${price*p/100} = ${price-price*p/100} kr`};
  },
  word(){
    const t=rnd(0,5);
    if(t===0){ const a=rnd(3,9), b=rnd(12,48); return {q:`Ett rymdskepp har ${a} lastrum med ${b} lådor i varje. Hur många lådor finns det totalt?`, text:true, answer:a*b, explain:`${a}·${b} = ${a*b}`}; }
    if(t===1){ const g=pick([3,4,5,6]), n=g*rnd(4,9); return {q:`${n} astronauter ska delas in i lag med ${g} i varje. Hur många lag blir det?`, text:true, answer:n/g, explain:`${n}/${g} = ${n/g}`}; }
    if(t===2){ const m=rnd(7,12)*20, n=rnd(2,5), p=rnd(8,25); return {q:`Sara har ${m} kr. Hon köper ${n} glassar för ${p} kr styck. Hur många kronor har hon kvar?`, text:true, answer:m-n*p, explain:`${n}·${p} = ${n*p} kr. ${m} − ${n*p} = ${m-n*p} kr`}; }
    if(t===3){ const s=rnd(1,6), d=rnd(s+2,s+10); return {q:`På Mars-basen är det ${s} grader. Temperaturen sjunker ${d} grader. Hur många grader blir det?`, text:true, answer:s-d, explain:`${s} − ${d} = ${fmt(s-d)}. Under noll blir det negativt!`}; }
    if(t===4){ const h=rnd(1,3), m=pick([10,15,20,30,45]); return {q:`Resan till månen tar ${h} timmar och ${m} minuter. Hur många minuter är det?`, text:true, answer:h*60+m, explain:`${h}·60 = ${h*60}, och ${h*60} + ${m} = ${h*60+m} minuter`}; }
    const mean=rnd(8,15), a=mean+rnd(-3,3), b=mean+rnd(-3,3), c=3*mean-a-b;
    return {q:`Tre robotar väger ${a} kg, ${b} kg och ${c} kg. Vad är medelvärdet (kg)?`, text:true, answer:mean, explain:`(${a}+${b}+${c})/3 = ${a+b+c}/3 = ${mean}`};
  }
};
const ALL = Object.keys(GEN);

const MISSIONS = [
  {id:"mult", name:"Merkurius", desc:"Multiplikation", color:"radial-gradient(circle at 30% 30%,#d9d2c5,#8a7f70)", gens:["mult"]},
  {id:"div",  name:"Venus",     desc:"Division", color:"radial-gradient(circle at 30% 30%,#ffe2a6,#d99a3a)", gens:["div"]},
  {id:"dec",  name:"Mars",      desc:"Decimaltal", color:"radial-gradient(circle at 30% 30%,#ff9a7a,#b5371c)", gens:["dec"]},
  {id:"frac", name:"Jupiter",   desc:"Bråk", color:"repeating-linear-gradient(170deg,#e9c99b 0 8px,#c48a55 8px 16px)", gens:["frac"]},
  {id:"pct",  name:"Saturnus",  desc:"Procent", color:"radial-gradient(circle at 30% 30%,#fff0b8,#d6b25e)", gens:["pct"]},
  {id:"word", name:"Neptunus",  desc:"Textuppgifter & problemlösning", color:"radial-gradient(circle at 30% 30%,#8fd3ff,#2546c9)", gens:["word"]},
  {id:"storm",name:"Kometstormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true},
];
const TOPICS = {mult:"Multiplikation", div:"Division", dec:"Decimaltal", frac:"Bråk", pct:"Procent", word:"Problemlösning"};
