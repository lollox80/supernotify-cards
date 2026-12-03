// snBands promised "start in minutes, null when its input_datetime has no readable time", but an
// input_datetime with date and time ("2026-11-25 22:00:00") gave hhmm "2026-11-25 22:00" and min NaN:
// the band showed the date, sorted at random and could never be the active one. Only the time is used now.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const { snBands } = load("snBands");

const hass = { states: {
  "input_datetime.night": { state: "2026-11-25 22:00:00" },
  "input_datetime.morning": { state: "07:30:00" },
  "input_datetime.evening": { state: "2026-11-25T18:15:00" },
  "input_datetime.broken": { state: "unknown" },
  "input_text.odd": { state: "2026-11-25 ab:cd" },
} };
const bands = snBands(hass, {
  night: { start: "input_datetime.night" },
  morning: { start: "input_datetime.morning" },
  evening: { start: "input_datetime.evening" },
  broken: { start: "input_datetime.broken" },
  odd: { start: "input_text.odd" },
}, {});
const by = Object.fromEntries(bands.map((b) => [b.key, b]));

ok(by.night.hhmm === "22:00" && by.night.min === 22 * 60, `date and time: only the time (${by.night.hhmm} / ${by.night.min})`);
ok(by.evening.hhmm === "18:15" && by.evening.min === 18 * 60 + 15, `ISO date and time (${by.evening.hhmm} / ${by.evening.min})`);
ok(by.morning.hhmm === "07:30" && by.morning.min === 450, "time only: as before");
ok(by.broken.hhmm === "" && by.broken.min === null, "unknown: no time, as before");
ok(by.odd.hhmm === "" && by.odd.min === null, `unreadable time: null, never NaN (${by.odd.min})`);
ok(bands.every((b) => b.min === null || Number.isFinite(b.min)), "no NaN minutes");
ok(bands.map((b) => b.key).join() === "morning,evening,night,broken,odd", `sorted by start (${bands.map((b) => b.key).join()})`);
// unchanged: a single-digit hour is padded
const one = snBands({ states: { "input_datetime.x": { state: "7:05:00" } } }, { x: { start: "input_datetime.x" } }, {})[0];
ok(one.hhmm === "07:05" && one.min === 425, "single-digit hour padded as before");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
