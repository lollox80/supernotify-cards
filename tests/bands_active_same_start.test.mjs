// snActiveBand: a band runs from its start to the next band's start. Two bands with the same start made the
// first of them a zero-length range (start === end) that the "across midnight" test read as the whole day,
// so it was "in force" at any hour - even when a later band had begun. The next band is the next different start.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
// the clock: 22:00 (the bundle runs with this realm's globals)
const RealDate = globalThis.Date;
globalThis.Date = class extends RealDate {
  constructor(...a) { super(...(a.length ? a : [2026, 11, 8, 22, 0])); }
};
const { snActiveBand } = load("snActiveBand");
const key = (list) => (snActiveBand(list) || {}).key;
const H = (h, m = 0) => h * 60 + m;

// night and late_night both at 08:00 (a band moved by hand), evening at 20:00: at 22:00 it is the evening
const same = [{ key: "a", min: H(8) }, { key: "b", min: H(8) }, { key: "c", min: H(20) }];
ok(key(same) === "c", `same start of two bands: the later band is in force (${key(same)})`);
// the two on the same start after 22:00: the evening still
const ahead = [{ key: "a", min: H(23) }, { key: "b", min: H(23) }, { key: "c", min: H(20) }];
ok(key(ahead) === "c", `same start ahead: the band begun is in force (${key(ahead)})`);
// the two on the same start begun (21:00), the next at 23:00: the first of the two, as before
const tie = [{ key: "a", min: H(21) }, { key: "b", min: H(21) }, { key: "c", min: H(23) }];
ok(key(tie) === "a", `two bands begun together: the first one, as before (${key(tie)})`);
// across midnight: the two at 23:30 not begun yet, 06:00 and 21:00
const wrap = [{ key: "a", min: H(23, 30) }, { key: "b", min: H(23, 30) }, { key: "m", min: H(6) }, { key: "e", min: H(21) }];
ok(key(wrap) === "e", `across midnight: the band begun at 21:00 (${key(wrap)})`);

// unchanged
ok(key([{ key: "x", min: H(23) }]) === "x", "a single band: always in force");
ok(key([{ key: "x", min: H(23) }, { key: "y", min: H(23) }]) === "x", "all on the same start: the first, as before");
ok(snActiveBand([{ key: "x", min: null }]) === null, "no start: none");
ok(key([{ key: "m", min: H(7) }, { key: "n", min: H(21, 30) }]) === "n", "two bands: the one begun");
ok(key([{ key: "m", min: H(7) }, { key: "n", min: H(22, 30) }]) === "m", "two bands: the one begun, across midnight");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
