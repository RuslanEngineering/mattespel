const WORLDS = [
  { id:"rakna1", icon:"🐞", name:"Räknedjuren", desc:"Hur många är det?", gen(){
      const n=rnd(1,10), d=pick([["🐞","nyckelpigor"],["🐟","fiskar"],["🐥","kycklingar"],["🦋","fjärilar"],["🍓","jordgubbar"]]);
      const groups=[]; for(let i=0;i<n;i+=5) groups.push(d[0].repeat(Math.min(5,n-i)));
      return {text:groups.map(g=>`<span style="white-space:nowrap;display:inline-block;margin:2px 8px">${g}</span>`).join(""), small:true, say:`Hur många ${d[1]} ser du?`, answer:n, hint:"Peka och räkna en i taget. Fem i varje grupp!"};
  }},
  { id:"plus1", icon:"🍭", name:"Plusgodis", desc:"Plus upp till 10", gen(){
      const a=rnd(1,9), b=rnd(1,10-a);
      return {text:`${a} + ${b}`, say:`${a} plus ${b}`, answer:a+b, dots:{a,b,op:"+"}};
  }},
  { id:"minus1", icon:"🍏", name:"Minusäpplen", desc:"Minus upp till 10", gen(){
      const a=rnd(2,10), b=rnd(1,a);
      return {text:`${a} − ${b}`, say:`${a} minus ${b}`, answer:a-b, dots:{a,b,op:"-"}};
  }},
  { id:"tiokompis1", icon:"🤝", name:"Tiokompisar", desc:"Vilka blir 10 tillsammans?", gen(){
      const a=rnd(1,9);
      return {text:`${a} + ? = 10`, say:`${a} plus vad blir tio?`, answer:10-a, dots:{a,b:10-a,op:"+"}, hint:`Hur många fattas från ${a} upp till 10? Räkna de gula prickarna.`};
  }},
  { id:"compare1", icon:"🐊", name:"Krokodilen", desc:"Störst eller minst?", gen(){
      const a=rnd(0,20); let b=rnd(0,20); if(Math.random()<.15) b=a;
      const ans = a>b?">":a<b?"<":"=";
      return {text:`${a} ? ${b}`, say:`Vilket tecken passar mellan ${a} och ${b}? Krokodilen äter det största talet.`, answer:ans, choices:["<","=",">"], hint:"Krokodilens mun gapar mot det största talet 🐊"};
  }},
  { id:"talraden1", icon:"🔢", name:"Talraden", desc:"Vilket tal kommer sedan?", gen(){
      const t=rnd(0,3);
      if(t===0){ const n=rnd(0,19); return {text:`${n}, ${n+1}, ?`, small:true, say:`Vilket tal kommer efter ${n+1}?`, answer:n+2, hint:"Räkna ett steg uppåt."}; }
      if(t===1){ const n=rnd(3,20); return {text:`?, ${n-1}, ${n}`, small:true, say:`Vilket tal kommer före ${n-1}?`, answer:n-2, hint:"Räkna ett steg bakåt."}; }
      if(t===2){ const n=rnd(0,18); return {text:`${n}, ?, ${n+2}`, small:true, say:`Vilket tal står mellan ${n} och ${n+2}?`, answer:n+1, hint:"Talet i mitten är ett mer än det första."}; }
      const s=rnd(0,6)*2; return {text:`${s}, ${s+2}, ${s+4}, ?`, small:true, say:`${s}, ${s+2}, ${s+4}. Vad kommer sedan?`, answer:s+6, hint:"Hoppa två steg varje gång!"};
  }},
  { id:"former1", icon:"🔺", name:"Formjakten", desc:"Cirkel, triangel, kvadrat", gen(){
      const svg=inner=>`<svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">${inner}</svg>`;
      const S={
        cirkeln:[svg('<circle cx="28" cy="28" r="24" fill="#4d9de0"/>'), "En cirkel är rund och har inga hörn."],
        triangeln:[svg('<polygon points="28,4 52,50 4,50" fill="#ff6b6b"/>'), "En triangel har tre hörn och tre sidor."],
        kvadraten:[svg('<rect x="6" y="6" width="44" height="44" fill="#3fbf7f"/>'), "En kvadrat har fyra lika långa sidor."],
        rektangeln:[svg('<rect x="2" y="14" width="52" height="28" fill="#ffc93c"/>'), "En rektangel har fyra hörn – två långa och två korta sidor."]
      };
      const names=Object.keys(S), n=pick(names);
      const others=names.filter(x=>x!==n).sort(()=>Math.random()-.5).slice(0,2);
      return {text:`Var är ${n}?`, small:true, say:`Var är ${n}?`, answer:S[n][0], choices:[S[n][0],...others.map(o=>S[o][0])], hint:S[n][1]};
  }},
];
