// Unreleased: the scenario and pause helpers that had no test of their own - snCondText / snScenarioCondLine (a
// scenario's conditions in words, with their result from the trace), snScenarioEffects / snEffectShort (what a
// scenario does to each channel, and who undoes it), snOccupancy (who is home, as SuperNotify's conditions see it),
// snSnoozeReason, snPauseSubjects / snPausesOn / snResumeData (pause one entity, find its pauses, end one),
// snSnoozeCall (the service and data it sends) and snPersonOfUser.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const H = load("SN_STRINGS, snCondText, snScenarioCondLine, snScenarioEffects, snEffectShort, snOccupancy, snSnoozeReason, "
  + "snPauseSubjects, snPausesOn, snResumeData, snSnoozeCall, snPersonOfUser");
const T = H.SN_STRINGS.en;
const st = (state, attributes = {}) => ({ state, attributes });

// ── 1. snCondText / snScenarioCondLine ────────────────────────────────────
{
  const hass = { states: {
    "person.anna": st("home", { friendly_name: "Anna" }),
    "sensor.temp": st("21", { friendly_name: "Temperature" }),
    "input_datetime.wake": st("07:00:00", { friendly_name: "Wake up" }),
  } };
  const C = (c) => H.snCondText(hass, c, T);
  ok(C({ condition: "state", entity_id: "person.anna", state: "home" }) === "Anna is home", "state: friendly name and state");
  ok(C({ condition: "state", entity_id: ["person.anna", "person.bob"], state: ["home", "work"] }) === "Anna, person.bob is home or work",
    "state: several entities (an unknown one by its id) and several states");
  ok(C({ condition: "numeric_state", entity_id: "sensor.temp", above: 0, below: 25 }) === "Temperature above 0 below 25",
    "numeric_state: above 0 is written (0 is a bound, not nothing)");
  ok(C({ condition: "numeric_state", entity_id: "sensor.temp", below: 18 }) === "Temperature below 18", "numeric_state: one bound");
  ok(C({ condition: "time", after: "22:00:00", before: "07:30:00" }) === "time after 22:00 before 07:30", "time: seconds :00 dropped");
  ok(C({ condition: "time", after: "22:00:15" }) === "time after 22:00:15", "time: seconds that are not :00 kept");
  ok(C({ condition: "time", after: "input_datetime.wake", weekday: ["sat", "sun"] }) === "time after Wake up sat, sun",
    "time: an input_datetime by its name, and the weekdays");
  ok(C({ condition: "template", value_template: "{{ 1 }}" }) === T.c_template, "template: just 'template condition'");
  ok(C({ condition: "or", conditions: [] }) === T.c_or && C({ condition: "not" }) === T.c_not, "and / or / not: their words");
  ok(C({ condition: "zone" }) === "zone" && C({}) === "?" && C("custom") === "custom", "anything else: its type, ? or the text");

  ok(H.snScenarioCondLine(hass, T, null) === null, "line: null until the trace is read");
  ok(H.snScenarioCondLine(hass, T, { conditions: [] }).text === T.sc_no_cond, "line: no conditions");
  const sc = {
    conditions: [
      { condition: "state", entity_id: "person.anna", state: "home" },
      { condition: "or", conditions: [{ condition: "time", after: "22:00:00" }, { condition: "and", conditions: [{ condition: "template" }, { condition: "template" }] }] },
      { condition: "template" },
    ],
    trace: { trace: {
      "condition/conditions/condition/0": [{ result: { result: false } }, { result: { result: true } }],
      "condition/conditions/condition/1": [{ result: { result: false } }],
    } },
  };
  const L = H.snScenarioCondLine(hass, T, sc);
  ok(L.parts.map((p) => p.ok).join() === "true,false,", "line: the last result of each condition, none when not traced");
  ok(L.text === "✓ Anna is home · ✕ at least one of these: time after 22:00 or (all of these: template condition, template condition) · template condition",
    "line: nested and/or spelled out, brackets below the first level, no mark for an unknown result");
  const one = H.snScenarioCondLine(hass, T, { conditions: { condition: "template" } });
  ok(one.parts.length === 1 && one.text === "template condition", "line: a single condition not in a list");
}

