/* ---------- Matteregler åk 9 (nyckel = område i GEN) ---------- */
const REGLER = {
  alg: {r:["Första kvadreringsregeln: (a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>", "Andra kvadreringsregeln: (a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>", "Konjugatregeln: (a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>", "Faktorisera <i>x</i><sup>2</sup> + p<i>x</i> + q: hitta två tal som har produkten q och summan p."],
        ex:["<i>x</i><sup>2</sup> + 5<i>x</i> + 6 = (<i>x</i> + 2)(<i>x</i> + 3), eftersom 2 · 3 = 6 och 2 + 3 = 5"]},
  ekv: {r:["<i>x</i><sup>2</sup> = a har två lösningar: <i>x</i> = √a och <i>x</i> = −√a.", "Nollproduktmetoden: en produkt är 0 bara om någon faktor är 0.", "Ekvationssystem med additionsmetoden: addera ekvationerna så att y försvinner."],
        ex:["<i>x</i><sup>2</sup> = 49 → <i>x</i> = 7 och <i>x</i> = −7", "(<i>x</i> − 4)(<i>x</i> + 6) = 0 → <i>x</i> = 4 och <i>x</i> = −6", "<i>x</i> + y = 6 och 4<i>x</i> − y = 14 → 5<i>x</i> = 20 → <i>x</i> = 4"]},
  funk: {r:["f(<i>x</i>) är funktionens värde. Sätt in talet i stället för <i>x</i>.", "Nollställe: där y = 0, alltså där grafen skär <i>x</i>-axeln.", "Linjär modell: totalkostnad = fast avgift + pris per gång · antal."],
         ex:["f(<i>x</i>) = 2<i>x</i><sup>2</sup> − 2: f(3) = 2 · 9 − 2 = 16", "280 kr + 65 kr · 10 = 930 kr"]},
  ekon: {r:["Förändringsfaktor: +4 % → 1,04 och −25 % → 0,75.", "Flera förändringar efter varandra: multiplicera förändringsfaktorerna.", "Ränta på ränta: slutvärde = startvärde · faktor<sup>antal år</sup>.", "Ursprungligt pris = nytt pris / förändringsfaktorn."],
         ex:["+20 % två år i rad: 1,2<sup>2</sup> = 1,44", "5 000 kr med 4 % i 3 år: 5 000 · 1,04<sup>3</sup> ≈ 5 624 kr"]},
  geo: {r:["Cylinderns volym = π · r<sup>2</sup> · h", "Konens volym = π · r<sup>2</sup> · h / 3", "Likformighet: med längdskalan k blir areaskalan k<sup>2</sup> och volymskalan k<sup>3</sup>."],
        ex:["Cylinder r = 5, h = 7: 3,14 · 25 · 7 ≈ 550 cm³", "Längdskala 1:3 → areaskala 1:9"]},
  sann: {r:["Oberoende händelser efter varandra: multiplicera sannolikheterna.", "Två tärningar ger 6 · 6 = 36 möjliga utfall.", "Rita gärna ett träddiagram eller en tabell över utfallen."],
         ex:[`Krona tre gånger: ${frac(1,2)} · ${frac(1,2)} · ${frac(1,2)} = ${frac(1,8)}`, `Summan 7 med två tärningar: 6 av 36 = ${frac(1,6)}`]}
};
