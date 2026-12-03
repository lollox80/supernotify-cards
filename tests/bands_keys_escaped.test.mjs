// T-004: the bands card wrote a band's YAML key and its entity ids into data-* attributes as they were and
// looked rows up with querySelector(`[data-row="${key}"]`): a key with a '"' broke the attribute and made the
// selector throw, so the card stopped updating. The control card's group pills did the same with entity ids.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
load();
const st = (s) => ({ state: s });
const KEY = 'sera "tardi" <b>';
const hass = (vol) => ({
  language: "en", themes: { darkMode: false },
  states: {
    "input_datetime.m": st("07:00:00"), "input_number.m": st("30"),
    'input_datetime.s"x': st("19:00:00"), 'input_number.s"x': st(String(vol)),
  },
});

const el = document.createElement("supernotify-bands-card");
el.setConfig({ style: "flat", bands: {
  morning: { start: "input_datetime.m", volume: "input_number.m" },
  [KEY]: { name: "Sera", start: 'input_datetime.s"x', volume: 'input_number.s"x' },
} });
document.body.appendChild(el);
let err = null;
try { el.hass = hass(40); } catch (e) { err = e; }
ok(!err, `first draw does not throw (${err && err.message})`);
const rows = [...el.shadowRoot.querySelectorAll(".row")];
ok(rows.length === 2 && rows.some((r) => r.dataset.row === KEY), "the row keeps its key whole");
ok(!el.shadowRoot.querySelector("#rows b b"), "no markup from the key");
const ti = [...el.shadowRoot.querySelectorAll("input[type=time]")].find((i) => i.dataset.e === 'input_datetime.s"x');
ok(!!ti && ti.value === "19:00", "start entity id whole in data-e");

err = null;
try { el.hass = hass(0); } catch (e) { err = e; }
ok(!err, `an update does not throw (${err && err.message})`);
const row = [...el.shadowRoot.querySelectorAll(".row")].find((r) => r.dataset.row === KEY);
ok(row && row.classList.contains("mute"), "the update reaches the row (volume 0: muted)");
const lab = row && [...row.querySelectorAll("[data-l]")][0];
ok(lab && lab.textContent === "0", "volume label updated");

// dragging the slider finds its label and badge by key
const ri = row.querySelector("input[type=range]");
ri.value = "25";
err = null;
try { ri.oninput(); } catch (e) { err = e; }
ok(!err && lab.textContent === "25" && !row.classList.contains("mute"), `slider input updates its row (${err && err.message})`);
ri.dispatchEvent(new window.Event("blur"));

// control card: a pill's entity id with a '"' stays whole
const cc = document.createElement("supernotify-control-card");
cc.setConfig({ groups: [{ name: "G", entities: ['switch.a"b'] }] });
document.body.appendChild(cc);
try { cc.hass = { language: "en", themes: { darkMode: false }, states: { 'switch.a"b': st("on") }, user: { is_admin: true }, callService: async () => {}, callWS: async () => ({}), connection: { subscribeMessage: async () => () => {} } }; } catch (e) { /* other parts may need more state */ }
const pill = cc.shadowRoot && cc.shadowRoot.querySelector(".mpill");
ok(pill && pill.dataset.e === 'switch.a"b', `pill keeps the entity id whole (${pill && pill.dataset.e})`);

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0); // the control card leaves timers running
