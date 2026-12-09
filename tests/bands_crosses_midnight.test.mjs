// Bands card: "crosses midnight" went on the last band of the list (the day starts at 04:00), whatever its
// times. With a band starting after midnight (late night at 01:00, until 07:00) the label was on it and
// not on the evening (20:00 until 01:00) that does cross midnight. It now goes where the end is not after the start.
import { boot, load, ok, fail, wait } from "./_harness.mjs";

boot();
load();

const st = (s) => ({ state: s });
const BANDS = {
  morning: { name: "Mattina", start: "input_datetime.m", volume: "input_number.m" },
  evening: { name: "Sera", start: "input_datetime.e", volume: "input_number.e" },
  late_night: { name: "Notte fonda", start: "input_datetime.ln", volume: "input_number.ln" },
};
const hass = (ln) => ({
  language: "it", themes: { darkMode: false },
  states: {
    "input_datetime.m": st("07:00:00"), "input_number.m": st("50"),
    "input_datetime.e": st("20:00:00"), "input_number.e": st("20"),
    "input_datetime.ln": st(ln), "input_number.ln": st("0"),
  },
});
const ranges = (el) => Object.fromEntries([...el.shadowRoot.querySelectorAll(".row")].map((r) => [r.dataset.row, r.querySelector(".rng").textContent.trim()]));

const el = document.createElement("supernotify-bands-card");
el.setConfig({ bands: BANDS, style: "flat" });
document.body.appendChild(el);
el.hass = hass("01:00:00");
await wait(0);
let r = ranges(el);
ok(/mezzanotte/.test(r.evening), `20:00 until 01:00 crosses midnight (${r.evening})`);
ok(!/mezzanotte/.test(r.late_night), `01:00 until 07:00 does not (${r.late_night})`);
ok(!/mezzanotte/.test(r.morning), `07:00 until 20:00 does not (${r.morning})`);

// unchanged: the late night before midnight is the one that crosses it
el.hass = hass("23:00:00");
await wait(0);
r = ranges(el);
ok(/mezzanotte/.test(r.late_night) && r.late_night.includes("07:00"), `23:00 until 07:00 crosses midnight (${r.late_night})`);
ok(!/mezzanotte/.test(r.evening), `20:00 until 23:00 does not (${r.evening})`);

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
