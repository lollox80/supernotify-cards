// Bands card: what it writes to Home Assistant. A new start time goes to input_datetime.set_datetime, a released
// slider to input_number.set_value; dragging only moves the label and holds the redraws. A cleared time field
// ("" from the browser) is not a time: nothing is sent (it sent time ":00", which Home Assistant refuses).
import { boot, load, ok, fail, wait } from "./_harness.mjs";

boot();
load();

const calls = [];
const st = (s) => ({ state: s });
const hass = (start, vol) => ({
  language: "en", themes: { darkMode: false },
  states: { "input_datetime.m": st(start), "input_number.m": st(vol) },
  callService: (d, s, data) => { calls.push([`${d}.${s}`, data]); return Promise.resolve(); },
});

const el = document.createElement("supernotify-bands-card");
el.setConfig({ bands: { morning: { start: "input_datetime.m", volume: "input_number.m" } } });
document.body.appendChild(el);
el.hass = hass("07:00:00", "50");
await wait(0);

const q = (s) => el.shadowRoot.querySelector(s);
const time = q("input[type=time]"), range = q("input[type=range]"), label = () => q("[data-l]").textContent;
const fire = (inp, type, value) => {
  if (value !== undefined) inp.value = value;
  inp.dispatchEvent(new window.Event(type, { bubbles: true }));
};

fire(time, "change", "08:15");
ok(calls.length === 1 && calls[0][0] === "input_datetime.set_datetime", "a new start time calls set_datetime");
ok(calls[0] && calls[0][1].entity_id === "input_datetime.m" && calls[0][1].time === "08:15:00",
  `with the entity and the time with seconds (${JSON.stringify(calls[0] && calls[0][1])})`);

calls.length = 0;
fire(time, "change", "");
ok(calls.length === 0, `a cleared time field sends nothing (${JSON.stringify(calls)})`);

// dragging: label and "no voice" follow, nothing is sent, a state change does not move the slider back
calls.length = 0;
fire(range, "input", "0");
ok(calls.length === 0 && label() === "0", "dragging only moves the label");
ok(!q("[data-m]").hidden && q(".row").classList.contains("mute"), "at 0 the row says no voice at once");
el.hass = hass("07:00:00", "50");
await wait(0);
ok(label() === "0" && range.value === "0", "a state change while dragging leaves the slider alone");

fire(range, "change", "30");
ok(calls.length === 1 && calls[0][0] === "input_number.set_value", "releasing calls set_value");
ok(calls[0] && calls[0][1].entity_id === "input_number.m" && calls[0][1].value === 30,
  `with a number (${JSON.stringify(calls[0] && calls[0][1])})`);

// released on the starting value there is no change event: the card draws again
calls.length = 0;
fire(range, "input", "10");
fire(range, "pointerup", "50");
el.hass = hass("07:00:00", "20");
await wait(0);
ok(calls.length === 0 && label() === "20" && range.value === "20", `after pointerup the card follows the entity again (${label()})`);

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0);
