// Unreleased: the "how did it go" helpers that had no test of their own - snLastSend / snLastSendText (a
// channel's last send, SuperNotify >= 2.14), snLastDeliveries / snLastChips (the chips of the last notification
// in the control and overview cards), snStore / snDaysOk (values kept in the browser), snProvOf, snValText,
// snTargetList, snWhen and snRepeat.
import { boot, load, ok, fail } from "./_harness.mjs";

boot({ url: "http://localhost/" });
const H = load("SN_STRINGS, snLastSend, snLastSendText, snLastDeliveries, snLastChips, snStore, snDaysOk, snProvOf, "
  + "snValText, snTargetList, snWhen, snRepeat");
const en = H.SN_STRINGS.en, it = H.SN_STRINGS.it;

// ── 1. snLastSend / snLastSendText ────────────────────────────────────────
{
  ok(H.snLastSend(null) === null && H.snLastSend({}) === null && H.snLastSend({ last_outcome: "" }) === null, "no outcome: null");
  ok(H.snLastSend({ last_outcome: "pending" }) === null, "an outcome it does not know: null");
  let r = H.snLastSend({ last_outcome: "SUCCESS", last_sent_at: "2026-12-08T10:00:00+00:00" });
  ok(r.k === "ok" && r.at instanceof Date && r.at.toISOString() === "2026-12-08T10:00:00.000Z" && r.why === "", "success, any case, with its time");
  ok(H.snLastSend({ last_outcome: "error" }).k === "err" && H.snLastSend({ last_outcome: "failed" }).k === "err", "error and failed: err");
  r = H.snLastSend({ last_outcome: "skipped", last_sent_at: "soon", last_skip_reason: "SNOOZED" });
  ok(r.k === "skip" && r.at === null && r.why === "SNOOZED", "skipped: a time it cannot read is null, the reason kept");

  const T = { ...en, dry_reasons: { SNOOZED: "paused" } };
  ok(H.snLastSendText({ last_outcome: "success" }, T) === "✔ sent", "text: sent, no time");
  ok(H.snLastSendText({ last_outcome: "error" }, T) === "✖ failed", "text: failed, no time");
  ok(H.snLastSendText({ last_outcome: "success", last_sent_at: new Date(Date.now() - 5 * 60000).toISOString() }, T).startsWith("✔ sent "),
    "text: sent, then how long ago");
  ok(H.snLastSendText({ last_outcome: "skipped", last_skip_reason: "snoozed" }, T) === "⏭ skipped: paused", "text: a reason it knows, translated");
  ok(H.snLastSendText({ last_outcome: "skipped", last_skip_reason: "NO_TARGETS" }, T) === "⏭ skipped: no targets", "text: a reason it does not know, readable");
  ok(H.snLastSendText({ last_outcome: "skipped" }, T) === "⏭ skipped", "text: skipped without a reason");
  ok(H.snLastSendText({}, T) === "", "text: unknown, empty");
}

// ── 2. snLastDeliveries / snLastChips ─────────────────────────────────────
{
  const hass = { states: { "switch.supernotify_delivery_push": { entity_id: "switch.supernotify_delivery_push", state: "on",
    attributes: { friendly_name: "SuperNotify Delivery Telefono abilitata" } } } };
  const n = { deliveries: {
    push: { success: [{}], error: [] },
    alexa: { success: [{}], error: [{ e: 1 }] },
    email: { success: [], error: [] },
    chime: null,
    sms: { error: [{}] },
  }, missed: 2 };
  const d = H.snLastDeliveries(hass, n);
  ok(d.ok.length === 1 && d.ok[0] !== "push" && d.err.join() === "alexa,sms" && d.skipped === 2,
    "delivered (by alias) / failed (an error wins over a success) / skipped (nothing sent)");
  ok(JSON.stringify(H.snLastDeliveries(hass, null)) === '{"ok":[],"err":[],"skipped":0}', "no notification: nothing");

  const k = { ok: "c-ok", err: "c-err", skip: "c-skip", mis: 'class="c-mis"' };
  let c = H.snLastChips(hass, n, it, k, false);
  ok(c.length === 4, "four chips: delivered, failed, missed, skipped");
  ok(c[0] === `<span class="c-ok" title="${d.ok[0]}">✔ 1 consegnato</span>`, "delivered: one count, the names in the tooltip, singular");
  ok(c[1] === '<span class="c-err" title="alexa, sms">✖ 2 falliti</span>', "failed: plural");
  ok(c[2] === '<span class="c-mis">⚠ 2 mancati</span>' && c[3] === '<span class="c-skip">2 saltati</span>', "missed and skipped");
  c = H.snLastChips(hass, n, en, k, true);
  ok(c.filter((x) => x.includes("c-ok")).length === 1 && c.filter((x) => x.includes("c-err")).length === 2 && c.includes('<span class="c-err">✖ sms</span>'),
    "per channel: one chip each");
  const bare = { delivered: 3, failed: "1" };
  ok(H.snLastChips(hass, bare, en, k, false, true).join("") === '<span class="c-ok">✔ 3 delivered</span><span class="c-err" title="">✖ 1 failed</span>',
    "the channels do not say: the notification's own counts (fallback)");
  ok(H.snLastChips(hass, bare, en, k, false, false).length === 0, "no fallback: no chips");
  const esc = { deliveries: { "<b>x</b>": { success: [1] } } };
  ok(!H.snLastChips(hass, esc, en, k, true)[0].includes("<b>"), "a channel name is escaped");
}

