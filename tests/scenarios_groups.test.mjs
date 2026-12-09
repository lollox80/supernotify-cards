// Scenarios card with `groups:` - the sections in the order of the config, what no group names under "Other" with
// the active ones first, names that do not exist left out, and a switch or a tap that still acts on its own row.
import { boot, load, ok, fail, wait, txt } from "./_harness.mjs";

const dom = boot({ scroll: true });
load();

const calls = [];
const S = (state, name) => ({ state, attributes: { name, enabled: true, delivery: {}, action_groups: [] } });
const NAMES = ["away", "night", "alarm", "guests", "zebra"];
const states = {};
for (const n of NAMES) {
  states[`switch.supernotify_scenario_${n}`] = S("on", n);
  states[`binary_sensor.supernotify_scenario_${n}`] = S(n === "zebra" ? "on" : "off", n);
}
const hass = {
  language: "en", themes: { darkMode: false }, user: { id: "a", is_admin: true }, entities: {}, states,
  callWS: async () => ({ response: { scenarios: [] } }), callApi: async () => ({}),
  callService: async (d, s, data) => { calls.push(`${d}.${s} ${data.entity_id}`); },
};

const card = document.createElement("supernotify-scenarios-card");
card.setConfig({ groups: [
  { name: "Evening", scenarios: ["night", "away", "nobody"] },
  { name: "Empty", scenarios: ["nobody"] },
  { name: "Security", scenarios: ["alarm"] },
] });
document.body.appendChild(card);
card.hass = hass;
await wait(20);

const R = card.shadowRoot;
// the headings and rows in the order drawn
const drawn = () => [...R.querySelectorAll("#rows > .sec, #rows .row")].map((n) =>
  n.classList.contains("sec") ? `# ${txt(n)}` : txt(n.querySelector(".mid b")).toLowerCase());
const list = drawn();
ok(list.join("|") === "# Evening|night|away|# Security|alarm|# Other|zebra|guests",
  `config order inside a group, active first under Other, empty group left out (${list.join("|")})`);

const row = (n) => [...R.querySelectorAll("#rows .row")].find((r) => txt(r.querySelector(".mid b")).toLowerCase() === n);
const sw = row("alarm").querySelector(".sw input");
sw.checked = false;
sw.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
await wait(10);
ok(calls.join() === "switch.turn_off switch.supernotify_scenario_alarm", `the switch of a grouped row turns off that scenario (${calls})`);

let asked = null;
card.addEventListener("hass-more-info", (e) => { asked = e.detail.entityId; });
row("away").querySelector(".mid b").click();
await wait(20);
ok(card._open && card._open.has("away") && card._open.size === 1, "a tap opens that row");
const more = row("away").querySelector(".dmore");
ok(!!more, "the open row offers all attributes");
if (more) more.click();
ok(asked === "switch.supernotify_scenario_away", `and they are that scenario's (${asked})`);

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0);
