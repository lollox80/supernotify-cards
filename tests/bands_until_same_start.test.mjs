// Bands card: with two bands on the same start, snActiveBand takes the first of them as in force until the next
// band with another start (1c161ac). The row still said "until" the other band of the pair, so at 10:00 the
// band marked "now" read "until 08:00". "Until" is now the next band with another start, as the active band is.
import { boot, load, ok, fail, wait } from "./_harness.mjs";

boot();
// the clock: 10:00 (the bundle runs with this realm's globals)
const RealDate = globalThis.Date;
globalThis.Date = class extends RealDate {
  constructor(...a) { super(...(a.length ? a : [2026, 11, 8, 10, 0])); }
  static now() { return new RealDate(2026, 11, 8, 10, 0).getTime(); }
};
load();

const st = (s) => ({ state: s });
const BANDS = {
  morning: { name: "Mattina", start: "input_datetime.m", volume: "input_number.m" },
  afternoon: { name: "Pomeriggio", start: "input_datetime.a", volume: "input_number.a" },
  evening: { name: "Sera", start: "input_datetime.e", volume: "input_number.e" },
};
const hass = (m, a, e) => ({
  language: "it", themes: { darkMode: false },
  states: {
    "input_datetime.m": st(m), "input_number.m": st("50"),
    "input_datetime.a": st(a), "input_number.a": st("40"),
    "input_datetime.e": st(e), "input_number.e": st("20"),
  },
});
const rows = (el) => Object.fromEntries([...el.shadowRoot.querySelectorAll(".row")].map((r) => [r.dataset.row, {
  rng: r.querySelector(".rng").textContent.trim(), now: !r.querySelector("[data-now]").hidden,
}]));

const el = document.createElement("supernotify-bands-card");
el.setConfig({ bands: BANDS, style: "flat" });
document.body.appendChild(el);

// morning and afternoon both at 08:00, evening at 20:00
el.hass = hass("08:00:00", "08:00:00", "20:00:00");
await wait(0);
let r = rows(el);
const act = Object.keys(r).find((k) => r[k].now);
ok(act === "morning" || act === "afternoon", `one of the two 08:00 bands is in force at 10:00 (${act})`);
ok(act && r[act].rng.includes("20:00"), `the band in force runs until 20:00 (${act && r[act].rng})`);
for (const k of ["morning", "afternoon"]) {
  ok(r[k].rng.includes("20:00") && !/mezzanotte/.test(r[k].rng), `${k}: until 20:00, not across midnight (${r[k].rng})`);
}
ok(r.evening.rng.includes("08:00") && /mezzanotte/.test(r.evening.rng), `evening: until 08:00 across midnight (${r.evening.rng})`);

// the patch in place (a later hass with the same bands) says the same
el.hass = hass("08:00:00", "08:00:00", "20:00:00");
await wait(0);
r = rows(el);
ok(r.morning.rng.includes("20:00") && r.afternoon.rng.includes("20:00"), `after a redraw: both until 20:00 (${r.morning.rng} / ${r.afternoon.rng})`);

// unchanged: three different starts
el.hass = hass("07:00:00", "13:00:00", "20:00:00");
await wait(0);
r = rows(el);
ok(r.morning.rng.includes("13:00") && r.morning.now, `different starts: morning until 13:00, in force (${r.morning.rng})`);
ok(r.afternoon.rng.includes("20:00"), `different starts: afternoon until 20:00 (${r.afternoon.rng})`);
ok(r.evening.rng.includes("07:00") && /mezzanotte/.test(r.evening.rng), `different starts: evening across midnight (${r.evening.rng})`);

// unchanged: all on the same start
el.hass = hass("08:00:00", "08:00:00", "08:00:00");
await wait(0);
r = rows(el);
ok(Object.values(r).every((x) => x.rng.includes("08:00")), `all on the same start: until 08:00 (${Object.values(r).map((x) => x.rng).join(" / ")})`);

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