// ── 3. snStore / snDaysOk ─────────────────────────────────────────────────
{
  const S = H.snStore("sn-test-key", () => ({ v: 1, days: {} }), H.snDaysOk);
  ok(JSON.stringify(S.load()) === '{"v":1,"days":{}}', "nothing kept: the default");
  S.save({ v: 1, days: { "2026-12-08": 3 } });
  ok(S.load().days["2026-12-08"] === 3, "kept and read back");
  window.localStorage.setItem("sn-test-key", "{broken");
  ok(JSON.stringify(S.load()) === '{"v":1,"days":{}}', "a broken value: the default");
  window.localStorage.setItem("sn-test-key", JSON.stringify({ v: 0, days: {} }));
  ok(S.load().v === 1, "an old version (fails ok): the default");
  ok(H.snDaysOk({ v: 1, days: {} }) && !H.snDaysOk({ v: 1 }) && !H.snDaysOk(null) && !H.snDaysOk({ v: 1, days: "x" }), "snDaysOk");
  const plain = H.snStore("sn-test-plain", () => "def");
  ok(plain.load() === "def", "default ok: nothing kept, the default");
  plain.save(0);
  ok(plain.load() === 0, "default ok: 0 is a value");
  const orig = window.localStorage.setItem;
  window.Storage.prototype.setItem = () => { throw new Error("QuotaExceededError"); };
  let threw = false;
  try { plain.save("big"); } catch (e) { threw = true; }
  window.Storage.prototype.setItem = orig;
  ok(!threw, "a full storage: save says nothing");
}

// ── 4. snProvOf, snValText, snTargetList, snWhen, snRepeat ────────────────
{
  ok(H.snProvOf({ prov: { a: 1 } }).a === 1 && H.snProvOf({ trace: { prov: { b: 2 } } }).b === 2, "prov: from the index, else from the trace");
  ok(H.snProvOf({ prov: {} }) === null && H.snProvOf(null) === null, "prov: empty or missing, null");

  const V = (v) => H.snValText(v, en);
  ok(V(true) === "yes" && V(false) === "no" && V(null) === "—" && V("") === "—" && V(0) === "0", "values: yes / no / — / 0");
  ok(V([]) === "—" && V(["a", true]) === "a, yes", "values: lists");
  ok(V({ a: 1, b: null, c: [], d: { e: false } }) === "a: 1; d: e: no", "values: objects without empty parts");
  ok(V({ b: null }) === "—", "values: an object with nothing in it");

  ok(H.snTargetList(null) === undefined && H.snTargetList([]) === undefined && H.snTargetList({}) === undefined, "targets: none");
  ok(H.snTargetList("a@b.c").join() === "a@b.c" && H.snTargetList({ entity_id: ["x", "y"], email: ["z"] }).join() === "x,y,z", "targets: one list");

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 5);
  ok(H.snWhen(today.toISOString()) === "00:05", "when: today, only the time");
  const old = new Date(2026, 2, 7, 9, 4);
  ok(H.snWhen(old.toISOString()) === "07/03 09:04", "when: another day, day/month and time");
  ok(H.snWhen("") === "" && H.snWhen("not a date") === "", "when: nothing or unreadable, empty");

  const calls = [];
  const hass = { callService: (...a) => { calls.push(a); return Promise.resolve(); } };
  H.snRepeat(hass, "script.notify_again"); H.snRepeat(hass, "input_button.again"); H.snRepeat(hass, "button.again");
  ok(JSON.stringify(calls) === '[["script","turn_on",{"entity_id":"script.notify_again"}],["input_button","press",{"entity_id":"input_button.again"}],["button","press",{"entity_id":"button.again"}]]',
    "repeat: a script is run, a button pressed");
}

if (fail) { console.log(`FAIL ${fail}`); process.exit(1); }
console.log("all ok");
process.exit(0);
