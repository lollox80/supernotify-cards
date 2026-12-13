// Appliances card: the state of an appliance that reports its cycle (Home Connect, a 3D printer: kind "device"),
// from its operation state, and held for a while when the appliance drops off the network.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const { snApplState } = load("snApplState");

const NOW = Date.parse("2026-12-08T12:00:00Z");
const MIN = 60000;
const iso = (ago) => new Date(NOW - ago).toISOString();
let n = 0;
const mk = () => ({ id: `dev${++n}`, kind: "device", cycle: "sensor.oven_state" });
const at = (ap, state, ago = 10 * MIN) => snApplState({ states: { "sensor.oven_state": { state, attributes: {}, last_changed: iso(ago) } } }, ap, NOW, null);

for (const st of ["run", "Run", "prepare", "running", "actionrequired"]) {
  const s = at(mk(), st);
  ok(s.status === "running" && s.since === NOW - 10 * MIN && !s.paused, `"${st}": running since the state changed`);
}
let s = at(mk(), "pause");
ok(s.status === "running" && s.paused === true, "pause: still running, paused");
for (const st of ["error", "failed", "aborting"]) ok(at(mk(), st).status === "error", `"${st}": error`);
for (const st of ["ready", "finished", "inactive", ""]) ok(at(mk(), st).status === "idle", `"${st}": idle`);
ok(snApplState({ states: {} }, mk(), NOW, null).status === "idle", "no such entity: idle");

// the appliance drops off while running: the last known state, for a while, said as lost
const ap = mk();
const run = at(ap, "run", 30 * MIN);
s = at(ap, "unavailable", 2 * MIN);
ok(s.status === "running" && s.lost === true && s.since === run.since, "unavailable for 2 min: still running from the same moment, connection lost");
s = at(ap, "unavailable", 6 * 60 * MIN);
ok(s.status !== "running" && !s.lost, `unavailable for hours: no longer held (${s.status})`);

// idle before dropping off: nothing to hold
const idle = mk();
at(idle, "ready");
s = at(idle, "unknown", 1 * MIN);
ok(s.status === "idle" && !s.lost, "an idle appliance that drops off stays idle");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0);
