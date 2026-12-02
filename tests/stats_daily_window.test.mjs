// CHANGELOG
// 2026-11-25 - snStatsDaily.get: a second call while the first was still reading got the first one's answer,
//   whatever window it had asked for. The overview (30 days) then counted the stats card's 90 days in its
//   average and in "failed in 30 days", and the stats card on 30 days showed only the overview's 14. Now a
//   call that comes while another is reading waits for it, then answers for its own window. Same for the
//   counter's statistics of a user who is not an administrator.
import { boot, load, ok, wait, fail } from "./_harness.mjs";

boot({ url: "http://ha.local/" });
const G = load("snStatsDaily, snDayKey");
const { snStatsDaily, snDayKey } = G;
const DAY = 86400000;
const midnight = (daysAgo) => { const d = new Date(Date.now() - daysAgo * DAY); d.setHours(0, 0, 0, 0); return d.getTime(); };

// the archive: one notification a day, from `after` to today, after a short wait
const keys = (fromMs) => {
  const out = [];
  for (let t = new Date(fromMs); t <= new Date(); t = new Date(t.getTime() + DAY)) out.push(snDayKey(t));
  return [...new Set(out)];
};
const admin = {
  user: { id: "a", is_admin: true }, states: {},
  callWS: async (m) => {
    await wait(20);
    if (m.service === "enquire_archive") {
      return { response: { days: keys(Date.parse(m.service_data.after)).map((date) => ({ date, count: 1, outcome: { success: 1 } })) } };
    }
    return {};
  },
};

const reset = () => { snStatsDaily.memo = null; snStatsDaily.cmemo = null; snStatsDaily.busy = null; try { window.localStorage.clear(); } catch (e) { /* none */ } };
const first = (days) => (days.length ? days.map((d) => d.date).sort()[0] : "");

// 1) a long window reading, then a short one: the short one gets its own days only
reset();
const s60 = midnight(60), s14 = midnight(14);
const [long, short] = await Promise.all([snStatsDaily.get(admin, s60), snStatsDaily.get(admin, s14)]);
ok(first(long) <= snDayKey(new Date(s60 + DAY)), `archivio: 60 giorni dal primo (${first(long)}, ${long.length} giorni)`);
ok(first(short) >= snDayKey(new Date(s14)), `archivio: chi chiede 14 giorni mentre si leggono i 60 riceve solo i suoi (dal ${first(short)}, ${short.length} giorni)`);

// 2) a short window reading, then a long one: the long one gets its whole window
reset();
const [short2, long2] = await Promise.all([snStatsDaily.get(admin, s14), snStatsDaily.get(admin, s60)]);
ok(first(short2) >= snDayKey(new Date(s14)), `archivio: 14 giorni (${short2.length})`);
ok(first(long2) <= snDayKey(new Date(s60 + DAY)), `archivio: chi chiede 60 giorni mentre si leggono i 14 li riceve tutti (dal ${first(long2)}, ${long2.length} giorni)`);

// 3) not an administrator: the counter's statistics, one notification per hour row
const user = {
  user: { id: "u", is_admin: false }, states: { "sensor.supernotify_notifications": { state: "5", last_updated: "t0", attributes: {} } },
  services: { supernotify: {} },
  callWS: async (m) => {
    await wait(20);
    if (m.type === "recorder/statistics_during_period" && m.period === "hour") {
      const from = Date.parse(m.start_time);
      const rows = [];
      for (let t = from; t < Date.now() - 3 * 3600000; t += DAY) rows.push({ start: t, end: t + 3600000, change: 1 });
      return { "sensor.supernotify_notifications": rows };
    }
    return {};
  },
};
reset();
const [cl, cs] = await Promise.all([snStatsDaily.get(user, s60), snStatsDaily.get(user, s14)]);
ok(first(cl) <= snDayKey(new Date(s60 + DAY)), `contatore: 60 giorni (dal ${first(cl)}, ${cl.length})`);
ok(first(cs) >= snDayKey(new Date(s14)), `contatore: chi chiede 14 giorni mentre si leggono i 60 riceve solo i suoi (dal ${first(cs)}, ${cs.length})`);
reset();
const [cs2, cl2] = await Promise.all([snStatsDaily.get(user, s14), snStatsDaily.get(user, s60)]);
ok(first(cs2) >= snDayKey(new Date(s14)), `contatore: 14 giorni (${cs2.length})`);
ok(first(cl2) <= snDayKey(new Date(s60 + DAY)), `contatore: chi chiede 60 giorni mentre si leggono i 14 li riceve tutti (dal ${first(cl2)}, ${cl2.length})`);

console.log(fail ? `\n${fail} FAIL` : "\nall ok");
process.exit(fail ? 1 : 0);
