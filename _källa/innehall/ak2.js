const WORLDS = [
  { id:"plus20", icon:"🍭", name:"Plusgodis", desc:"Plus upp till 20", gen(){
      const a=rnd(1,12), b=rnd(1,20-a);
      return {text:`${a} + ${b}`, say:`${a} plus ${b}`, answer:a+b, dots:{a,b,op:"+"}};
  }},
  { id:"minus20", icon:"🍏", name:"Minusäpplen", desc:"Minus upp till 20", gen(){
      const a=rnd(5,20), b=rnd(1,a-1);
      return {text:`${a} − ${b}`, say:`${a} minus ${b}`, answer:a-b, dots:{a,b,op:"-"}};
  }},
  { id:"missing", icon:"🔍", name:"Hemliga talet", desc:"Vilket tal fattas?", gen(){
      const a=rnd(1,10), b=rnd(1,10), s=a+b;
      if(Math.random()<.5) return {text:`${a} + ? = ${s}`, say:`${a} plus vad blir ${s}?`, answer:b, hint:`Räkna upp från ${a} till ${s}.`};
      return {text:`? + ${b} = ${s}`, say:`Vad plus ${b} blir ${s}?`, answer:a, hint:`Räkna bakåt från ${s}.`};
  }},
  { id:"hundra", icon:"🎈", name:"Hundraballonger", desc:"Plus och minus till 100", gen(){
      const type=rnd(0,3);
      if(type===0){ const a=rnd(1,9)*10, b=rnd(1,(100-a)/10)*10; return {text:`${a} + ${b}`, say:`${a} plus ${b}`, answer:a+b, hint:"Räkna tiotal!"}; }
      if(type===1){ const a=rnd(2,10)*10, b=rnd(1,a/10-1)*10; return {text:`${a} − ${b}`, say:`${a} minus ${b}`, answer:a-b, hint:"Räkna tiotal!"}; }
      if(type===2){ const a=rnd(11,80), b=rnd(1,9); return {text:`${a} + ${b}`, say:`${a} plus ${b}`, answer:a+b, hint:(a%10)+b>=10?"Fyll upp till nästa tiotal först.":"Lägg till entalen."}; }
      const a=rnd(20,99), b=rnd(1,9); return {text:`${a} − ${b}`, say:`${a} minus ${b}`, answer:a-b, hint:"Räkna bakåt."};
  }},
  { id:"compare", icon:"🐊", name:"Krokodilen", desc:"Störst eller minst?", gen(){
      const a=rnd(1,99); let b=rnd(1,99); if(Math.random()<.15) b=a;
      const ans = a>b?">":a<b?"<":"=";
      return {text:`${a} ? ${b}`, say:`Vilket tecken passar mellan ${a} och ${b}? Krokodilen äter det största talet.`, answer:ans, choices:["<","=",">"], hint:"Jämför tiotalen först. Krokodilens mun gapar mot det största talet 🐊"};
  }},
  { id:"tables", icon:"🎁", name:"Hopp-paketet", desc:"2:an, 5:an och 10:an", gen(){
      if(Math.random()<.3){ const d=rnd(1,10); return {text:`Dubbelt av ${d}`, small:true, say:`Vad är dubbelt av ${d}?`, answer:d*2, hint:`Dubbelt betyder ${d} + ${d}.`}; }
      const t=pick([2,5,10]), n=rnd(1,10);
      return {text:`${n} · ${t}`, say:`${n} gånger ${t}`, answer:n*t, hint:`Hoppa ${n} skutt med ${t} i taget!`};
  }},
  { id:"klocka", icon:"⏰", name:"Klockmonstret", desc:"Hel- och halvtimme", gen(){
      const h=rnd(1,12), m=pick([0,30]), nh=h===12?1:h+1;
      const fmtT=(hh,mm)=>`${hh}:${String(mm).padStart(2,"0")}`;
      const correct=fmtT(h,m), opts=new Set([correct]);
      opts.add(m===30?fmtT(nh,30):fmtT(h,30));
      while(opts.size<3) opts.add(fmtT(rnd(1,12),pick([0,30])));
      return {clock:{h,m}, text:"Vad är klockan?", say:"Vad är klockan?", answer:correct, choices:[...opts], hint: m===30?"Lång visare rakt ner = halv.":"Lång visare rakt upp = hel timme."};
  }},
];
