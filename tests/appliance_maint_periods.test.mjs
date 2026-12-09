// Unreleased: the appliances card's numbers that had no test of their own - snApplMaint / snApplMaintWhen (a
// maintenance every N cycles: what is left, near, due, the bar), snApplRunPeriods (today / week / month / year:
// runs, time, m² and filament, from the totals or from the runs read), snApplUsable (which Autonotify entries are
// appliances), snApplRowEntry (an archive row belongs to an appliance by its title), snApplSlug and snApplPwPatch
// (the power spans patched in place). A fixed "now": Wednesday 9 December 2026, 15:00 local time.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const H = load("snApplMaint, snApplMaintWhen, snApplRunPeriods, snApplUsable, snApplRowEntry, snApplSlug, snApplPwPatch, SN_APPL_DISCOVERY");
const at = (mo, d, h, mi = 0, y = 2026) => new Date(y, mo - 1, d, h, mi, 0, 0).getTime();
const near = (a, b) => Math.abs(a - b) < 1e-9;

// ── 1. snApplMaint ────────────────────────────────────────────────────────
{
  const hass = { states: {
    "sensor.filter_count": { state: "27", attributes: { friendly_name: "Filtro" } },
    "sensor.filter_every": { state: "30", attributes: {} },
    "sensor.gone": { state: "unavailable", attributes: { friendly_name: "Gone" } },
  } };
  const M = (m) => H.snApplMaint(hass, m);
  let x = M({ count: "sensor.filter_count", every: 30 });
  ok(x && x.done === 27 && x.left === 3 && x.every === 30, "count from an entity: 27 of 30 done, 3 left");
  ok(x && x.near === true && x.due === false, "3 left of 30: near (a tenth of the period by default), not due");
  ok(x && near(x.pct, 90), "the bar at 90%");
  ok(x && x.name === "Filtro", "no name: the counter's friendly name");
  x = M({ count: "sensor.filter_count", every: "sensor.filter_every", name: "Filtro acqua" });
  ok(x && x.every === 30 && x.left === 3 && x.name === "Filtro acqua", "`every` read from an entity too; a name given wins");
  x = M({ count: 10, every: 30 });
  ok(x && x.left === 20 && x.near === false && x.due === false && x.name === "?", "10 of 30: 20 left, neither near nor due; no name anywhere: ?");
  x = M({ left: 0, every: 50, name: "Decalcificare" });
  ok(x && x.due === true && x.near === true && x.done === 50 && near(x.pct, 100), "left 0: due, done worked out from `every`");
  x = M({ count: 40, every: 30 });
  ok(x && x.left === -10 && x.due === true && x.pct === 100, "past the period: left negative, due, the bar stops at 100%");
  x = M({ left: 2.6, every: 30 });
  ok(x && x.left === 3, "left is rounded");
  x = M({ left: 7, warn_before: 7 });
  ok(x && x.left === 7 && x.near === true && x.pct === null, "no `every`: warn_before decides near, no bar");
  x = M({ left: 8, warn_before: 7 });
  ok(x && x.near === false, "one more than warn_before: not near");
  x = M({ left: 1 });
  ok(x && x.near === true, "no `every` and no warn_before: near at 1 left (a tenth of 10)");
  ok(M({ count: "sensor.gone", every: 30 }) === null, "an unavailable counter: nothing to show (null)");
  ok(M({ count: "sensor.missing", every: 30 }) === null, "a counter that does not exist: null");
  ok(M({ count: 5 }) === null, "a count without `every`: left cannot be known, null");

  const T = { maint_due: "due now", maint_next: "next cycle", maint_in: "in {c} cycles" };
  ok(H.snApplMaintWhen(T, { due: true, left: 0 }) === "due now", "when: due");
  ok(H.snApplMaintWhen(T, { due: false, left: 1 }) === "next cycle", "when: 1 left, the next cycle");
  ok(H.snApplMaintWhen(T, { due: false, left: 12 }) === "in 12 cycles", "when: N left");
}

