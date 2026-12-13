// Composer card: what stands between the Send button and a real notification. Nothing to send says so; a critical
// one asks first and a "no" sends nothing; a call that fails is said; custom targets are split, empty ones dropped.
import { boot, load, ok, fail, wait } from "./_harness.mjs";

const dom = boot();
let answer = true;
const asked = [];
// the bundle calls confirm() bare: both the window's and this realm's
dom.window.confirm = global.confirm = (text) => { asked.push(text); return answer; };
load();

const sent = [];
let refuse = null;
const hass = {
  language: "en", themes: { darkMode: false }, services: {},
  states: { "switch.supernotify_delivery_mobile_push": { entity_id: "switch.supernotify_delivery_mobile_push", state: "on", attributes: { transport: "mobile_push" } } },
  callService: async (d, s, data) => { sent.push([`${d}.${s}`, data]); if (refuse) throw refuse; },
  callWS: async () => ({}),
};

const card = document.createElement("supernotify-composer-card");
card.setConfig({});
document.body.appendChild(card);
card.hass = hass;
await wait(0);

const $ = (id) => card.shadowRoot.getElementById(id);
const toast = () => $("toast").textContent;
const send = async () => { $("send").click(); await wait(20); };

await send();
ok(sent.length === 0 && toast().length > 0, `an empty form sends nothing and says why (${toast()})`);
const nothing = toast();

$("t").value = "Only a title";
await send();
ok(sent.length === 0 && toast() === nothing, "a title alone is nothing to send");

$("m").value = "Gate open";
$("p").value = "critical";
answer = false;
await send();
ok(asked.length === 1 && asked[0].length > 0, "critical: asks first");
ok(sent.length === 0, "and a no sends nothing");

answer = true;
await send();
ok(sent.length === 1 && sent[0][0] === "supernotify.notify" && sent[0][1].priority === "critical", "a yes sends it as critical");

sent.length = 0; asked.length = 0;
$("p").value = "medium";
$("customTarget").value = " 123 , ,alice@example.com,";
await send();
ok(asked.length === 0, "other priorities are not asked about");
ok(JSON.stringify(sent[0] && sent[0][1].custom_target) === JSON.stringify(["123", "alice@example.com"]),
  `custom targets split, empty ones dropped (${JSON.stringify(sent[0] && sent[0][1].custom_target)})`);

sent.length = 0;
card._targetValue = { area_id: [] };
await send();
ok(sent[0] && !("target" in sent[0][1]), "an emptied target selector adds no target");
card._targetValue = { area_id: ["kitchen"] };
sent.length = 0;
await send();
ok(JSON.stringify(sent[0] && sent[0][1].target) === JSON.stringify({ area_id: ["kitchen"] }), "a chosen area is the target");

sent.length = 0;
refuse = { message: "service refused" };
await send();
ok(sent.length === 1 && toast().includes("service refused"), `a call that fails is said (${toast()})`);

// no text, only a channel picked: goes out
refuse = null; sent.length = 0;
$("m").value = "";
card.shadowRoot.querySelector('#chips .chip[data-d="mobile_push"]').click();
await send();
ok(sent.length === 1 && !("message" in sent[0][1]) && sent[0][1].delivery_selection === "fixed", "a channel alone, without text, is sent");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0);
