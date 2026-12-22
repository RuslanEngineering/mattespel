/* ---------- Geografi: gemensam bas (läggs före varje ge-akN.js av bygg.ps1) ---------- */
const GE_ALT = (r, fel, n) => { const f = []; shuffle([...fel]).forEach(x => { if (x && x !== r && !f.includes(x) && f.length < n - 1) f.push(x); }); return shuffle([r, ...f]); };
const GE_utan = s => String(s).replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const GE_lista = ch => ch.slice(0, -1).join(", ") + " eller " + ch[ch.length - 1] + "?";
/* Fråga i åk 1–3 (Mumsi) och åk 4–9 (rymden) */
const GE_L = (q, r, fel, hint, bild) => { const ch = GE_ALT(r, fel, 3);
  return {text:(bild ? `<span style="display:block;font-size:1.7em;line-height:1.15">${bild}</span>` : "") + q, small:true, say:`${GE_utan(q)} ${GE_lista(ch)}`, answer:r, choices:ch, hint}; };
const GE_H = (q, r, fel, explain, bild, n) => ({q:(bild ? bild + "<br>" : "") + q, text:true, say:GE_utan(q), choices:GE_ALT(r, fel, n || 4), correct:r, explain});
/* Rader:  fråga | rätt | fel | fel (| fel …) | förklaring   – i åk 1–3 med en bild (emoji eller tomt) först */
const GE_rader = s => s.trim().split("\n").map(x => x.trim()).filter(Boolean).map(x => x.split("|").map(y => y.trim()));
const GE_radL = rows => { const x = pick(rows); return GE_L(x[1], x[2], x.slice(3, -1), x[x.length - 1], x[0]); };
const GE_radH = rows => { const x = pick(rows); return GE_H(x[0], x[1], x.slice(2, -1), x[x.length - 1]); };
/* Par [a,b]: frågar a→b och (om ba finns) b→a. Felalternativ som också vore rätt sållas bort. */
const GE_par = (par, ab, ba, ex) => { const p = pick(par), rev = !!ba && Math.random() < .5, i = rev ? 1 : 0;
  const fel = par.filter(x => x[i] !== p[i]).map(x => x[1 - i]);
  return [(rev ? ba : ab)(p[i]), p[1 - i], fel, ex(p)]; };
/* Begrepp:  ord | betydelse */
const GE_begrepp = rows => { const x = GE_par(rows, a => `Vad betyder <b>${a}</b>?`, b => `Vilket begrepp passar?<br><i>${b}</i>`, p => `<b>${p[0]}</b>: ${p[1]}.`); return GE_H(x[0], x[1], x[2], x[3], "", 3); };

/* ---------- Flaggor ---------- */
const GE_flagga = inre => `<svg viewBox="0 0 48 30" style="width:150px;height:94px;border:1px solid #8888;border-radius:4px;vertical-align:middle" role="img" aria-label="flagga">${inre}</svg>`;
const GE_r = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const GE_kors = (bg, k, i) => GE_flagga(GE_r(0,0,48,30,bg) + GE_r(14,0,8,30,k) + GE_r(0,11,48,8,k) + (i ? GE_r(16,0,4,30,i) + GE_r(0,13,48,4,i) : ""));
const GE_lod = (...c) => GE_flagga(c.map((x, i) => GE_r(i*48/c.length,0,48/c.length+.2,30,x)).join(""));
const GE_vag = (...c) => GE_flagga(c.map((x, i) => GE_r(0,i*30/c.length,48,30/c.length+.2,x)).join(""));
const GE_FLAGGOR = {
  Sverige:[GE_kors("#006aa7","#fecc02"),"blå med gult kors"], Norge:[GE_kors("#ba0c2f","#fff","#00205b"),"röd med blått kors i en vit kant"],
  Danmark:[GE_kors("#c8102e","#fff"),"röd med vitt kors"], Finland:[GE_kors("#fff","#003580"),"vit med blått kors"], Island:[GE_kors("#02529c","#fff","#dc1e35"),"blå med rött kors i en vit kant"],
  Tyskland:[GE_vag("#000","#d00","#ffce00"),"svart, röd och gul med liggande ränder"], Frankrike:[GE_lod("#0055a4","#fff","#ef4135"),"blå, vit och röd med stående ränder"],
  Italien:[GE_lod("#009246","#fff","#ce2b37"),"grön, vit och röd med stående ränder"], Irland:[GE_lod("#169b62","#fff","#ff883e"),"grön, vit och orange med stående ränder"],
  Belgien:[GE_lod("#000","#fae042","#ed2939"),"svart, gul och röd med stående ränder"], Nederländerna:[GE_vag("#ae1c28","#fff","#21468b"),"röd, vit och blå med liggande ränder"],
  Estland:[GE_vag("#0072ce","#000","#fff"),"blå, svart och vit med liggande ränder"], Litauen:[GE_vag("#fdb913","#006a44","#c1272d"),"gul, grön och röd med liggande ränder"],
  Lettland:[GE_flagga(GE_r(0,0,48,30,"#9e3039") + GE_r(0,12,48,6,"#fff")),"mörkröd med en smal vit rand i mitten"], Österrike:[GE_vag("#ed2939","#fff","#ed2939"),"röd, vit och röd med liggande ränder"],
  Polen:[GE_vag("#fff","#dc143c"),"vit upptill och röd nertill"], Ukraina:[GE_vag("#0057b7","#ffd700"),"blå upptill och gul nertill"],
  Rumänien:[GE_lod("#002b7f","#fcd116","#ce1126"),"blå, gul och röd med stående ränder"], Bulgarien:[GE_vag("#fff","#00966e","#d62612"),"vit, grön och röd med liggande ränder"],
  Ungern:[GE_vag("#ce2939","#fff","#477050"),"röd, vit och grön med liggande ränder"],
  Schweiz:[GE_flagga(GE_r(0,0,48,30,"#d52b1e") + GE_r(21,6,6,18,"#fff") + GE_r(15,12,18,6,"#fff")),"röd med ett vitt kors i mitten"],
  Grekland:[GE_flagga([0,1,2,3,4,5,6,7,8].map(i => GE_r(0,i*30/9,48,3.5,i%2?"#fff":"#0d5eaf")).join("") + GE_r(0,0,16.7,16.7,"#0d5eaf") + GE_r(6.7,0,3.3,16.7,"#fff") + GE_r(0,6.7,16.7,3.3,"#fff")),"blå och vit randig med ett vitt kors i hörnet"],
  Tjeckien:[GE_flagga(GE_r(0,0,48,15,"#fff") + GE_r(0,15,48,15,"#d7141a") + `<path d="M0 0L24 15L0 30Z" fill="#11457e"/>`),"vit och röd med en blå triangel"],
  Japan:[GE_flagga(GE_r(0,0,48,30,"#fff") + `<circle cx="24" cy="15" r="9" fill="#bc002d"/>`),"vit med en röd cirkel"]
};