// ── 2. snApplRunPeriods ───────────────────────────────────────────────────
{
  const now = at(12, 9, 15); // Wednesday
  const done = [
    { start: at(12, 9, 10), end: at(12, 9, 11), area: 20, failed: true },   // today, 1 h
    { start: at(12, 8, 10), end: at(12, 8, 10, 30), area: 10 },            // Tuesday, this week, 30 min
    { start: at(12, 2, 9), end: at(12, 2, 10) },                          // this month, 1 h, no area
    { start: at(6, 1, 9), end: at(6, 1, 9, 15), area: 5 },                 // June, this year only
  ];
  const cy = { done, current: { start: at(12, 9, 14) }, histFrom: at(11, 1, 0) };
  const P = Object.fromEntries(H.snApplRunPeriods(cy, now).map((p) => [p.key, p]));
  ok(Object.keys(P).join() === "today,week,month,year", "four periods, in order");
  ok(P.today.cycles === 2 && P.today.ms === 3600000, "today: the run done and the one going now, 1 h done");
  ok(P.today.area === 20 && P.today.failed === 1 && P.today.weight === null, "today: 20 m², one failed, no filament");
  ok(P.week.cycles === 3 && P.week.ms === 5400000 && P.week.area === 30, "week (from Monday): 3 runs, 1 h 30, 30 m²");
  ok(P.month.cycles === 4 && P.month.ms === 9000000 && P.month.area === 30, "month: a run without area counts as 0 m²");
  ok(P.year.cycles === 5 && P.year.ms === 9900000, "year: every run read");
  ok(P.year.area === null, "year: the history read does not cover the year, so no m² total (it would be too low)");

  // the totals (a counter of the device) win over the runs read, and a lagging time counter does not lower the time
  const tot = { ...cy, totals: {
    count: [{ t: at(12, 9, 1), v: 3 }, { t: at(12, 1, 5), v: 2 }, { t: at(3, 1, 5), v: 4 }],
    time: [{ t: at(12, 9, 1), v: 0.5 }, { t: at(12, 1, 5), v: 3 }],
    area: [{ t: at(12, 9, 1), v: 12 }],
  } };
  const Q = Object.fromEntries(H.snApplRunPeriods(tot, now).map((p) => [p.key, p]));
  ok(Q.today.cycles === 3 && Q.month.cycles === 5 && Q.year.cycles === 9, "totals: the counter's runs per period");
  ok(Q.today.ms === 3600000, "today: the counter says 30 min, the runs read 1 h - the larger wins");
  ok(Q.month.ms === 3.5 * 3600000, "month: the counter's 3 h 30 beat the 2 h 30 read");
  ok(Q.today.area === 12 && Q.week.area === 12, "totals: the m² of the counter");
  const empty = { ...cy, totals: { count: [], time: [], area: [] } };
  const E = Object.fromEntries(H.snApplRunPeriods(empty, now).map((p) => [p.key, p]));
  ok(E.today.cycles === 2 && E.today.area === 20, "totals with no rows: back to the runs read");

  const w = { done: [{ start: at(12, 9, 9), end: at(12, 9, 10), weight: 12.5 }, { start: at(12, 9, 11), end: at(12, 9, 12) }],
    current: null, histFrom: at(12, 1, 0) };
  const W = Object.fromEntries(H.snApplRunPeriods(w, now).map((p) => [p.key, p]));
  ok(W.today.weight === 12.5 && W.today.cycles === 2 && W.year.weight === null, "filament: summed where the history covers the period");
  // Sunday evening is still this week; Monday 00:00 starts a new one
  const sun = { done: [{ start: at(12, 13, 20), end: at(12, 13, 21) }], current: null, histFrom: at(11, 1, 0) };
  const S = Object.fromEntries(H.snApplRunPeriods(sun, at(12, 13, 22)).map((p) => [p.key, p]));
  ok(S.week.cycles === 1, "Sunday: the run of Sunday is in the week that started on Monday the 7th");
  const S2 = Object.fromEntries(H.snApplRunPeriods(sun, at(12, 14, 0, 30)).map((p) => [p.key, p]));
  ok(S2.week.cycles === 0 && S2.month.cycles === 1, "Monday 00:30: a new week, same month");
}

// ── 3. snApplUsable, snApplRowEntry, snApplSlug ───────────────────────────
{
  const es = [
    { entry_id: "a", title: "Lavatrice", domain: "appliance_autonotify" },
    { entry_id: "b", title: H.SN_APPL_DISCOVERY },
    { entry_id: "c", title: "Forno", source: "ignore" },
    { entry_id: "d", title: "Asciugatrice", disabled_by: "user" },
    { entry_id: "e", title: "Other", domain: "mqtt" },
    { title: "No id" }, null,
    { entry_id: "f", title: "Bruno" },
  ];
  ok(H.snApplUsable(es).map((e) => e.entry_id).join() === "a,f", "usable: not the discovery entry, ignored, disabled, other domains or without id");
  ok(H.snApplUsable(null).length === 0, "usable: no entries, none");

  const R = (title, message, names = ["lavatrice", "bruno"]) => H.snApplRowEntry({ title, message }, [], names);
  ok(R("🧺 Lavatrice", "") === true, "row: an emoji before the name");
  ok(R("Lavatrice finita", "") === true, "row: the name then more words");
  ok(R("Bruno ha finito", "") === true, "row: another appliance's name");
  ok(R("Lavatrice2", "") === false, "row: a longer word is another name");
  ok(R("Asciugatrice", "Lavatrice pronta") === false, "row: a title of its own, the message is not looked at");
  ok(R("", "Lavatrice pronta") === true, "row: no title, the message starts with the name");
  ok(R("", "La lavatrice") === false, "row: no title, the name only in the middle of the message");

  ok(H.snApplSlug("Deumidificatore Sàla") === "deumidificatore_sala", "slug: accents and spaces");
  ok(H.snApplSlug("  Forno (cucina)! ") === "forno_cucina", "slug: no underscore at the ends");
}

// ── 4. snApplPwPatch ──────────────────────────────────────────────────────
{
  const root = document.createElement("div");
  const html = (p, b) => `<div class="r"><span class="pw" data-pw="1">${p}</span> · <span data-pw="2">${b}</span></div>`;
  root.innerHTML = html("120 W", "80%");
  const keep = root.querySelector(".r");
  ok(H.snApplPwPatch(root, html("120 W", "80%"), html("1.2 kW", "79%")) === true, "only the power texts changed: patched");
  ok(root.querySelector(".r") === keep && root.querySelector(".pw").textContent === "1.2 kW"
    && root.querySelectorAll("[data-pw]")[1].textContent === "79%", "patched in place, the rest untouched");
  ok(H.snApplPwPatch(root, html("1.2 kW", "79%"), html("1.2 kW", "79%").replace('class="r"', 'class="r x"')) === false,
    "anything else changed: false (rebuild)");
  root.innerHTML = html("1 W", "1%").replace(/<span data-pw="2">[^<]*<\/span>/, "");
  ok(H.snApplPwPatch(root, html("1 W", "1%"), html("2 W", "2%")) === false, "the spans on the page do not match the HTML: false");
}

if (fail) { console.log(`FAIL ${fail}`); process.exit(1); }
console.log("all ok");
process.exit(0);
