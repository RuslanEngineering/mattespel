/* ---------- Geografi åk 5 ---------- */
const G5_HUV = [["Tyskland","Berlin"],["Frankrike","Paris"],["Spanien","Madrid"],["Portugal","Lissabon"],["Italien","Rom"],["Grekland","Aten"],["Storbritannien","London"],["Irland","Dublin"],["Nederländerna","Amsterdam"],["Belgien","Bryssel"],["Polen","Warszawa"],["Tjeckien","Prag"],["Österrike","Wien"],["Ungern","Budapest"],["Schweiz","Bern"],["Estland","Tallinn"],["Lettland","Riga"],["Litauen","Vilnius"],["Ukraina","Kiev (Kyjiv)"],["Rumänien","Bukarest"],["Bulgarien","Sofia"],["Kroatien","Zagreb"],["Serbien","Belgrad"],["Ryssland","Moskva"],["Slovakien","Bratislava"],["Slovenien","Ljubljana"],["Albanien","Tirana"],["Norge","Oslo"],["Finland","Helsingfors"]];
const G5_NATUR = GE_rader(`
Vilket är Alpernas högsta berg? | Mont Blanc | Kebnekaise | Etna | Olympos | Mont Blanc ligger på gränsen mellan Frankrike och Italien.
Vilken bergskedja ligger mellan Spanien och Frankrike? | Pyrenéerna | Alperna | Karpaterna | Skanderna | Pyrenéerna är en naturlig gräns.
Vilken bergskedja räknas som gräns mellan Europa och Asien? | Uralbergen | Alperna | Skanderna | Pyrenéerna | Uralbergen ligger i Ryssland.
Vilken bergskedja går genom bland annat Rumänien? | Karpaterna | Pyrenéerna | Skanderna | Apenninerna | Karpaterna böjer sig genom östra Europa.
Vilken bergskedja går längs Italien? | Apenninerna | Karpaterna | Uralbergen | Skanderna | Apenninerna är som Italiens ryggrad.
Vilken är Europas längsta flod? | Volga | Rhen | Donau | Themsen | Volga rinner genom Ryssland till Kaspiska havet.
Vilken flod rinner genom Wien och Budapest? | Donau | Rhen | Seine | Themsen | Donau rinner genom tio länder till Svarta havet.
Vilken flod rinner genom Paris? | Seine | Themsen | Donau | Tibern | Eiffeltornet står vid Seine.
Vilken flod rinner genom London? | Themsen | Seine | Rhen | Volga | Tower Bridge går över Themsen.
Vilken flod rinner genom Rom? | Tibern | Donau | Seine | Themsen | Rom grundades vid Tibern.
Vilken flod rinner från Alperna till Nordsjön vid Rotterdam? | Rhen | Donau | Volga | Tibern | Rhen är en viktig transportväg.
Vilket hav ligger söder om Europa? | Medelhavet | Nordsjön | Östersjön | Norra ishavet | Medelhavet ligger mellan Europa och Afrika.
Vilket hav ligger mellan Storbritannien och Danmark? | Nordsjön | Medelhavet | Svarta havet | Östersjön | I Nordsjön finns olja och gas.
Vilket hav har kust mot både Ukraina och Turkiet? | Svarta havet | Nordsjön | Östersjön | Adriatiska havet | Donau rinner ut i Svarta havet.
Vilket hav ligger mellan Italien och Kroatien? | Adriatiska havet | Svarta havet | Nordsjön | Egeiska havet | Venedig ligger vid Adriatiska havet.
Vilken vulkan ligger på Sicilien? | Etna | Vesuvius | Hekla | Mont Blanc | Etna är en av Europas mest aktiva vulkaner.
Vilken vulkan begravde staden Pompeji? | Vesuvius | Etna | Hekla | Krafla | Det hände år 79 e.Kr.
Vad heter sundet mellan Spanien och Marocko? | Gibraltar sund | Öresund | Bosporen | Engelska kanalen | Där är det bara cirka 14 km mellan Europa och Afrika.
Vad heter vattnet mellan England och Frankrike? | Engelska kanalen | Öresund | Bosporen | Gibraltar sund | Under kanalen går en tågtunnel.
Vad heter halvön där Spanien och Portugal ligger? | Iberiska halvön | Balkanhalvön | Skandinaviska halvön | Jylland | Iberiska halvön ligger i sydvästra Europa.
På vilken halvö ligger Grekland och Bulgarien? | Balkanhalvön | Iberiska halvön | Skandinaviska halvön | Jylland | Balkan ligger i sydöstra Europa.
`);
const G5_LAND = GE_rader(`
Vilket är världens minsta land? | Vatikanstaten | Monaco | Malta | Island | Vatikanstaten ligger inne i Rom.
Vilket land är störst i världen till ytan? | Ryssland | Frankrike | Tyskland | Kina | Ryssland ligger både i Europa och Asien.
Vilket land har formen av en stövel? | Italien | Grekland | Portugal | Kroatien | Stöveln verkar sparka på Sicilien.
Vilket land har flest invånare inom EU? | Tyskland | Sverige | Spanien | Polen | Tyskland har över 80 miljoner invånare.
Vilket land är känt för tulpaner och vallar mot havet? | Nederländerna | Belgien | Österrike | Portugal | Stora delar av landet ligger under havsytan.
I vilket land står Eiffeltornet? | Frankrike | Italien | Belgien | Spanien | Tornet står i Paris.
I vilket land står Colosseum? | Italien | Grekland | Spanien | Frankrike | Colosseum ligger i Rom.
I vilket land står Akropolis? | Grekland | Italien | Turkiet | Albanien | Akropolis ligger i Aten.
I vilket land ligger Barcelona? | Spanien | Portugal | Italien | Frankrike | Barcelona ligger i Katalonien.
I vilket land ligger Hamburg och München? | Tyskland | Österrike | Schweiz | Polen | Hamburg är en stor hamnstad.
Vilka tre länder kallas Baltikum? | Estland, Lettland och Litauen | Norge, Sverige och Danmark | Belgien, Nederländerna och Luxemburg | Spanien, Portugal och Andorra | De ligger öster om Östersjön.
Vilka länder kallas Benelux? | Belgien, Nederländerna och Luxemburg | Estland, Lettland och Litauen | Tyskland, Österrike och Schweiz | Spanien, Portugal och Italien | Namnet är länderna hopskrivna.
Vilket land är inte med i EU? | Norge | Sverige | Finland | Danmark | Norge samarbetar med EU men är inte medlem.
Vilket land lämnade EU år 2020? | Storbritannien | Irland | Grekland | Polen | Utträdet kallas Brexit.
Vad heter valutan i många EU-länder? | euro | krona | pund | dollar | Sverige har kvar kronan.
I vilken stad har EU många av sina kontor? | Bryssel | London | Oslo | Moskva | Bryssel ligger i Belgien.
Vilket land gränsar inte till något hav? | Schweiz | Spanien | Polen | Portugal | Schweiz ligger mitt i Alperna.
Vilka länder ingår i Storbritanniens ö? | England, Skottland och Wales | England, Irland och Island | Skottland, Norge och Wales | Irland, Wales och Malta | Nordirland hör till landet men ligger på ön Irland.
Vad odlar man mycket i Medelhavsländerna? | oliver och vindruvor | havre och rovor | bananer och kakao | ris och te | Växterna tål varma, torra somrar.
Vilket land är känt för klockor, ost och choklad? | Schweiz | Finland | Ukraina | Bulgarien | Landet är också känt för sina banker.
Vilket land kallas ibland Europas kornbod? | Ukraina | Norge | Island | Schweiz | Ukraina har mycket bördig svart jord.
`);
const G5_KLIMAT = GE_rader(`
Vad är skillnaden mellan väder och klimat? | klimat är vädret under lång tid | det är samma sak | väder är bara på sommaren | klimat är bara i öknen | Klimat är medelvärdet av vädret under minst 30 år.
Hur är somrarna vid Medelhavet? | varma och torra | kalla och blöta | snöiga | dimmiga och kalla | Regnet kommer mest på vintern.
Vad kallas klimat nära havet? | kustklimat | inlandsklimat | ökenklimat | polarklimat | Havet gör vintrarna mildare och somrarna svalare.
Vad kallas klimat långt från havet? | inlandsklimat | kustklimat | regnskogsklimat | havsklimat | Där är somrarna varma och vintrarna kalla.
Vilken stad har kallast vintrar? | Moskva | Lissabon | Aten | London | Moskva har inlandsklimat.
Vilken havsström värmer västra Europa? | Golfströmmen | Labradorströmmen | Humboldtströmmen | Bengalströmmen | Den för varmt vatten från Mexikanska golfen.
Vilken växtlighet finns längst i norr i Europa? | tundra | regnskog | öken | savann | På tundran är marken frusen en stor del av året.
Vad är tundra? | kall mark utan träd | tät regnskog | en het öken | en stor åker | Där växer mossor, lavar och små buskar.
Vad heter det stora barrskogsbältet i norr? | tajga | savann | stäpp | tundra | Tajgan går genom Norden och Ryssland.
Vad är stäpp? | torr gräsmark | tät barrskog | is | regnskog | Stäpp finns i Ukraina och södra Ryssland.
Vilka träd tappar bladen på hösten? | lövträd | barrträd | palmer | kaktusar | Bok och ek är lövträd.
Vad händer med temperaturen när man går uppåt i ett berg? | det blir kallare | det blir varmare | den är oförändrad | det blir varmt på natten | Ungefär 0,6 grader kallare per 100 meter.
Varför är det varmare i Spanien än i Sverige? | solen står högre på himlen | Spanien är större | Sverige har fler sjöar | Spanien har fler berg | Närmare ekvatorn träffar solljuset rakare.
Vad kallas regn, snö och hagel med ett ord? | nederbörd | avdunstning | luftfuktighet | vindstyrka | Nederbörd mäts i millimeter.
Vilken enhet mäter man nederbörd i? | millimeter | grader | kilo | meter per sekund | 1 mm är en liter på en kvadratmeter.
Vad kallas evig is i bergen? | glaciär | tundra | geysir | fjord | Alpernas glaciärer krymper när klimatet blir varmare.
Varför har Bergen i Norge så mycket regn? | fuktig havsluft pressas upp mot bergen | staden ligger i en öken | det finns en vulkan | det är långt till havet | När luften stiger kyls den och det regnar.
Vad kan torka på somrarna leda till? | skogsbränder | översvämning | jordbävning | laviner | Medelhavsländerna drabbas ofta.
Vad visar ett klimatdiagram? | temperatur och nederbörd | folkmängd och yta | höjd och djup | import och export | Staplar visar nederbörd och en linje visar temperatur.
Vad visar linjen i ett klimatdiagram? | temperatur | nederbörd | vind | höjd | Staplarna visar nederbörden.
Vad visar staplarna i ett klimatdiagram? | nederbörd | temperatur | vind | folkmängd | Höga staplar betyder mycket regn eller snö.
`);
const GEN = {
  huvudstad(){ return GE_H(...GE_par(G5_HUV, a => `Vad heter huvudstaden i <b>${a}</b>?`, b => `I vilket land är <b>${b}</b> huvudstad?`, p => `<b>${p[1]}</b> är huvudstad i <b>${p[0]}</b>.`)); },
  flaggor(){ const L = Object.keys(GE_FLAGGOR), l = pick(L); return GE_H("Vilket lands flagga är det?", l, L, `Flaggan för <b>${l}</b> är ${GE_FLAGGOR[l][1]}.`, GE_FLAGGOR[l][0]); },
  natur(){ return GE_radH(G5_NATUR); },
  lander(){ return GE_radH(G5_LAND); },
  klimat(){ return GE_radH(G5_KLIMAT); },
  skala(){ return GE_skala([5000, 20000, 50000, 200000, 500000, 1000000], 9); }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"huvudstad", name:"Huvudstadsplaneten", desc:"Europas huvudstäder", color:"radial-gradient(circle at 30% 30%,#ffe29a,#d68a1c)", gens:["huvudstad"]},
  {id:"flaggor", name:"Flaggmånen", desc:"Känn igen flaggorna", color:"radial-gradient(circle at 30% 30%,#ffb0c4,#c42a5b)", gens:["flaggor"]},
  {id:"natur", name:"Alpasteroiden", desc:"Berg, floder och hav", color:"radial-gradient(circle at 30% 30%,#b9e6ff,#2d72b8)", gens:["natur"]},
  {id:"lander", name:"Europastjärnan", desc:"Länder och EU", color:"radial-gradient(circle at 30% 30%,#a9b9ff,#2a3fc0)", gens:["lander"]},
  {id:"klimat", name:"Väderringen", desc:"Klimat och växtlighet", color:"radial-gradient(circle at 30% 30%,#d2f7a6,#4d9a2a)", gens:["klimat"]},
  {id:"skala", name:"Skalstationen", desc:"Räkna med kartskala", color:"radial-gradient(circle at 30% 30%,#e7d0ff,#7a3fc9)", gens:["skala"]},
  {id:"storm", name:"Geostormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {huvudstad:"Europas huvudstäder", flaggor:"Flaggor", natur:"Berg, floder och hav", lander:"Europas länder", klimat:"Klimat i Europa", skala:"Kartskala"};
