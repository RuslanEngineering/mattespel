/* ---------- Uppgifter åk 6 ---------- */
const alt = (correct, wrongs) => ({ choices: shuffle([...new Set([correct, ...wrongs])].slice(0, 4)), correct });
const par = n => n < 0 ? `(${fmt(n)})` : fmt(n);
const X = `<i>x</i>`;

const GEN = {
  tal(){
    const t=rnd(0,3);
    if(t===0){ const a=rnd(-10,10), b=rnd(-10,-1), plus=Math.random()<.5;
      return {q:`${fmt(a)} ${plus?"+":"−"} ${par(b)}`, answer:plus?a+b:a-b, explain: plus?`Plus ett negativt tal är samma som minus: ${fmt(a)} − ${-b} = ${fmt(a+b)}`:`Minus ett negativt tal är samma som plus: ${fmt(a)} + ${-b} = ${fmt(a-b)}`}; }
    if(t===1){ const lo=rnd(-12,-1), hi=rnd(1,15);
      return {q:`Det är ${fmt(lo)} °C på morgonen och ${hi} °C på eftermiddagen. Hur många grader steg temperaturen?`, text:true, answer:hi-lo, explain:`Från ${fmt(lo)} till 0 är ${-lo} grader, och från 0 till ${hi} är ${hi}. Totalt ${hi-lo} grader.`}; }
    if(t===2){ const a=rnd(2,20), b=rnd(2,9), c=rnd(2,9);
      return {q:`${a} + ${b} · ${c}`, answer:a+b*c, explain:`Multiplikation först: ${b}·${c} = ${b*c}, sedan ${a} + ${b*c} = ${a+b*c}`}; }
    const a=rnd(2,9), b=rnd(2,9), c=rnd(2,6);
    return {q:`(${a} + ${b}) · ${c}`, answer:(a+b)*c, explain:`Parentesen först: ${a+b}, sedan ${a+b}·${c} = ${(a+b)*c}`};
  },
  dec(){
    const t=rnd(0,3);
    if(t===0){ let ai=rnd(11,99); if(ai%10===0) ai++; const a=ai/10, b=rnd(2,9); return {q:`${fmt(a)} · ${b}`, answer:r2(a*b), explain:`Räkna ${Math.round(a*10)}·${b} = ${Math.round(a*10)*b} och sätt tillbaka en decimal: ${fmt(a*b)}`}; }
    if(t===1){ let qi=rnd(11,99); if(qi%10===0) qi++; const b=rnd(2,9), q=qi/10, a=r2(b*q); return {q:`${fmt(a)} / ${b}`, answer:q, explain:`${Math.round(a*10)} / ${b} = ${Math.round(q*10)} tiondelar = ${fmt(q)}`}; }
    if(t===2){ const a=rnd(1,9), b=rnd(1,9); return {q:`0,${a} · 0,${b}`, answer:r2(a*b/100), explain:`${a}·${b} = ${a*b}. Två decimaler totalt → ${fmt(a*b/100)}`}; }
    let k=rnd(100,999); if(k%10===0) k++; const n=k/100, r=Math.round(k/10)/10, h=k%10;
    return {q:`Avrunda ${fmt(n)} till en decimal.`, text:true, answer:r, explain:`Titta på hundradelssiffran: ${h} ${h>=5?"– avrunda uppåt":"– avrunda nedåt"}. Svar: ${fmt(r)}`};
  },
  frac(){
    const t=rnd(0,3);
    if(t===0){ const d0=rnd(2,6), n0=rnd(1,d0-1); if(gcd(n0,d0)!==1) return GEN.frac(); const k=pick([2,3,4,6]);
      const wrongs=[frac(n0,d0+1), frac(n0+1,d0+1), frac(d0,n0*k)];
      if(k===4||k===6) wrongs.unshift(frac(n0*2,d0*2));
      return {q:`Förkorta ${frac(n0*k,d0*k)} så långt det går.`, ...alt(frac(n0,d0), wrongs), explain:`Dela både täljare och nämnare med ${k}: ${n0*k}/${d0*k} = ${n0}/${d0}`}; }
    if(t===1){ const d=pick([2,3,4,5]), k=pick([2,3]), D=d*k, a=rnd(1,d-1), room=D-a*k-1;
      if(room<1) return GEN.frac();
      const b=rnd(1,room);
      return {q:`${frac(a,d)} + ${frac(b,D)} = ${frac("?",D)}`, answer:a*k+b, explain:`Förläng ${a}/${d} med ${k}: ${a*k}/${D}. Sedan ${a*k} + ${b} = ${a*k+b}`}; }
    if(t===2){ const d=rnd(2,6), w=rnd(1,4), n=rnd(1,d-1), top=w*d+n;
      const mixed=(W,N,Dd)=>`${W} ${frac(N,Dd)}`;
      return {q:`Skriv ${frac(top,d)} i blandad form.`, ...alt(mixed(w,n,d), [mixed(w+1,n,d), mixed(w,d-n===n?n+1:d-n,d), mixed(w-1>0?w-1:w+2,n,d)]), explain:`${top} / ${d} = ${w} hela och ${n} kvar → ${w} ${n}/${d}`}; }
    const d=pick([3,4,5,8,10]), n=rnd(1,d-1), tot=d*rnd(3,12);
    return {q:`${frac(n,d)} av ${tot}`, answer:tot/d*n, explain:`${tot} / ${d} = ${tot/d}, och ${tot/d}·${n} = ${tot/d*n}`};
  },
  pct(){
    const t=rnd(0,3);
    if(t===0){ const p=pick([5,10,15,20,25,30,40,60,75]), tot=rnd(1,20)*20;
      return {q:`${p} % av ${tot}`, answer:tot*p/100, explain:`10 % av ${tot} = ${tot/10}. ${p} % = ${p/10}·${tot/10} = ${tot*p/100}`}; }
    if(t===1){ const b=pick([20,25,50]), a=rnd(1,b-1), p=a*100/b;
      return {q:`${a} av ${b} elever cyklar till skolan. Hur många procent är det?`, text:true, answer:p, explain:`${a}/${b} = ${a*100/b}/100 = ${p} %`}; }
    if(t===2){ const price=rnd(3,30)*20, p=pick([10,20,25,50]); const item=pick(["En jacka","Ett par hörlurar","Ett spel","En cykelhjälm"]);
      return {q:`${item} kostar ${price} kr. Den sänks med ${p} %. Vad blir det nya priset (kr)?`, text:true, answer:price*(100-p)/100, explain:`${p} % av ${price} = ${price*p/100} kr. ${price} − ${price*p/100} = ${price*(100-p)/100} kr`}; }
    const h=rnd(1,99);
    return {q:`${fmt(h/100)} = ? %`, answer:h, explain:`${fmt(h/100)} = ${h} hundradelar = ${h} %`};
  },
  ekv(){
    const t=rnd(0,4), x=rnd(2,15);
    if(t===0){ const a=rnd(2,20); return {q:`${X} + ${a} = ${x+a}`, answer:x, explain:`Ta bort ${a} på båda sidor: ${X} = ${x+a} − ${a} = ${x}`}; }
    if(t===1){ const a=rnd(2,20); return {q:`${X} − ${a} = ${x}`, answer:x+a, explain:`Lägg till ${a} på båda sidor: ${X} = ${x} + ${a} = ${x+a}`}; }
    if(t===2){ const a=rnd(2,9); return {q:`${a}${X} = ${a*x}`, answer:x, explain:`Dela båda sidor med ${a}: ${X} = ${a*x}/${a} = ${x}`}; }
    if(t===3){ const a=rnd(2,6); return {q:`${X} / ${a} = ${x}`, answer:x*a, explain:`Multiplicera båda sidor med ${a}: ${X} = ${x}·${a} = ${x*a}`}; }
    const a=rnd(2,5), b=rnd(1,15);
    return {q:`${a}${X} + ${b} = ${a*x+b}`, answer:x, explain:`Ta bort ${b}: ${a}${X} = ${a*x}. Dela med ${a}: ${X} = ${x}`};
  },
  geo(){
    const t=rnd(0,5);
    if(t===0){ const b=rnd(2,12), h=rnd(2,12)*(b%2?2:1); return {q:`En triangel har basen ${b} cm och höjden ${h} cm. Vad är arean (cm²)?`, text:true, answer:b*h/2, explain:`Area = bas · höjd / 2 = ${b}·${h}/2 = ${b*h/2} cm²`}; }
    if(t===1){ const v1=rnd(30,90), v2=rnd(20,150-v1); return {q:`Två vinklar i en triangel är ${v1}° och ${v2}°. Hur stor är den tredje vinkeln (°)?`, text:true, answer:180-v1-v2, explain:`Vinkelsumman i en triangel är 180°: 180 − ${v1} − ${v2} = ${180-v1-v2}°`}; }
    if(t===2){ const m=rnd(4,12), d=[rnd(-3,3),rnd(-3,3),rnd(-3,3)], v=[m+d[0],m+d[1],m+d[2],4*m-(3*m+d[0]+d[1]+d[2])];
      return {q:`Vad är medelvärdet av ${v.join(", ")}?`, text:true, answer:m, explain:`Summa ${v.reduce((a,b)=>a+b,0)} delat med 4 = ${m}`}; }
    if(t===3){ const v=Array.from({length:5},()=>rnd(1,20)), s=[...v].sort((a,b)=>a-b);
      return {q:`Vad är medianen av ${v.join(", ")}?`, text:true, answer:s[2], explain:`Sortera: ${s.join(", ")}. Talet i mitten är ${s[2]}.`}; }
    if(t===4){ const typ=rnd(1,9); const v=shuffle([typ,typ,typ,...[1,2,3,4,5,6,7,8,9].filter(n=>n!==typ).sort(()=>Math.random()-.5).slice(0,3)]);
      return {q:`Vilket är typvärdet: ${v.join(", ")}?`, text:true, answer:typ, explain:`Typvärdet är det tal som förekommer flest gånger: ${typ}.`}; }
    const v=Array.from({length:6},()=>rnd(2,40)), mx=Math.max(...v), mn=Math.min(...v);
    return {q:`Vad är variationsbredden för ${v.join(", ")}?`, text:true, answer:mx-mn, explain:`Största − minsta: ${mx} − ${mn} = ${mx-mn}`};
  }
};
const ALL = Object.keys(GEN);
const TOPICS = {tal:"Negativa tal och räkneordning", dec:"Decimaltal", frac:"Bråk", pct:"Procent", ekv:"Ekvationer", geo:"Geometri och statistik"};

