/* ---------- Matteregler åk 5 (nyckel = område i GEN) ---------- */
const REGLER = {
  mult: {r:["Kunna multiplikationstabellerna 1–10 utantill.", "Gånger 10 eller 100: lägg till en eller två nollor.", "Dela upp: multiplicera tiotal och ental var för sig och addera."],
         ex:["17 · 6 = 10 · 6 + 7 · 6 = 60 + 42 = 102"]},
  div: {r:["Division är multiplikation baklänges: 72 / 8 = 9, eftersom 9 · 8 = 72.", "Rest är det som blir över, och den är alltid mindre än talet du delar med.", "Kontrollera: svaret gånger talet du delade med, plus resten, ska bli det första talet."],
        ex:["38 / 5 = 7 rest 3, eftersom 7 · 5 + 3 = 38"]},
  dec: {r:["Decimalkommat skiljer hela från delar: 3,7 = 3 hela och 7 tiondelar.", "Addera och subtrahera: komma under komma, räkna tiondelar för sig.", "Gånger 10 eller 100: flytta kommat 1 eller 2 steg åt höger. Delat med 10 eller 100: åt vänster.", "Jämför: tiondelarna först, sedan hundradelarna."],
        ex:["2,4 + 1,8 = 4,2", "3,56 · 10 = 35,6", "0,5 &gt; 0,45"]},
  frac: {r:["Förläng: multiplicera täljare och nämnare med samma tal. Bråkets värde ändras inte.", "Samma nämnare: addera täljarna, nämnaren är kvar.", "Vanliga bråk i decimalform: 1/2 = 0,5 · 1/4 = 0,25 · 3/4 = 0,75 · 1/5 = 0,2 · 1/10 = 0,1", "Bråk av ett tal: dela med nämnaren, multiplicera med täljaren."],
         ex:[`${frac(2,3)} = ${frac(4,6)}`, `${frac(2,7)} + ${frac(3,7)} = ${frac(5,7)}`]},
  pct: {r:["Procent betyder hundradelar: 25 % = 25/100 = 1/4.", "10 % = dela med 10 · 20 % = dela med 5 · 25 % = dela med 4 · 50 % = dela med 2", "Rabatt: räkna ut rabatten och dra bort den från priset."],
        ex:["25 % av 80 = 80 / 4 = 20", "200 kr med 10 % rabatt: 200 − 20 = 180 kr"]},
  word: {r:["Läs noga. Vad är det som frågas efter?", "Välj räknesätt: tillsammans → plus, kvar eller skillnad → minus, lika många i varje grupp → gånger, dela lika → delat.", "Medelvärde = summan av talen delat med antalet.", "Fundera till sist: är svaret rimligt?"],
         ex:["4 påsar med 15 kulor: 4 · 15 = 60 kulor", "Medelvärdet av 6, 8 och 10 = 24 / 3 = 8"]}
};
