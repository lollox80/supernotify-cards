// T-005: the snArchive* helpers that turn an archived SuperNotify document (or a summary) into the rows the
// archive, why and priority cards read had no test of their own. Pure functions, run on hand-made documents.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const H = load("snArchiveProblem, snArchiveStamp, snArchiveTitle, snArchiveShort, snArchiveReason, snArchiveChannels, "
  + "snArchiveSpokenBy, snArchiveWhispered, snArchiveItemHead, snArchiveItem, snArchiveLightRow, snArchiveItemSummary, "
  + "snArchivePool, snArchiveTargets, snArchiveDelivery, snArchiveProvenance, snArchiveTrace, snArchiveSig");
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ── snArchivePool ───────────────────────────────────────────────────────────
const pool = H.snArchivePool();
ok(pool.id("email") === 0 && pool.id("push") === 1 && pool.id("email") === 0 && same(pool.names, ["email", "push"]),
  "pool: one index per name, in order of appearance");
ok(pool.id(7) === 2 && pool.names[2] === "7", "pool: names kept as strings");

// ── snArchiveStamp / snArchiveTitle / snArchiveShort / snArchiveReason ───────
ok(H.snArchiveStamp({ created: "2026-11-25T01:00:00+00:00" }) === Date.UTC(2026, 10, 25, 1) / 1000, "stamp: seconds of created");
const now = Math.floor(Date.now() / 1000);
ok(Math.abs(H.snArchiveStamp({ created: "not a date" }) - now) <= 2 && Math.abs(H.snArchiveStamp(null) - now) <= 2,
  "stamp: unreadable or missing created = now");
ok(H.snArchiveTitle({ condition_variables: { notification_title: "Door" } }, "Open\nmore") === "Door", "title: notification_title first");
ok(H.snArchiveTitle({}, "First line\nsecond") === "First line", "title: else the first line of the message");
// SuperNotify 2.20.1 archives condition_variables only with diagnostics: the envelope still has the title
ok(H.snArchiveTitle({ deliveries: { push: { success: [{ title: "Bell" }] } } }, "Ring\nmore") === "Bell",
  "title: from a delivery envelope when condition_variables is not archived");
ok(H.snArchiveTitle({}, "x".repeat(200)).length === 120, "title: cut at 120");
ok(H.snArchiveTitle(null, undefined) === "", "title: nothing = empty");
ok(H.snArchiveShort("  a \n\t b  ") === "a b", "short: white space squashed");
ok(H.snArchiveShort("abcdef", 4) === "abc…", "short: cut with an ellipsis at the limit");
ok(H.snArchiveShort("😀😀😀😀", 4) === "😀😀😀😀", "short: emoji count as one character");
ok(H.snArchiveReason("DUPE") === "doppione" && H.snArchiveReason("snoozed") === "pausa", "reason: known codes, any case");
ok(H.snArchiveReason("SOMETHING_NEW_AND_LONG") === "something_new_and_", "reason: unknown code cut to 18, lower case");
ok(H.snArchiveReason("") === "" && H.snArchiveReason(null) === "", "reason: none = empty");

// ── snArchiveProblem ────────────────────────────────────────────────────────
ok(!H.snArchiveProblem(null) && !H.snArchiveProblem({}), "problem: empty row is fine");
ok(H.snArchiveProblem({ f: 1 }) && H.snArchiveProblem({ mi: 2 }), "problem: failed or missed");
ok(H.snArchiveProblem({ c: [[0, "e"]] }), "problem: a channel in error");
ok(!H.snArchiveProblem({ c: [0, [1, "s", "pausa"], [2, "s", "doppione"]] }), "problem: routine skips are not");
ok(H.snArchiveProblem({ c: [[1, "s", "errore"]] }) && H.snArchiveProblem({ c: [[1, "s"]] }), "problem: odd or unexplained skip");
ok(!H.snArchiveProblem({ o: "success" }) && !H.snArchiveProblem({ o: "partial_delivery" }), "problem: success / partial are not");
ok(H.snArchiveProblem({ o: "no_delivery" }), "problem: another outcome is");

// ── snArchiveChannels ───────────────────────────────────────────────────────
{
  const chan = H.snArchivePool();
  const doc = { deliveries: {
    push: { success: [{}] },
    email: { error: [{}] },
    tts: { skipped: { suppression_reason: "SNOOZE" } },
    sms: { skipped: { skip_reason: "PRIORITY" } },
    alexa: { suppressed: [{ skip_reason: "DUPE" }] },
    chime: {},
    bad: "not an object",
  } };
  const out = H.snArchiveChannels(doc, chan);
  ok(same(out, [0, [1, "e"], [2, "s", "pausa"], [3, "s", "priorita"], [4, "s", "doppione"], [5, "s"]]),
    `channels: delivered / error / skip reasons / bare skip (${JSON.stringify(out)})`);
  ok(same(chan.names, ["push", "email", "tts", "sms", "alexa", "chime"]), "channels: names pooled, non-objects ignored");
  ok(same(H.snArchiveChannels(null, chan), []), "channels: no document = none");
  ok(same(H.snArchiveChannels({ deliveries: { x: { success: [], error: [] } } }, H.snArchivePool()), [[0, "s"]]),
    "channels: empty lists count as nothing (Python truthiness)");
}

