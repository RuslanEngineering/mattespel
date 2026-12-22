/* ====== Gemensam modul för alla spel i Pluggspel (matte, svenska, engelska, geografi): ljud, röst, statistik, regler och navigation ====== */
const MS = (() => {
const SPEL = @@SPELLISTA@@;
const AMNEN = {ma:{n:"Matte", e:"🔢", regler:"Matteregler"}, sv:{n:"Svenska", e:"📚", regler:"Svenskaregler"}, en:{n:"Engelska", e:"🇬🇧", regler:"Engelskaregler"}, ge:{n:"Geografi", e:"🌍", regler:"Geografifakta"}};
const AM = sp => AMNEN[(sp||C).amne||"ma"];
const LS = {
  get(k,d){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
};
const SKEY="mattespel-installningar", STKEY="mattespel-statistik";
const S=Object.assign({sfx:true, voice:true, rate:1, voiceName:"", autoRead:{}, char:"auto", mix:false}, LS.get(SKEY,{}));
if(!S.autoRead || typeof S.autoRead!=="object") S.autoRead={};
const saveS=()=>LS.set(SKEY,S);
const C={ak:0, amne:"ma", sk:null, base:"../", theme:"light", accent:"#6a4fd6", topics:[], rules:{}, onPlay:null, onBack:null, startEl:null};
const el=h=>{ const t=document.createElement("template"); t.innerHTML=h.trim(); return t.content.firstElementChild; };
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const any=a=>a[Math.floor(Math.random()*a.length)];
const midi=m=>440*Math.pow(2,(m-69)/12);
const pct=p=>Math.round(p*100)+" %";
const secs=ms=>(ms/1000).toFixed(1).replace(".",",")+" s";

/* ---------- Ljud (syntes, inga ljudfiler) ---------- */
let ac=null, master, wet;
function ctx(){
  if(!ac){
    const A=window.AudioContext||window.webkitAudioContext; if(!A) return null;
    ac=new A(); master=ac.createGain(); master.gain.value=.55;
    const comp=ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
    wet=ac.createGain(); const dl=ac.createDelay(1), fb=ac.createGain(), out=ac.createGain();
    dl.delayTime.value=.17; fb.gain.value=.28; out.gain.value=.3;
    wet.connect(master); wet.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(out); out.connect(master);
  }
  /* iOS sätter ljudmotorn i "interrupted" efter bakgrund/samtal – väck den i alla lägen utom "running" */
  if(ac.state!=="running"){ try{ const p=ac.resume(); if(p&&p.catch) p.catch(()=>{}); }catch(e){} }
  return ac;
}
/* Väck ljudet vid varje tryck (iOS kräver en användarhandling) och när appen kommer tillbaka från bakgrunden */
function unlockAudio(){
  try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){}   /* iOS 17+: spela även när ljudlös-knappen är på */
  if(ac && ac.state!=="running"){
    try{ ac.resume().catch(()=>{}); }catch(e){}
    /* hjälper den inte: bygg en ny ljudmotor nästa gång ett ljud spelas */
    setTimeout(()=>{ if(ac && ac.state!=="running"){ try{ ac.close(); }catch(e){} ac=null; } },400);
  }
  if(window.speechSynthesis && speechSynthesis.paused){ try{ speechSynthesis.resume(); }catch(e){} }
}
["pointerdown","touchend","keydown"].forEach(ev=>addEventListener(ev,unlockAudio,{capture:true,passive:true}));
document.addEventListener("visibilitychange",()=>{ if(!document.hidden) unlockAudio(); });
addEventListener("pageshow",unlockAudio);
function tone(f,t,dur,o={}){
  const type=o.type||"sine", vol=o.vol||.2, att=o.att||.006;
  const osc=ac.createOscillator(), g=ac.createGain(); let node=osc;
  osc.type=type; osc.frequency.setValueAtTime(f,t);
  if(o.to) osc.frequency.exponentialRampToValueAtTime(o.to,t+dur);
  if(o.vib){ const l=ac.createOscillator(), lg=ac.createGain(); l.frequency.value=o.vib; lg.gain.value=f*.025; l.connect(lg); lg.connect(osc.frequency); l.start(t); l.stop(t+dur+.05); }
  if(o.lp){ const b=ac.createBiquadFilter(); b.type="lowpass"; b.frequency.value=o.lp; osc.connect(b); node=b; }
  node.connect(g); g.connect(o.echo===false?master:wet);
  g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+att); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  osc.start(t); osc.stop(t+dur+.03);
}
function bell(m,t,dur,vol){ const f=midi(m); tone(f,t,dur,{vol}); tone(f*2,t,dur*.6,{vol:vol*.3}); tone(f*3,t,dur*.35,{type:"triangle",vol:vol*.1}); }
function noise(t,dur,o){
  const n=Math.floor(ac.sampleRate*dur), b=ac.createBuffer(1,n,ac.sampleRate), d=b.getChannelData(0);
  for(let i=0;i<n;i++) d[i]=Math.random()*2-1;
  const s=ac.createBufferSource(); s.buffer=b;
  const f=ac.createBiquadFilter(); f.type=o.type||"bandpass"; f.Q.value=o.q||1;
  f.frequency.setValueAtTime(o.from,t); f.frequency.exponentialRampToValueAtTime(o.to,t+dur);
  const g=ac.createGain(); g.gain.setValueAtTime(o.vol,t); g.gain.exponentialRampToValueAtTime(.001,t+dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t+dur);
}
function play(fn){ if(!S.sfx) return; try{ if(!ctx()) return; fn(ac.currentTime+.02); }catch(e){} }
const PENTA=[0,2,4,7,9,12,14,16,19,21];
const sfx={
  tap(){ play(t=>tone(1400,t,.05,{type:"triangle",vol:.05,echo:false})); },
  good(streak){ play(t=>{ const b=72+Math.min(Math.max((streak||1)-1,0),7);
    [0,4,7].forEach((s,i)=>bell(b+s,t+i*.065,.45,.18));
    if(streak>=3) for(let i=0;i<4;i++) bell(b+24+any(PENTA),t+.2+i*.05,.25,.05); }); },
  bad(){ play(t=>{ tone(330,t,.28,{to:170,vol:.25,echo:false}); tone(247,t+.13,.32,{type:"triangle",to:130,vol:.16,echo:false}); }); },
  chomp(){ play(t=>{ for(let i=0;i<3;i++) noise(t+i*.12,.07,{vol:.35,from:1200,to:250,type:"lowpass"}); }); },
  whoosh(){ play(t=>noise(t,.45,{vol:.2,from:300,to:2600,q:.9})); },
  streak(){ play(t=>{ tone(392,t,.35,{type:"square",to:1568,vol:.05,lp:2800}); [0,4,7,12].forEach((s,i)=>bell(79+s,t+.25+i*.07,.4,.12)); }); },
  win(){ play(t=>{ const m=[72,76,79,84,79,84], d=[.12,.12,.12,.24,.12,.5]; let x=t;
    m.forEach((n,i)=>{ tone(midi(n),x,d[i]+.15,{type:"triangle",vol:.16}); tone(midi(n-12),x,d[i]+.1,{vol:.1}); x+=d[i]; });
    [76,79,84].forEach(n=>tone(midi(n),x,.9,{vol:.08}));
    for(let i=0;i<8;i++) bell(84+any(PENTA),t+.3+i*.09,.3,.05); }); },
  lose(){ play(t=>{ [67,66,65].forEach((n,i)=>tone(midi(n),t+i*.32,.3,{type:"sawtooth",vol:.1,lp:1400,echo:false}));
    tone(midi(64),t+.96,.9,{type:"sawtooth",vol:.1,lp:1200,vib:6,echo:false}); }); },
  unlock(){ play(t=>{ tone(523,t,.5,{type:"triangle",to:2093,vol:.08}); [84,88,91,96].forEach((n,i)=>bell(n,t+.35+i*.08,.6,.12)); }); },
  tick(){ play(t=>tone(1000,t,.06,{type:"square",vol:.05,echo:false,lp:3000})); }
};

/* ---------- Röst ---------- */
const synth=window.speechSynthesis;
let voices=[];
/* Röster identifieras med voiceURI: iOS har t.ex. två röster som båda heter "Alva" (standard och förbättrad). */
const vKey=v=>v.voiceURI||v.name;
function vQuality(v){
  const s=(v.voiceURI||"")+" "+v.name;
  if(/premium/i.test(s)) return "Premium";
  if(/enhanced|förbättrad|natural|neural|online/i.test(s)) return "Förbättrad";
  if(/compact|kompakt/i.test(s)) return "Standard";
  if(/siri/i.test(s)) return "Siri";
  return "";
}
function vLabel(v){
  const base=v.name.replace(/\s*\((enhanced|premium|förbättrad|compact)\)\s*/ig,"").replace(/^Microsoft\s+|\s*-\s*Swedish.*$/ig,"");
  const q=vQuality(v);
  return base+(q?` (${q})`:"")+(v.localService===false?" ☁️":"");
}
function loadVoices(){ if(synth) try{
  const seen=new Set(), all=synth.getVoices();
  voices=all.filter(v=>/^sv/i.test((v.lang||"").replace("_","-"))).filter(v=>{ const k=vKey(v); if(seen.has(k)) return false; seen.add(k); return true; });
  enVoices=all.filter(v=>/^en/i.test(v.lang||""));
}catch(e){} }
/* Engelsk röst för text inom «…» – helst brittisk, annars amerikansk, högsta kvalitet först */
let enVoices=[];
function enVoice(){
  if(!enVoices.length) loadVoices();
  if(!enVoices.length) return null;
  const q={Premium:6,"Förbättrad":5,Siri:3,"":1,Standard:0};
  const score=v=>(q[vQuality(v)]||0)+(/en[-_]GB/i.test(v.lang)?3:/en[-_]US/i.test(v.lang)?2:0)+(/google/i.test(v.name)?2:0)+(v.localService===false?0:1);
  return enVoices.slice().sort((a,b)=>score(b)-score(a))[0];
}
if(synth){ loadVoices(); if(synth.addEventListener) synth.addEventListener("voiceschanged",loadVoices); else synth.onvoiceschanged=loadVoices; }
function rankedVoices(){
  if(!voices.length) loadVoices();
  const q={Premium:6,"Förbättrad":5,Siri:3,"":1,Standard:0};
  const score=v=>(q[vQuality(v)]||0)+(/google/i.test(v.name)?2:0)+(/sofie|alva|klara|hillevi|mattias|oskar/i.test(v.name)?1:0);
  return voices.slice().sort((a,b)=>score(b)-score(a));
}
/* iPhone/iPad: Safari visar bara standardrösterna för webbsidor. Sätts ingen röst alls används
   i stället den svenska röst man valt under Inställningar → Hjälpmedel → Talat innehåll → Röster. */
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function bestVoice(alt){
  const list=rankedVoices();
  const chosen=list.find(v=>vKey(v)===S.voiceName)||list.find(v=>v.name===S.voiceName);
  if(IOS && !chosen && !(alt && list.length>1)) return null;
  const main=chosen||list[0]||null;
  if(alt && main && list.length>1){
    /* helst en röst med annat namn, annars en annan kvalitet av samma */
    const other=list.find(v=>v.name!==main.name)||list.find(v=>v!==main);
    return other||main;
  }
  return main;
}
/* Röstkaraktärer: samma röst med olika tonhöjd (p) och tempo (r). alt = använd en annan svensk röst om enheten har flera. */
const CHARS=[
  {id:"auto",   e:"🎮", n:"Spelets egen",  d:"Mumsi i åk 1–3, Rymdpiloten i åk 4–9"},
  {id:"vanlig", e:"🙂", n:"Berättaren",    p:1,   r:1,    s:"Hej! Nu pluggar vi tillsammans."},
  {id:"mumsi",  e:"👾", n:"Mumsi",         p:1.6, r:1.05, s:"Mums! Jag älskar att plugga. Mata mig med rätt svar!"},
  {id:"mus",    e:"🐭", n:"Pipmusen",      p:2,   r:1.2,  s:"Pip pip! Tre plus fyra är sju. Ost åt alla!"},
  {id:"pilot",  e:"👩‍🚀", n:"Rymdpiloten", p:1.1, r:1.08, alt:1, s:"Rymdpiloten här. Kurs mot nästa planet, tio sekunder kvar!"},
  {id:"robot",  e:"🤖", n:"Roboten",       p:0.4, r:0.85, s:"Bip bop. Beräkning klar. Svaret är fyrtiotvå."},
  {id:"troll",  e:"🧙", n:"Trollkarlen",   p:0.65,r:0.82, alt:1, s:"Abrakadabra! Med magiska multiplikationen blir sex gånger sju fyrtiotvå."},
  {id:"bjorn",  e:"🐻", n:"Brumbjörnen",   p:0.15,r:0.75, alt:1, s:"Brum brum. Jag har tio honungsburkar och äter tre. Då är sju kvar."},
  {id:"spoke",  e:"👻", n:"Spöket",        p:0.9, r:0.6,  s:"Buuu! Vågar du räkna med mig i mörkret?"}
];
const charById=id=>CHARS.find(c=>c.id===id)||CHARS[0];
function activeChar(){ let c=charById(S.char||"auto"); if(c.id==="auto") c=charById(C.ak&&C.ak<=3?"mumsi":"pilot"); return c; }
function speakable(h){
  if(C.amne && C.amne!=="ma")   /* språkspel: inga matteord, bara ta bort HTML */
    return String(h).replace(/<br\s*\/?>/g,". ").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&")
      .replace(/_{2,}/g," blank ").replace(/km²/g,"kvadratkilometer").replace(/(\d) (?=\d{3}(?!\d))/g,"$1").replace(/\s+/g," ").trim();
  return String(h)
    .replace(/<span class="frac"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g," $1 genom $2 ")
    .replace(/<sup>([^<]*)<\/sup>/g," upphöjt till $1 ")
    .replace(/<br\s*\/?>/g,". ").replace(/<[^>]+>/g," ")
    .replace(/&nbsp;/g," ").replace(/&lt;/g," mindre än ").replace(/&gt;/g," större än ").replace(/&amp;/g," och ")
    .replace(/cm²/g," kvadratcentimeter").replace(/cm³/g," kubikcentimeter").replace(/²/g," i kvadrat").replace(/³/g," i kubik")
    .replace(/(\d) (?=\d{3}(?!\d))/g,"$1")
    .replace(/·/g," gånger ").replace(/−/g," minus ").replace(/\+/g," plus ").replace(/=/g," är lika med ").replace(/√/g," roten ur ")
    .replace(/%/g," procent").replace(/≈/g," ungefär ").replace(/°/g," grader").replace(/π/g," pi ").replace(/\(/g,", parentes ").replace(/\)/g,", ")
    .replace(/(\d)\s*\/\s*(\d)/g,"$1 delat med $2").replace(/\s+/g," ").trim();
}
/* Delar upp text i svenska och engelska bitar: «…» läses med engelsk röst */
function segs(text){
  const out=[];
  String(text).split(/(«[^»]*»)/).forEach(p=>{
    if(!p) return;
    if(p[0]==="«"){ const t=p.slice(1,-1).trim(); if(t) out.push({en:true,t}); }
    else if(p.replace(/<[^>]+>/g,"").replace(/[\s.,!?:;–—"'()-]/g,"")) out.push({en:false,t:p});
  });
  return out;
}
function say(text,o={}){
  if(!synth || !text || (!S.voice && !o.force)) return;
  try{
    synth.cancel(); if(synth.paused) synth.resume();
    let ch=o.char?charById(o.char):activeChar();
    if(!o.char && !o.force && S.mix) ch=any(CHARS.filter(c=>c.id!=="auto"));
    const parts=segs(text);
    if(parts.length>1 || (parts[0]&&parts[0].en)){
      parts.forEach(p=>{
        const u=new SpeechSynthesisUtterance(p.en?p.t:speakable(p.t));
        u.lang=p.en?"en-GB":"sv-SE";
        const v=p.en?enVoice():(bestVoice(ch.alt)||(voiceFallback?rankedVoices()[0]:null));
        if(v) u.voice=v;
        u.rate=Math.min(2,S.rate*ch.r*(p.en?.95:1)); u.pitch=ch.p;
        synth.speak(u);
      });
      return;
    }
    const make=voice=>{ const u=new SpeechSynthesisUtterance(speakable(text)); u.lang="sv-SE";
      if(voice) u.voice=voice; u.rate=Math.min(2,S.rate*ch.r); u.pitch=ch.p; return u; };
    const v=bestVoice(ch.alt), u=make(v);
    /* Reserv: om iPhones valda röst inte fungerar i webbappar blir det tyst – försök då igen med en röst ur listan */
    if(!v){
      const fallback=rankedVoices()[0];
      if(fallback){
        let started=false, retried=false;
        const retry=()=>{ if(started||retried) return; retried=true; voiceFallback=true; try{ synth.cancel(); synth.speak(make(fallback)); }catch(e){} };
        u.onstart=()=>{ started=true; };
        u.onerror=e=>{ if(e.error!=="interrupted"&&e.error!=="canceled") retry(); };
        setTimeout(()=>{ if(!started && !synth.speaking) retry(); },1500);
      }
    }
    if(voiceFallback && !v){ const f=rankedVoices()[0]; if(f){ synth.speak(make(f)); return; } }
    synth.speak(u);
  }catch(e){}
}
let voiceFallback=false;
function hush(){ try{ if(synth) synth.cancel(); }catch(e){} }
const PRAISE_LOW=["Mums!","Smaskigt!","Rätt!","Jättebra!","Gott!","Wow!","Snyggt!","Toppen!","Du är grym!","Ja, precis!"];
const PRAISE_HIGH=["Rätt!","Snyggt!","Perfekt!","Klockrent!","Toppen!","Grymt!","Helt rätt!","Starkt!"];
const STREAK={3:"Tre rätt i rad!",5:"Fem i rad! Du är het!",7:"Sju i rad! Otroligt!",10:"Tio i rad! Du är en stjärna!"};
const STREAK_MA={10:"Tio i rad! Du är en mattestjärna!"}, STREAK_SV={10:"Tio i rad! Du är en språkstjärna!"}, STREAK_GE={10:"Tio i rad! Du är en geografistjärna!"};
/* Engelskaspelen berömmer på engelska (läses med engelsk röst) */
const PRAISE_EN=["«Great!»","«Well done!»","«Awesome!»","«Super!»","«Excellent!»","«Perfect!»","«Nice one!»","«You got it!»","«Brilliant!»"];
const STREAK_EN={3:"«Three in a row!»",5:"«Five in a row! You're on fire!»",7:"«Seven in a row! Amazing!»",10:"«Ten in a row! You're a star!»"};
const TRY=["Nästan! Försök igen.","Inte riktigt. Titta på tipset.","Ingen fara, försök igen!","Oj! Prova en gång till."];
const isStreak=n=>!!STREAK[n];
const praise=n=>{
  if(C.amne==="en") return STREAK_EN[n]||any(PRAISE_EN);
  return (C.amne==="sv"?STREAK_SV:C.amne==="ge"?STREAK_GE:STREAK_MA)[n]||STREAK[n]||any(C.ak&&C.ak<=3?PRAISE_LOW:PRAISE_HIGH);
};
const encourage=()=>any(TRY);
const plain=t=>String(t).replace(/[«»]/g,"");
const sk=()=>C.sk!=null?C.sk:C.ak;
const autoRead=()=>C.ak ? (S.autoRead[sk()]!=null ? !!S.autoRead[sk()] : C.ak<=2) : false;

/* ---------- Statistik ---------- */
const dkey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function loadStat(){ const s=LS.get(STKEY,{}); if(!s.g) s.g={}; if(!s.days) s.days={}; return s; }
function record(id,ok,ms){
  const s=loadStat(), g=s.g[sk()]=s.g[sk()]||{t:{}}, tp=C.topics.find(t=>t.id===id);
  const t=g.t[id]=g.t[id]||{n:0,ok:0,ms:0,r:""};
  t.name=tp?tp.name:id; t.n++; if(ok) t.ok++; t.ms+=Math.min(Math.max(ms||0,0),120000); t.r=(t.r+(ok?"1":"0")).slice(-20); t.last=Date.now();
  const d=dkey(new Date()); s.days[d]=(s.days[d]||0)+1;
  const keys=Object.keys(s.days).sort(); while(keys.length>90) delete s.days[keys.shift()];
  LS.set(STKEY,s);
}
function level(t){
  if(!t||!t.n) return {k:"none",e:"❔",l:"Inte provat",p:0};
  const p=t.r.split("").filter(c=>c==="1").length/t.r.length;
  if(t.n<5) return {k:"few",e:"🌱",l:"Spela lite mer",p};
  if(p>=.85) return {k:"strong",e:"💪",l:"Stark",p};
  if(p>=.6) return {k:"mid",e:"📈",l:"På gång",p};
  return {k:"weak",e:"🎯",l:"Öva mer",p};
}
function streakDays(s){ let n=0; const d=new Date(); if(!s.days[dkey(d)]) d.setDate(d.getDate()-1); while(s.days[dkey(d)]){ n++; d.setDate(d.getDate()-1); } return n; }
function weekHtml(s){
  const names=["sön","mån","tis","ons","tor","fre","lör"], days=[];
  for(let i=6;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i); days.push({n:s.days[dkey(d)]||0, l:i===0?"idag":names[d.getDay()]}); }
  const max=Math.max(10,...days.map(d=>d.n));
  return `<div class="ms-week">${days.map(d=>`<div class="ms-day"><span class="ms-dn">${d.n||""}</span><i style="height:${Math.round(d.n/max*100)}%"></i><small>${d.l}</small></div>`).join("")}</div>`;
}
const tile=(v,l)=>`<div class="ms-tile"><b>${v}</b><small>${l}</small></div>`;
const LVCOL={strong:"#2fb36d",mid:"#e39a12",weak:"#ef5466",few:"#5b8fd6",none:"#9a93a8"};
const ico=tp=>tp.color?`<span class="ms-orb" style="background:${tp.color}"></span>`:`<span class="ms-emo">${tp.icon||"📘"}</span>`;

/* ---------- Navigation (bakåtknappen på telefonen fungerar) ---------- */
const stack=[]; let ignore=0;
function push(name){ stack.push(name); try{ history.pushState({ms:stack.length},""); }catch(e){} }
function popTo(n){ const k=stack.length-n; if(k<=0) return; stack.length=n; ignore++; try{ history.go(-k); }catch(e){ ignore--; } }
addEventListener("popstate",()=>{
  if(ignore>0){ ignore--; return; }
  const name=stack.pop();
  if(name==="panel") closePanelUI();
  else if(name==="screen" && C.onBack) C.onBack();
});
function home(){ closePanelUI(true); popTo(0); }
function enterScreen(){ if(stack.indexOf("screen")<0) push("screen"); }

/* ---------- Paneler ---------- */
let panelEl=null, panelClose=null;
function openPanel(title,body,o={}){
  const replacing=!!panelEl, prev=panelClose;
  closePanelUI(true);
  panelEl=el(`<div class="ms-panel ${o.cls||""}" role="dialog" aria-modal="true" aria-label="${esc(title.replace(/<[^>]+>/g,""))}"><div class="ms-sheet"><div class="ms-head"><span>${title}</span><button class="ms-x" aria-label="Stäng">✕</button></div><div class="ms-body">${body}</div></div></div>`);
  document.body.appendChild(panelEl);
  panelEl.querySelector(".ms-x").onclick=closePanel;
  panelEl.addEventListener("click",e=>{ if(e.target===panelEl) closePanel(); });
  panelClose=o.onClose||(replacing?prev:null);
  if(!replacing) push("panel");
  return panelEl;
}
function closePanelUI(silent){
  if(!panelEl) return;
  panelEl.remove(); panelEl=null; hush();
  const f=panelClose; panelClose=null; if(!silent && f) f();
}
function closePanel(){
  const had=!!panelEl; closePanelUI();
  if(had && stack[stack.length-1]==="panel") popTo(stack.length-1);
}
document.addEventListener("keydown",e=>{ if(panelEl && e.key==="Escape"){ e.stopImmediatePropagation(); e.preventDefault(); closePanel(); } },true);
function wire(p){
  p.addEventListener("click",e=>{
    const b=e.target.closest("[data-play],[data-rule],[data-say]"); if(!b) return;
    if(b.dataset.play) goPlay(b.dataset.play);
    else if(b.dataset.rule) openRules(b.dataset.rule);
    else if(b.dataset.say) sayRule(b.dataset.say);
  });
}
function goPlay(id){
  if(!C.onPlay) return;
  closePanelUI(true);
  const si=stack.indexOf("screen");
  if(si>=0) popTo(si+1); else if(stack[stack.length-1]==="panel") stack[stack.length-1]="screen";
  C.onPlay(id);
}

/* ---------- Statistikpanel ---------- */
function topicRow(r){
  const t=r.t, lv=r.lv;
  return `<div class="ms-trow">${ico(r.tp)}<div class="ms-tmain">
    <div class="ms-tname">${esc(r.tp.name)} <span class="ms-tag ms-${lv.k}">${lv.e} ${lv.l}</span></div>
    <div class="ms-bar"><i style="width:${t?Math.round(lv.p*100):0}%;background:${LVCOL[lv.k]}"></i></div>
    <div class="ms-tsub">${t?`${t.n} svar · ${pct(lv.p)} rätt av de senaste ${Math.min(t.n,20)} · ${secs(t.ms/t.n)} per svar`:"Inte spelat än"}</div></div>
    <div class="ms-tbtns">${C.rules[r.tp.id]?`<button class="ms-ib" data-rule="${r.tp.id}" aria-label="Regel">📖</button>`:""}${C.onPlay?`<button class="ms-ib" data-play="${r.tp.id}" aria-label="Öva">▶</button>`:""}</div></div>`;
}
function openStats(){
  const s=loadStat(), g=s.g[sk()]||{t:{}};
  const rows=C.topics.map(tp=>{ const t=g.t[tp.id]; return {tp,t,lv:level(t)}; });
  const n=rows.reduce((a,r)=>a+(r.t?r.t.n:0),0), ok=rows.reduce((a,r)=>a+(r.t?r.t.ok:0),0), ms=rows.reduce((a,r)=>a+(r.t?r.t.ms:0),0);
  let h=`<div class="ms-tiles">${tile(n,"svar")}${tile(n?pct(ok/n):"–","rätt")}${tile(n?secs(ms/n):"–","per svar")}${tile(streakDays(s)+" 🔥","dagar i rad")}</div>`;
  h+=`<h3>Svar per dag (alla spel)</h3>${weekHtml(s)}`;
  if(!n) h+=`<h3>Starka och svaga områden</h3><div class="ms-empty">Spela en runda, så visas din statistik här! 🚀</div>`;
  else{
    const strong=rows.filter(r=>r.lv.k==="strong").sort((a,b)=>b.lv.p-a.lv.p);
    const weak=rows.filter(r=>r.lv.k==="weak"||r.lv.k==="mid").sort((a,b)=>a.lv.p-b.lv.p);
    h+=`<h3>💪 Starka områden</h3>`+(strong.length?`<div class="ms-callout">${strong.map(r=>`<span class="ms-chip">${esc(r.tp.name)} <small>${pct(r.lv.p)}</small></span>`).join("")}</div>`
      :`<div class="ms-empty">Inga än. Ett område blir starkt när du har minst 85 % rätt.</div>`);
    h+=`<h3>🎯 Öva mer på</h3>`+(weak.length?`<div class="ms-callout">${weak.slice(0,4).map(r=>`<button class="ms-chip ms-chipw" data-play="${r.tp.id}">▶ ${esc(r.tp.name)} <small>${pct(r.lv.p)}</small></button>`).join("")}</div>`
      :`<div class="ms-empty">Inget just nu – snyggt jobbat! 🌟</div>`);
  }
  h+=`<h3>Alla områden</h3>`+rows.map(topicRow).join("");
  h+=`<p class="ms-tsub" style="margin-top:12px">💪 Stark = minst 85 % rätt av de 20 senaste svaren. 📈 På gång = 60–84 %. 🎯 Öva mer = under 60 %. Bara första försöket på varje fråga räknas.</p>`;
  if(n) h+=`<div class="ms-row"><button class="ms-btn ghost" data-reset>🗑️ Nollställ statistiken för ${AM().n.toLowerCase()} åk ${C.ak}</button></div>`;
  const p=openPanel("📊 Statistik – "+AM().n+" åk "+C.ak,h);
  wire(p);
  const rb=p.querySelector("[data-reset]");
  if(rb) rb.onclick=()=>{ if(confirm("Vill du nollställa statistiken för "+AM().n.toLowerCase()+" i årskurs "+C.ak+"? Stjärnorna finns kvar.")){ const s2=loadStat(); delete s2.g[sk()]; LS.set(STKEY,s2); openStats(); } };
}

/* ---------- Regler ---------- */
function ruleHtml(tp,openId){
  const r=C.rules[tp.id];
  return `<details class="ms-rule" id="ms-rule-${tp.id}" ${tp.id===openId?"open":""}><summary>${ico(tp)} ${esc(tp.name)}</summary>
    <ul>${r.r.map(x=>`<li>${x}</li>`).join("")}</ul>
    ${r.ex&&r.ex.length?`<div class="ms-ex"><b>Exempel</b>${r.ex.map(x=>`<div>${x}</div>`).join("")}</div>`:""}
    <div class="ms-row"><button class="ms-btn ghost" data-say="${tp.id}">🔊 Läs upp</button>${C.onPlay?`<button class="ms-btn" data-play="${tp.id}">▶ Öva på det här</button>`:""}</div></details>`;
}
function openRules(id,o={}){
  const list=C.topics.filter(tp=>C.rules[tp.id]);
  const h=`<p class="ms-tsub" style="margin:0 0 10px">Tryck på ett område för att se reglerna och ett exempel.</p>`+
    (list.length?list.map(tp=>ruleHtml(tp,id)).join(""):`<div class="ms-empty">Inga regler här.</div>`);
  const p=openPanel("📖 "+AM().regler+" – åk "+C.ak,h,o);
  wire(p);
  if(id){ const d=p.querySelector("#ms-rule-"+id); if(d) setTimeout(()=>d.scrollIntoView({block:"start",behavior:"smooth"}),80); }
}
function sayRule(id){
  const r=C.rules[id], tp=C.topics.find(t=>t.id===id); if(!r) return;
  say((tp?tp.name+". ":"")+r.r.join(". ")+(r.ex&&r.ex.length?". Exempel: "+r.ex.join(". "):""),{force:true});
}

/* ---------- Inställningar ---------- */
function openSettings(o={}){
  loadVoices();
  const h=`
  <label class="ms-set"><span>🔔 Ljudeffekter<small>Pling, fanfarer och smaskljud</small></span><input type="checkbox" class="ms-sw" data-k="sfx" ${S.sfx?"checked":""}></label>
  <label class="ms-set"><span>🗣️ Röst och beröm<small>Spelet pratar och hejar på dig</small></span><input type="checkbox" class="ms-sw" data-k="voice" ${S.voice?"checked":""}></label>
  ${C.ak?`<label class="ms-set"><span>📢 Läs upp frågorna<small>Varje fråga läses upp automatiskt i åk ${C.ak}</small></span><input type="checkbox" class="ms-sw" data-k="auto" ${autoRead()?"checked":""}></label>`:""}
  <h3>🎭 Vem ska prata? <small style="text-transform:none;letter-spacing:0">(tryck för att lyssna)</small></h3>
  <div class="ms-chars">${CHARS.map(c=>`<button class="ms-char ${(S.char||"auto")===c.id?"sel":""}" data-c="${c.id}"><span class="ms-ce">${c.e}</span><b>${esc(c.n)}</b>${c.d?`<small>${esc(c.d)}</small>`:""}</button>`).join("")}</div>
  <label class="ms-set" style="margin-top:10px"><span>🎲 Blanda röster<small>Olika karaktärer turas om att berömma dig</small></span><input type="checkbox" class="ms-sw" data-k="mix" ${S.mix?"checked":""}></label>
  <div class="ms-set"><span>🐢 Hastighet</span><select class="ms-sel" data-k="rate">${[[.8,"Långsam"],[1,"Normal"],[1.15,"Snabb"]].map(([v,l])=>`<option value="${v}" ${S.rate==v?"selected":""}>${l}</option>`).join("")}</select></div>
  <div class="ms-set"><span>🎙️ Grundröst<small>${voices.length} svensk${voices.length===1?"":"a"} röst${voices.length===1?"":"er"} på enheten</small></span><select class="ms-sel" data-k="vname"><option value="">${IOS?"iPhones valda röst":"Automatisk"}</option>${voices.map(v=>`<option value="${esc(vKey(v))}" ${(vKey(v)===S.voiceName||v.name===S.voiceName)?"selected":""}>${esc(vLabel(v))}</option>`).join("")}</select></div>
  ${synth&&!voices.length?`<p class="ms-tsub">Ingen svensk röst hittades på den här enheten.</p>`:""}
  <details class="ms-rule" style="margin-top:8px"><summary>💡 Fler och bättre röster</summary><ul>
    <li><b>iPhone/iPad:</b> Inställningar → Hjälpmedel → under <i>Syn</i>: Uppläst innehåll (kan heta Talat innehåll) → Röster → Svenska. Hittar du det inte: sök på ”Uppläst” i Inställningar. Ladda ner och <b>markera</b> t.ex. Alva (Förbättrad), Klara eller Oskar. Välj sedan <b>iPhones valda röst</b> här under Grundröst. De nedladdade rösterna syns inte i listan – Apple visar dem inte för webbappar – men oftast använder appen ändå den röst du markerat.</li>
    <li><b>Android:</b> Inställningar → Hjälpmedel → Text till tal → Googles talmotor → Installera röstdata → Svenska. Välj bland flera röster.</li>
    <li><b>Dator:</b> Microsoft Edge har naturliga svenska röster (Sofie, Mattias, Hillevi).</li>
    <li>Ladda om spelet efteråt så dyker rösterna upp under Grundröst.</li></ul></details>
  <div class="ms-row"><button class="ms-btn" data-t="sfx">🎵 Testa ljudet</button><button class="ms-btn ghost" data-t="voice">🗣️ Testa rösten</button></div>
  <div class="ms-row" style="margin-top:6px"><button class="ms-btn ghost" data-t="diag">🔧 Felsök ljudet</button></div>
  <div id="ms-diag" class="ms-rule" style="display:none;font-size:13px;line-height:1.5"></div>`;
  const p=openPanel("⚙️ Ljud och röst",h,o);
  p.addEventListener("click",e=>{
    const b=e.target.closest("[data-c]"); if(!b) return;
    S.char=b.dataset.c; saveS();
    p.querySelectorAll(".ms-char").forEach(x=>x.classList.toggle("sel",x===b));
    const c=activeChar(); say(c.s,{force:true,char:c.id});
  });
  p.addEventListener("change",e=>{
    const k=e.target.dataset.k; if(!k) return;
    if(k==="sfx") S.sfx=e.target.checked; else if(k==="voice") S.voice=e.target.checked; else if(k==="auto") S.autoRead[sk()]=e.target.checked;
    else if(k==="mix") S.mix=e.target.checked;
    else if(k==="rate") S.rate=parseFloat(e.target.value); else if(k==="vname"){ S.voiceName=e.target.value; saveS(); const c=activeChar(); say(c.s,{force:true,char:c.id}); }
    saveS(); if(k==="sfx"&&S.sfx) sfx.good(1);
  });
  p.addEventListener("click",e=>{
    const t=e.target.closest("[data-t]"); if(!t) return;
    if(t.dataset.t==="sfx"){ const was=S.sfx; S.sfx=true; sfx.win(); S.sfx=was; }
    else if(t.dataset.t==="diag") diagnose(p.querySelector("#ms-diag"));
    else { const c=activeChar(); say(c.s,{force:true,char:c.id}); }
  });
}
/* Felsökning: spelar ett pip och en mening och visar vad enheten svarar. Inget skickas någonstans. */
async function diagnose(box){
  box.style.display="block";
  const rows=[], ok=b=>b?"✅":"❌";
  const show=()=>{ box.innerHTML=rows.map(r=>`<div>${r}</div>`).join(""); };
  rows.push(`${ok(S.sfx)} Ljudeffekter ${S.sfx?"på":"<b>avstängda</b>"} · ${ok(S.voice)} Röst ${S.voice?"på":"<b>avstängd</b>"}`); show();
  /* ljudeffekter */
  let state="saknas";
  try{ const was=S.sfx; S.sfx=true; ctx(); try{ await Promise.race([ac.resume(),new Promise(r=>setTimeout(r,800))]); }catch(e){}
       sfx.good(1); S.sfx=was; state=ac?ac.state:"saknas"; }catch(e){ state="fel: "+e.message; }
  rows.push(`${ok(state==="running")} Ljudmotor: ${state==="running"?"igång – hördes ett pling?":"<b>"+esc(state)+"</b>"}`); show();
  /* röst */
  if(!synth){ rows.push("❌ Webbläsaren saknar talfunktion"); show(); }
  else{
    if(!voices.length) loadVoices();
    rows.push(`${ok(voices.length>0)} Svenska röster: ${voices.length}${voices.length?" ("+voices.slice(0,4).map(v=>esc(vLabel(v))).join(", ")+")":""} · alla röster: ${synth.getVoices().length}`); show();
    const res=await new Promise(res=>{
      try{
        synth.cancel(); if(synth.paused) synth.resume();
        const u=new SpeechSynthesisUtterance("Ett, två, tre. Hörs jag?"); u.lang="sv-SE";
        const v=bestVoice(false); if(v) u.voice=v;
        let done=false; const end=r=>{ if(!done){ done=true; res(r); } };
        u.onstart=()=>end("startade"+(v?" ("+vLabel(v)+")":" (telefonens röst)"));
        u.onerror=e=>end("fel: "+e.error);
        setTimeout(()=>end("startade aldrig"+(synth.speaking?" (talet hänger sig)":"")),3000);
        synth.speak(u);
      }catch(e){ res("fel: "+e.message); }
    });
    rows.push(`${ok(res.startsWith("startade ("))} Rösten: <b>${esc(res)}</b>`); show();
  }
  const tips=[];
  if(!S.sfx||!S.voice) tips.push("Slå på Ljudeffekter och Röst ovan.");
  if(state!=="running") tips.push("Tryck en gång till på knappen. Hjälper det inte: stäng appen helt och öppna igen.");
  tips.push("Höj <b>medievolymen</b> med volymknapparna medan spelet är öppet (Android: inte ringvolymen). Kolla att ljudet inte går till ett Bluetooth-headset.");
  if(IOS) tips.push("iPhone: stäng av ljudlös-läget (knappen på sidan) och Fokus/Stör ej.");
  rows.push("<b>Tips:</b><br>"+tips.join("<br>")); show();
}

/* ---------- Paus ---------- */
function pause(o){
  const has=o.ruleId&&C.rules[o.ruleId];
  const p=openPanel("⏸ Paus",`<div class="ms-pause"><button class="ms-btn big" data-a="go">▶ Fortsätt spela</button>
    ${has?`<button class="ms-btn ghost big" data-a="rule">📖 Regeln för den här frågan</button>`:""}
    <button class="ms-btn ghost big" data-a="set">⚙️ Ljud och röst</button>
    <button class="ms-btn ghost big" data-a="quit">🏠 Avsluta rundan</button></div>`,{cls:"ms-small",onClose:o.onResume});
  p.addEventListener("click",e=>{
    const a=e.target.closest("[data-a]"); if(!a) return;
    const k=a.dataset.a;
    if(k==="go") closePanel(); else if(k==="rule") openRules(o.ruleId); else if(k==="set") openSettings();
    else if(k==="quit"){ panelClose=null; o.onQuit(); }
  });
}

/* ---------- Översikt (startsidan) ---------- */
function progress(sp){
  let stars=0; try{ const v=JSON.parse(localStorage.getItem(sp.key)||"{}"); stars=Object.values(v.stars||{}).reduce((a,b)=>a+b,0); }catch(e){}
  const g=loadStat().g[sp.sk]; let n=0, ok=0; if(g) Object.values(g.t).forEach(t=>{ n+=t.n; ok+=t.ok; });
  return {stars, max:sp.max, n, acc:n?ok/n:0};
}
function openOverview(){
  const s=loadStat(); let n=0, ok=0, ms=0; const strong=[], weak=[], grades=[];
  SPEL.forEach(sp=>{
    const g=s.g[sp.sk]; if(!g) return; let gn=0, gok=0;
    Object.entries(g.t).forEach(([id,t])=>{ gn+=t.n; gok+=t.ok; ms+=t.ms; const lv=level(t), it={sp,id,t,lv};
      if(lv.k==="strong") strong.push(it); else if(lv.k==="weak"||lv.k==="mid") weak.push(it); });
    n+=gn; ok+=gok; if(gn) grades.push({sp,gn,gok});
  });
  let h=`<div class="ms-tiles">${tile(n,"svar")}${tile(n?pct(ok/n):"–","rätt")}${tile(n?secs(ms/n):"–","per svar")}${tile(streakDays(s)+" 🔥","dagar i rad")}</div>`;
  h+=`<h3>Svar per dag</h3>${weekHtml(s)}`;
  if(!n) h+=`<h3>Spel</h3><div class="ms-empty">Välj ett spel och spela en runda, så visas din statistik här! 🚀</div>`;
  else{
    h+=`<h3>Spel</h3>`+grades.map(x=>`<a class="ms-grow" href="${C.base+x.sp.href}#statistik"><b>${x.sp.emoji} ${AM(x.sp).n} åk ${x.sp.ak} · ${esc(x.sp.spel)}</b><span>${x.gn} svar · ${pct(x.gok/x.gn)} rätt ›</span></a>`).join("");
    strong.sort((a,b)=>b.lv.p-a.lv.p); weak.sort((a,b)=>a.lv.p-b.lv.p);
    h+=`<h3>💪 Starka områden</h3>`+(strong.length?`<div class="ms-callout">${strong.slice(0,10).map(x=>`<span class="ms-chip">${esc(x.t.name)} <small>${AM(x.sp).n.toLowerCase()} åk ${x.sp.ak} · ${pct(x.lv.p)}</small></span>`).join("")}</div>`
      :`<div class="ms-empty">Inga än. Ett område blir starkt när du har minst 85 % rätt.</div>`);
    h+=`<h3>🎯 Öva mer på</h3>`+(weak.length?weak.slice(0,8).map(x=>`<div class="ms-trow"><div class="ms-tmain"><div class="ms-tname">${esc(x.t.name)} <span class="ms-tag ms-${x.lv.k}">${x.lv.e} ${x.lv.l}</span></div>
        <div class="ms-bar"><i style="width:${Math.round(x.lv.p*100)}%;background:${LVCOL[x.lv.k]}"></i></div><div class="ms-tsub"> ${AM(x.sp).n} åk ${x.sp.ak} · ${pct(x.lv.p)} rätt</div></div>
        <div class="ms-tbtns"><a class="ms-ib" href="${C.base+x.sp.href}#regel-${x.id}" aria-label="Regel">📖</a><a class="ms-ib" href="${C.base+x.sp.href}#ova-${x.id}" aria-label="Öva">▶</a></div></div>`).join("")
      :`<div class="ms-empty">Inget just nu – snyggt jobbat! 🌟</div>`);
  }
  openPanel("📊 Min statistik",h);
}

/* ---------- QR-kod (byte-läge, felkorrigering M, version 1–10) ---------- */
const QR=(()=>{
  const EC={1:[10,1,16],2:[16,1,28],3:[26,1,44],4:[18,2,32],5:[24,2,43],6:[16,4,27],7:[18,4,31],8:[22,2,38,2,39],9:[22,3,36,2,37],10:[26,4,43,1,44]};
  const AL={2:[6,18],3:[6,22],4:[6,26],5:[6,30],6:[6,34],7:[6,22,38],8:[6,24,42],9:[6,26,46],10:[6,28,50]};
  const EXP=new Array(512), LOG=new Array(256);
  { let x=1; for(let i=0;i<255;i++){ EXP[i]=x; LOG[x]=i; x<<=1; if(x&256) x^=0x11d; } for(let i=255;i<512;i++) EXP[i]=EXP[i-255]; }
  const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
  function rs(data,n){
    let g=[1];
    for(let i=0;i<n;i++){ const ng=new Array(g.length+1).fill(0); for(let j=0;j<g.length;j++){ ng[j]^=g[j]; ng[j+1]^=mul(g[j],EXP[i]); } g=ng; }
    const r=new Array(n).fill(0);
    for(const d of data){ const f=d^r.shift(); r.push(0); for(let j=0;j<n;j++) r[j]^=mul(g[j+1],f); }
    return r;
  }
  function encode(text){
    const bytes=Array.from(new TextEncoder().encode(text));
    let v=1, e, dc;
    for(;v<=10;v++){ e=EC[v]; dc=e[1]*e[2]+(e[3]||0)*(e[4]||0); if(12+bytes.length*8<=dc*8) break; }
    if(v>10) throw new Error("För lång text för QR-kod");
    const bits=[]; const put=(val,n)=>{ for(let i=n-1;i>=0;i--) bits.push((val>>>i)&1); };
    put(4,4); put(bytes.length,8); bytes.forEach(b=>put(b,8));
    put(0,Math.min(4,dc*8-bits.length)); while(bits.length%8) bits.push(0);
    const data=[]; for(let i=0;i<bits.length;i+=8){ let b=0; for(let j=0;j<8;j++) b=(b<<1)|bits[i+j]; data.push(b); }
    for(let p=0;data.length<dc;p++) data.push(p%2?0x11:0xEC);
    const blocks=[]; let k=0;
    const sizes=[]; for(let i=0;i<e[1];i++) sizes.push(e[2]); for(let i=0;i<(e[3]||0);i++) sizes.push(e[4]);
    sizes.forEach(s=>{ const d=data.slice(k,k+s); k+=s; blocks.push({d,ec:rs(d,e[0])}); });
    const cw=[]; const maxD=Math.max(...sizes);
    for(let i=0;i<maxD;i++) blocks.forEach(b=>{ if(i<b.d.length) cw.push(b.d[i]); });
    for(let i=0;i<e[0];i++) blocks.forEach(b=>cw.push(b.ec[i]));
    const N=17+4*v, M=[], F=[];
    for(let y=0;y<N;y++){ M.push(new Array(N).fill(false)); F.push(new Array(N).fill(false)); }
    const set=(x,y,d)=>{ M[y][x]=d; F[y][x]=true; };
    const finder=(cx,cy)=>{ for(let dy=-4;dy<=4;dy++) for(let dx=-4;dx<=4;dx++){ const x=cx+dx, y=cy+dy; if(x<0||y<0||x>=N||y>=N) continue;
      const d=Math.max(Math.abs(dx),Math.abs(dy)); set(x,y,d!==2&&d!==4); } };
    finder(3,3); finder(N-4,3); finder(3,N-4);
    for(let i=0;i<N;i++){ if(!F[6][i]) set(i,6,i%2===0); if(!F[i][6]) set(6,i,i%2===0); }
    const al=AL[v]||[];
    al.forEach(ay=>al.forEach(ax=>{ if((ax===6&&ay===6)||(ax===6&&ay===al[al.length-1])||(ay===6&&ax===al[al.length-1])) return;
      for(let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++) set(ax+dx,ay+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1); }));
    const fmt=mask=>{ const d=(0<<3)|mask; let r=d; for(let i=0;i<10;i++) r=(r<<1)^((r>>>9)*0x537); const b=((d<<10)|r)^0x5412;
      const g=i=>((b>>>i)&1)===1;
      for(let i=0;i<=5;i++) set(8,i,g(i)); set(8,7,g(6)); set(8,8,g(7)); set(7,8,g(8));
      for(let i=9;i<15;i++) set(14-i,8,g(i));
      for(let i=0;i<8;i++) set(N-1-i,8,g(i));
      for(let i=8;i<15;i++) set(8,N-15+i,g(i));
      set(8,N-8,true); };
    fmt(0);
    if(v>=7){ let r=v; for(let i=0;i<12;i++) r=(r<<1)^((r>>>11)*0x1F25); const b=(v<<12)|r;
      for(let i=0;i<18;i++){ const d=((b>>>i)&1)===1, a=N-11+i%3, c=Math.floor(i/3); set(a,c,d); set(c,a,d); } }
    let i=0;
    for(let right=N-1;right>=1;right-=2){ if(right===6) right=5;
      for(let vert=0;vert<N;vert++) for(let j=0;j<2;j++){ const x=right-j, up=((right+1)&2)===0, y=up?N-1-vert:vert;
        if(!F[y][x] && i<cw.length*8){ M[y][x]=((cw[i>>>3]>>>(7-(i&7)))&1)===1; i++; } } }
    const MASKS=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,
      (x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
    const apply=m=>{ for(let y=0;y<N;y++) for(let x=0;x<N;x++) if(!F[y][x] && MASKS[m](x,y)) M[y][x]=!M[y][x]; };
    const penalty=()=>{ let p=0, dark=0;
      for(let a=0;a<N;a++){ let rr=1, rc=1;
        for(let b=1;b<N;b++){ if(M[a][b]===M[a][b-1]){ rr++; if(rr===5) p+=3; else if(rr>5) p++; } else rr=1;
                              if(M[b][a]===M[b-1][a]){ rc++; if(rc===5) p+=3; else if(rc>5) p++; } else rc=1; } }
      for(let y=0;y<N-1;y++) for(let x=0;x<N-1;x++){ const c=M[y][x]; if(c===M[y][x+1]&&c===M[y+1][x]&&c===M[y+1][x+1]) p+=3; }
      for(let y=0;y<N;y++) for(let x=0;x<N;x++) if(M[y][x]) dark++;
      return p+Math.floor(Math.abs(dark*20-N*N*10)/(N*N))*10; };
    let best=0, bestP=Infinity;
    for(let m=0;m<8;m++){ apply(m); fmt(m); const p=penalty(); if(p<bestP){ bestP=p; best=m; } apply(m); }
    apply(best); fmt(best);
    return M;
  }
  function svg(text){
    const M=encode(text), N=M.length, q=4; let d="";
    for(let y=0;y<N;y++) for(let x=0;x<N;x++) if(M[y][x]) d+=`M${x+q} ${y+q}h1v1h-1z`;
    return `<svg viewBox="0 0 ${N+2*q} ${N+2*q}" shape-rendering="crispEdges" role="img" aria-label="QR-kod till appen"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
  }
  return {encode, svg};
})();

/* ---------- Dela appen ---------- */
function shareUrl(){ return new URL(C.base||"./", location.href).href; }
function openShare(){
  const url=shareUrl();
  let qr=""; try{ qr=QR.svg(url); }catch(e){ qr=""; }
  const h=`<div class="ms-share">
    ${qr?`<div class="ms-qr">${qr}</div><p class="ms-tsub" style="text-align:center;margin:8px 0 14px">Låt någon skanna koden med mobilkameran.</p>`:""}
    <div class="ms-link">${esc(url)}</div>
    <div class="ms-row" style="justify-content:center">
      ${navigator.share?`<button class="ms-btn" data-s="share">📤 Dela länken</button>`:""}
      <button class="ms-btn ghost" data-s="copy">📋 Kopiera länken</button>
    </div>
    <p class="ms-tsub" id="ms-sharemsg" style="text-align:center;min-height:18px"></p>
    <p class="ms-tsub">Appen är gratis och kräver inget konto. Den samlar inte in något – stjärnor och statistik sparas bara på varje persons egen enhet.</p></div>`;
  const p=openPanel("📤 Dela appen",h,{cls:"ms-small"});
  const msg=t=>{ const m=p.querySelector("#ms-sharemsg"); if(m) m.textContent=t; };
  p.addEventListener("click",async e=>{
    const b=e.target.closest("[data-s]"); if(!b) return;
    if(b.dataset.s==="share"){ try{ await navigator.share({title:"Pluggspel", text:"Roliga spel i matte, svenska, engelska och geografi för årskurs 1–9", url}); }catch(err){} }
    else{
      let ok=false;
      try{ await navigator.clipboard.writeText(url); ok=true; }catch(err){}
      if(!ok){ const r=document.createRange(), box=p.querySelector(".ms-link"); r.selectNodeContents(box); const s=getSelection(); s.removeAllRanges(); s.addRange(r); try{ ok=document.execCommand("copy"); }catch(err){} }
      msg(ok?"✅ Länken är kopierad!":"Markera länken ovan och kopiera den.");
    }
  });
}

/* ---------- Meny och årskursväljare ---------- */
function mountNav(startEl){
  /* bläddra inom samma ämne; listan visar alla ämnen grupperade */
  const L=SPEL.filter(s=>s.amne===C.amne), i=L.findIndex(s=>s.ak===C.ak), prev=L[i-1], next=L[i+1];
  const opts=Object.keys(AMNEN).map(a=>{ const g=SPEL.filter(s=>s.amne===a); if(!g.length) return "";
    return `<optgroup label="${AMNEN[a].e} ${AMNEN[a].n}">${g.map(s=>`<option value="${s.href}" ${String(s.sk)===String(sk())?"selected":""}>${AMNEN[a].n} åk ${s.ak} · ${esc(s.spel)}</option>`).join("")}</optgroup>`; }).join("");
  const bar=el(`<div class="ms-grades">
    ${prev?`<a class="ms-gbtn" href="${C.base+prev.href}">‹ åk ${prev.ak}</a>`:`<span class="ms-gsp"></span>`}
    <select aria-label="Byt spel">${opts}</select>
    ${next?`<a class="ms-gbtn" href="${C.base+next.href}">åk ${next.ak} ›</a>`:`<span class="ms-gsp"></span>`}</div>`);
  bar.querySelector("select").onchange=e=>{ location.href=C.base+e.target.value; };
  startEl.insertBefore(bar,startEl.firstChild);
  const nav=el(`<nav class="ms-nav" aria-label="Meny"><a href="${C.base}index.html">🏠<span>Alla spel</span></a><button data-n="stats">📊<span>Statistik</span></button><button data-n="rules">📖<span>Regler</span></button><button data-n="set">⚙️<span>Ljud</span></button></nav>`);
  nav.addEventListener("click",e=>{ const b=e.target.closest("[data-n]"); if(!b) return;
    if(b.dataset.n==="stats") openStats(); else if(b.dataset.n==="rules") openRules(); else openSettings(); });
  startEl.appendChild(nav); startEl.classList.add("ms-hasnav");
}
function handleHash(){
  const h=decodeURIComponent(location.hash.slice(1)); if(!h) return;
  try{ history.replaceState(null,"",location.pathname+location.search); }catch(e){}
  if(!C.ak){ if(h==="statistik") openOverview(); else if(h==="installningar") openSettings(); else if(h==="dela") openShare(); return; }
  if(h==="statistik") openStats(); else if(h==="regler") openRules(); else if(h==="installningar") openSettings();
  else if(h.indexOf("regel-")===0) openRules(h.slice(6));
  else if(h.indexOf("ova-")===0 && C.onPlay) C.onPlay(h.slice(4));
}

/* ---------- Stil ---------- */
const css=`
.ms-panel{position:fixed;inset:0;z-index:1000;background:rgba(8,6,28,.55);display:flex;align-items:flex-end;justify-content:center;animation:msFade .18s ease-out;font-size:16px;text-align:left}
.ms-sheet{background:var(--ms-bg);color:var(--ms-ink);width:100%;max-width:720px;max-height:92vh;max-height:92dvh;border-radius:26px 26px 0 0;display:flex;flex-direction:column;box-shadow:0 -12px 40px rgba(0,0,0,.35);animation:msUp .25s cubic-bezier(.2,1.2,.4,1);padding-bottom:env(safe-area-inset-bottom)}
@media (min-width:760px){.ms-panel{align-items:center;padding:20px}.ms-sheet{border-radius:26px;max-height:88vh}}
.ms-small .ms-sheet{max-width:420px}
.ms-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 18px 10px;font-size:21px;font-weight:bold}
.ms-x{flex:none;border:none;background:var(--ms-card);color:var(--ms-ink);width:42px;height:42px;border-radius:50%;font-size:18px;cursor:pointer}
.ms-body{overflow:auto;padding:2px 18px 22px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
.ms-body h3{font-size:14px;margin:20px 0 8px;color:var(--ms-muted);text-transform:uppercase;letter-spacing:1px}
.ms-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.ms-tile{background:var(--ms-card);border-radius:16px;padding:10px 6px;text-align:center}
.ms-tile b{display:block;font-size:22px}
.ms-tile small{color:var(--ms-muted);font-size:12px}
@media (max-width:480px){.ms-tiles{grid-template-columns:repeat(2,1fr)}}
.ms-week{display:flex;gap:6px;align-items:flex-end;height:120px;background:var(--ms-card);border-radius:16px;padding:10px 10px 6px}
.ms-day{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:3px}
.ms-day i{display:block;width:100%;max-width:34px;min-height:3px;border-radius:8px 8px 3px 3px;background:var(--ms-accent)}
.ms-day small{font-size:11px;color:var(--ms-muted)}
.ms-dn{font-size:11px;font-weight:bold}
.ms-trow{display:flex;gap:10px;align-items:center;padding:10px;border-radius:16px;background:var(--ms-card);margin-bottom:8px}
.ms-emo{font-size:26px;flex:none;width:36px;text-align:center}
.ms-orb{flex:none;width:32px;height:32px;border-radius:50%;margin:0 2px;box-shadow:inset -5px -5px 0 rgba(0,0,0,.25)}
.ms-tmain{flex:1;min-width:0}
.ms-tname{font-weight:bold;font-size:16px;display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center}
.ms-tag{font-size:12px;font-weight:bold;padding:2px 8px;border-radius:999px;color:#fff}
.ms-strong{background:#2fb36d}.ms-mid{background:#d98d0b}.ms-weak{background:#e8455a}.ms-few{background:#4f83cc}.ms-none{background:#8f88a0}
.ms-bar{height:9px;border-radius:6px;background:rgba(128,128,160,.22);overflow:hidden;margin:6px 0 3px}
.ms-bar i{display:block;height:100%;border-radius:6px}
.ms-tsub{font-size:12px;color:var(--ms-muted);line-height:1.4}
.ms-tbtns{display:flex;gap:6px;flex:none}
.ms-ib{border:none;width:42px;height:42px;border-radius:12px;background:var(--ms-bg);color:var(--ms-ink);font-size:17px;cursor:pointer;box-shadow:0 2px 0 rgba(0,0,0,.14);display:grid;place-items:center;text-decoration:none;font-family:inherit}
.ms-btn{border:none;border-radius:14px;padding:11px 16px;font:inherit;font-weight:bold;font-size:16px;cursor:pointer;background:var(--ms-accent);color:var(--ms-onaccent);box-shadow:0 4px 0 rgba(0,0,0,.18)}
.ms-btn.ghost{background:var(--ms-card);color:var(--ms-ink)}
.ms-btn.big{width:100%;font-size:19px;padding:14px}
.ms-btn:active{transform:translateY(2px)}
.ms-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.ms-pause{display:flex;flex-direction:column;gap:10px;padding:6px 0}
.ms-callout{display:flex;flex-wrap:wrap;gap:8px}
.ms-chip{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;background:var(--ms-card);color:var(--ms-ink);font:inherit;font-size:14px;font-weight:bold;text-decoration:none;border:none}
.ms-chipw{cursor:pointer;border:2px solid #e8455a}
.ms-chip small{font-weight:normal;color:var(--ms-muted)}
.ms-empty{background:var(--ms-card);border-radius:16px;padding:16px;text-align:center;color:var(--ms-muted)}
.ms-rule{background:var(--ms-card);border-radius:16px;margin-bottom:10px;overflow:hidden;scroll-margin-top:8px}
.ms-rule summary{list-style:none;cursor:pointer;padding:12px 14px;font-weight:bold;font-size:17px;display:flex;align-items:center;gap:10px}
.ms-rule summary::-webkit-details-marker{display:none}
.ms-rule summary::after{content:"›";margin-left:auto;font-size:24px;transition:transform .2s}
.ms-rule[open] summary::after{transform:rotate(90deg)}
.ms-rule ul{margin:0;padding:0 16px 0 34px;line-height:1.6}
.ms-rule li{margin-bottom:6px}
.ms-ex{margin:10px 14px 0;padding:10px 12px;border-radius:12px;background:var(--ms-bg);border-left:4px solid var(--ms-accent);line-height:1.7}
.ms-ex b{display:block;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:var(--ms-muted)}
.ms-rule .ms-row{padding:0 14px 14px}
.ms-set{display:flex;align-items:center;gap:12px;padding:12px;background:var(--ms-card);border-radius:14px;margin-bottom:8px;cursor:pointer;font-weight:bold}
.ms-set>span{flex:1}
.ms-set small{display:block;font-weight:normal;color:var(--ms-muted);font-size:13px}
.ms-sw{appearance:none;-webkit-appearance:none;width:52px;height:30px;border-radius:15px;background:rgba(128,128,160,.45);position:relative;cursor:pointer;flex:none;transition:background .2s;margin:0}
.ms-sw::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.ms-sw:checked{background:var(--ms-accent)}.ms-sw:checked::after{left:25px}
.ms-sel{font:inherit;font-size:15px;padding:8px;border-radius:10px;border:1px solid var(--ms-line);background:var(--ms-bg);color:var(--ms-ink);max-width:55%}
.ms-sel option,.ms-grades option{color:#222;background:#fff}
.ms-nav{position:fixed;left:50%;transform:translateX(-50%);bottom:0;z-index:50;width:100%;max-width:560px;display:grid;grid-template-columns:repeat(4,1fr);background:var(--ms-navbg);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-radius:22px 22px 0 0;box-shadow:0 -4px 20px rgba(0,0,0,.18);padding:6px 6px calc(6px + env(safe-area-inset-bottom))}
.ms-nav a,.ms-nav button{border:none;background:none;color:var(--ms-ink);font:inherit;font-size:24px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 0;text-decoration:none;cursor:pointer;border-radius:14px}
.ms-nav span{font-size:12px;font-weight:bold}
.ms-nav a:active,.ms-nav button:active{background:var(--ms-card)}
.ms-hasnav{padding-bottom:calc(96px + env(safe-area-inset-bottom)) !important}
.ms-grades{display:flex;gap:8px;align-items:center;justify-content:center;width:100%;max-width:560px;margin:0 0 6px}
.ms-gbtn{flex:none;width:60px;text-align:center;text-decoration:none;color:var(--ms-ink);background:var(--ms-navbg);padding:9px 4px;border-radius:12px;font-weight:bold;font-size:13px;box-shadow:0 2px 0 rgba(0,0,0,.12)}
.ms-gsp{flex:none;width:60px}
.ms-grades select{flex:1;min-width:0;font:inherit;font-weight:bold;font-size:14px;padding:9px 6px;border-radius:12px;border:none;background:var(--ms-navbg);color:var(--ms-ink);box-shadow:0 2px 0 rgba(0,0,0,.12)}
.ms-rulebtn{border:none;border-radius:999px;padding:6px 12px;margin:4px 0 0 6px;font:inherit;font-size:14px;font-weight:bold;cursor:pointer;background:var(--ms-accent);color:var(--ms-onaccent);vertical-align:middle}
.ms-chars{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.ms-char{border:3px solid transparent;border-radius:16px;background:var(--ms-card);color:var(--ms-ink);font:inherit;padding:10px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center}
.ms-char b{font-size:13px}
.ms-char small{font-size:10px;color:var(--ms-muted);line-height:1.2}
.ms-ce{font-size:30px;line-height:1.1}
.ms-char.sel{border-color:var(--ms-accent)}
.ms-char:active{transform:scale(.95)}
.ms-qr{width:min(260px,70vw);margin:4px auto 0;border-radius:14px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.15)}
.ms-qr svg{display:block;width:100%;height:auto}
.ms-link{background:var(--ms-card);border-radius:12px;padding:10px 12px;text-align:center;font-weight:bold;word-break:break-all;user-select:all;-webkit-user-select:all}
.ms-grow{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:12px;border-radius:14px;background:var(--ms-card);margin-bottom:8px;text-decoration:none;color:inherit}
.ms-grow span{color:var(--ms-muted);font-size:13px;text-align:right}
@keyframes msFade{from{opacity:0}}@keyframes msUp{from{transform:translateY(40px)}}
@media (prefers-reduced-motion:reduce){.ms-panel,.ms-sheet{animation:none}}
`;
const st=document.createElement("style"); st.textContent=css; document.head.appendChild(st);

function init(o){
  Object.assign(C,o);
  if(C.ak){ try{ localStorage.setItem("pluggspel-amne",C.amne||"ma"); }catch(e){} }
  const dark=C.theme==="dark", r=document.documentElement.style;
  const v=dark?{bg:"#121b40",ink:"#eaf2ff",muted:"#9fb3d9",card:"rgba(255,255,255,.07)",line:"rgba(140,170,255,.25)",navbg:"rgba(18,27,64,.92)",on:"#071028"}
              :{bg:"#ffffff",ink:"#2f2346",muted:"#6f6385",card:"#f3eefb",line:"#e3dcf0",navbg:"rgba(255,255,255,.92)",on:"#ffffff"};
  r.setProperty("--ms-bg",v.bg); r.setProperty("--ms-ink",v.ink); r.setProperty("--ms-muted",v.muted); r.setProperty("--ms-card",v.card);
  r.setProperty("--ms-line",v.line); r.setProperty("--ms-navbg",v.navbg); r.setProperty("--ms-accent",C.accent); r.setProperty("--ms-onaccent",v.on);
  if(C.startEl) mountNav(C.startEl);
  document.addEventListener("click",e=>{ const b=e.target.closest("button,a,.world,.planet"); if(b && !b.closest(".food,.choice,.key,.ms-sw")) sfx.tap(); },true);
  handleHash();
}

return {init, sfx, say, hush, praise, encourage, isStreak, autoRead, record, level, home, enterScreen,
        openStats, openRules, openSettings, openOverview, openShare, QR, pause, progress, isOpen:()=>!!panelEl, SPEL, AMNEN, plain};
})();