// ── 2. snScenarioEffects / snEffectShort ─────────────────────────────────
{
  const hass = { states: {
    "switch.supernotify_delivery_alexa": st("on", { friendly_name: "Alexa" }),
    "switch.supernotify_delivery_push": st("off", {}),
    "switch.supernotify_scenario_night": st("on", { delivery: { alexa: { enabled: false } } }),
    "binary_sensor.supernotify_scenario_away": st("on", { delivery: { email: { enabled: false } } }),
  } };
  const a = { delivery: {
    alexa: { data: { volume_level: "0.35", priority: "high" } },
    push: { data: { volume: 60 } },
    email: { enabled: false },
    chime: { data: { volume: 0 }, target: ["media_player.x"] },
    tv: { data: { volume_level: "{{ states('input_number.v') | float / 100 }}" } },
    loud: { data: { volume: 1 } },
    none: null,
  } };
  const E = Object.fromEntries(H.snScenarioEffects(hass, a, "quiet", ["quiet", "night", "away"]).map((e) => [e.d, e]));
  ok(E.alexa.vol === 35 && E.alexa.extra.join() === "priority", "volume_level 0.35 (text): 35%, other data keys listed");
  ok(E.alexa.by.join() === "night", "another active scenario turns the same channel off: it undoes this one");
  ok(E.push.vol === 60 && E.push.chanOff === true, "volume 60: 60%; the channel's own switch off is noted");
  ok(E.email.off === true && E.email.by.length === 0, "enabled: false - off (nobody to undo it)");
  ok(E.chime.vol === 0 && E.chime.target === true, "volume 0: muted; other targets noted");
  ok(E.tv.volTpl === true && E.tv.vol === null, "a template volume not rendered yet: no number (no connection here)");
  ok(E.loud.vol === 100, "volume 1: the top (a 0-1 level)");
  ok(E.none.off === false && E.none.vol === null && E.none.extra.length === 0, "a channel named without options: on, unchanged");
  ok(E.alexa.alias === "Alexa" && E.email.alias === "email", "alias from the channel's switch, else its name");

  const idle = Object.fromEntries(H.snScenarioEffects(hass, a, "quiet", ["night"]).map((e) => [e.d, e]));
  ok(idle.alexa.by.length === 0 && idle.push.chanOff === false, "a scenario not active: nobody undoes it");
  ok(H.snScenarioEffects(hass, {}, "x", []).length === 0 && H.snScenarioEffects(hass, null, "x", []).length === 0, "no delivery: no effects");

  ok(H.snEffectShort(Object.values(E)) === "🔉 Alexa 35%, 🔉 push 60%, ✕ email +2", "short: what is turned down or off, first three");
  ok(H.snEffectShort([]) === "", "short: nothing");
}

// ── 3. snOccupancy ────────────────────────────────────────────────────────
{
  const hass = { states: { "person.anna": st("home", { friendly_name: "Anna" }) } };
  const O = (r) => H.snOccupancy(hass, r);
  ok(O(null) === null && O({}) === null && O({ scenarios: { home: "x" } }) === null, "no home / not_home lists: null");
  let o = O({ scenarios: { home: [{ person: "person.anna" }, { person: "person.bob", alias: "Bobby" }], not_home: [] } });
  ok(o.state === "ALL_HOME" && o.home.join() === "Anna,Bobby" && o.away.length === 0, "two at home, nobody away: ALL_HOME (alias first)");
  o = O({ home: [{ person: "person.anna" }], not_home: [{ person: "person.carl" }] });
  ok(o.state === "LONE_HOME" && o.away.join() === "carl", "one home, one away: LONE_HOME; the answer without `scenarios` is read too");
  o = O({ home: [{ person: "person.anna" }, { entity_id: "person.d" }], not_home: [{ person: "person.carl" }] });
  ok(o.state === "MULTI_HOME" && o.ids.join() === "person.anna,person.d,person.carl", "two home, one away: MULTI_HOME, every id");
  o = O({ home: [], not_home: [{ person: "person.carl" }] });
  ok(o.state === "ALL_AWAY", "nobody home: ALL_AWAY");
  o = O({ home: [{ person: "person.anna", enabled: false }], not_home: [{ person: "person.carl", enabled: false }] });
  ok(o.state === "UNDEFINED_OCCUPANTS" && o.ids.length === 0, "only people switched off: UNDEFINED_OCCUPANTS, nobody counted");
}

// ── 4. snSnoozeReason ─────────────────────────────────────────────────────
{
  const R = (reason) => H.snSnoozeReason({ reason }, T);
  ok(R("User command") === T.rs_hand && R("voice command") === T.rs_voice && R(" Assistant ") === T.rs_assist, "SuperNotify's reasons, any case");
  ok(R("Dashboard") === T.rs_dash && R("Dashboard: archive") === T.rs_arch, "the cards' own pauses");
  ok(R("Dashboards rock") === "Dashboards rock" && R("Night mode") === "Night mode", "anything else: as written");
  ok(R("") === "" && H.snSnoozeReason(null, T) === "", "no reason: empty");
}

