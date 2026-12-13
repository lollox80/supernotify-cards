// T-004: the stats card's insights wrote the most used priority as HTML. SuperNotify accepts priorities of your
// own (any text, it only logs them), so a priority from the archive like "<urgente>" lost its text or drew markup.
// The channel names of the next insights were already escaped.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
load();
const el = document.createElement("supernotify-stats-card");
el.setConfig({ language: "en" });
el._hass = { language: "en", themes: { darkMode: false }, states: {} };
const d = {
  channels: [], sends: 0, spineCount: 10, peakHour: 9, perHour: { 9: 4 }, days: 7, night: 0,
  wdPerDay: 0, wePerDay: null, mp7: 0, m7: 0, errors: 0,
  prioCount: { '<b class="x">urgente</b>': 8, medium: 2 },
};
const out = el._insights(d);
const line = out.find((s) => /urgente/.test(s)) || "";
ok(line.includes("&lt;b class=&quot;x&quot;&gt;urgente&lt;/b&gt;"), `a priority of your own is escaped (${line})`);

d.prioCount = { high: 8, medium: 2 };
const known = el._insights(d).find((s) => /80/.test(s)) || "";
ok(/high/i.test(known) && !/&/.test(known), `a known priority reads as before (${known})`);

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
