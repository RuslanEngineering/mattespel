/* ---------- Matteregler åk 7 (nyckel = område i GEN) ---------- */
const REGLER = {
  tal: {r:["Minus gånger minus blir plus. Plus gånger minus blir minus.", "Att subtrahera ett negativt tal är samma sak som att addera: 5 − (−3) = 8.", "Räkneordning: parenteser, potenser, gånger och delat, sist plus och minus."],
        ex:["(−3) · (−4) = 12", "4 · (2 − 5) = 4 · (−3) = −12"]},
  pot: {r:["En potens är upprepad multiplikation: 2<sup>4</sup> = 2 · 2 · 2 · 2 = 16. 2 är basen och 4 är exponenten.", "10<sup>n</sup> är en etta med n nollor.", "Kvadratroten √x är det tal som gånger sig självt blir x.", "(−3)<sup>2</sup> = 9, men −3<sup>2</sup> = −9."],
        ex:["10<sup>6</sup> = 1 000 000", "√169 = 13, eftersom 13 · 13 = 169", "8<sup>2</sup> + 4<sup>2</sup> = 64 + 16 = 80"]},
  frac: {r:["Multiplikation: täljare gånger täljare och nämnare gånger nämnare. Förkorta sedan.", "Division: vänd på det andra bråket och multiplicera.", "Addition och subtraktion: gör gemensam nämnare först."],
         ex:[`${frac(2,4)} · ${frac(1,5)} = ${frac(2,20)} = ${frac(1,10)}`, `${frac(3,7)} / ${frac(5,7)} = ${frac(3,7)} · ${frac(7,5)} = ${frac(3,5)}`]},
  pct: {r:["Förändringsfaktor: ökning med 20 % → · 1,20. Minskning med 20 % → · 0,80.", "Procentuell förändring = förändringen / det ursprungliga värdet.", "Procentenheter är skillnaden mellan två procentsatser: från 20 % till 25 % är 5 procentenheter."],
        ex:["Från 50 till 75: 25 / 50 = 0,5 = 50 % ökning", "320 kr höjs med 20 %: 320 · 1,2 = 384 kr"]},
  ekv: {r:["Samla <i>x</i> på ena sidan och talen på andra sidan.", "Gör alltid samma sak på båda sidor.", "Parentes: multiplicera in, eller dela båda sidor med talet framför."],
        ex:["5<i>x</i> − 3 = 4<i>x</i> − 11 → <i>x</i> = −8", "2(<i>x</i> − 3) = 4 → <i>x</i> − 3 = 2 → <i>x</i> = 5"]},
  geo: {r:["Cirkelns omkrets = π · diametern = 2 · π · radien.", "Cirkelns area = π · r<sup>2</sup>. Använd π ≈ 3,14.", "Skala 1:100 000 betyder att 1 cm på kartan är 100 000 cm = 1 km i verkligheten.", "Sidovinklar blir tillsammans 180°. Vertikalvinklar är lika stora."],
        ex:["Radien 4 cm: area 3,14 · 4<sup>2</sup> = 50,24 cm²", "6 cm på kartan i skala 1:100 000 = 6 km"]}
};
