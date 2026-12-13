/* ---------- Uppgifter åk 7 ---------- */
const alt = (correct, wrongs) => ({ choices: shuffle([...new Set([correct, ...wrongs])].slice(0, 4)), correct });
const par = n => n < 0 ? `(${fmt(n)})` : fmt(n);
const X = `<i>x</i>`;
const nz = (a,b) => { let v=rnd(a,b); while(v===0) v=rnd(a,b); return v; };
// Förkortat bråk som HTML (heltal om nämnaren blir 1)
const fr = (n,d) => { if(d<0){n=-n;d=-d;} const g=gcd(Math.abs(n),d)||1; n/=g; d/=g; return d===1 ? fmt(n) : (n<0?"−":"")+frac(Math.abs(n),d); };

const GEN = {
  tal(){
    const t=rnd(0,3);
    if(t===0){ const a=nz(-9,9), b=rnd(-9,-1); return {q:`${fmt(a)} · ${par(b)}`, answer:a*b, explain:`Lika tecken ger plus, olika tecken ger minus: ${fmt(a*b)}`}; }
    if(t===1){ const b=nz(-9,9), q=nz(-9,9), a=b*q; return {q:`${fmt(a)} / ${par(b)}`, answer:q, explain:`${par(q)}·${par(b)} = ${fmt(a)}, alltså ${fmt(q)}`}; }
    if(t===2){ const a=rnd(-10,10), b=nz(-6,6), c=nz(-6,6); return {q:`${fmt(a)} + ${par(b)} · ${par(c)}`, answer:a+b*c, explain:`Multiplikation först: ${par(b)}·${par(c)} = ${fmt(b*c)}. Sedan ${fmt(a)} + ${par(b*c)} = ${fmt(a+b*c)}`}; }
    const a=nz(-9,9), b=nz(-9,9), c=rnd(2,5);
    return {q:`${c} · (${fmt(a)} − ${par(b)})`, answer:c*(a-b), explain:`Parentesen först: ${fmt(a)} − ${par(b)} = ${fmt(a-b)}. Sedan ${c}·${par(a-b)} = ${fmt(c*(a-b))}`};
  },
  pot(){
    const t=rnd(0,4);
    if(t===0){ const a=rnd(2,5), n=rnd(2,a<4?4:3); return {q:`${a}<sup>${n}</sup>`, answer:a**n, explain:`${Array(n).fill(a).join("·")} = ${a**n}`}; }
    if(t===1){ const n=rnd(2,6); return {q:`10<sup>${n}</sup>`, answer:10**n, explain:`En etta följd av ${n} nollor: ${10**n}`}; }
    if(t===2){ const r=rnd(2,15); return {q:`√${r*r}`, answer:r, explain:`${r}·${r} = ${r*r}, så √${r*r} = ${r}`}; }
    if(t===3){ const a=rnd(2,5), n=pick([2,3]); return {q:`(−${a})<sup>${n}</sup>`, answer:(-a)**n, explain:`${Array(n).fill(`(−${a})`).join("·")} = ${fmt((-a)**n)}. ${n===2?"Jämn exponent ger plus.":"Udda exponent ger minus."}`}; }
    const a=rnd(2,9), b=rnd(2,6); return {q:`${a}<sup>2</sup> + ${b}<sup>2</sup>`, answer:a*a+b*b, explain:`${a*a} + ${b*b} = ${a*a+b*b}`};
  },
  frac(){
    const t=rnd(0,2);
    if(t===0){ const a=rnd(1,5), b=rnd(a+1,8), c=rnd(1,5), d=rnd(c+1,8);
      const ok=fr(a*c,b*d); const wr=[fr(a+c,b+d), fr(a*d,b*c), fr(a*c+1,b*d)].filter(w=>w!==ok);
      return {q:`${frac(a,b)} · ${frac(c,d)}`, ...alt(ok, wr), explain:`Täljare gånger täljare, nämnare gånger nämnare: ${a*c}/${b*d}${gcd(a*c,b*d)>1?`, förkortat ${a*c/gcd(a*c,b*d)}/${b*d/gcd(a*c,b*d)}`:""}`}; }
    if(t===1){ const a=rnd(1,5), b=rnd(a+1,8), c=rnd(1,5), d=rnd(c+1,8);
      const ok=fr(a*d,b*c); const wr=[fr(a*c,b*d), fr(b*c,a*d), fr(a*d+1,b*c)].filter(w=>w!==ok);
      return {q:`${frac(a,b)} / ${frac(c,d)}`, ...alt(ok, wr), explain:`Dela med ett bråk = multiplicera med det inverterade: ${a}/${b} · ${d}/${c} = ${a*d}/${b*c}`}; }
    const pairs=[[2,3],[3,4],[2,5],[3,5],[4,5],[2,7]]; const [d1,d2]=pick(pairs), L=d1*d2, a=rnd(1,d1-1), b=rnd(1,d2-1);
    return {q:`${frac(a,d1)} + ${frac(b,d2)} = ${frac("?",L)}`, answer:a*d2+b*d1, explain:`Gemensam nämnare ${L}: ${a*d2}/${L} + ${b*d1}/${L} = ${a*d2+b*d1}/${L}`};
  },
  pct(){
    const t=rnd(0,3);
    if(t===0){ const p=pick([5,10,15,20,25,30,40,50]), price=rnd(2,25)*20, up=Math.random()<.5;
      return {q:`Ett pris på ${price} kr ${up?"höjs":"sänks"} med ${p} %. Vad blir det nya priset (kr)?`, text:true, answer:price*(100+(up?p:-p))/100, explain:`Förändringsfaktor ${fmt((100+(up?p:-p))/100)}: ${price}·${fmt((100+(up?p:-p))/100)} = ${fmt(price*(100+(up?p:-p))/100)} kr`}; }
    if(t===1){ const p=rnd(1,19)*5, up=Math.random()<.5;
      return {q:`Vilken förändringsfaktor motsvarar en ${up?"ökning":"minskning"} med ${p} %?`, text:true, answer:(100+(up?p:-p))/100, explain:`${up?"Ökning":"Minskning"}: 1 ${up?"+":"−"} ${fmt(p/100)} = ${fmt((100+(up?p:-p))/100)}`}; }
    if(t===2){ const from=pick([20,40,50,80,100,200]), p=pick([10,25,50,75,100]), to=from*(100+p)/100;
      return {q:`Ett antal ökar från ${from} till ${to}. Hur många procent är ökningen?`, text:true, answer:p, explain:`Ökningen är ${to-from}. ${to-from}/${from} = ${fmt((to-from)/from)} = ${p} %`}; }
    const a=rnd(10,40), b=a+rnd(1,15);
    return {q:`Räntan höjs från ${a} % till ${b} %. Hur många procentenheter är höjningen?`, text:true, answer:b-a, explain:`Skillnaden mellan två procentsatser mäts i procentenheter: ${b} − ${a} = ${b-a}`};
  },
  ekv(){
    const t=rnd(0,2), x=nz(-9,12);
    if(t===0){ const a=rnd(2,7), b=nz(-15,15); return {q:`${a}${X} ${b<0?"−":"+"} ${Math.abs(b)} = ${fmt(a*x+b)}`, answer:x, explain:`${b<0?"Addera":"Subtrahera"} ${Math.abs(b)}: ${a}${X} = ${fmt(a*x)}. Dela med ${a}: ${X} = ${fmt(x)}`}; }
    if(t===1){ const a=rnd(2,5), b=nz(-6,6); return {q:`${a}(${X} ${b<0?"−":"+"} ${Math.abs(b)}) = ${fmt(a*(x+b))}`, answer:x, explain:`Dela med ${a}: ${X} ${b<0?"−":"+"} ${Math.abs(b)} = ${fmt(x+b)}, så ${X} = ${fmt(x)}`}; }
    const a=rnd(3,8), c=rnd(1,a-1), b=rnd(-10,10), d=(a-c)*x+b;
    return {q:`${a}${X} ${b<0?"−":"+"} ${Math.abs(b)} = ${c===1?"":c}${X} ${d<0?"−":"+"} ${Math.abs(d)}`, answer:x, explain:`Samla ${X} på ena sidan: ${a-c===1?"":a-c}${X} = ${fmt(d-b)}, så ${X} = ${fmt(x)}`};
  },
  geo(){
    const t=rnd(0,4);
    if(t===0){ const d=rnd(2,20); return {q:`En cirkel har diametern ${d} cm. Vad är omkretsen? Använd π ≈ 3,14.`, text:true, answer:r2(3.14*d), explain:`Omkrets = π · d = 3,14 · ${d} = ${fmt(3.14*d)} cm`}; }
    if(t===1){ const r=rnd(1,10); return {q:`En cirkel har radien ${r} cm. Vad är arean (cm²)? Använd π ≈ 3,14.`, text:true, answer:r2(3.14*r*r), explain:`Area = π · r² = 3,14 · ${r*r} = ${fmt(3.14*r*r)} cm²`}; }
    if(t===2){ const v=rnd(20,160); return {q:`Två vinklar bildar tillsammans en rak vinkel. Den ena är ${v}°. Hur stor är den andra (°)?`, text:true, answer:180-v, explain:`En rak vinkel är 180°: 180 − ${v} = ${180-v}°`}; }
    if(t===3){ const a=rnd(60,120), b=rnd(60,120), c=rnd(40,200-Math.max(0,a+b-160)); const d=360-a-b-c; if(d<20||d>200) return GEN.geo();
      return {q:`En fyrhörning har vinklarna ${a}°, ${b}° och ${c}°. Hur stor är den fjärde vinkeln (°)?`, text:true, answer:d, explain:`Vinkelsumman i en fyrhörning är 360°: 360 − ${a} − ${b} − ${c} = ${d}°`}; }
    const s=pick([[100,"m"],[1000,"m"],[100000,"km"]]), cm=rnd(2,9), real=cm*s[0]/(s[1]==="m"?100:100000);
    return {q:`En karta har skalan 1:${String(s[0]).replace(/\B(?=(\d{3})+(?!\d))/g," ")}. Hur långt är ${cm} cm på kartan i verkligheten (${s[1]})?`, text:true, answer:real, explain:`${cm} cm · ${s[0]} = ${cm*s[0]} cm = ${fmt(real)} ${s[1]}`};
  }
};
const ALL = Object.keys(GEN);
const TOPICS = {tal:"Negativa tal", pot:"Potenser och rötter", frac:"Bråk", pct:"Procent", ekv:"Ekvationer", geo:"Geometri"};

