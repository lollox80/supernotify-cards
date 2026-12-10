// CHANGELOG
// 2026-11-25 - stats card: the window started at midnight of (now - days x 24 h). Across a change of clock
//   (summer time) that lands on the wrong day in the hour next to midnight: in spring, at 00:30, a 14-day
//   window took 15 complete days (and the average over 15); in autumn, at 23:30, only 13. Now the window
//   starts at midnight `days` calendar days before today.
process.env.TZ = "Europe/Rome";
import { boot, load, ok, wait, fail } from "./_harness.mjs";

boot({ url: "http://ha.local/" });
load();
const RealDate = window.Date;

/** Freeze "now" inside the bundle at a local time. */
function freeze(y, m, d, h, mi) {
  const fixed = new RealDate(y, m - 1, d, h, mi).getTime();
  class FakeDate extends RealDate {
    constructor(...a) { if (a.length) super(...a); else super(fixed); }
    static now() { return fixed; }
  }
  // the bundle runs in Node's realm (jsdom without runScripts): its Date is the global one
  window.Date = FakeDate; globalThis.Date = FakeDate;
}

const hass = {
  language: "it", themes: { darkMode: false }, states: {}, user: { id: "a", is_admin: true },
  callWS: async (msg) => (msg.service === "enquire_archive" ? { response: { days: [] } } : {}),
};

async function windowOf(label, y, m, d, h, mi, expFirst) {
  freeze(y, m, d, h, mi);
  try { window.localStorage.clear(); } catch (e) { /* none */ }
  const c = document.createElement("supernotify-stats-card");
  c.setConfig({ days: 14 });
  document.body.appendChild(c);
  c.hass = hass;
  await wait(40);
  const pd = (c._data && c._data.perDay) || [];
  ok(pd.length === 15 && pd[0].key === expFirst,
    `${label}: 14 giorni interi + oggi (${pd.length} giorni, dal ${pd[0] && pd[0].key}, atteso dal ${expFirst})`);
  c.remove();
}

await windowOf("primavera, 00:30 del 10/04 (ora legale dal 29/03)", 2026, 4, 10, 0, 30, "2026-03-27");
await windowOf("autunno, 23:30 del 01/11 (ora solare dal 25/10)", 2026, 11, 1, 23, 30, "2026-10-18");
await windowOf("giorno normale, 12:00 del 25/11", 2026, 11, 25, 12, 0, "2026-11-11");

window.Date = RealDate; globalThis.Date = RealDate;
console.log(fail ? `\n${fail} FAIL` : "\nall ok");
process.exit(fail ? 1 : 0);
