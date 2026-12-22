/* ---------- Geografi åk 2 ---------- */
const G2_FYRA = ["norr","öster","söder","väster"];
const G2_STRECK = GE_rader(`
🌅 | Var går solen upp? | öster | väster | norr | Solen går upp på morgonen.
🌇 | Var går solen ner? | väster | öster | norr | Mitt emot där den gick upp.
☀️ | Var står solen mitt på dagen i Sverige? | söder | norr | öster | Åt det varma hållet.
🧭 | Vart pekar kompassens röda nål? | norr | söder | väster | Det står N på kompassen.
🗺️ | Vad är uppåt på de flesta kartor? | norr | söder | öster | Samma håll som kompassen pekar.
🗺️ | Vad är neråt på de flesta kartor? | söder | norr | väster | Motsatsen till norr.
🗺️ | Vad är till höger på de flesta kartor? | öster | väster | söder | Där solen går upp.
🗺️ | Vad är till vänster på de flesta kartor? | väster | öster | norr | Där solen går ner.
🐧 | Var ligger Sydpolen? | längst söderut | längst norrut | längst österut | Syd är samma sak som söder.
🐻‍❄️ | Var ligger Nordpolen? | längst norrut | längst söderut | längst västerut | Nord är samma sak som norr.
`);
const G2_VARLD = GE_rader(`
🌍 | Vilken världsdel ligger Sverige i? | Europa | Asien | Afrika | Vi har Norge och Danmark nära oss.
🐧 | Vilken världsdel är täckt av is? | Antarktis | Afrika | Europa | Den ligger vid Sydpolen.
🌏 | Vilken världsdel är störst? | Asien | Europa | Oceanien | Där ligger Kina och Indien.
🦘 | Vilken världsdel ligger Australien i? | Oceanien | Europa | Afrika | Där hoppar känguruer.
🔢 | Hur många världsdelar brukar man räkna? | sju | tre | tolv | Lika många som veckodagarna.
🗽 | Vilken världsdel ligger USA i? | Nordamerika | Asien | Europa | Den ligger norr om Sydamerika.
🐫 | I vilken världsdel ligger Egypten? | Afrika | Oceanien | Sydamerika | Där finns Sahara också.
⚽ | I vilken världsdel ligger Brasilien? | Sydamerika | Asien | Europa | Där rinner Amazonfloden.
🍣 | I vilken världsdel ligger Japan? | Asien | Afrika | Oceanien | Samma världsdel som Kina.
`);
const G2_KARTA = GE_rader(`
🔵 | Vad betyder blått på kartan? | vatten | skog | väg | Sjöar och hav.
🟢 | Vad brukar grönt vara på en karta? | skog eller låglänt mark | vatten | snö | Tänk på gräs och träd.
🟤 | Vad brukar brunt vara på en karta? | berg | hav | sjö | Högt upp är marken stenig.
🗺️ | Vad heter rutan som förklarar kartans tecken? | teckenförklaring | innehåll | rubrik | Den förklarar tecknen.
📏 | Vad visar kartans skala? | hur mycket mindre kartan är | vem som ritat | vad den kostar | Kartan är mindre än verkligheten.
📖 | Vad heter en bok full med kartor? | atlas | roman | dagbok | Ordet börjar på A.
➖ | Vad kan en smal blå linje vara? | en å | ett berg | ett hus | Blått är vatten.
🌐 | Vad är en jordglob? | en rund karta av jorden | en leksaksboll | en lampa | Den har samma form som jorden.
🏙️ | Vad är ofta en prick på en karta? | en stad | ett hav | en skog | Ju större prick, desto fler bor där.
✏️ | Du ritar ditt rum sett uppifrån. Vad har du ritat? | en karta | ett porträtt | en serie | Fågelperspektiv!
🐦 | Vad kallas det att se något rakt uppifrån? | fågelperspektiv | grodperspektiv | sidovy | Tänk på vem som flyger.
🧭 | Vad visar pilen med ett N på en karta? | var norr är | var man bor | var maten finns | N som i …
🚧 | Vad heter linjen mellan två länder? | gräns | bro | strand | Där tar ett land slut.
⭐ | Vad heter staden där ett land styrs? | huvudstad | by | hamnstad | Stockholm är en sådan.
📱 | Vad kan visa vägen i mobilen? | GPS | kamera | klocka | Den tar hjälp av satelliter.
`);
const G2_DJUR = [["🦘 kängurun","Oceanien"],["🐨 koalan","Oceanien"],["🥚 näbbdjuret","Oceanien"],["🐤 kivifågeln","Oceanien"],["🐼 jättepandan","Asien"],["🐅 tigern","Asien"],["🦧 orangutangen","Asien"],
  ["🦒 giraffen","Afrika"],["🦓 zebran","Afrika"],["🦍 gorillan","Afrika"],["🦛 flodhästen","Afrika"],["🐧 kejsarpingvinen","Antarktis"],["🦙 laman","Sydamerika"],["🐜 jättemyrsloken","Sydamerika"],["🐟 pirayan","Sydamerika"],["🐻 grizzlybjörnen","Nordamerika"],["🐿️ präriehunden","Nordamerika"]];
