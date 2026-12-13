/* ---------- Matteregler åk 2 (nyckel = världens id) ---------- */
const REGLER = {
  plus20: {r:["Fyll först upp till 10, lägg sedan till resten.", "Dubblor hjälper: 6 + 6 = 12, så 6 + 7 = 13.", "Börja med det största talet."],
           ex:["8 + 5 = 8 + 2 + 3 = 10 + 3 = 13"]},
  minus20: {r:["Gå först ner till 10, ta sedan bort resten.", "Tänk plus baklänges: 13 − 5? Vad + 5 blir 13?"],
            ex:["14 − 6 = 14 − 4 − 2 = 10 − 2 = 8"]},
  missing: {r:["Det hemliga talet är skillnaden mellan talen.", "Plus: räkna uppåt från det första talet till svaret.", "Minus: räkna hur mycket som togs bort."],
            ex:["4 + ? = 9 → räkna 5, 6, 7, 8, 9: fem steg → 5"]},
  hundra: {r:["Räkna tiotal för sig och ental för sig.", "Hela tiotal: 30 + 40 = 70, för 3 + 4 = 7 tiotal.", "Blir entalen 10 eller fler bildar de ett nytt tiotal."],
           ex:["34 + 25 = 50 + 9 = 59", "60 − 20 = 40"]},
  compare: {r:["Jämför tiotalen först. Fler tiotal betyder större tal.", "Är tiotalen lika – jämför entalen.", "&gt; större än, &lt; mindre än, = lika med. Krokodilen gapar mot det största talet."],
            ex:["42 &gt; 38", "57 &lt; 59"]},
  tables: {r:["Gånger är upprepad plus: 3 · 5 = 5 + 5 + 5 = 15.", "2:ans tabell: dubbla talet.", "5:ans tabell: svaret slutar alltid på 0 eller 5.", "10:ans tabell: sätt en nolla efter talet."],
           ex:["4 · 2 = 8", "3 · 5 = 15", "7 · 10 = 70"]},
  klocka: {r:["Den korta visaren visar timmen. Den långa visaren visar minuterna.", "Lång visare rakt upp på 12 = hel timme.", "Lång visare rakt ner på 6 = halv. Halv tre är 2:30 – halvvägs till tre."],
           ex:["3:00 = klockan tre", "2:30 = halv tre"]}
};
