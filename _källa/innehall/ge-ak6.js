/* ---------- Geografi åk 6 ---------- */
const G6_HUV = [["USA","Washington D.C."],["Kanada","Ottawa"],["Mexiko","Mexico City"],["Brasilien","Brasília"],["Argentina","Buenos Aires"],["Chile","Santiago"],["Peru","Lima"],["Colombia","Bogotá"],["Kuba","Havanna"],["Kina","Peking"],["Japan","Tokyo"],["Indien","New Delhi"],["Thailand","Bangkok"],["Vietnam","Hanoi"],["Sydkorea","Seoul"],["Iran","Teheran"],["Irak","Bagdad"],["Turkiet","Ankara"],["Saudiarabien","Riyad"],["Pakistan","Islamabad"],["Egypten","Kairo"],["Kenya","Nairobi"],["Etiopien","Addis Abeba"],["Nigeria","Abuja"],["Marocko","Rabat"],["Ghana","Accra"],["Australien","Canberra"],["Nya Zeeland","Wellington"]];
const G6_VD = [["Kenya","Afrika"],["Nigeria","Afrika"],["Marocko","Afrika"],["Tanzania","Afrika"],["Somalia","Afrika"],["Madagaskar","Afrika"],["Algeriet","Afrika"],["Ghana","Afrika"],["Thailand","Asien"],["Vietnam","Asien"],["Iran","Asien"],["Indien","Asien"],["Afghanistan","Asien"],["Mongoliet","Asien"],["Nepal","Asien"],["Filippinerna","Asien"],["Peru","Sydamerika"],["Chile","Sydamerika"],["Bolivia","Sydamerika"],["Argentina","Sydamerika"],["Uruguay","Sydamerika"],["Venezuela","Sydamerika"],["Kanada","Nordamerika"],["Mexiko","Nordamerika"],["Kuba","Nordamerika"],["Guatemala","Nordamerika"],["Jamaica","Nordamerika"],["Fiji","Oceanien"],["Nya Zeeland","Oceanien"],["Samoa","Oceanien"],["Portugal","Europa"],["Moldavien","Europa"],["Kroatien","Europa"],["Malta","Europa"]];
const G6_NATUR = GE_rader(`
Vilket är världens högsta berg? | Mount Everest | Kilimanjaro | Mont Blanc | Aconcagua | Mount Everest är cirka 8 849 meter över havet.
I vilken bergskedja ligger Mount Everest? | Himalaya | Anderna | Alperna | Klippiga bergen | Himalaya ligger i Asien.
Vilket är Afrikas högsta berg? | Kilimanjaro | Mount Everest | Atlasbergen | Mount Kenya | Kilimanjaro i Tanzania är en slocknad vulkan.
Vilken bergskedja går längs Sydamerikas västkust? | Anderna | Himalaya | Klippiga bergen | Atlasbergen | Anderna är världens längsta bergskedja på land.
Vilken bergskedja ligger i västra Nordamerika? | Klippiga bergen | Anderna | Alperna | Ural | På engelska heter de Rocky Mountains.
Vilken flod har störst vattenmängd i världen? | Amazonfloden | Nilen | Donau | Mississippi | Amazonfloden rinner genom regnskogen i Sydamerika.
Vilken lång flod rinner genom Egypten? | Nilen | Niger | Kongofloden | Ganges | Nästan alla i Egypten bor nära Nilen.
Vilken flod är helig för hinduer? | Ganges | Nilen | Mekong | Volga | Ganges rinner genom Indien och Bangladesh.
Vilken är Kinas längsta flod? | Yangtze | Ganges | Mekong | Mississippi | Yangtze kallas också Chang Jiang.
Vilken stor flod rinner genom USA till Mexikanska golfen? | Mississippi | Amazonfloden | Colorado | Yukon | Vid mynningen ligger New Orleans.
Vilken är världens största heta öken? | Sahara | Gobi | Kalahari | Atacama | Sahara täcker stora delar av norra Afrika.
I vilken världsdel ligger Gobiöknen? | Asien | Afrika | Oceanien | Sydamerika | Gobi ligger i Mongoliet och Kina.
I vilken världsdel ligger Atacamaöknen? | Sydamerika | Afrika | Asien | Oceanien | Atacama i Chile är en av jordens torraste platser.
Vilket hav är djupast? | Stilla havet | Atlanten | Indiska oceanen | Norra ishavet | Marianergraven är cirka 11 km djup.
Vad heter världens största korallrev? | Stora barriärrevet | Röda havets rev | Karibiska revet | Maldiverna | Det ligger utanför Australien.
Vilken kanal förbinder Medelhavet och Röda havet? | Suezkanalen | Panamakanalen | Göta kanal | Kielkanalen | Fartygen slipper åka runt Afrika.
Vilken kanal förbinder Atlanten och Stilla havet? | Panamakanalen | Suezkanalen | Göta kanal | Engelska kanalen | Kanalen går genom Mellanamerika.
Vilken är världens största regnskog? | Amazonas | Kongobäckenet | Borneo | Tasmanien | Den största delen ligger i Brasilien.
Vilken är världens största ö? | Grönland | Madagaskar | Borneo | Island | Australien räknas som kontinent och inte som ö.
Vilken är Afrikas största sjö? | Victoriasjön | Tchadsjön | Kaspiska havet | Bajkalsjön | Den delas av Kenya, Uganda och Tanzania.
Vilken är världens djupaste sjö? | Bajkalsjön | Vänern | Victoriasjön | Lake Superior | Bajkalsjön ligger i Sibirien i Ryssland.
`);
const G6_KLIMAT = GE_rader(`
Vilken klimatzon ligger runt ekvatorn? | tropiska zonen | tempererade zonen | polarzonen | subpolära zonen | Där är det varmt hela året.
Vilken klimatzon ligger större delen av Sverige i? | tempererade zonen | tropiska zonen | subtropiska zonen | polarzonen | Vi har fyra tydliga årstider.
Vilken klimatzon ligger närmast polerna? | polarzonen | tropiska zonen | tempererade zonen | subtropiska zonen | Där är det kallt hela året.
Varför är det varmt vid ekvatorn? | solstrålarna träffar rakt uppifrån | den ligger mycket närmare solen | där finns fler vulkaner | haven är grundare | Då koncentreras värmen på en mindre yta.
Varför har vi årstider? | jordaxeln lutar | avståndet till solen ändras mycket | månen skymmer solen | jorden snurrar olika fort | Halvkloten lutar mot solen vid olika tider på året.
Hur lång tid tar ett varv för jorden runt solen? | ett år | ett dygn | en månad | tio år | Jorden snurrar samtidigt runt sin egen axel.
Hur lång tid tar det för jorden att snurra ett varv runt sig själv? | ett dygn | ett år | en vecka | en månad | Därför får vi dag och natt.
När är det sommar i Australien? | i januari | i juli | i juni | aldrig | Årstiderna är tvärtom på södra halvklotet.
Vad kännetecknar en regnskog? | varmt och mycket regn | kallt och torrt | varmt och torrt | snö på vintern | Där finns fler arter än någon annanstans på land.
Vad är en savann? | gräsmark med spridda träd | tät barrskog | is och snö | sanddyner | På savannen lever lejon och zebror.
Vad kännetecknar en öken? | väldigt lite nederbörd | mycket regn | tät skog | många sjöar | Även kalla områden kan vara öken.
Vad är en oas? | plats med vatten i öknen | en sanddyn | en vulkan | en regnskog | Där kan växter växa mitt i öknen.
Vad är monsun? | vindar som ger regntid | en jordbävning | en havsström | en öken | Monsunen är viktig för jordbruket i Sydasien.
Vad är permafrost? | mark som är frusen hela året | snö på våren | is på sjöar | frost på natten | Permafrost finns i Sibirien och norra Kanada.
Vad är en tropisk orkan? | en kraftig virvelstorm | en flodvåg | en jordbävning | en torka | Orkaner bildas över varmt hav.
Vad händer när regnskog huggs ner? | arter försvinner och mer koldioxid blir kvar i luften | det blir mer regnskog | luften blir renare | havet blir sötare | Träden lagrar kol och är hem för många djur.
Vilken växt är vanlig i öknar i Amerika? | kaktus | gran | björk | mossa | Kaktusen lagrar vatten i stammen.
Var ligger de flesta regnskogar? | nära ekvatorn | nära polerna | i Europa | på Grönland | Där är det varmt och fuktigt året om.
Vad kallas de två halvorna som ekvatorn delar jorden i? | norra och södra halvklotet | östra och västra zonen | övre och undre polen | varma och kalla halvan | Sverige ligger på norra halvklotet.
Vad är polarnatt? | solen går inte upp på vintern | solen går aldrig ner | det snöar på natten | månen försvinner | Det händer norr om polcirkeln.
Vad är midnattssol? | solen går inte ner på sommaren | solen går inte upp | en solförmörkelse | norrsken | Det händer nära polerna.
`);
const G6_HALL = GE_rader(`
Vad är hållbar utveckling? | leva så att framtida människor också kan leva bra | använda allt nu | bygga fler vägar | sluta resa helt | Det handlar om miljö, människor och ekonomi.
Vilka energikällor är förnybara? | sol, vind och vatten | olja, kol och gas | bensin och diesel | torv och kol | De tar inte slut när vi använder dem.
Vilka energikällor är fossila? | olja, kol och naturgas | sol och vind | ved och vatten | vågor och vind | De bildades av växter och djur för miljontals år sedan.
Vilken gas ökar när vi eldar fossila bränslen? | koldioxid | syre | helium | kväve | Koldioxid förstärker växthuseffekten.
Var odlas det mesta av världens ris? | i Asien | i Europa | i Oceanien | på Grönland | Ris behöver värme och mycket vatten.
Var odlas det mesta av världens kakao? | i Västafrika | i Norden | i Japan | i Kanada | Elfenbenskusten och Ghana är störst.
Vilket land odlar mest kaffe i världen? | Brasilien | Sverige | Kina | Egypten | Kaffe trivs i varmt klimat.
Vad är import? | varor som köps in till landet | varor som säljs till andra länder | varor som kastas | skatt på mat | Sverige importerar till exempel bananer.
Vad är export? | varor som säljs till andra länder | varor som köps in | varor man lagar | varor som hyrs | Sverige exporterar till exempel papper och stål.
Vad betyder Fairtrade-märkning? | odlarna får bättre villkor | varan är billigast | varan är gjord i Sverige | varan är ny | Märket ställer krav på löner och arbetsmiljö.
Vad är överfiske? | man fiskar mer än vad som hinner växa upp | man fiskar på natten | man fiskar från en bro | man släpper ut fisk | Då kan arter försvinna.
Vad kan hända när mark bevattnas för hårt i torra områden? | jorden blir salt | jorden blir till is | det bildas olja | det blir berg | Vattnet avdunstar och saltet blir kvar.
Vad är ökenspridning? | bördig mark blir öken | öknen blir skog | sand säljs | djur flyttar in | Det beror på torka, överbetning och avverkning.
Vad är konstbevattning? | man leder vatten till odlingar | regn på hösten | vatten i konstgjorda sjöar för bad | att rena havsvatten | Bönder vid Nilen har gjort så i tusentals år.
Varför är plast i havet ett problem? | djur skadas och plasten bryts ner långsamt | havet blir sötare | fisken blir större | vattnet blir varmare | Plasten blir till små bitar, mikroplast.
Vad är ekoturism? | resor som tar hänsyn till natur och människor | resor med snabbflyg | att bo på lyxhotell | att samla på vykort | Pengarna ska komma lokalbefolkningen till nytta.
Vad är ett ekologiskt fotavtryck? | hur mycket av naturens resurser vi använder | ett spår i sanden | storleken på en sko | en karta över djur | Ett stort avtryck betyder att vi förbrukar mycket.
Vad gör FN? | arbetar för fred och samarbete mellan länder | säljer mat | ritar kartor | bygger bilar | Nästan alla länder i världen är med.
Vilket klimatval gör störst skillnad av dessa? | tåg i stället för flyg | en ny mobil varje år | att låta datorn stå på | att köpa mer kläder | Flyg släpper ut mycket mer än tåg.
Vad är en brist i många torra länder? | rent vatten | sand | sol | salt | Alla har rätt till rent vatten enligt FN.
Hur kan man minska klimatpåverkan från mat? | äta mer grönsaker och slänga mindre | äta mer nötkött | slänga rester | flyga in frukt | Nötkött ger stora utsläpp.
`);
const G6_KFAKTA = GE_rader(`
Vad heter linjerna som går från pol till pol? | longituder | latituder | höjdkurvor | gränser | De kallas också meridianer.
Vad heter linjerna som går runt jorden parallellt med ekvatorn? | latituder | longituder | meridianer | tidszoner | De kallas också breddgrader.
Vilken latitud har ekvatorn? | 0° | 90° | 180° | 45° | Latituden räknas från ekvatorn mot polerna.
Vilken latitud har Nordpolen? | 90° nord | 0° | 180° öst | 45° nord | Längre norrut går det inte att komma.
Genom vilken stad går nollmeridianen? | London (Greenwich) | Paris | New York | Stockholm | Longituden räknas österut och västerut därifrån.
`);
const GEN = {
  huvudstad(){ return GE_H(...GE_par(G6_HUV, a => `Vad heter huvudstaden i <b>${a}</b>?`, b => `I vilket land är <b>${b}</b> huvudstad?`, p => `<b>${p[1]}</b> är huvudstad i <b>${p[0]}</b>.`)); },
  varldsdel(){ const [l, v] = pick(G6_VD); return GE_H(`I vilken världsdel ligger <b>${l}</b>?`, v, ["Afrika","Asien","Europa","Nordamerika","Sydamerika","Oceanien"], `<b>${l}</b> ligger i <b>${v}</b>.`); },
  natur(){ return GE_radH(G6_NATUR); },
  klimat(){ return GE_radH(G6_KLIMAT); },
  hallbar(){ return GE_radH(G6_HALL); },
  koord(){ if (Math.random() < .25) return GE_radH(G6_KFAKTA);
    const la = pick([-60, -30, 30, 60]), lo = pick([-150, -120, -90, -60, -30, 30, 60, 90, 120, 150]), f = (a, o) => `${Math.abs(a)}° ${a > 0 ? "N" : "S"}, ${Math.abs(o)}° ${o > 0 ? "Ö" : "V"}`;
    return GE_H("Vilka koordinater har den röda pricken?", f(la, lo), [f(-la, lo), f(la, -lo), f(-la, -lo)], `Pricken ligger ${la > 0 ? "norr" : "söder"} om ekvatorn och ${lo > 0 ? "öster" : "väster"} om nollmeridianen: <b>${f(la, lo)}</b>.`, GE_varld({nat:true, prick:[lo, la]})); }
};
const ALL = Object.keys(GEN);
const MISSIONS = [
  {id:"huvudstad", name:"Världsstadsplaneten", desc:"Världens huvudstäder", color:"radial-gradient(circle at 30% 30%,#ffe29a,#d68a1c)", gens:["huvudstad"]},
  {id:"varldsdel", name:"Kontinentmånen", desc:"Vilken världsdel?", color:"radial-gradient(circle at 30% 30%,#d2f7a6,#4d9a2a)", gens:["varldsdel"]},
  {id:"natur", name:"Rekordstjärnan", desc:"Högst, störst och djupast", color:"radial-gradient(circle at 30% 30%,#b9e6ff,#2d72b8)", gens:["natur"]},
  {id:"klimat", name:"Regnskogsringen", desc:"Klimatzoner och årstider", color:"radial-gradient(circle at 30% 30%,#a8f0c6,#1e8a55)", gens:["klimat"]},
  {id:"hallbar", name:"Hållbarhetsnebulosan", desc:"Resurser och miljö", color:"radial-gradient(circle at 30% 30%,#ffc6a8,#c4541f)", gens:["hallbar"]},
  {id:"koord", name:"Gradnätskometen", desc:"Latitud och longitud", color:"radial-gradient(circle at 30% 30%,#e7d0ff,#7a3fc9)", gens:["koord"]},
  {id:"storm", name:"Geostormen", desc:"60 sekunder – blandat! Hur många poäng?", color:"radial-gradient(circle at 30% 30%,#fff,#ff5fa2 45%,#5b1fd1)", gens:ALL, storm:true}
];
const TOPICS = {huvudstad:"Världens huvudstäder", varldsdel:"Länder och världsdelar", natur:"Berg, floder och hav", klimat:"Klimatzoner", hallbar:"Hållbar utveckling", koord:"Koordinater"};