const G2_SVE = GE_rader(`
👑 | Vad heter Sveriges huvudstad? | Stockholm | Göteborg | Malmö | Där bor kungen.
⛰️ | Vad heter Sveriges högsta berg? | Kebnekaise | Åreskutan | Omberg | Det ligger i Lappland.
💧 | Vad heter Sveriges största sjö? | Vänern | Vättern | Mälaren | Den slutar på -nern.
🏝️ | Vad heter Sveriges största ö? | Gotland | Öland | Orust | Där ligger Visby.
⬅️ | Vilket land ligger väster om Sverige? | Norge | Finland | Tyskland | Där finns många fjordar.
➡️ | Vilket land ligger öster om Sverige? | Finland | Norge | Danmark | Där bor Mumin.
🌉 | Vilket land går Öresundsbron till? | Danmark | Finland | Norge | Där finns Legoland.
🌊 | Vad heter havet öster om Sverige? | Östersjön | Medelhavet | Västerhavet | Öst finns i namnet.
❄️ | Var i Sverige är det mest snö? | i norr | i söder | i Malmö | Där finns fjällen.
☀️ | När skiner solen hela natten i norr? | på sommaren | på vintern | på hösten | Det kallas midnattssol.
🌌 | Vad kallas ljusen på himlen i norr? | norrsken | regnbåge | blixtar | Norr finns i namnet.
🫎 | Vilket djur kallas skogens konung? | älgen | räven | björnen | Den har stora horn.
🦌 | Vilka djur sköter många samer? | renar | kor | grisar | De har horn och bor i fjällen.
🚢 | Vilken stad ligger på västkusten? | Göteborg | Stockholm | Umeå | Där finns Liseberg.
🌲 | Vad är mest av Sveriges mark? | skog | öken | stad | Där växer granar och tallar.
`);
const G2_VATTEN = GE_rader(`
☀️ | Vad gör solen med vattnet i sjön? | det avdunstar | det blir salt | det blir sand | Det blir ånga i luften.
☁️ | Vad är moln gjorda av? | små vattendroppar | bomull | rök | De kan bli regn.
🌧️ | Vart rinner regnet till slut? | till havet | till månen | till solen | Bäck, å, flod …
🧊 | Vad blir is när den smälter? | vatten | sten | luft | Prova med en isbit.
🏞️ | Vad heter ett litet vatten som rinner? | bäck | hav | berg | Den är mindre än en å.
🌊 | Vilket vatten kan man inte dricka? | havsvatten | kranvatten | källvatten | Det är för salt.
🚰 | Var kommer kranvattnet ofta från? | en sjö eller grundvatten | havet | molnen | Det renas innan vi dricker det.
🌱 | Vad behöver växter? | vatten och ljus | godis | mörker | Tänk på blomman i fönstret.
🕳️ | Vad heter vattnet nere i marken? | grundvatten | saltvatten | badvatten | Man kan gräva en brunn dit.
🌾 | Vad händer om det aldrig regnar? | det blir torka | det blir snö | det blir översvämning | Marken spricker.
🌊 | Vad kan hända om det regnar jättemycket? | översvämning | torka | frost | Vattnet stiger.
🔄 | Vad heter vattnets resa runt, runt? | vattnets kretslopp | vattnets tävling | vattnets lov | Den tar aldrig slut.
⛰️ | Åt vilket håll rinner en bäck? | neråt | uppåt | runt | Vatten rinner alltid mot lägre mark.
🐟 | Var lever gäddan? | i sjön | i öknen | i molnen | Gäddan är en fisk.
💧 | Hur sparar du vatten? | stänger av kranen | låter kranen rinna | badar flera gånger | När du borstar tänderna!
`);
const WORLDS = [
  {id:"ge2_streck", icon:"🧭", name:"Väderstrecken", desc:"Norr, söder, öster, väster", gen(){
    const t = Math.random();
    if (t < .35) return GE_radL(G2_STRECK);
    const i = rnd(0, 3);
    if (t < .6) return GE_L("Åt vilket håll pekar den röda pilen?", G2_FYRA[i], G2_FYRA, "Börja vid N, norr. Gå sedan åt höger: öster, söder, väster.", GE_kompass(i * 2));
    if (t < .75) return GE_L(`Vad är motsatsen till <b>${G2_FYRA[i]}</b>?`, G2_FYRA[(i + 2) % 4], G2_FYRA.filter((x, k) => k !== i), "Tänk rakt över på kompassen.", "🧭");
    const h = Math.random() < .5; return GE_L(`Du går mot <b>${G2_FYRA[i]}</b> och svänger åt <b>${h ? "höger" : "vänster"}</b>. Vart går du nu?`, G2_FYRA[(i + (h ? 1 : 3)) % 4], G2_FYRA.filter((x, k) => k !== i), "Rita ett kors med N, Ö, S och V.", "🚶"); }},
  {id:"ge2_varld", icon:"🌍", name:"Världsdelarna", desc:"Sju stora delar av jorden", gen(){
    if (Math.random() < .45) return GE_radL(G2_VARLD);
    const v = pick(Object.keys(GE_VKONT)); return GE_L("Vilken världsdel är röd?", v, Object.keys(GE_VKONT), "Titta i 📖 Regler om du är osäker.", GE_varld({mark:v})); }},
  {id:"ge2_karta", icon:"🗺️", name:"Läsa kartan", desc:"Färger och tecken", gen(){ return GE_radL(G2_KARTA); }},
  {id:"ge2_djur", icon:"🦒", name:"Var bor djuren?", desc:"Djur i olika världsdelar", gen(){
    const [d, v] = pick(G2_DJUR), i = d.indexOf(" "), n = d.slice(i + 1); return GE_L(`Var lever <b>${n}</b> vilt?`, v, ["Afrika","Asien","Europa","Sydamerika","Nordamerika","Oceanien","Antarktis"], `Djuret lever i samma världsdel som ${({Oceanien:"landet Australien eller Nya Zeeland", Asien:"landet Kina eller Indonesien", Afrika:"landet Kenya eller Kongo", Antarktis:"Sydpolen", Sydamerika:"landet Peru eller Brasilien", Nordamerika:"landet USA"})[v]}.`, d.slice(0, i)); }},
  {id:"ge2_sverige", icon:"👑", name:"Vårt land", desc:"Sverige och grannarna", gen(){ return GE_radL(G2_SVE); }},
  {id:"ge2_vatten", icon:"💧", name:"Vattnets resa", desc:"Regn, moln och hav", gen(){ return GE_radL(G2_VATTEN); }}
];