/* ---------- Kartor (förenklade konturer, longitud/latitud) ---------- */
const GE_VKONT = {
  Nordamerika:["-168,66 -156,71 -125,70 -95,72 -82,68 -94,60 -92,57 -82,55 -79,51 -77,62 -65,60 -56,52 -66,49 -60,46 -70,43 -74,40 -76,35 -81,31 -80,26 -83,30 -90,30 -97,27 -97,21 -91,18 -87,21 -88,16 -83,15 -83,10 -79,9 -82,8 -87,12 -95,16 -105,20 -113,30 -117,33 -124,40 -124,48 -135,58 -150,60 -158,57 -165,62","-55,82 -30,83 -20,75 -25,70 -43,60 -53,66 -58,75 -70,78","-85,22 -75,20 -78,22.5","-90,73 -65,66 -62,67 -75,73 -65,82 -90,80 -115,76"],
  Sydamerika:["-78,8 -72,12 -60,10 -50,1 -35,-6 -39,-15 -41,-22 -48,-27 -57,-37 -65,-42 -69,-54 -74,-50 -73,-38 -71,-20 -76,-14 -81,-5 -80,1"],
  Afrika:["-6,35.5 10,37 11,33 20,31 32,31 37,22 43,12 51,12 42,-1 40,-15 35,-22 32,-29 26,-34 18,-34 12,-17 13,-6 9,1 9,4 4,6 -8,4 -17,14 -16,22 -10,30","44,-25 47,-25 50,-15 44,-17"],
  Europa:["-9,37 -9,43 -2,43 -4,48 2,51 8,54 9,57 11,54 20,54.5 24,59 30,60 22,60.5 25,65.5 21,64 17,61 18,59 14,55.5 11,59 6,58 5,62 14,68 25,71 41,67 60,69 60,55 52,51 50,46 48,42 40,43.5 37,46 31,46 28,43 28,41 23,40 23,37 20,40 13,45.5 18,40 16,38 10,44 3,43 0,39 -5,36.3","-5,50 1,51 0,53 -2,58 -5,58 -3,54","-10,52 -6,52 -6,55 -9,54","-24,65 -14,65 -19,63.5"],
  Asien:["60,69 70,73 100,77 140,73 180,69 178,63 163,60 157,51 156,57 142,59 135,54 140,48 130,43 127,39 129,35 126,35 125,39 118,39 122,31 117,23 108,21 109,12 105,9 100,13 103,2 98,8 97,17 91,22 80,15 77,8 73,17 72,21 66,25 57,26.5 48,30 52,24 56,25.5 60,22 52,16 43,13 35,28 35,36 27,37 26,40 36,42 48,42 50,46 52,51 60,55","130,32 136,34 140,36 141,45 144,43 141,38 136,36","109,1 117,7 119,5 116,-4 110,-3","95,5 104,-3 106,-6 114,-8 105,-7 98,0","121,18 122,14 126,7 122,8 120,14","119,1 124,1 121,-5","80,9 82,7 80,6"],
  Oceanien:["114,-22 122,-18 130,-12 136,-12 136,-15 140,-17 142,-11 146,-19 153,-26 150,-37 141,-38 131,-31 116,-35 113,-26","131,-1 141,-3 150,-10 138,-8","173,-35 178,-38 175,-41 172,-41 167,-46 171,-45 174,-41"],
  Antarktis:["-180,-78 -130,-74 -75,-72 -58,-63 -60,-75 -20,-73 30,-69 90,-66 150,-68 180,-77 180,-84 -180,-84"]
};
const GE_vy = la => 84 - la;
const GE_vpoly = (s, c) => `<polygon points="${s.split(" ").map(p => { const [x, y] = p.split(","); return (+x + 180) + "," + GE_vy(+y); }).join(" ")}" fill="${c}" stroke="#fff" stroke-width=".6"/>`;
/* o: {mark:"Afrika", prick:[lon,lat], nat:true} */
const GE_varld = o => { o = o || {};
  const linje = (x1, y1, x2, y2, c, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
  const txt = (x, y, s) => `<text x="${x}" y="${y}" font-size="9" fill="#10305c" text-anchor="middle" font-family="sans-serif">${s}</text>`;
  let g = "";
  if (o.nat) { for (let l = -150; l <= 150; l += 30) g += linje(l + 180, 0, l + 180, 168, "#3a5f94", l ? .4 : 1.2) + (l % 60 ? "" : txt(l + 180, 166, Math.abs(l) + "°")); for (let l = -60; l <= 60; l += 30) g += linje(0, GE_vy(l), 360, GE_vy(l), "#3a5f94", l ? .4 : 1.2) + txt(10, GE_vy(l) - 1.5, Math.abs(l) + "°"); }
  return `<svg viewBox="0 0 360 168" style="width:min(330px,100%);height:auto;border-radius:10px;background:#a9d7f5" role="img" aria-label="världskarta">` +
    Object.keys(GE_VKONT).map(k => GE_VKONT[k].map(s => GE_vpoly(s, k === o.mark ? "#e8384f" : "#7dbb6b")).join("")).join("") + g +
    (o.prick ? `<circle cx="${o.prick[0] + 180}" cy="${GE_vy(o.prick[1])}" r="5.5" fill="#e8384f" stroke="#fff" stroke-width="1.8"/>` : "") + `</svg>`; };
const GE_SKONT = "11.1,59 11.4,58.3 11.9,57.7 12.2,57.1 12.8,56.65 12.6,56.4 12.45,56.3 12.7,56 12.95,55.6 12.8,55.4 13.2,55.35 14.2,55.4 14.3,55.9 14.9,56.15 15.6,56.15 16,56.1 16.4,56.7 16.5,57.3 16.7,57.75 16.8,58.6 17.9,58.85 18.9,59.3 19,59.8 18.5,60.3 17.2,60.7 17.2,61.7 17.5,62.4 18,62.6 18.9,63.2 20.4,63.7 21.3,64.6 21.6,65.3 22.3,65.5 23.2,65.8 24.15,65.8 23.7,66.4 23.6,67.3 23.6,68 22.5,68.45 20.55,69.06 20.1,68.5 18.1,68.5 17.3,68.1 16.1,67.4 16.4,67.05 15.4,66.3 14.5,66.1 14.5,65.3 13.7,64.6 14.1,64.4 13.9,64 12.7,63.97 12,63.3 12.1,62.3 12.3,61.9 12.9,61.35 12.2,61 12.5,60.1 11.8,59.8 11.7,59.3 11.4,58.9";
const GE_sx = lo => ((lo - 10.5) * 5.4).toFixed(1), GE_sy = la => ((69.4 - la) * 11).toFixed(1);
const GE_spoly = (s, c) => `<polygon points="${s.split(" ").map(p => { const [x, y] = p.split(","); return GE_sx(+x) + "," + GE_sy(+y); }).join(" ")}" fill="${c}" stroke="#fff" stroke-width=".5"/>`;
const GE_sverige = (lo, la) => `<svg viewBox="0 0 78 157" style="width:114px;height:229px;border-radius:10px;background:#a9d7f5" role="img" aria-label="Sverigekarta">` +
  GE_spoly(GE_SKONT, "#7dbb6b") + GE_spoly("18.2,56.95 18.1,57.5 18.7,57.9 19.2,57.95 18.8,57.45", "#7dbb6b") + GE_spoly("16.4,56.2 16.6,56.7 17.1,57.35 16.95,57", "#7dbb6b") +
  GE_spoly("12.4,58.5 13.1,58.55 13.9,58.65 14,59 13.5,59.35 12.9,59.1", "#a9d7f5") + GE_spoly("14.15,57.8 14.35,57.9 14.9,58.75 14.65,58.75", "#a9d7f5") +
  `<circle cx="${GE_sx(lo)}" cy="${GE_sy(la)}" r="3.2" fill="#e8384f" stroke="#fff" stroke-width="1"/></svg>`;
const GE_STADER = {Stockholm:[18.07,59.33], Göteborg:[11.97,57.71], Malmö:[13,55.6], Umeå:[20.26,63.83], Kiruna:[20.23,67.86], Östersund:[14.64,63.18], Gävle:[17.14,60.67], Karlstad:[13.5,59.4], Kalmar:[16.36,56.66],
  Visby:[18.3,57.64], Luleå:[22.15,65.58], Sundsvall:[17.31,62.39], Jönköping:[14.16,57.78], Falun:[15.63,60.61]};
/* Städer som ligger för nära varandra på den lilla kartan får inte vara alternativ till varandra */
const GE_stad = namn => { const s = pick(namn), [x, y] = GE_STADER[s]; return [s, GE_sverige(x, y), namn.filter(n => Math.hypot((GE_STADER[n][0] - x) * .5, GE_STADER[n][1] - y) > .9)]; };
/* Rutnätskarta A–D, 1–4 */
const GE_SAKER = [["🏰","slottet"],["🌲","skogen"],["⛺","tältet"],["🏠","huset"],["⛵","båten"],["🌋","vulkanen"],["⛪","kyrkan"],["🏭","fabriken"],["🐄","kon"],["🚂","tåget"]];
const GE_ruta = () => { const kol = "ABCD", sak = shuffle([...GE_SAKER]).slice(0, 4), pl = [];
  while (pl.length < 4) { const p = [rnd(0, 3), rnd(0, 3)]; if (!pl.some(q => q[0] === p[0] && q[1] === p[1])) pl.push(p); }
  const namn = p => kol[p[0]] + (p[1] + 1);
  let s = GE_r(0, 0, 100, 100, "#dff0d2");
  for (let i = 0; i <= 4; i++) s += `<path d="M${12 + i * 21} 12V96M12 ${12 + i * 21}H96" stroke="#5b7f55" stroke-width=".7"/>`;
  for (let i = 0; i < 4; i++) s += `<text x="${22.5 + i * 21}" y="9" font-size="8" font-weight="bold" fill="#234" text-anchor="middle">${kol[i]}</text><text x="6" y="${25.5 + i * 21}" font-size="8" font-weight="bold" fill="#234" text-anchor="middle">${i + 1}</text>`;
  sak.forEach((x, i) => { s += `<text x="${22.5 + pl[i][0] * 21}" y="${27.5 + pl[i][1] * 21}" font-size="13" text-anchor="middle">${x[0]}</text>`; });
  const p = pl[0], fel = [[p[1], p[0]], [(p[0] + 1) % 4, p[1]], [p[0], (p[1] + 1) % 4], pl[1]].map(namn);
  return {bild:`<svg viewBox="0 0 100 100" style="width:190px;height:190px;border-radius:10px" role="img" aria-label="karta med rutnät">${s}</svg>`, sak:sak[0], ratt:namn(p), fel}; };
/* Kompass med röd pil */
const GE_STRECK = ["norr","nordost","öster","sydost","söder","sydväst","väster","nordväst"];
const GE_kompass = i => `<svg viewBox="0 0 100 100" style="width:140px;height:140px" role="img" aria-label="kompass"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#35507a" stroke-width="4"/><text x="50" y="17" font-size="13" font-weight="bold" text-anchor="middle" fill="#234">N</text><g transform="rotate(${i * 45} 50 50)"><path d="M50 21L60 52H40Z" fill="#e8384f"/><path d="M50 80L60 52H40Z" fill="#b8c4d6"/></g></svg>`;
/* Kartskala: tal → "3 km" eller "500 m" */
const GE_meter = m => m >= 1000 ? fmt(m / 1000) + " km" : fmt(m) + " m";
const GE_skala = (skalor, cmMax) => { const s = pick(skalor), cm = rnd(2, cmMax), m = s * cm / 100, vis = String(s).replace(/\B(?=(\d{3})+$)/g, " ");
  return GE_H(`Kartans skala är 1:${vis}.<br>Hur långt är ${cm} cm på kartan i verkligheten?`, GE_meter(m), [m * 10, m / 10, m * 2, m * 100].map(GE_meter), `1 cm på kartan är ${vis} cm = ${GE_meter(s / 100)} i verkligheten. ${cm} · ${GE_meter(s / 100)} = ${GE_meter(m)}.`); };
