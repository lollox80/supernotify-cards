// Unreleased: snApplResolve and snApplFindPower - how the appliances card turns an Autonotify entry into an
// appliance: a plug (its power sensor, never a derived one, and its switch), a robot (its vacuum and totals) or a
// device with a state of its own (Home Connect...), and what the card's `appliances:` entry changes.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const H = load("snApplResolve, snApplFindPower");
const ent = (entity_id, more = {}) => ({ entity_id, ...more });
const hass = {
  devices: {
    d1: { id: "d1", name: "Lavatrice" },
    d2: { id: "d2", name: "Robot S8", name_by_user: "Bruno" },
    d3: { id: "d3", name: "Forno" },
    d4: { id: "d4", name: "Spina cucina" },
  },
  entities: Object.fromEntries([
    ent("sensor.lavatrice_power", { device_id: "d1", platform: "shelly" }),
    ent("switch.lavatrice", { device_id: "d1", platform: "shelly" }),
    ent("switch.lavatrice_led", { device_id: "d1", entity_category: "config" }),
    ent("sensor.lavatrice_power_calc", { platform: "powercalc" }),
    ent("vacuum.bruno", { device_id: "d2" }),
    ent("sensor.bruno_cleanings", { device_id: "d2", translation_key: "total_cleaning_count" }),
    ent("sensor.bruno_area", { device_id: "d2", translation_key: "cleaning_area" }),
    ent("sensor.forno_state", { device_id: "d3", translation_key: "operation_state" }),
    ent("sensor.forno_progress", { device_id: "d3", translation_key: "program_progress" }),
    ent("sensor.forno_remaining", { device_id: "d3", translation_key: "remaining_time" }),
    ent("select.forno_program", { device_id: "d3", translation_key: "selected_program" }),
    ent("sensor.spina_cucina_power", { device_id: "d4" }),
    ent("binary_sensor.boiler_running", { device_id: "d4" }),
  ].map((e) => [e.entity_id, e])),
  states: {
    "sensor.lavatrice_power": { state: "3", attributes: { device_class: "power", state_class: "measurement" } },
    "sensor.lavatrice_power_calc": { state: "3", attributes: { device_class: "power", friendly_name: "Lavatrice power" } },
    "sensor.spina_cucina_power": { state: "0", attributes: { device_class: "power" } },
  },
};

// ── 1. a plug ─────────────────────────────────────────────────────────────
{
  const ap = H.snApplResolve(hass, { entry_id: "e1", title: "Lavatrice" });
  ok(ap.kind === "power" && ap.power === "sensor.lavatrice_power", "a plug: its own power sensor, not the Powercalc one with the same name");
  ok(ap.device_id === "d1" && ap.switch === "switch.lavatrice", "the plug's switch, not its configuration switch");
  ok(ap.type === "washer" && ap.icon === "mdi:washing-machine" && ap.name === "Lavatrice", "type and icon from the name");
  ok(ap.threshold === 5 && ap.grace === 300000 && ap.minDur === 300000, "Autonotify's defaults: 5 W, 5 min, 5 min (in ms)");
  ok(ap.maint === undefined && ap.actions === undefined && ap.info === undefined, "nothing of the card's own");

  const o = H.snApplResolve(hass, { entry_id: "e1", title: "Lavatrice" }, {
    name: "Lavatrice bagno", power_entity: "sensor.spina_cucina_power", threshold: "10", grace_period: 60, min_duration: 0,
    maintenance: [{ name: "Filtro", count: 3, every: 10 }, { name: "senza numeri" }, null],
    info: ["sensor.a", { entity: "sensor.b", name: "B" }, { entities: ["sensor.c", "sensor.d"] }, null],
    actions: [{ entity: "button.x" }, { name: "nothing to do" }, { tap_action: { action: "none" } }],
    switch_on_button: false, commands_menu: 0, icon: "mdi:star",
  });
  ok(o.name === "Lavatrice bagno" && o.title === "Lavatrice" && o.type === "washer", "a name of its own; the type still from the entry's title");
  ok(o.power === "sensor.spina_cucina_power" && o.device_id === "d4", "power_entity given: that sensor and its device");
  ok(o.threshold === 10 && o.grace === 60000 && o.minDur === 0, "the card's thresholds (a 0 is kept)");
  ok(o.maint.length === 1 && o.maint[0].name === "Filtro", "maintenance: only entries with a count or left");
  ok(JSON.stringify(o.info) === '[{"ids":["sensor.a"]},{"ids":["sensor.b"],"name":"B"},{"ids":["sensor.c","sensor.d"]}]', "info: every shape read");
  ok(o.actions.length === 2, "actions: an entity or a tap_action");
  ok(o.switch_on === false && o.commands_menu === "0" && o.icon === "mdi:star", "switch_on_button, commands_menu, icon");
}

