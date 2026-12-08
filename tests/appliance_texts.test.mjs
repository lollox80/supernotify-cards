// Unreleased: the small texts and colours of the appliances card that had no test of their own -
// snApplPhaseColor (the progress bar's colour by phase, in the card's languages, else by appliance),
// snApplErrText, snApplShortName (an entity's name without the appliance's), snApplEntIcon and snApplEmptiable.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const H = load("snApplPhaseColor, snApplErrText, snApplShortName, snApplEntIcon, snApplEmptiable");
const BLUE = "#4fc3f7", PURPLE = "#9575cd", ORANGE = "#fb8c00", CYAN = "#26c6da", RED = "#f4511e";
const RUN = "var(--info-color, var(--primary-color, #039be5))";

// ── 1. snApplPhaseColor ───────────────────────────────────────────────────
{
  const C = (text, type) => H.snApplPhaseColor({ type }, text);
  const phases = [
    ["Rinse", BLUE], ["Risciacquo", BLUE], ["Spülen", BLUE], ["Rinçage", BLUE], ["Aclarado", BLUE], ["Spoelen", BLUE], ["Płukanie", BLUE],
    ["Spin", PURPLE], ["Centrifuga", PURPLE], ["Schleudern", PURPLE], ["Essorage", PURPLE], ["Wirowanie", PURPLE],
    ["Drying", ORANGE], ["Asciugatura", ORANGE], ["Trocknen", ORANGE], ["Séchage", ORANGE], ["Secado", ORANGE], ["Suszenie", ORANGE],
    ["Cool down", CYAN], ["Raffreddamento", CYAN], ["Abkühlen", CYAN], ["Refroidissement", CYAN], ["Enfriamiento", CYAN],
    ["Heating", RED], ["Riscaldamento", RED], ["Aufheizen", RED], ["Chauffage", RED], ["Cottura", RED], ["Bake", RED],
  ];
  const bad = phases.filter(([t, c]) => C(t, "washer") !== c).map(([t]) => t);
  ok(bad.length === 0, `each phase its colour${bad.length ? " (not: " + bad.join(", ") + ")" : ""}`);
  ok(C("Rinse and spin", "washer") === BLUE, "two phases in one text: the first of the list (rinse)");
  ok(C("Main wash", "washer") === RUN && C("", "washer") === RUN && C(null, "washer") === RUN, "a phase with no colour of its own: the running blue");
  ok(C("Main wash", "dryer") === ORANGE && C("", "oven") === RED && C("", "kettle") === RED && C("", "microwave") === RED && C("", "boiler") === RED,
    "no phase colour: a dryer dries, an oven / kettle / microwave / boiler heats");
  ok(C("Rinse", "dryer") === BLUE, "the phase wins over the appliance");
}

// ── 2. snApplErrText ──────────────────────────────────────────────────────
{
  ok(H.snApplErrText("42", {}) === "#42", "a number: #42");
  ok(H.snApplErrText("E18", { description: "Pump blocked" }) === "E18 · Pump blocked", "a code with its description");
  ok(H.snApplErrText("7", { error_description: "Door open" }) === "#7 · Door open" && H.snApplErrText("x", { message: "m" }) === "x · m",
    "error_description and message read too");
}

// ── 3. snApplShortName ────────────────────────────────────────────────────
{
  const S = (fn, title) => H.snApplShortName({ attributes: { friendly_name: fn } }, { title });
  ok(S("Bruno Filter lifespan", "Bruno") === "Filter lifespan", "the appliance's name taken off the front");
  ok(S("bruno durata filtro", "Bruno") === "durata filtro", "any case");
  ok(S("Forno (cucina) Temperatura", "Forno (cucina)") === "Temperatura", "a name with brackets is taken literally");
  ok(S("Bruno", "Bruno") === "Bruno", "nothing left: the whole name");
  ok(S("Filtro Bruno", "Bruno") === "Filtro Bruno", "the name not at the front: unchanged");
  ok(H.snApplShortName(null, { title: "Bruno" }) === "", "no state: empty");
}

// ── 4. snApplEntIcon / snApplEmptiable ────────────────────────────────────
{
  ok(H.snApplEntIcon("sensor.x", { attributes: { icon: "mdi:star", device_class: "power" } }) === "mdi:star", "icon: the entity's own first");
  ok(H.snApplEntIcon("sensor.t", { attributes: { device_class: "temperature" } }) === "mdi:thermometer", "icon: by device class");
  ok(H.snApplEntIcon("counter.cycles", { attributes: {} }) === "mdi:counter" && H.snApplEntIcon("vacuum.bruno", null) === "mdi:robot-vacuum",
    "icon: by domain");
  ok(H.snApplEntIcon("weather.home", {}) === "mdi:information-outline", "icon: anything else");

  ok(["washer", "washer_dryer", "dryer", "dishwasher"].every((type) => H.snApplEmptiable({ type })), "to empty: washers, dryers, dishwashers");
  ok(!H.snApplEmptiable({ type: "oven" }) && !H.snApplEmptiable({ type: "cleaning_robot", kind: "vacuum" }), "not to empty: an oven, a robot");
  ok(H.snApplEmptiable({ kind: "power" }) && !H.snApplEmptiable({ kind: "device" }), "a plug of an unknown type: may be emptied; a device: not");
}

if (fail) { console.log(`FAIL ${fail}`); process.exit(1); }
console.log("all ok");
process.exit(0);
