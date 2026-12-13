/* ---------- Matteregler åk 6 (nyckel = område i GEN) ---------- */
const REGLER = {
  tal: {r:["Negativa tal ligger till vänster om 0 på tallinjen: −5 är mindre än −2.", "Räkneordning: parenteser först, sedan gånger och delat, sist plus och minus.", "Temperaturskillnad: räkna stegen upp till 0 och sedan vidare."],
        ex:["6 + 2 · 3 = 6 + 6 = 12", "(4 + 5) · 6 = 9 · 6 = 54", "Från −2 °C till 6 °C: 2 + 6 = 8 grader"]},
  dec: {r:["Avrunda till en decimal: titta på hundradelen. 5 eller mer avrundas uppåt.", "Multiplicera decimaltal: räkna utan komma. Svaret får lika många decimaler som talen har tillsammans.", "Dividera med ett heltal: dela som vanligt, kommat stannar på sin plats."],
        ex:["3,47 ≈ 3,5", "0,4 · 0,7 → 4 · 7 = 28 → 0,28", "8,4 / 2 = 4,2"]},
  frac: {r:["Förkorta: dela täljare och nämnare med samma tal.", "Olika nämnare: gör om till gemensam nämnare innan du adderar.", "Blandad form: hela plus ett bråk. 7/4 = 1 3/4.", "Bråk av ett tal: dela med nämnaren, multiplicera med täljaren."],
         ex:[`${frac(8,12)} = ${frac(2,3)} (dela med 4)`, `${frac(3,4)} + ${frac(1,8)} = ${frac(6,8)} + ${frac(1,8)} = ${frac(7,8)}`]},
  pct: {r:["Andel i procent = delen / det hela · 100.", "x % av ett tal = talet / 100 · x.", "Snabbt: 10 % = dela med 10, 25 % = dela med 4, 50 % = dela med 2."],
        ex:["13 av 25 = 13 / 25 = 0,52 = 52 %", "40 % av 200 = 200 / 100 · 40 = 80"]},
  ekv: {r:["En ekvation är som en våg. Gör samma sak på båda sidor så är den i balans.", "Plus på ena sidan → ta minus. Gånger → ta delat. Delat → ta gånger.", "Kontrollera genom att sätta in svaret i ekvationen."],
        ex:["<i>x</i> + 12 = 26 → <i>x</i> = 26 − 12 = 14", "<i>x</i> / 2 = 11 → <i>x</i> = 11 · 2 = 22"]},
  geo: {r:["Triangelns area = bas · höjd / 2.", "Vinkelsumman i en triangel är 180°.", "Medelvärde = summan / antalet. Median = mittersta värdet när talen står i storleksordning.", "Typvärde = det vanligaste värdet. Variationsbredd = största − minsta värdet."],
        ex:["Bas 8 cm, höjd 5 cm: 8 · 5 / 2 = 20 cm²", "6, 11, 11, 13, 14: median 11, typvärde 11"]}
};
