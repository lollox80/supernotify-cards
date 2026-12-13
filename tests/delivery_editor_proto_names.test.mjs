// Delivery editor (deliveries 0.35.5): a delivery called "constructor" or "__proto__". Both are valid names
// (lowercase letters and _) and 0.35.4 let them through the "already used" check, but the editor then read
// ed.errors[name] - a property every object has - so drawing threw "mine.filter is not a function" and Validate
// stayed "checking" for good, with the close button and Esc disabled. Found trying the card on Home Assistant.
import { boot, load, ok, wait, fail } from "./_harness.mjs";

const dom = boot({ url: "http://ha.local/", scroll: true });
dom.window.CSS = { escape: (x) => String(x) }; global.CSS = dom.window.CSS;
dom.window.fetch = async () => ({ ok: false });
load("");

const FIELDS = [
  { type: "string", name: "alias", required: false },
  { type: "select", options: [["generic", "generic"], ["persistent", "persistent"]], name: "transport", required: true },
];
let deliveries, validateResult, saved;
const calls = [];
const errors = [];
dom.window.addEventListener("error", (e) => errors.push(String(e.message)));
process.on("unhandledRejection", (e) => errors.push(String(e && e.message || e)));
const S = (state, attributes = {}) => ({ state, attributes, last_updated: "t0", last_changed: "t0" });
const states = {};
for (const n of ["plain", "constructor"]) states[`switch.supernotify_delivery_${n}`] = S("on", { name: n, transport: "generic", inclusion: ["default"] });
const hass = {
  language: "en", themes: { darkMode: false }, user: { id: "a1", is_admin: true }, states, entities: {},
  services: { supernotify: {} }, connection: { subscribeEvents: () => Promise.resolve(() => {}) },
  callService: async () => {}, callApi: async () => ({}),
  callWS: async (m) => {
    calls.push(JSON.parse(JSON.stringify(m)));
    if (m.type === "supernotify/delivery/get") {
      return { editable: true, reason: null, file: "supernotify.yaml", revision: "rev1", deliveries: JSON.parse(JSON.stringify(deliveries)),
        with_comments: [], transports: ["generic", "persistent"], fields: FIELDS, ui_deliveries: {} };
    }
    if (m.type === "supernotify/delivery/validate") return validateResult;
    if (m.type === "supernotify/delivery/save") { saved = m.deliveries; deliveries = JSON.parse(JSON.stringify(m.deliveries)); return { revision: "rev2", changed: Object.keys(m.deliveries) }; }
    return { response: {} };
  },
};
const mount = async () => {
  const el = document.createElement("supernotify-deliveries-card");
  el.setConfig({ hide_defaults: false });
  document.body.appendChild(el);
  el.hass = hass;
  await wait(30);
  return el;
};
const $ = (el, sel) => el.shadowRoot.querySelector(sel);
const setVal = (input, v, ev = "input") => { input.value = v; input.dispatchEvent(new dom.window.Event(ev, { bubbles: true })); };
const emsg = (el) => ($(el, "#ded .emsg") || { textContent: "" }).textContent;
const press = async (el, a) => { $(el, `[data-a="${a}"]`).click(); await wait(30); };
const ws = (type) => calls.filter((c) => c.type === type);

// --- a new delivery named "constructor" and one named "__proto__": Validate asks SuperNotify and comes back
for (const name of ["constructor", "__proto__"]) {
  deliveries = { plain: { transport: "generic", action: "notify.dummy" } };
  validateResult = { valid: true, errors: {} };
  calls.length = 0; errors.length = 0;
  const el = await mount();
  $(el, "button.dnew").click(); await wait(30);
  setVal($(el, 'input[data-k="__name"]'), name);
  setVal($(el, 'select[data-k="transport"]'), "persistent", "change");
  await wait(10);
  ok(errors.length === 0, `${name}: the form draws with the name typed (${errors.join(" | ")})`);
  await press(el, "validate");
  const v = ws("supernotify/delivery/validate");
  ok(v.length === 1 && Object.prototype.hasOwnProperty.call(v[0].deliveries, name), `${name}: Validate asks SuperNotify, with the delivery in the map (${v.length})`);
  ok(el._ed && !el._ed.busy && /valid/i.test(emsg(el)) && !/not valid/i.test(emsg(el)), `${name}: Validate comes back (busy ${el._ed && el._ed.busy}, "${emsg(el)}")`);
  ok(!$(el, '[data-a="cancel"]').disabled, `${name}: the close button works again`);
  // errors for that delivery are shown by its field
  validateResult = { valid: false, errors: { [name]: [{ path: "transport", message: "not this one" }] } };
  await press(el, "validate");
  ok(!el._ed.busy && /not this one/.test($(el, '#ded .fr[data-k="transport"] .fe').textContent), `${name}: an error of SuperNotify shows by its field`);
  // errors of another delivery only: nothing by the fields, no crash
  validateResult = { valid: false, errors: { plain: [{ path: "action", message: "other one" }] } };
  await press(el, "validate");
  const fe = [...el.shadowRoot.querySelectorAll("#ded .fe")].map((x) => x.textContent).join(" ");
  ok(!el._ed.busy && /Not valid/.test(emsg(el)) && /plain › action: other one/.test($(el, "#ded .eerr").textContent) && !/other one|not this one/.test(fe),
    `${name}: errors of another delivery only - in the list, none by the fields (${emsg(el)} / ${($(el, "#ded .eerr") || {}).textContent} / ${fe})`);
  ok(errors.length === 0, `${name}: no error thrown (${errors.join(" | ")})`);
  el.remove();
}

// --- a delivery called "constructor" already in the file: the pencil opens it, Save writes it and reads it back
deliveries = { constructor: { transport: "generic", action: "notify.dummy", alias: "Odd name" }, plain: { transport: "generic" } };
validateResult = { valid: true, errors: {} };
calls.length = 0; errors.length = 0; saved = null;
const el = await mount();
const pen = $(el, '.ded[data-n="constructor"]');
ok(!!pen, "a delivery called constructor in the file has its pencil");
pen.click(); await wait(30);
ok(el._ed && el._ed.name === "constructor" && !el._ed.isNew && errors.length === 0, `the editor opens it (${errors.join(" | ")})`);
setVal($(el, 'input[data-k="alias"]'), "Still odd");
await press(el, "save"); await wait(30);
ok(saved && Object.prototype.hasOwnProperty.call(saved, "constructor") && saved.constructor.alias === "Still odd", `Save sends it (${JSON.stringify(saved && saved.constructor)})`);
ok(!el._ed.busy && el._ed.obj && el._ed.obj.alias === "Still odd" && typeof el._ed.obj === "object", "after Save the editor holds the delivery as written");
ok(errors.length === 0, `no error thrown (${errors.join(" | ")})`);
el.remove();

console.log(fail ? `FAIL ${fail}` : "delivery_editor_proto_names: all ok");
process.exit(fail ? 1 : 0);
