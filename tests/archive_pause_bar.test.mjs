// Archive card: the pause bar under a notification (0.80.0). What its buttons send - snooze by tag for one length,
// for everyone or only for me, resume of each pause on the entity - and what it says when the call fails.
import { boot, load, ok, fail, wait, txt } from "./_harness.mjs";

const dom = boot({ scroll: true });
dom.window.fetch = async () => ({ ok: false });
load();

const iso = (sAgo) => new Date(Date.now() - sAgo * 1000).toISOString();
const DOCS = [
  { id: "g0000001-a", created: iso(60), message: "Garage open", priority: "medium", outcome: "success", delivered: 1,
    extra_data: { entity_id: "cover.garage" }, media: { camera_entity_id: "camera.garage" },
    deliveries: { mobile_push: { success: [{ calls: [{}] }] } } },
];
let snoozes = [];
let refuse = null;
const sent = [];
const hass = {
  language: "en", themes: { darkMode: false }, entities: {}, user: { id: "u1", is_admin: true },
  services: { supernotify: { enquire_archive: {}, enquire_snoozes: {}, snooze: {} } },
  states: {
    "sensor.supernotify_notifications": { state: "1", attributes: {}, last_updated: iso(0) },
    "person.anna": { state: "home", attributes: { friendly_name: "Anna", user_id: "u1" } },
    "cover.garage": { state: "open", attributes: { friendly_name: "Garage door" } },
    "camera.garage": { state: "idle", attributes: { friendly_name: "Garage camera" } },
  },
  callService: async () => {}, callApi: async () => ({}),
  callWS: async (m) => {
    if (m.service === "enquire_archive") return { response: { notifications: DOCS, count: DOCS.length } };
    if (m.service === "enquire_snoozes") return { response: { snoozes } };
    if (["snooze", "silence", "unsnooze"].includes(m.service)) {
      sent.push([m.service, m.service_data]);
      if (refuse) throw { message: refuse };
    }
    return { response: {} };
  },
};

const card = document.createElement("supernotify-archive-card");
card.setConfig({});
document.body.appendChild(card);
card.hass = hass;
await wait(120); card.hass = { ...hass }; await wait(150);
await card._select("g0000001", true);
await wait(120);

const bar = () => card.shadowRoot.getElementById("pzh");
const btn = (sel) => bar().querySelector(sel);
const press = async (sel) => { btn(sel).click(); await wait(150); };

ok(btn('[data-subj="cover.garage"]') && btn('[data-subj="camera.garage"]'), "the entity and the camera can be paused");
ok(bar().querySelectorAll("[data-min]").length === 4, "four lengths");

await press('[data-min="60"]');
ok(sent.length === 1 && sent[0][0] === "snooze", "1 h calls supernotify.snooze");
ok(JSON.stringify(sent[0] && sent[0][1]) === JSON.stringify({ reason: "Dashboard: archive", scope: "tag", name: "cover.garage", minutes: 60 }),
  `for everyone: tag, entity, minutes, no person (${JSON.stringify(sent[0] && sent[0][1])})`);
ok(btn(".pzm") && txt(btn(".pzm")).length > 0, `says it is done (${txt(btn(".pzm"))})`);

// the camera, only for me
sent.length = 0;
await press('[data-subj="camera.garage"]');
ok(!btn(".pzm"), "another subject: the message of the one before is gone");
await press('[data-who="me"]');
ok(btn('[data-who="me"]').classList.contains("on"), "only me is chosen");
await press('[data-min="1440"]');
const d = sent[0] && sent[0][1];
ok(d && d.name === "camera.garage" && d.minutes === 1440 && d.person === "person.anna", `only me: my person (${JSON.stringify(d)})`);

// a refused call is said, the buttons work again
sent.length = 0;
refuse = "not <allowed>";
await press('[data-min="30"]');
ok(txt(btn(".pzm")).endsWith("not <allowed>") && !bar().querySelector("allowed"), `the error is shown as text (${txt(btn(".pzm"))})`);
ok(btn('[data-min="30"]') && !btn('[data-min="30"]').disabled, "the buttons are enabled again");
refuse = null;

// two pauses on the camera, mine and everyone's: each resume names its own
snoozes = [
  { target_type: "TAG", target: "camera.garage", recipient_type: "USER", recipient: "person.anna" },
  { target_type: "TAG", target: "camera.garage", recipient_type: "EVERYONE" },
];
await press('[data-who="all"]'); // a redraw
window.dispatchEvent(new CustomEvent("supernotify-refresh"));
card._snzAt = 0; card._loadSnz(true);
await wait(150);
ok(bar().querySelectorAll("[data-resume]").length === 2 && !btn("[data-min]"), "paused: two resume buttons instead of the lengths");
ok(/Anna/.test(txt(bar())), "the pause of one person says whose it is");

sent.length = 0;
await press('[data-resume="0"]');
ok(sent[0] && sent[0][0] === "unsnooze" && JSON.stringify(sent[0][1]) === JSON.stringify({ scope: "tag", name: "camera.garage", person: "person.anna" }),
  `resume of my pause: unsnooze with my person, no reason (${JSON.stringify(sent[0])})`);
sent.length = 0;
await press('[data-resume="1"]');
ok(sent[0] && JSON.stringify(sent[0][1]) === JSON.stringify({ scope: "tag", name: "camera.garage" }),
  `resume of everyone's pause: no person (${JSON.stringify(sent[0])})`);

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0);