// ── 5. snPauseSubjects / snPausesOn / snResumeData ────────────────────────
{
  ok(H.snPauseSubjects(null).length === 0, "subjects: no document, none");
  const doc = { extra_data: { entity_id: ["binary_sensor.door", " sensor.x ", "not an id", "binary_sensor.door"] },
    media: { camera_entity_id: "camera.porch" } };
  ok(H.snPauseSubjects(doc).join() === "binary_sensor.door,sensor.x,camera.porch", "subjects: the entities and the camera, trimmed, once, valid ids only");
  ok(H.snPauseSubjects({ extra_data: { entity_id: "light.hall" } }).join() === "light.hall", "subjects: one entity as text");
  ok(H.snPauseSubjects({ extra_data: [1], media: "x" }).length === 0, "subjects: extra_data / media that are not objects");

  const pauses = [
    { target_type: "TAG", target: "Binary Sensor.Door" },
    { target_type: "tag", target: "binary_sensor.door" },
    { target_type: "TAG", target: "binary_sensor.window" },
    { target_type: "DELIVERY", target: "binary_sensor.door" },
    { target_type: "TAG", target: ["binary_sensor", "door"] },
  ];
  ok(H.snPausesOn(pauses, "binary_sensor.door").length === 2, "pauses on an entity: tag pauses only, case and underscores ignored, as SuperNotify's spoken_name");
  ok(H.snPausesOn(null, "binary_sensor.door").length === 0, "pauses on an entity: none known");

  const D = (s) => JSON.stringify(H.snResumeData(s));
  ok(D({ target_type: "EVERYTHING" }) === '{"command":"resume","scope":"everything"}', "resume everything: no name");
  ok(D({}) === '{"command":"resume","scope":"noncritical"}', "no target type: noncritical");
  ok(D({ target_type: "DELIVERY", target: "alexa" }) === '{"command":"resume","scope":"delivery","name":"alexa"}', "resume a channel: its name");
  ok(D({ target_type: "PRIORITY", target: ["low", "medium"] }) === '{"command":"resume","scope":"priority","name":"low_medium"}', "a list target: joined with _");
  ok(D({ target_type: "TAG", target: "x", recipient_type: "user", recipient: "person.anna" })
    === '{"command":"resume","scope":"tag","name":"x","person":"person.anna"}', "a pause for one person: their person too");
  ok(D({ target_type: "EVERYTHING", recipient_type: "EVERYONE", recipient: "person.anna" }) === '{"command":"resume","scope":"everything"}',
    "a pause for everyone: no person");
}

// ── 6. snSnoozeCall ───────────────────────────────────────────────────────
{
  const calls = [];
  const hass = { callWS: (m) => { calls.push(m); return Promise.resolve({}); } };
  await H.snSnoozeCall(hass, { command: "snooze", scope: "everything", minutes: 30, name: "", person: null });
  await H.snSnoozeCall(hass, { command: "silence", scope: "delivery", name: "alexa", minutes: 30 });
  await H.snSnoozeCall(hass, H.snResumeData({ target_type: "DELIVERY", target: "alexa" }));
  await H.snSnoozeCall(hass, { scope: "noncritical", minutes: 0, reason: "Dashboard: archive" });
  ok(calls[0].service === "snooze" && JSON.stringify(calls[0].service_data) === '{"reason":"Dashboard","scope":"everything","minutes":30}',
    "snooze: empty values left out, reason Dashboard, minutes kept");
  ok(calls[1].service === "silence" && !("minutes" in calls[1].service_data) && calls[1].service_data.name === "alexa", "silence: no minutes");
  ok(calls[2].service === "unsnooze" && JSON.stringify(calls[2].service_data) === '{"scope":"delivery","name":"alexa"}', "resume: unsnooze, no reason, no minutes");
  ok(calls[3].service === "snooze" && calls[3].service_data.minutes === 0 && calls[3].service_data.reason === "Dashboard: archive",
    "no command: snooze; minutes 0 kept (0 is not empty); a reason given wins");
  ok(calls.every((c) => c.type === "call_service" && c.domain === "supernotify" && c.return_response === true), "always a call_service with its answer");
}

// ── 7. snPersonOfUser ─────────────────────────────────────────────────────
{
  const hass = { user: { id: "u1" }, states: {
    "person.anna": st("home", { user_id: "u1" }),
    "person.anna2": st("home", { user_id: "u1" }),
    "person.bob": st("not_home", { user_id: "u2" }),
    "sensor.user": st("1", { user_id: "u3" }),
  } };
  ok(H.snPersonOfUser(hass, "u1") === "person.anna", "the first person linked to the user");
  ok(H.snPersonOfUser(hass, "u2") === "person.bob", "another user, same states (the list is reused)");
  ok(H.snPersonOfUser(hass, "u3") === null, "only person.* count");
  ok(H.snPersonOfUser(hass, "") === null && H.snPersonOfUser(null, "u1") === null, "no user or no hass: null");
  const later = { ...hass, states: { ...hass.states, "person.carl": st("home", { user_id: "u4" }) } };
  ok(H.snPersonOfUser(later, "u4") === "person.carl", "a new states object: read again");
}

if (fail) { console.log(`FAIL ${fail}`); process.exit(1); }
console.log("all ok");
process.exit(0);
