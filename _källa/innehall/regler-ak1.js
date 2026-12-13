/* ---------- Matteregler åk 1 (nyckel = världens id) ---------- */
const REGLER = {
  rakna1: {r:["Peka på varje sak och räkna den en gång.", "Det sista talet du säger är hur många det är.", "Djuren står i grupper om fem. Räkna fem i taget och sedan resten."],
           ex:["🐞🐞🐞🐞🐞 🐞🐞 → 5 och 2 till = 7"]},
  plus1: {r:["Plus betyder att man lägger till.", "Börja på det största talet och räkna uppåt.", "Ordningen spelar ingen roll: 2 + 5 är lika mycket som 5 + 2."],
          ex:["5 + 3: säg 5 och räkna 6, 7, 8 → 8"]},
  minus1: {r:["Minus betyder att man tar bort.", "Börja på det första talet och räkna bakåt.", "Tar du bort 0 blir det samma tal kvar."],
           ex:["8 − 3: säg 8 och räkna 7, 6, 5 → 5"]},
  tiokompis1: {r:["Tiokompisar är två tal som blir 10 tillsammans.", "Alla tiokompisar: 1 och 9, 2 och 8, 3 och 7, 4 och 6, 5 och 5.", "Visa talet på fingrarna. Fingrarna som är kvar är kompisen."],
               ex:["7 + ? = 10 → 3, för 7 + 3 = 10"]},
  compare1: {r:["Talet som kommer senare på talraden är störst.", "&gt; betyder större än och &lt; betyder mindre än.", "Krokodilens mun gapar alltid mot det största talet."],
             ex:["8 &gt; 5", "3 &lt; 9"]},
  talraden1: {r:["Talraden är talen i ordning: 0, 1, 2, 3 …", "Talet efter är 1 mer. Talet före är 1 mindre.", "Ibland hoppar talraden. Kolla hur stort hoppet är och fortsätt likadant."],
              ex:["5, 6, 7, <b>8</b>", "2, 4, 6, <b>8</b> (hoppar 2 i taget)"]},
  former1: {r:["Cirkel: helt rund och har inga hörn.", "Triangel: 3 sidor och 3 hörn.", "Kvadrat: 4 lika långa sidor och 4 hörn.", "Rektangel: 4 hörn, två långa och två korta sidor."],
            ex:["🔺 triangel · 🟦 kvadrat · 🔵 cirkel"]}
};