// ── snArchiveSpokenBy / snArchiveWhispered ──────────────────────────────────
ok(same(H.snArchiveSpokenBy({ deliveries: { voice: { success: [{ spoken_message: "  Hello\n world " }] } } }),
  { text: "Hello world", name: "voice" }), "spoken: spoken_message, squashed, with the channel");
ok(same(H.snArchiveSpokenBy({ deliveries: { kitchen_alexa: { success: [{ calls: [{ action_data: { message: "Hi" } }] }] } } }),
  { text: "Hi", name: "kitchen_alexa" }), "spoken: an alexa channel without spoken_message: the call's message");
ok(H.snArchiveSpokenBy({ deliveries: { push: { success: [{ message: "Hi" }] } } }) === null, "spoken: a non-voice channel says nothing");
ok(H.snArchiveSpokenBy({ deliveries: { tts: { success: [{ spoken_message: "x".repeat(300) }] } } }).text.length === 110, "spoken: cut at 110");
ok(H.snArchiveWhispered({ deliveries: { a: { success: [{ data: { message_template: "{{ whispered }}" } }] } } }), "whispered: template says so");
ok(!H.snArchiveWhispered({ deliveries: { a: { success: [{ data: {} }] }, b: "x" } }) && !H.snArchiveWhispered(null), "whispered: else not");

// ── snArchiveItemHead / snArchiveItem ───────────────────────────────────────
{
  const { item, body } = H.snArchiveItemHead({ id: "0123456789abcdef", created: "2026-11-25T01:00:00+00:00", priority: "high",
    outcome: "no_delivery" }, "Door", "Door open in the hall", false);
  ok(item.id === "01234567" && item.fid === "0123456789abcdef", "head: short id shown, full id kept");
  ok(body === "open in the hall" && item.m === "open in the hall" && !item.mt, "head: body without the title");
  ok(item.p === "high" && item.o === "no_delivery" && !item.light, "head: priority and outcome when not the default");
  const plain = H.snArchiveItemHead({ id: "x", priority: "medium", outcome: "success" }, "", "m".repeat(200), true).item;
  ok(plain.light && !("p" in plain) && !("o" in plain) && plain.m.length === 130 && plain.mt, "head: medium / success left out, long body cut");
}
{
  const chan = H.snArchivePool(), scen = H.snArchivePool();
  const doc = { id: "abcdefghij", created: "2026-11-25T01:00:00+00:00", message: "Washer done\nTake the clothes out",
    delivered: 1, failed: "0", skipped: 2, missed: 1, selected_scenario_names: ["home", "night"], stats: { total_duration_ms: 12.345 },
    extra_data: { mobile_push_notification_tag: "appliance_01abc_end" },
    deliveries: { push: { success: [{ data: { message_template: "whispered" } }] },
      tts: { success: [{ spoken_message: "Il bucato è pronto" }] } } };
  const it = H.snArchiveItem(doc, chan, scen);
  ok(it.ti === "Washer done" && it.m === "Take the clothes out", "item: title and body");
  ok(it.d === 1 && !("f" in it) && it.s === 2 && it.mi === 1, "item: counters, zero left out");
  ok(same(it.sc, [0, 1]) && same(scen.names, ["home", "night"]), "item: scenarios pooled");
  ok(it.ms === 12.3 && it.w === true && it.apl === "01abc", "item: duration, whisper, appliance");
  ok(it.sp === "Il bucato è pronto" && it.spn === "tts", "item: spoken text different from the message is kept");
  const echo = H.snArchiveItem({ message: "Washer done!", deliveries: { tts: { success: [{ spoken_message: "washer done" }] } } },
    H.snArchivePool(), H.snArchivePool());
  ok(!("sp" in echo), "item: spoken text that only repeats the message is not");
}

