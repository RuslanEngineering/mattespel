const WORLDS = [
  { id:"plus3", icon:"🍭", name:"Plusgodis", desc:"Plus upp till 100", gen(){
      const a=rnd(12,79), b=rnd(5,99-a);
      const over=(a%10)+(b%10)>=10;
      return {text:`${a} + ${b}`, say:`${a} plus ${b}`, answer:a+b, hint: over?"Tiotal för sig, ental för sig – entalen blir ett nytt tiotal!":"Lägg ihop tiotalen först, sedan entalen."};
  }},
  { id:"minus3", icon:"🍏", name:"Minusäpplen", desc:"Minus upp till 100", gen(){
      const a=rnd(30,99), b=rnd(5,a-10);
      return {text:`${a} − ${b}`, say:`${a} minus ${b}`, answer:a-b, hint: b%10 && b>=10 ? `Ta bort tiotalen först: ${a} − ${b-b%10} = ${a-(b-b%10)}, sedan ${b%10} till.` : "Räkna bakåt i steg."};
  }},
  { id:"missing3", icon:"🔍", name:"Hemliga talet", desc:"Vilket tal fattas?", gen(){
      const t=rnd(0,2);
      if(t===0){ const a=rnd(10,60), b=rnd(5,39), s=a+b; return {text:`${a} + ? = ${s}`, say:`${a} plus vad blir ${s}?`, answer:b, hint:`Räkna upp från ${a} till ${s}.`}; }
      if(t===1){ const a=rnd(30,99), b=rnd(5,a-5); return {text:`${a} − ? = ${a-b}`, say:`${a} minus vad blir ${a-b}?`, answer:b, hint:`Hur långt är det från ${a-b} till ${a}?`}; }
      const n=rnd(2,9), t2=rnd(2,9); return {text:`${n} · ? = ${n*t2}`, say:`${n} gånger vad blir ${n*t2}?`, answer:t2, hint:`Räkna ${n}:ans tabell tills du kommer till ${n*t2}.`};
  }},
  { id:"tusen", icon:"🎈", name:"Tusenballonger", desc:"Tal upp till 1000", gen(){
      const t=rnd(0,3);
      if(t===0){ const a=rnd(1,8)*100, b=rnd(1,9-a/100)*100; return {text:`${a} + ${b}`, say:`${a} plus ${b}`, answer:a+b, hint:"Räkna hundratal!"}; }
      if(t===1){ const a=rnd(100,900), b=pick([10,100]); const minus=Math.random()<.5;
        return {text:`${a} ${minus?"−":"+"} ${b}`, say:`${a} ${minus?"minus":"plus"} ${b}`, answer:minus?a-b:a+b, hint:`Bara ${b===10?"tiotalssiffran":"hundratalssiffran"} ändras.`}; }
      if(t===2){ const a=rnd(101,999), pos=pick([["hundratal",100],["tiotal",10],["ental",1]]);
        return {text:`Hur många ${pos[0]} i ${a}?`, say:`Vilken siffra visar ${pos[0]} i talet ${a}?`, answer:Math.floor(a/pos[1])%10, hint:"Hundratal – tiotal – ental, från vänster till höger."}; }
      const h=rnd(1,9), te=rnd(0,9), e=rnd(0,9);
      return {text:`${h*100} + ${te*10} + ${e}`, say:`${h*100} plus ${te*10} plus ${e}`, answer:h*100+te*10+e, hint:"Skriv hundratal, tiotal och ental i rad."};
  }},
  { id:"compare3", icon:"🐊", name:"Krokodilen", desc:"Jämför tal till 1000", gen(){
      const a=rnd(100,999); let b = Math.random()<.5 ? rnd(100,999) : Number(String(a).split("").reverse().join("")) || a;
      if(b<100) b=a+rnd(1,9); if(Math.random()<.12) b=a;
      const ans = a>b?">":a<b?"<":"=";
      return {text:`${a} ? ${b}`, say:`Vilket tecken passar mellan ${a} och ${b}? Krokodilen äter det största talet.`, answer:ans, choices:["<","=",">"], hint:"Jämför hundratalen först. Krokodilens mun gapar mot det största talet 🐊"};
  }},
  { id:"tables3", icon:"🎁", name:"Gångerpaketet", desc:"Gånger och delat (1–10)", gen(){
      const a=rnd(2,10), b=rnd(1,10);
      if(Math.random()<.35) return {text:`${a*b} / ${a}`, say:`${a*b} delat med ${a}`, answer:b, hint:`Vad gånger ${a} blir ${a*b}?`};
      return {text:`${b} · ${a}`, say:`${b} gånger ${a}`, answer:a*b, hint:`Hoppa ${b} skutt med ${a} i taget!`};
  }},
  { id:"klocka3", icon:"⏰", name:"Klockmonstret", desc:"Hel, halv och kvart", gen(){
      const h=rnd(1,12), m=pick([0,15,30,45]), nh=h===12?1:h+1;
      const fmtT=(hh,mm)=>`${hh}:${String(mm).padStart(2,"0")}`;
      const correct=fmtT(h,m);
      const opts=new Set([correct]);
      opts.add(m===15?fmtT(h,45):m===45?fmtT(h,15):fmtT(nh,m));
      while(opts.size<3) opts.add(fmtT(rnd(1,12),pick([0,15,30,45])));
      const hints={0:"Lång visare rakt upp = hel timme.",15:"Lång visare på 3 = kvart över.",30:"Lång visare rakt ner = halv.",45:"Lång visare på 9 = kvart i."};
      return {clock:{h,m}, text:"Vad är klockan?", say:"Vad är klockan?", answer:correct, choices:[...opts], hint:hints[m]};
  }},
];
