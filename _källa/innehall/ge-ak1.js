/* ---------- Geografi åk 1 ---------- */
const G1_NATUR = GE_rader(`
🏔️ | Vad är det här? | berg | sjö | åker | Det är högt och ofta snö på toppen.
🏝️ | Vad är det här? | ö | skog | berg | Det är vatten runt om.
🌋 | Vad är det här? | vulkan | strand | sjö | Den kan spruta lava.
🏜️ | Vad är det här? | öken | hav | skog | Det är torrt och mycket sand.
🌲🌲🌲 | Vad är det här? | skog | öken | strand | Här växer många träd.
🏖️ | Vad är det här? | strand | berg | skog | Här kan man bygga sandslott.
🌊 | Vad är det här? | hav | åker | berg | Det är stort och har vågor.
🌾 | Vad är det här? | åker | hav | öken | Här odlar bonden säd.
💧 | Vatten med land runt om heter … | sjö | berg | åker | Man kan bada och fiska i den.
🌊 | Land med vatten runt om heter … | ö | sjö | skog | Man behöver båt eller bro för att komma dit.
🚣 | Stort vatten som rinner fram heter … | flod | berg | öken | Vattnet är på väg mot havet.
⛰️ | Väldigt hög mark heter … | berg | sjö | strand | Man kan klättra upp på det.
🧂 | Var är vattnet salt? | i havet | i skogen | i kranen | Hav har salt vatten.
🌳 | Var växer många träd tätt? | i skogen | i havet | i öknen | Där bor älgen.
🚜 | Var odlar bonden? | på åkern | i havet | på vulkanen | Där växer säd och potatis.
🔥 | Vilket berg kan spruta lava? | vulkan | ö | åker | Det kommer rök och glödande sten.
🌉 | Vad kan man gå på över vatten? | bro | sjö | karta | Den går från ena sidan till den andra.
🏊 | Var badar man på sommaren? | i sjön | på berget | på vägen | Där finns vatten.
`);
const G1_VADER = GE_rader(`
☀️ | Vilket väder är det? | sol | regn | snö | Det är ljust och varmt.
🌧️ | Vilket väder är det? | regn | sol | snö | Du behöver paraply.
🌨️ | Vilket väder är det? | snö | sol | åska | Det är vitt och kallt.
⛈️ | Vilket väder är det? | åska | snö | sol | Det blixtrar och mullrar.
🌫️ | Vilket väder är det? | dimma | sol | snö | Det är svårt att se långt.
🌬️ | Vilket väder är det? | blåst | dimma | sol | Träden rör sig.
🌈 | Vad är det här? | regnbåge | blixt | moln | Den syns när det är sol och regn samtidigt.
☁️ | Vad är det här? | moln | sol | stjärna | Därifrån kommer regnet.
☔ | När behöver du paraply? | när det regnar | när solen skiner | när det är natt | Tänk på när du blir blöt.
🧤 | När behöver du vantar? | när det är kallt | när det är varmt | när det är ljust | Fingrarna fryser.
🌡️ | Vad mäter man med en termometer? | temperatur | tid | vikt | Den visar hur varmt det är.
❄️ | Vad blir vatten när det fryser? | is | sand | moln | Man kan åka skridskor på det.
⛄ | Vad behövs för en snögubbe? | snö | sand | regn | Den är vit och kall.
🪁 | Vilket väder är bäst för en drake? | blåst | dimma | åska | Draken behöver luft som rör sig.
🧴 | När behöver du solkräm? | när solen skiner | när det snöar | på natten | Den skyddar huden.
⚡ | Vad hör ihop med åska? | blixt | regnbåge | frost | Den syns före mullret.
🌧️ | Var kommer regnet från? | molnen | sjöbotten | träden | Titta uppåt!
`);
const G1_MAN = [["januari","vinter"],["februari","vinter"],["mars","vår"],["april","vår"],["maj","vår"],["juni","sommar"],["juli","sommar"],["augusti","sommar"],["september","höst"],["oktober","höst"],["november","höst"],["december","vinter"]];
const G1_ARST = GE_rader(`
🍂 | När faller löven från träden? | höst | vår | sommar | Löven blir gula och röda först.
🌷 | När börjar blommorna växa? | vår | höst | vinter | Snön har smält.
⛷️ | När kan man åka skidor i Sverige? | vinter | sommar | höst | Det behövs snö.
🏊 | När är vattnet varmast? | sommar | vinter | vår | Då har många sommarlov.
🎄 | När är det jul? | vinter | vår | höst | Det är mörkt och kallt.
➡️ | Vad kommer efter vintern? | vår | höst | sommar | Snön smälter.
➡️ | Vad kommer efter sommaren? | höst | vår | vinter | Då börjar skolan igen.
🔢 | Hur många årstider har vi? | fyra | två | sju | Vinter, vår, sommar, höst.
`);
const G1_TRAFIK = GE_rader(`
🔴 | Vad gör du när gubben är röd? | stannar | springer | cyklar | Rött betyder stopp.
🟢 | Vad gör du när gubben är grön? | ser dig för och går | blundar | sover | Titta åt båda håll först.
🚶 | Var går man över vägen? | på övergångsstället | i kurvan | bakom bussen | Det är randigt.
🚲 | Vad har du på huvudet när du cyklar? | hjälm | mössa | krona | Den skyddar huvudet.
🌙 | Vad gör att du syns i mörkret? | reflex | mössa | väska | Den lyser när bilens ljus träffar den.
🚗 | Vad har du på dig i bilen? | bälte | reflex | hjälm | Det sitter över magen och axeln.
🚂 | Var kör tåget? | på räls | på vatten | i luften | Den är av järn.
✈️ | Var landar flygplanet? | på flygplatsen | på skolgården | i skogen | Där finns långa banor.
⛴️ | Var stannar båten? | i hamnen | på torget | i garaget | Den ligger vid vattnet.
🚌 | Var väntar du på bussen? | på hållplatsen | på vägen | i parken | Där finns en skylt.
🚒 | Vad kommer när det brinner? | brandbilen | glassbilen | sopbilen | Den är röd.
🚑 | Vad kommer när någon är skadad? | ambulansen | brandbilen | traktorn | Den kör till sjukhuset.
📚 | Var lånar man böcker? | på biblioteket | i affären | på banken | Där är det tyst och många hyllor.
🛒 | Var köper man mat? | i affären | på biblioteket | i kyrkan | Där finns kundvagnar.
🏥 | Var jobbar läkare? | på sjukhuset | på brandstationen | på badhuset | Dit åker man om man är sjuk.
🏫 | Var jobbar läraren? | i skolan | i hamnen | på åkern | Där är du på dagarna.
🚸 | Var går man helst längs vägen? | på trottoaren | mitt på vägen | på rälsen | Där kör inga bilar.
`);
const G1_SAK = [["🐱","katten"],["🌳","trädet"],["🚗","bilen"],["🏠","huset"],["🐶","hunden"],["⚽","bollen"],["🌞","solen"],["🐟","fisken"]];
const G1_JORD = GE_rader(`
🌍 | Vad heter planeten vi bor på? | jorden | månen | solen | Vi går på den.
🌍 | Vilken form har jorden? | rund | platt | fyrkantig | Som en boll.
🌙 | Vad kan lysa på natten? | månen | solen | regnbågen | Den kan se ut som en banan.
☀️ | Vad ger oss ljus på dagen? | solen | månen | molnet | Den är jättevarm.
🗺️ | Vad är det här? | karta | tavla | matta | Den hjälper oss att hitta.
🌐 | Vad kallas en rund modell av jorden? | jordglob | ballong | fotboll | Den kan snurra.
🧭 | Vad är det här? | kompass | klocka | mynt | Den visar åt vilket håll norr är.
🔵 | Vad betyder blått på en karta? | vatten | skog | hus | Tänk på havet.
🟢 | Vad är oftast grönt på en karta? | skog | vatten | väg | Tänk på träd.
🌍 | Vad finns det mest av på jordens yta? | vatten | land | is | Tänk på alla hav.
🏠 | Vad heter landet vi bor i? | Sverige | Afrika | Stockholm | Flaggan är blå och gul.
💛 | Vilka färger har Sveriges flagga? | blå och gul | röd och vit | grön och svart | Som himlen och solen.
👑 | Vilken stad är Sveriges huvudstad? | Stockholm | Malmö | Kiruna | Där finns slottet.
❄️ | Var är det kallast? | vid Nordpolen | i öknen | på stranden | Där finns isbjörnar.
🐻‍❄️ | Var bor isbjörnen? | vid Nordpolen | i öknen | i Sverige | Där är det is och snö.
🗺️ | Från vilket håll ser man på en karta? | uppifrån | underifrån | bakifrån | Som en fågel.
`);
const WORLDS = [
  {id:"ge1_natur", icon:"🏔️", name:"Berg och hav", desc:"Ord för naturen", gen(){ return GE_radL(G1_NATUR); }},
  {id:"ge1_vader", icon:"🌦️", name:"Vädret", desc:"Sol, regn och snö", gen(){ return GE_radL(G1_VADER); }},
  {id:"ge1_arstid", icon:"🍂", name:"Årstiderna", desc:"Vinter, vår, sommar, höst", gen(){
    if (Math.random() < .4) return GE_radL(G1_ARST);
    const [m, a] = pick(G1_MAN); return GE_L(`Vilken årstid är <b>${m}</b>?`, a, ["vinter","vår","sommar","höst"], `${m[0].toUpperCase() + m.slice(1)} hör till ${({vinter:"den kalla", vår:"den spirande", sommar:"den varma", höst:"den färgglada"})[a]} årstiden.`, "📅"); }},
  {id:"ge1_plats", icon:"👉", name:"Var är den?", desc:"Vänster, höger, över, under", gen(){
    const [a, b, c] = shuffle([...G1_SAK]), v = Math.random() < .5, mark = Math.random() < .5;
    if (mark) { const r = v ? a : c; return GE_L(`Vad är till <b>${v ? "vänster" : "höger"}</b> om ${b[1]}?`, r[1], [v ? c[1] : a[1], pick(G1_SAK.filter(x => x !== a && x !== b && x !== c))[1]], v ? "Vänster är åt det här hållet: ⬅️" : "Höger är åt det här hållet: ➡️", `${a[0]} ${b[0]} ${c[0]}`); }
    const r = v ? a : c; return GE_L(`Vad är <b>${v ? "över" : "under"}</b> ${b[1]}?`, r[1], [v ? c[1] : a[1], pick(G1_SAK.filter(x => x !== a && x !== b && x !== c))[1]], v ? "Titta uppåt: ⬆️" : "Titta neråt: ⬇️", `${a[0]}<br>${b[0]}<br>${c[0]}`); }},
  {id:"ge1_trafik", icon:"🚦", name:"I min stad", desc:"Trafik och platser", gen(){ return GE_radL(G1_TRAFIK); }},
  {id:"ge1_jorden", icon:"🌍", name:"Vår jord", desc:"Jorden, kartan och Sverige", gen(){ return GE_radL(G1_JORD); }}
];
