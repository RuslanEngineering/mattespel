/* ---------- Matteregler åk 4 (nyckel = område i GEN) ---------- */
const REGLER = {
  mult: {r:["Kunna multiplikationstabellerna 1–10 utantill är grunden.", "Gånger 10: lägg till en nolla. Gånger 100: lägg till två nollor.", "Dela upp stora tal i tiotal och ental och multiplicera var för sig."],
         ex:["23 · 4 = 20 · 4 + 3 · 4 = 80 + 12 = 92", "30 · 4 = 3 · 4 · 10 = 120"]},
  div: {r:["Division är multiplikation baklänges: 56 / 8 = 7, eftersom 7 · 8 = 56.", "Delat med 10: ta bort en nolla. Delat med 100: ta bort två nollor.", "Rest är det som blir över. Resten är alltid mindre än talet du delar med."],
        ex:["23 / 4 = 5 rest 3, eftersom 5 · 4 = 20 och 23 − 20 = 3"]},
  tal: {r:["Positionerna från vänster: tusental, hundratal, tiotal, ental.", "Avrunda: titta på siffran direkt till höger. 0–4 avrundas nedåt, 5–9 uppåt.", "Jämför tal: börja med den största positionen."],
        ex:["4 725 = 4 000 + 700 + 20 + 5", "3 482 till närmaste hundratal → 3 500"]},
  frac: {r:["Nämnaren (nere) visar hur många delar det hela är delat i. Täljaren (uppe) visar hur många delar man har.", "Samma nämnare: störst täljare är störst bråk.", "Samma täljare: minst nämnare är störst bråk, eftersom delarna är större.", "Bråk av ett tal: dela med nämnaren och multiplicera med täljaren."],
         ex:[`${frac(3,4)} av 20 = 20 / 4 · 3 = 15`, `${frac(1,2)} &gt; ${frac(1,8)}`]},
  mat: {r:["1 km = 1 000 m · 1 m = 10 dm = 100 cm · 1 dm = 10 cm · 1 cm = 10 mm", "1 kg = 1 000 g · 1 l = 10 dl", "1 h = 60 min · 1 min = 60 s", "Från stor till liten enhet: multiplicera. Från liten till stor: dividera."],
        ex:["3 kg = 3 · 1 000 g = 3 000 g", "70 dl = 70 / 10 l = 7 l"]},
  geo: {r:["Omkrets = alla sidor runt om tillsammans. Rektangel: 2 · längd + 2 · bredd.", "Area = längd · bredd. Den mäts i cm² (kvadratcentimeter).", "Kvadratens area = sida · sida.", "Rät vinkel = 90°, rak vinkel = 180°, helt varv = 360°."],
        ex:["Rektangel 6 cm · 4 cm: omkrets 6 + 4 + 6 + 4 = 20 cm, area 6 · 4 = 24 cm²"]}
};
