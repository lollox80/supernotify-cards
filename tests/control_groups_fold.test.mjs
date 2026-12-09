// Control card: the groups that fold. A folded group keeps the pills that are on; the choice is remembered in the
// browser and wins over `collapsed:` in the config; `collapsible: false` folds nothing; a pill switches its entity.
import { boot, load, ok, fail, wait, txt } from "./_harness.mjs";

const dom = boot({ url: "http://ha.local/", scroll: true });
global.localStorage = dom.window.localStorage;
load();

const calls = [];
const S = (state, friendly_name) => ({ state, attributes: { friendly_name } });
const hass = {
  language: "en", themes: { darkMode: false }, user: { id: "a", is_admin: true }, entities: {}, services: {},
  states: { "input_boolean.hall": S("on", "Hall"), "input_boolean.attic": S("off", "Attic"), "input_boolean.cellar": S("off", "Cellar") },
  callService: async (d, s, data) => { calls.push(`${d}.${s} ${data.entity_id}`); },
  callWS: async () => ({ response: {} }), callApi: async () => ({}),
};
const config = { groups: [
  { name: "Up", entities: ["input_boolean.hall", "input_boolean.attic"] },
  { name: "Down", collapsed: true, entities: [{ entity: "input_boolean.cellar", name: "Wine" }] },
] };
const mount = async (cfg) => {
  const el = document.createElement("supernotify-control-card");
  el.setConfig(cfg);
  document.body.appendChild(el);
  el.hass = hass;
  await wait(20);
  return el;
};
const head = (el, i) => el.shadowRoot.querySelector(`#groups .mgroup[data-g="${i}"]`);
const pills = (el, i) => [...head(el, i).nextElementSibling.querySelectorAll(".mpill")].map(txt).join();

let card = await mount(config);
ok(pills(card, 0) === "Hall,Attic" && head(card, 0).getAttribute("aria-expanded") === "true", `open group: every pill (${pills(card, 0)})`);
ok(pills(card, 1) === "" && head(card, 1).getAttribute("aria-expanded") === "false", "collapsed: true starts folded, nothing on to show");
ok(/1\/2/.test(txt(head(card, 0))) && /0\/1/.test(txt(head(card, 1))), "each head counts what is on");

head(card, 0).click();
ok(pills(card, 0) === "Hall" && head(card, 0).getAttribute("aria-expanded") === "false", `folded: the pill that is on stays (${pills(card, 0)})`);
head(card, 1).dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
ok(pills(card, 1) === "Wine", `Enter opens a folded group, with the name of the config (${pills(card, 1)})`);

card.remove();
card = await mount(config);
ok(pills(card, 0) === "Hall" && pills(card, 1) === "Wine", "remembered: it wins over collapsed: in the config");

const pill = card.shadowRoot.querySelector('#groups .mpill[data-e="input_boolean.cellar"]');
pill.click();
await wait(10);
ok(calls.length === 1 && /input_boolean\.cellar$/.test(calls[0]), `a pill switches its entity (${calls})`);

const plain = await mount({ ...config, collapsible: false });
ok(pills(plain, 0) === "Hall,Attic" && pills(plain, 1) === "Wine" && !head(plain, 0).hasAttribute("aria-expanded"),
  "collapsible: false: everything shown, whatever was remembered");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0);
