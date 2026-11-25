// T-004: the control card's status row wrote the presence entity's name and state, the names SuperNotify
// gives for who is home (enquire_occupancy) and the active time band's name as HTML. "Casa <Rossi>" lost
// "<Rossi>", and a name with markup was drawn as markup. _renderStatus runs here on a stand-in `this`.
import fs from "fs";
import assert from "assert";

const src = fs.readFileSync("dist/supernotify-control-card.js", "utf8");
const fn = (name) => {
  const s = src.indexOf(`function ${name}(`);
  return src.slice(s, src.indexOf("\n}\n", s) + 3);
};
const method = (name) => {
  const s = src.indexOf(`\n  ${name}() {\n`);
  const e = src.indexOf("\n  }\n", s);
  return src.slice(s + `\n  ${name}() {\n`.length, e);
};
const T = { presence: "Presence", home: "home", occ_home_l: "At home", occ_away: "nobody", time_band: "Band", act_scen: "Scenarios" };
const render = new Function("snT", "snIconify", "snAccess", "snCardReach", "snGo", "snScenarioKey",
  fn("snEsc") + `return function () {\n${method("_renderStatus")}\n};`)(
  () => T, (html) => html, () => ({ admin: false }), () => false, () => {}, (x) => x);

const bar = { innerHTML: "", style: {}, querySelectorAll: () => [] };
const base = {
  _palette: () => ({ ok: "green", brandD: "blue" }), _hass: {}, _activeScenarios: () => [],
  shadowRoot: { getElementById: () => bar },
};

// 1. presence entity: its friendly_name and its state
render.call({ ...base, _config: { presence_entity: "input_text.casa" }, _activeBand: () => null,
  _st: () => "<i>fuori</i>", _friendly: () => 'Casa <Rossi> & "co"' });
assert.ok(bar.innerHTML.includes("Casa &lt;Rossi&gt; &amp; &quot;co&quot;"), "presence: name escaped");
assert.ok(bar.innerHTML.includes("&lt;i&gt;fuori&lt;/i&gt;") && !bar.innerHTML.includes("<i>"), "presence: state escaped");

// 2. who is home, as SuperNotify names them
render.call({ ...base, _config: {}, _activeBand: () => null, _st: () => "",
  _occ: { home: ["Anna <b>", "Bob & Co"], state: "some", ids: [] } });
assert.ok(bar.innerHTML.includes("Anna &lt;b&gt;, Bob &amp; Co") && !bar.innerHTML.includes("<b>"), "occupancy: names escaped");
render.call({ ...base, _config: {}, _activeBand: () => null, _st: () => "", _occ: { home: [], state: "away", ids: [] } });
assert.ok(bar.innerHTML.includes(">nobody<"), "occupancy: nobody home still reads the translated text");

// 3. the active band's name (from the configuration), with its volume
render.call({ ...base, _config: { occupancy: false }, _st: () => "40", _activeBand: () => ({ name: "Notte <alta>", volume: "number.vol" }) });
assert.ok(bar.innerHTML.includes("Notte &lt;alta&gt; · vol 40%") && !bar.innerHTML.includes("<alta>"), "band: name escaped, volume kept");

console.log("control_status_escaped: 6 ok");