// ── snArchiveLightRow / snArchiveItemSummary ────────────────────────────────
{
  const sum = { id: 42, created: "2026-11-25T01:00:00+00:00", message: "Hello", priority: "low", outcome: "success",
    title: "T", scenarios: ["a", "b"],
    deliveries: { push: { success: [{}, {}] }, email: { error: 1 }, tts: { skipped: { suppression_reason: "SNOOZE" } },
      sms: { reasons: ["PRIORITY", "X"] }, bad: 3 } };
  const row = H.snArchiveLightRow(sum);
  ok(row.id === "42" && row.title === "T" && same(row.scenarios, ["a", "b"]), "light row: id as text, title, scenarios");
  ok(same(row.deliveries, { push: { success: 2 }, email: { error: 1 }, tts: { skipped: "SNOOZE" }, sms: { reasons: ["PRIORITY"] } }),
    `light row: deliveries reduced (${JSON.stringify(row.deliveries)})`);
  ok(H.snArchiveLightRow({ condition_variables: { notification_title: "CV" } }).title === "CV", "light row: title from condition_variables");
  const chan = H.snArchivePool(), scen = H.snArchivePool();
  const it = H.snArchiveItemSummary(row, chan, scen);
  ok(it.light && it.ti === "T" && it.p === "low", "summary item: light, title, priority");
  ok(same(it.c, [0, [1, "e"], [2, "s", "pausa"], [3, "s", "priorita"]]) && it.d === 1 && it.f === 1 && it.s === 2,
    `summary item: channels and counters (${JSON.stringify(it.c)})`);
  ok(same(it.sc, [0, 1]), "summary item: scenarios pooled");
}

// ── snArchiveTargets / snArchiveDelivery ────────────────────────────────────
ok(same(H.snArchiveTargets([{ email: ["a@x", "a@x", null], phone: "123" }, { email: "b@x" }, "junk"]),
  { email: ["a@x", "b@x"], phone: ["123"] }), "targets: merged, deduplicated, nulls and non-objects dropped");
ok(same(H.snArchiveTargets({ empty: [] }), {}), "targets: empty category left out");
ok(same(H.snArchiveDelivery("x", "junk"), { n: "x", r: "?" }), "delivery: not an object = ?");
ok(same(H.snArchiveDelivery("push", { success: [{ target: { mobile: ["p1"] }, calls: [{}, {}] }, { target: { mobile: ["p2"] }, calls: [{}] }] }),
  { n: "push", r: "ok", tg: { mobile: ["p1", "p2"] }, calls: 3 }), "delivery: ok with targets and calls");
const err = H.snArchiveDelivery("email", { error: [{ failedcalls: [{ exception: "boom" }, { exception: "bang" }, {}] }] });
ok(err.r === "err" && same(err.err, ["boom", "bang"]), "delivery: error with the exceptions");
// SuperNotify 2.20.1 no longer writes the failedcalls copy: failed_calls is read first
const err2 = H.snArchiveDelivery("email", { error: [{ failed_calls: [{ exception: "new" }], failedcalls: [{ exception: "old" }] }] });
ok(err2.r === "err" && same(err2.err, ["new"]), "delivery: failed_calls (2.20.1+) before the failedcalls copy");
ok(same(H.snArchiveDelivery("tts", { suppressed: [{ skip_reason: "DUPE" }, { skip_reason: "OTHER" }] }), { n: "tts", r: "supp", why: "DUPE" }),
  "delivery: suppressed with the first reason");
ok(same(H.snArchiveDelivery("sms", { skipped: { suppression_reason: "SNOOZE", target_required: "always", targets: [{ phone: "1" }] } }),
  { n: "sms", r: "skip", why: "SNOOZE", tr: "always", tg: { phone: ["1"] } }), "delivery: skipped with reason, target rule and targets");

// ── snArchiveProvenance / snArchiveTrace ────────────────────────────────────
ok(same(H.snArchiveProvenance({ delivery_provenance: { a: { from: "x" }, b: "y" } }), { a: { from: "x" } }), "provenance: top level, objects only");
ok(same(H.snArchiveProvenance({ delivery_provenance: {}, debug_trace: { delivery_provenance: { c: {} } } }), { c: {} }), "provenance: else in debug_trace");
ok(H.snArchiveProvenance({}) === null, "provenance: none = null");
ok(H.snArchiveTrace({}) === null && H.snArchiveTrace({ debug_trace: {} }) === null, "trace: none = null");
{
  const tr = H.snArchiveTrace({ debug_trace: {
    delivery_selection: { explicit: ["a"], mode: "implicit" },
    resolved: { push: { start: { mobile: ["p"] }, scenario: "NO_CHANGE", final: "done" }, empty: { s: "NO_CHANGE" }, bad: 1 },
    delivery_exceptions: { push: { error: "x" } },
  } });
  ok(same(tr.sel, { explicit: ["a"], mode: "implicit" }), "trace: delivery selection copied");
  ok(same(tr.res, { push: [["start", { mobile: ["p"] }], ["final", "done"]] }), `trace: resolved chain without NO_CHANGE (${JSON.stringify(tr.res)})`);
  ok(same(tr.exc, { push: '{"error": "x"}' }), "trace: exceptions as Python JSON");
}

// ── snArchiveSig ────────────────────────────────────────────────────────────
ok(H.snArchiveSig([{ id: "a", created: "1" }, { id: "b", created: "2" }]) === "a|1\nb|2\n" && H.snArchiveSig([]) === "", "sig: ids and times");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
