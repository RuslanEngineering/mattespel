// Kontrollerar innehållsfiler för svenska-, engelska- och geografispelen.
// Kör:  node _källa/testa-innehall.js sv 3     (ämne sv|en|ge, årskurs 1–9)
//       node _källa/testa-innehall.js alla
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = path.join(__dirname, "innehall");

function helpers() {
  const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = a => a[rnd(0, a.length - 1)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const r2 = n => Math.round(n * 1000) / 1000;
  const fmt = n => String(r2(n)).replace(".", ",").replace("-", "−");
  const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  return { rnd, pick, shuffle, r2, fmt, frac, gcd, Math, String, Array, Object, Set, JSON, Number, console };
}

function load(amne, ak) {
  const f1 = path.join(dir, `${amne}-ak${ak}.js`), f2 = path.join(dir, `regler-${amne}-ak${ak}.js`);
  const missing = [f1, f2].filter(f => !fs.existsSync(f));
  if (missing.length) throw new Error("Saknas: " + missing.map(f => path.basename(f)).join(", "));
  const bas = path.join(dir, `bas-${amne}.js`);
  const code = (fs.existsSync(bas) ? fs.readFileSync(bas, "utf8") + "\n" : "") + fs.readFileSync(f1, "utf8") + "\n" + fs.readFileSync(f2, "utf8") +
    "\n;this.__out={WORLDS:typeof WORLDS!=='undefined'?WORLDS:null, GEN:typeof GEN!=='undefined'?GEN:null," +
    "MISSIONS:typeof MISSIONS!=='undefined'?MISSIONS:null, TOPICS:typeof TOPICS!=='undefined'?TOPICS:null, REGLER:typeof REGLER!=='undefined'?REGLER:null};";
  const ctx = helpers(); vm.createContext(ctx); vm.runInContext(code, ctx, { filename: path.basename(f1) });
  return ctx.__out;
}

const plain = s => String(s).replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();
function checkSay(s, where, errs) {
  if (typeof s !== "string" || !s.trim()) { errs.push(`${where}: say saknas`); return; }
  const o = (s.match(/«/g) || []).length, c = (s.match(/»/g) || []).length;
  if (o !== c) errs.push(`${where}: obalanserade «» i say: ${s}`);
  if (/<[a-z]/i.test(s)) errs.push(`${where}: HTML i say: ${s}`);
}
function checkChoices(choices, correct, where, errs) {
  if (!Array.isArray(choices) || choices.length < 2 || choices.length > 4) { errs.push(`${where}: choices ska vara 2–4 st, fick ${JSON.stringify(choices)}`); return; }
  if (choices.some(c => typeof c !== "string" || !c.trim())) errs.push(`${where}: alla choices ska vara icke-tomma strängar: ${JSON.stringify(choices)}`);
  if (new Set(choices.map(plain)).size !== choices.length) errs.push(`${where}: dubbletter bland choices: ${JSON.stringify(choices)}`);
  if (choices.filter(c => c === correct).length !== 1) errs.push(`${where}: rätt svar ${JSON.stringify(correct)} finns inte exakt en gång i ${JSON.stringify(choices)}`);
  if (choices.some(c => /[«»]/.test(c))) errs.push(`${where}: «» får bara stå i say`);
}

function test(amne, ak, runs = 400) {
  const errs = [], o = load(amne, ak), low = ak <= 3, tag = `${amne} åk ${ak}`;
  let ids = [];
  if (low) {
    if (!Array.isArray(o.WORLDS)) throw new Error("WORLDS saknas");
    if (o.WORLDS.length < 5 || o.WORLDS.length > 8) errs.push(`antal världar ${o.WORLDS.length} (ska vara 5–8)`);
    o.WORLDS.forEach(w => {
      ["id", "icon", "name", "desc"].forEach(k => { if (!w[k]) errs.push(`värld ${w.id}: ${k} saknas`); });
      ids.push(w.id);
      const seen = new Set();
      for (let i = 0; i < runs; i++) {
        let q; try { q = w.gen(); } catch (e) { errs.push(`${w.id}: gen() kraschade: ${e.message}`); break; }
        const where = `${w.id}`;
        if (!q.text || /undefined|NaN|\[object/.test(q.text + q.say + q.hint + (q.choices || []).join("|"))) errs.push(`${where}: text saknas eller innehåller undefined/NaN: ${JSON.stringify(q)}`);
        if (/[«»]/.test(q.text)) errs.push(`${where}: «» får inte stå i text`);
        checkSay(q.say, where, errs);
        checkChoices(q.choices, q.answer, where, errs);
        if (q.choices && q.choices.length !== 3) errs.push(`${where}: lågstadiet ska ha exakt 3 choices`);
        seen.add(plain(q.text) + "|" + q.answer);
        if (errs.length > 20) break;
      }
      if (seen.size < 15) errs.push(`${w.id}: bara ${seen.size} olika frågor på ${runs} försök (vill ha minst 15)`);
    });
  } else {
    if (!o.GEN || !o.MISSIONS || !o.TOPICS) throw new Error("GEN, MISSIONS eller TOPICS saknas");
    ids = Object.keys(o.GEN);
    if (ids.length < 5 || ids.length > 7) errs.push(`antal områden ${ids.length} (ska vara 5–7)`);
    ids.forEach(k => {
      if (!o.TOPICS[k]) errs.push(`TOPICS saknar ${k}`);
      const m = o.MISSIONS.find(m => !m.storm && m.gens.length === 1 && m.gens[0] === k);
      if (!m) errs.push(`MISSIONS saknar uppdrag med gens:["${k}"]`); else if (m.id !== k) errs.push(`uppdrag ${m.id}: id ska vara samma som gen-nyckeln ${k}`);
      const seen = new Set();
      for (let i = 0; i < runs; i++) {
        let q; try { q = o.GEN[k](); } catch (e) { errs.push(`${k}: kraschade: ${e.message}`); break; }
        if (!q.q || /undefined|NaN|\[object/.test(q.q + (q.say || "") + q.explain + (q.choices || []).join("|"))) errs.push(`${k}: q/explain saknas eller innehåller undefined/NaN: ${JSON.stringify(q)}`);
        if (/[«»]/.test(q.q) || /[«»]/.test(q.explain || "")) errs.push(`${k}: «» får bara stå i say`);
        if (!q.explain) errs.push(`${k}: explain saknas`);
        if (q.say !== undefined) checkSay(q.say, k, errs);
        if (amne === "en" && q.say === undefined) errs.push(`${k}: engelska ska ha say med «» runt engelska ord`);
        checkChoices(q.choices, q.correct, k, errs);
        seen.add(plain(q.q) + "|" + q.correct);
        if (errs.length > 20) break;
      }
      if (seen.size < 20) errs.push(`${k}: bara ${seen.size} olika frågor på ${runs} försök (vill ha minst 20)`);
    });
    const st = o.MISSIONS.filter(m => m.storm);
    if (st.length !== 1) errs.push("det ska finnas exakt ett storm-uppdrag (gens: ALL, storm:true)");
    o.MISSIONS.forEach(m => ["id", "name", "desc", "color"].forEach(f => { if (!m[f]) errs.push(`uppdrag ${m.id}: ${f} saknas`); }));
  }
  if (new Set(ids).size !== ids.length) errs.push("dubbla id:n");
  if (!o.REGLER) errs.push("REGLER saknas");
  else {
    ids.forEach(id => { const r = o.REGLER[id]; if (!r || !Array.isArray(r.r) || r.r.length < 2) errs.push(`REGLER saknar eller har för få regler för ${id}`); else if (!Array.isArray(r.ex) || !r.ex.length) errs.push(`REGLER.${id}.ex saknas`); });
    Object.keys(o.REGLER).forEach(id => { if (!ids.includes(id)) errs.push(`REGLER har extra nyckel ${id}`); });
  }
  return { tag, errs, n: ids.length };
}

const [a, b] = process.argv.slice(2);
const jobs = a === "alla" || !a ? ["sv", "en", "ge"].flatMap(x => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => [x, k])) : b ? [[a, +b]] : [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => [a, k]);
let bad = 0;
for (const [x, k] of jobs) {
  try { const r = test(x, k); if (r.errs.length) { bad++; console.log(`❌ ${r.tag}:\n  - ` + r.errs.slice(0, 25).join("\n  - ")); } else console.log(`✅ ${r.tag} (${r.n} områden)`); }
  catch (e) { bad++; console.log(`❌ ${x} åk ${k}: ${e.message}`); }
}
process.exit(bad ? 1 : 0);
