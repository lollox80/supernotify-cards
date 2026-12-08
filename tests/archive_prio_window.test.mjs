// snArchivePrio (SuperNotify >= 2.14, one call): the critical / high chips count the daily totals of whole days
// from the first day of the window, but the list was read from that instant 31 x 24 h ago - the rows of the
// first day before that hour were counted and never listed. The list is read from the start of that day.
import { boot, load, ok, fail } from "./_harness.mjs";

boot({ url: "http://localhost/" });
const { snArchivePrio, snStatsDaily, snDayKey, SN_PRIO_DAYS } = load("snArchivePrio, snStatsDaily, snDayKey, SN_PRIO_DAYS");

const now = Date.now();
const firstKey = snDayKey(new Date(now - SN_PRIO_DAYS * 86400000));
const firstMidnight = new Date(`${firstKey}T00:00:00`);
const todayKey = snDayKey(new Date(now));
// one critical at 00:00:01 of the first day, one today
const docs = [
  { id: "a", created: new Date(firstMidnight.getTime() + 1000).toISOString(), priority: "critical", message: "first day" },
  { id: "b", created: new Date(now - 1000).toISOString(), priority: "critical", message: "today" },
];
snStatsDaily.get = async () => [
  { date: firstKey, count: 1, priority: { critical: 1 } },
  { date: todayKey, count: 1, priority: { critical: 1 } },
];
const asked = [];
const hass = {
  user: { is_admin: true },
  services: { supernotify: { enquire_archive: { fields: { priority: {} } } } },
  callWS: async (msg) => {
    asked.push(msg);
    const after = Date.parse(msg.service_data.after);
    return { response: { notifications: docs.filter((d) => Date.parse(d.created) >= after) } };
  },
};

await snArchivePrio.refresh(hass, true);
ok(snArchivePrio.counts && snArchivePrio.counts.critical === 2, `the chip counts 2 (${snArchivePrio.counts && snArchivePrio.counts.critical})`);
const rows = snArchivePrio.rows("critical");
ok(rows.length === 2, `the list has the 2 counted (${rows.map((r) => r.id).join(",")})`);
ok(asked.length === 1 && Date.parse(asked[0].service_data.after) <= firstMidnight.getTime(),
  `read from the start of the first day counted (${asked[0] && asked[0].service_data.after})`);

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
