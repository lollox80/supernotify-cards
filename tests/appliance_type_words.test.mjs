// Unreleased: snApplType - the type of an Autonotify appliance read from its name. "Lavasciugatrice" (the usual
// Italian word for a washer-dryer) holds "asciugatrice" and was read as a dryer; "Washer/Dryer" holds "washer"
// and was read as a washer. Every word of SN_APPL_WORDS gives its own type, and the usual names keep theirs.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const H = load("SN_APPL_WORDS, snApplType");

const bad = H.SN_APPL_WORDS.filter(([w, t]) => H.snApplType(w) !== t).map(([w]) => w);
ok(bad.length === 0, `each word of the list gives its own type${bad.length ? " (not: " + bad.join(", ") + ")" : ""}`);

ok(H.snApplType("Lavasciugatrice") === "washer_dryer", "Lavasciugatrice: a washer-dryer, not a dryer");
ok(H.snApplType("Lavasciugatrice bagno") === "washer_dryer", "Lavasciugatrice bagno: a washer-dryer");
ok(H.snApplType("Washer/Dryer") === "washer_dryer", "Washer/Dryer: a washer-dryer, not a washer");

const same = [["Lavasciuga", "washer_dryer"], ["Asciugatrice", "dryer"], ["Lavatrice", "washer"], ["Washer Dryer", "washer_dryer"],
  ["Washing machine", "washer"], ["Tumble dryer", "dryer"], ["Dishwasher", "dishwasher"], ["Lavastoviglie", "dishwasher"],
  ["Forno a microonde", "microwave"], ["Forno", "oven"], ["Macchina del caffè", "coffee_maker"], ["Robot aspirapolvere", "cleaning_robot"],
  ["Deumidificatore Sala", "dehumidifier"], ["Scaldabagno", "boiler"], ["Piano cottura", "hob"], ["Cappa cucina", "hood"]];
for (const [n, t] of same) ok(H.snApplType(n) === t, `${n}: ${t}`);
ok(H.snApplType("Televisore") === null && H.snApplType("") === null && H.snApplType(undefined) === null, "an unknown name: null");

if (fail) { console.log(`FAIL ${fail}`); process.exit(1); }
console.log("all ok");
process.exit(0);
