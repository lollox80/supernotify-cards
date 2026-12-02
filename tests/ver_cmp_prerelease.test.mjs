// T-005: snVerCmp counted a pre-release as the release ("1.1.0b1" === "1.1.0"), so the overview of someone
// running a beta never showed the final release as an update. A pre-release now comes before its release.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const { snVerCmp } = load("snVerCmp");

ok(snVerCmp("1.1.0b1", "1.1.0") === -1, "1.1.0b1 < 1.1.0");
ok(snVerCmp("1.1.0", "1.1.0b1") === 1, "1.1.0 > 1.1.0b1 (the release is an update for a beta)");
ok(snVerCmp("1.1.0-beta.1", "1.1.0") === -1, "semver pre-release (-beta.1) < release");
ok(snVerCmp("1.1.0b2", "1.1.0b1") === 1 && snVerCmp("1.1.0b1", "1.1.0b2") === -1, "b2 > b1");
ok(snVerCmp("1.1.0rc1", "1.1.0b3") === 1 && snVerCmp("1.1.0b1", "1.1.0a9") === 1, "a < b < rc");
ok(snVerCmp("1.1.0b1", "1.1.0b1") === 0, "same pre-release");
ok(snVerCmp("1.1.0b1", "1.0.9") === 1 && snVerCmp("1.0.9", "1.1.0b1") === -1, "the numbers still win over the tag");
ok(snVerCmp("1.2.0b1", "1.1.0") === 1, "a beta of the next minor is newer");
// unchanged behaviour
ok(snVerCmp("0.88.0", "0.88.1") === -1 && snVerCmp("1.10.0", "1.9.0") === 1, "plain versions as before");
ok(snVerCmp("1.0", "1.0.0") === 0, "missing parts count as 0");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
