/* ---------- Geografi åk 3 ---------- */
const G3_HUV = [["Sverige","Stockholm"],["Norge","Oslo"],["Danmark","Köpenhamn"],["Finland","Helsingfors"],["Island","Reykjavik"]];
const G3_NORD = GE_rader(`
🌋 | Vilket nordiskt land har många vulkaner? | Island | Danmark | Finland | Landet är en ö.
🏔️ | Vilket nordiskt land är känt för fjordar? | Norge | Danmark | Finland | Det ligger väster om Sverige.
🧱 | I vilket nordiskt land kommer Lego från? | Danmark | Norge | Island | Landet är platt och ligger söderut.
💧 | Vilket land kallas ”de tusen sjöarnas land”? | Finland | Danmark | Island | Det ligger öster om Sverige.
🔢 | Hur många länder finns det i Norden? | fem | tre | nio | Räkna på en hand.
🧊 | Vilken jättestor ö hör till Danmark? | Grönland | Gotland | Island | Nästan hela ön är täckt av is.
🗣️ | I vilket land utanför Sverige är svenska ett officiellt språk? | Finland | Norge | Danmark | Där är finska det största språket.
🥇 | Vilket nordiskt land har flest invånare? | Sverige | Island | Norge | Du kanske bor där!
👥 | Vilket nordiskt land har minst antal invånare? | Island | Sverige | Finland | Det är en ö med vulkaner.
📏 | Vilket land har lång gräns mot Sverige i väster? | Norge | Finland | Danmark | Där ligger Oslo.
`);
const G3_FLAGG = ["Sverige","Norge","Danmark","Finland","Island","Tyskland","Frankrike","Italien","Estland","Polen","Ukraina","Belgien","Irland","Schweiz","Grekland","Japan"];
const G3_OCEAN = [["Stilla havet",[-140,5]],["Atlanten",[-38,25]],["Indiska oceanen",[78,-20]],["Norra ishavet",[-155,79]],["Södra ishavet",[-100,-64]]];
const G3_HAV = GE_rader(`
🌊 | Vilket hav är störst i världen? | Stilla havet | Atlanten | Indiska oceanen | Namnet låter lugnt.
⛵ | Vilket hav ligger mellan Europa och Amerika? | Atlanten | Stilla havet | Indiska oceanen | Columbus seglade över det.
🐻‍❄️ | Vilket hav ligger runt Nordpolen? | Norra ishavet | Atlanten | Stilla havet | Där är det kallt och is.
🌍 | Vad heter linjen runt jordens mitt? | ekvatorn | polcirkeln | gränsen | Där är det varmt året om.
🌡️ | Hur är det vid ekvatorn? | varmt hela året | kallt hela året | snö på vintern | Solen står högt där.
🏖️ | Vilket hav ligger mellan Europa och Afrika? | Medelhavet | Östersjön | Stilla havet | Många semestrar där.
`);
const G3_STAD = ["Stockholm","Göteborg","Malmö","Umeå","Kiruna","Östersund","Visby","Gävle","Karlstad"];
const G3_SVE = GE_rader(`
🗺️ | Vilken landsdel ligger längst norrut? | Norrland | Svealand | Götaland | Norr finns i namnet.
🗺️ | Vilken landsdel ligger längst söderut? | Götaland | Norrland | Svealand | Göteborg ligger där.
🗺️ | I vilken landsdel ligger Stockholm? | Svealand | Götaland | Norrland | Den ligger i mitten.
🔢 | Hur många landskap har Sverige? | 25 | 5 | 100 | Lika många som ett kvarts hundra.
🌾 | Vilket landskap ligger längst söderut? | Skåne | Lappland | Dalarna | Där ligger Malmö.
🐎 | Vilket landskap är känt för en röd trähäst? | Dalarna | Skåne | Gotland | Hästen heter nästan som landskapet.
🦌 | Vilket landskap är störst? | Lappland | Skåne | Öland | Där bor många samer.
`);
const G3_MILJO = GE_rader(`
📰 | Var ska gamla tidningar? | pappersinsamlingen | naturen | toaletten | De kan bli nytt papper.
🍌 | Var ska bananskalet? | matavfall | glas | metall | Det kan bli biogas eller jord.
🫙 | Var ska en tom glasburk? | glasinsamlingen | matavfall | naturen | Den kan smältas till nytt glas.
🥫 | Var ska en konservburk? | metallinsamlingen | matavfall | papper | Den är av plåt.
🔋 | Var ska gamla batterier? | batteriholken | soppåsen | naturen | De innehåller farliga ämnen.
🥤 | Vad gör man med en pantburk? | pantar den | slänger den i skogen | gräver ner den | Man får pengar tillbaka.
♻️ | Vad betyder återvinna? | göra nytt av gammalt | köpa nytt | slänga i naturen | Gammalt papper blir nytt papper.
🚲 | Vad är bäst för miljön? | att cykla | att åka bil | att flyga | Inga avgaser.
💡 | Hur sparar man el? | släcker lampan | öppnar kylen | tänder alla lampor | Gör det när du går ut ur rummet.
🗑️ | Vad gör du med skräp i skogen? | tar med det hem | gräver ner det | lämnar det | Djur kan skada sig på det.
🫐 | Vad får man göra enligt allemansrätten? | plocka blåbär i skogen | hugga ner träd | tälta i någons trädgård | Vi får njuta av naturen men inte förstöra.
🌳 | Vad gör träden för oss? | ger syre | ger plast | ger salt | Vi andas in det.
👕 | Vad är snällt mot miljön? | köpa begagnade kläder | köpa nytt varje dag | slänga hela kläder | Då behöver man tillverka mindre.
🏭 | Vad kan smutsa ner luften? | avgaser | regn | vind | De kommer från bilar.
🍽️ | Hur minskar vi matsvinn? | äter upp det vi tar | tar för mycket | slänger rester | Ta lite i taget.
`);
const WORLDS = [
  {id:"ge3_norden", icon:"🏛️", name:"Norden", desc:"Länder och huvudstäder", gen(){
    if (Math.random() < .5) return GE_radL(G3_NORD);
    const x = GE_par(G3_HUV, a => `Vad heter huvudstaden i <b>${a}</b>?`, b => `I vilket land ligger <b>${b}</b>?`, p => "Norden: Sverige, Norge, Danmark, Finland och Island."); return GE_L(x[0], x[1], x[2], x[3], "🏛️"); }},
  {id:"ge3_flaggor", icon:"🚩", name:"Flaggor", desc:"Vilket land är det?", gen(){
    const l = pick(G3_FLAGG); return GE_L("Vilket lands flagga är det?", l, G3_FLAGG, `Flaggan är ${GE_FLAGGOR[l][1]}.`, GE_FLAGGOR[l][0]); }},
  {id:"ge3_hav", icon:"🌊", name:"Hav och världsdelar", desc:"Hitta på världskartan", gen(){
    const t = Math.random(); if (t < .3) return GE_radL(G3_HAV);
    if (t < .65) { const [h, p] = pick(G3_OCEAN); return GE_L("Vilket hav är pricken i?", h, G3_OCEAN.map(x => x[0]), "Titta vilka världsdelar som ligger bredvid.", GE_varld({prick:p})); }
    const v = pick(Object.keys(GE_VKONT)); return GE_L("Vilken världsdel är röd?", v, Object.keys(GE_VKONT), "Europa ligger ovanför Afrika. Asien är störst.", GE_varld({mark:v})); }},
  {id:"ge3_sverige", icon:"📍", name:"Sverigekartan", desc:"Städer och landsdelar", gen(){
    if (Math.random() < .45) return GE_radL(G3_SVE);
    const [s, b, f] = GE_stad(G3_STAD); const fr = GE_L("Vilken stad är den röda pricken?", s, f, "Är pricken långt norrut, i mitten eller söderut?");
    fr.text = `<span style="display:flex;align-items:center;justify-content:center;gap:14px">${b.replace("width:114px;height:229px", "flex:none;width:92px;height:185px")}<span>${fr.text}</span></span>`; return fr; }},
  {id:"ge3_ruta", icon:"🗺️", name:"Kartrutor", desc:"Hitta i rutnätet", gen(){
    const x = GE_ruta(); return GE_L(`I vilken ruta finns ${x.sak[1]}?`, x.ratt, x.fel, "Läs bokstaven längst upp först och siffran till vänster sedan.", x.bild); }},
  {id:"ge3_miljo", icon:"♻️", name:"Rädda naturen", desc:"Sortera och spara", gen(){ return GE_radL(G3_MILJO); }}
];