const MISSIONS = [
  {id:"tal6",  name:"Polstjärnan", desc:"Negativa tal och räkneordning", color:"radial-gradient(circle at 30% 30%,#ffffff,#9fd8ff)", gens:["tal"]},
  {id:"dec6",  name:"Karlavagnen", desc:"Decimaltal", color:"radial-gradient(circle at 30% 30%,#fff3c4,#e0a82e)", gens:["dec"]},
  {id:"frac6", name:"Orions bälte", desc:"Bråk", color:"radial-gradient(circle at 30% 30%,#d4c8ff,#5b3fd1)", gens:["frac"]},
  {id:"pct6",  name:"Sirius", desc:"Procent", color:"radial-gradient(circle at 30% 30%,#e3fbff,#38b6d9)", gens:["pct"]},
  {id:"ekv6",  name:"Plejaderna", desc:"Ekvationer", color:"radial-gradient(circle at 30% 30%,#cfe2ff,#2f5bd6)", gens:["ekv"]},
  {id:"geo6",  name:"Andromeda", desc:"Geometri och statistik", color:"radial-gradient(circle at 30% 30%,#ffd6f0,#b02f86)", gens:["geo"]},
  {id:"storm", name:"Supernovan", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ffcf3d 40%,#ff4f2e)", gens:ALL, storm:true},
];
const WIN = m => `Framme vid ${m.name}!`;
