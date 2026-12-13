/* ---------- Matteregler åk 8 (nyckel = område i GEN) ---------- */
const REGLER = {
  alg: {r:["Byt ut <i>x</i> mot talet och räkna.", "Förenkla: lägg ihop termer av samma sort.", "Multiplicera in i parentes: talet framför gångras med varje term. Minus framför parentesen byter tecken."],
        ex:["3<i>x</i> + 4 när <i>x</i> = 5: 3 · 5 + 4 = 19", "3<i>x</i> + 2 + 5<i>x</i> = 8<i>x</i> + 2", "3(<i>x</i> + 4) = 3<i>x</i> + 12"]},
  ekv: {r:["<i>x</i> på båda sidor: flytta alla <i>x</i>-termer till ena sidan och talen till andra.", "Proportion: <i>x</i>/a = b/c → <i>x</i> = a · b / c.", "Kontrollera genom att sätta in svaret."],
        ex:["9<i>x</i> + 7 = 5<i>x</i> + 31 → 4<i>x</i> = 24 → <i>x</i> = 6"]},
  funk: {r:["Räta linjens ekvation: y = k<i>x</i> + m.", "k är lutningen: så mycket ändras y när <i>x</i> ökar med 1. Positivt k går uppåt, negativt nedåt.", "m är där linjen skär y-axeln, alltså y-värdet när <i>x</i> = 0.", "k från två punkter = (y₂ − y₁) / (x₂ − x₁)."],
         ex:["y = 3<i>x</i> − 8 och <i>x</i> = 4: y = 12 − 8 = 4", "y = 5<i>x</i> + 8 skär y-axeln i 8"]},
  pot: {r:["a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup>", "a<sup>m</sup> / a<sup>n</sup> = a<sup>m−n</sup>", "(a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup> och a<sup>0</sup> = 1", "Negativ exponent: 10<sup>−1</sup> = 0,1 och 10<sup>−2</sup> = 0,01", "Grundpotensform: ett tal mellan 1 och 10 gånger en tiopotens."],
        ex:["2<sup>2</sup> · 2<sup>2</sup> = 2<sup>4</sup>", "4 500 = 4,5 · 10<sup>3</sup>"]},
  geo: {r:["Pythagoras sats: a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>. c är hypotenusan, den längsta sidan mitt emot den räta vinkeln.", "Hypotenusan: c = √(a² + b²). En katet: b = √(c² − a²).", "Rätblockets volym = längd · bredd · höjd."],
        ex:["Katet 7 och hypotenusa 25: √(625 − 49) = √576 = 24", "3 · 9 · 9 = 243 cm³"]},
  sann: {r:["Sannolikhet = antal gynnsamma utfall / antal möjliga utfall.", "Sannolikheten är alltid mellan 0 och 1, alltså mellan 0 % och 100 %.", "Sannolikheten att något inte händer = 1 − sannolikheten att det händer."],
         ex:[`Tärning, mer än 4: 2 av 6 = ${frac(1,3)}`, "2 röda och 3 blå kulor: röd = 2/5 = 40 %"]}
};