// ── 2. a robot ────────────────────────────────────────────────────────────
{
  const ap = H.snApplResolve(hass, { entry_id: "e2", title: "Bruno" });
  ok(ap.kind === "vacuum" && ap.vacuum === "vacuum.bruno" && ap.device_id === "d2", "a robot: found by the device's name given by the user");
  ok(ap.type === "cleaning_robot" && ap.icon === "mdi:robot-vacuum", "a robot without a type in its name: cleaning_robot");
  ok(ap.vstats.count === "sensor.bruno_cleanings" && ap.vstats.last_area === "sensor.bruno_area" && ap.vstats.time === undefined,
    "its totals by translation key");
  ok(ap.dock === undefined && H.snApplResolve(hass, { entry_id: "e2", title: "Bruno" }, { dock: false }).dock === false, "dock only when given");
}

// ── 3. a device with its own state ────────────────────────────────────────
{
  const ap = H.snApplResolve(hass, { entry_id: "e3", title: "Forno" });
  ok(ap.kind === "device" && ap.device_id === "d3" && ap.cycle === "sensor.forno_state", "Home Connect: the operation state");
  ok(ap.progress === "sensor.forno_progress" && ap.remaining === "sensor.forno_remaining" && ap.program === "select.forno_program",
    "progress, remaining time and program by translation key");
  ok(ap.type === "oven" && ap.power === undefined, "type from the name, no power sensor");
  const r = H.snApplResolve(hass, { entry_id: "e3", title: "Forno" }, { remaining: "sensor.mine", program: "sensor.prog" });
  ok(r.remaining === "sensor.mine" && r.program === "sensor.prog", "the card's remaining / program win");
}

// ── 4. cycle_entity ───────────────────────────────────────────────────────
{
  const ap = H.snApplResolve(hass, { entry_id: "e4", title: "Scaldabagno" }, { cycle_entity: "binary_sensor.boiler_running" });
  ok(ap.kind === "device" && ap.cycle === "binary_sensor.boiler_running" && ap.power === undefined && ap.device_id === "d4",
    "cycle_entity alone: the cycles from that state, its device");
  ok(ap.type === "boiler" && typeof ap.vstats === "object", "type boiler, empty stats");
  const p = H.snApplResolve(hass, { entry_id: "e4", title: "Scaldabagno" }, { cycle_entity: "binary_sensor.boiler_running", power_entity: "sensor.spina_cucina_power" });
  ok(p.kind === "power" && p.cycle === "binary_sensor.boiler_running" && p.power === "sensor.spina_cucina_power", "with a power_entity too: still a plug");
}

// ── 5. snApplFindPower ────────────────────────────────────────────────────
{
  ok(H.snApplFindPower(hass, "") === undefined, "no name: nothing");
  ok(H.snApplFindPower(hass, "Frigo") === undefined, "no sensor of that name: nothing");
  ok(H.snApplFindPower(hass, "spina cucina") === "sensor.spina_cucina_power", "by the device name (spaces as underscores in the id too)");
  const h2 = { ...hass, states: { ...hass.states, "sensor.lavatrice_power": { state: "unavailable", attributes: { device_class: "power" } } } };
  ok(H.snApplFindPower(h2, "Lavatrice") === "sensor.lavatrice_power", "an unavailable own sensor still beats a derived one");
  const h3 = { ...hass, states: { ...hass.states, "sensor.lavatrice_power": { state: "3", attributes: { device_class: "energy" } } } };
  ok(H.snApplFindPower(h3, "Lavatrice") === undefined, "only device_class power");
}

if (fail) { console.log(`FAIL ${fail}`); process.exit(1); }
console.log("all ok");
process.exit(0);