const MISSIONS = [
  {id:"tal7",  name:"Krabbnebulosan", desc:"Negativa tal och räkneordning", color:"radial-gradient(circle at 30% 30%,#ffd1a8,#d9542b)", gens:["tal"]},
  {id:"pot7",  name:"Ringnebulosan", desc:"Potenser och rötter", color:"radial-gradient(circle at 50% 50%,#1b1035 30%,#58e0c0 45%,#c548ff 70%)", gens:["pot"]},
  {id:"frac7", name:"Örnnebulosan", desc:"Bråk – alla räknesätt", color:"radial-gradient(circle at 30% 30%,#ffe7b0,#9b6a2a)", gens:["frac"]},
  {id:"pct7",  name:"Hästhuvudnebulosan", desc:"Procentuell förändring", color:"radial-gradient(circle at 30% 30%,#ffb3c7,#7a1f45)", gens:["pct"]},
  {id:"ekv7",  name:"Katteögat", desc:"Ekvationer", color:"radial-gradient(circle at 50% 50%,#9fffe0 10%,#2b7bd6 45%,#1a1640 80%)", gens:["ekv"]},
  {id:"geo7",  name:"Lagunnebulosan", desc:"Cirklar, vinklar och skala", color:"radial-gradient(circle at 30% 30%,#ffc2e8,#4b2fa6)", gens:["geo"]},
  {id:"storm", name:"Gammablixten", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#7dfcff 40%,#3a2cff)", gens:ALL, storm:true},
];
const WIN = m => `Genom ${m.name}!`;
