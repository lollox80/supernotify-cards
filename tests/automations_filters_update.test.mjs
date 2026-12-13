// Automations card: category chips, "disabled only", search, and what follows a state changed elsewhere (the list
// sensor unchanged): the rows are patched in place, and the "disabled only" chip counts what is disabled now
// (it kept the count of the first draw).
import { boot, load, ok, fail, wait, txt } from "./_harness.mjs";

const dom = boot();
load();

const S = (state, attributes = {}) => ({ state, attributes });
const man = S("3", { generated: new Date().toISOString(), automations: [
  { e: "automation.door", n: "Door open", c: "Home", s: "doors.yaml" },
  { e: "automation.washer", n: "Washer done", c: "Appliances", s: "washer.yaml" },
  { e: "automation.window", n: "Window open", c: "Home", s: "windows.yaml" },
] });
const mkHass = (door, washer) => ({
  language: "en", user: { is_admin: true }, themes: { darkMode: false },
  states: { "sensor.supernotify_automations": man, "automation.door": S(door), "automation.washer": S(washer), "automation.window": S("on") },
  callService: async () => {}, callWS: async () => ({}),
});

const card = document.createElement("supernotify-automations-card");
card.setConfig({});
document.body.appendChild(card);
card.hass = mkHass("on", "off");
await wait(20);

const R = card.shadowRoot;
const rows = () => [...R.querySelectorAll("#list .row")].map((r) => r.dataset.e.replace("automation.", ""));
const heads = () => [...R.querySelectorAll("#list .grp")].map(txt);
const cat = (c) => R.querySelector(`#chips .chip[data-c="${c}"]`);
const offChip = () => R.querySelector("#offOnly");
const count = () => +txt(offChip()).split("·").pop();
const search = (v) => { const q = R.getElementById("q"); q.value = v; q.dispatchEvent(new dom.window.Event("input")); };

ok(rows().join() === "door,window,washer" && heads().join() === "Home,Appliances", `grouped by category (${rows()})`);
ok(count() === 1, `one disabled (${txt(offChip())})`);

cat("Home").click();
ok(rows().join() === "door,window" && heads().length === 0 && cat("Home").classList.contains("sel"), "a category chip shows only its own, without headings");
cat("Home").click();
ok(rows().length === 3, "tapped again: everything back");

offChip().click();
ok(rows().join() === "washer", `disabled only (${rows()})`);
cat("Home").click();
ok(rows().length === 0 && R.querySelector("#list .empty"), "no match says so");
cat("").click(); offChip().click();

search("  WASH ");
ok(rows().join() === "washer", "search on the name, case and spaces aside");
search("windows.yaml");
ok(rows().join() === "window", "search on the source file");
search("");

// door switched off from somewhere else, then washer on
const row = () => R.querySelector('#list .row[data-e="automation.door"]');
const before = row();
card.hass = mkHass("off", "off");
await wait(20);
ok(row() === before, "the row is patched, not drawn again");
ok(row().classList.contains("off") && !row().querySelector("input").checked, "it shows off");
ok(count() === 2, `the chip counts two disabled (${txt(offChip())})`);
card.hass = mkHass("on", "on");
await wait(20);
ok(count() === 0, `and none after both are on again (${txt(offChip())})`);

// the count follows with the filter on; the rows stay until the filter is tapped again
card.hass = mkHass("off", "on");
await wait(20);
offChip().click();
card.hass = mkHass("on", "on");
await wait(20);
ok(offChip().classList.contains("sel") && count() === 0, "filter on: still selected, count up to date");
ok(rows().join() === "door", "the row switched back on stays in view");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0);
