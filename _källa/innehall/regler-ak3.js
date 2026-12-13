/* ---------- Matteregler åk 3 (nyckel = världens id) ---------- */
const REGLER = {
  plus3: {r:["Addera tiotal för sig och ental för sig.", "Blir entalen 10 eller mer – växla till ett nytt tiotal.", "Kontrollera med minus: 75 − 28 ska bli 47."],
          ex:["47 + 28 = 60 + 15 = 75"]},
  minus3: {r:["Ta bort tiotalen först, sedan entalen.", "Du kan också räkna uppåt från det mindre talet till det större."],
           ex:["73 − 28 = 73 − 20 − 8 = 53 − 8 = 45"]},
  missing3: {r:["Plus och minus hör ihop: 30 + ? = 50 löses med 50 − 30 = 20.", "Gånger och delat hör ihop: 4 · ? = 28 löses med 28 / 4 = 7."],
             ex:["35 + ? = 52 → 52 − 35 = 17", "6 · ? = 42 → 42 / 6 = 7"]},
  tusen: {r:["Ett tresiffrigt tal har hundratal, tiotal och ental.", "347 = 300 + 40 + 7.", "Plus eller minus 10 ändrar tiotalssiffran. Plus eller minus 100 ändrar hundratalssiffran."],
          ex:["500 + 300 = 800", "452 + 10 = 462", "452 − 100 = 352"]},
  compare3: {r:["Jämför hundratalen först, sedan tiotalen och sist entalen.", "&lt; mindre än, &gt; större än, = lika med."],
             ex:["482 &gt; 428 (lika många hundratal, men 8 tiotal är fler än 2)"]},
  tables3: {r:["Gånger är lika stora grupper: 4 · 3 = 3 + 3 + 3 + 3 = 12.", "Ordningen spelar ingen roll: 4 · 3 = 3 · 4.", "Delat är gånger baklänges: 12 / 3 = 4, eftersom 4 · 3 = 12.", "Allt gånger 1 blir sig självt. Gånger 10 ger en nolla till."],
            ex:["6 · 7 = 42", "42 / 7 = 6"]},
  klocka3: {r:["Kvart över: lång visare på 3 – 15 minuter efter hel timme.", "Halv: lång visare på 6 – 30 minuter efter. Halv fyra = 3:30.", "Kvart i: lång visare på 9 – 15 minuter kvar till nästa hel timme."],
            ex:["Kvart över två = 2:15", "Kvart i fyra = 3:45"]}
};
