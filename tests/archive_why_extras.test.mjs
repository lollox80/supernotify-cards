// Archive card, the detail of one notification (2026-12-09): what only some records carry - per-call overrides,
// targets no channel took, names that do not exist, timings, the full trace of debug: true - all as text; and a
// notification that is no longer in the archive, or cannot be read, says so.
import { boot, load, ok, fail, wait, txt } from "./_harness.mjs";

const dom = boot({ scroll: true });
dom.window.fetch = async () => ({ ok: false });
load();

const X = '<b class="inj">x</b>';
const doc = {
  id: "a1111111-full", created: new Date(Date.now() - 60000).toISOString(), message: "Hello", priority: "medium", outcome: "partial_delivery",
  delivered: 1, failed: 1,
  unassigned_targets: [`media_player.attic${X}`], unknown_names: { delivery: [`telegrm${X}`], scenario: [] },
  stats: { total_duration_ms: 1234, slowest_delivery: "mobile_push", delivery_success_rate: 0.5 },
  delivery_overrides: { mobile_push: { target: { person: [`person.zoe${X}`] }, data: { ttl: 1 } }, chime: { enabled: false } },
  deliveries: { mobile_push: { success: [{ calls: [{}] }] }, email: { error: [{ failedcalls: [{ exception: `boom ${X}` }] }] } },
  debug_trace: {
    delivery_selection: { [`implicit${X}`]: [`mobile_push${X}`], none: [] },
    resolved: { mobile_push: { start: { person: [`person.zoe${X}`] }, filter: "NO_CHANGE", final: `done ${X}`, empty: {} } },
  },
};
let missing = null;
const hass = {
  language: "en", themes: { darkMode: false }, entities: {}, user: { id: "u1", is_admin: true },
  services: { supernotify: { enquire_archive: {} } },
  states: {
    "sensor.supernotify_notifications": { state: "1", attributes: {}, last_updated: "t0" },
    "switch.supernotify_delivery_mobile_push": { state: "on", attributes: { name: "mobile_push" } },
    "switch.supernotify_delivery_chime": { state: "on", attributes: { name: "chime" } },
  },
  callService: async () => {}, callApi: async () => ({}),
  callWS: async (m) => {
    if (m.service !== "enquire_archive") return { response: {} };
    const id = (m.service_data || {}).id;
    if (id) { if (missing) throw missing; return { response: {} }; }
    return { response: { notifications: [doc], count: 1 } };
  },
};

const card = document.createElement("supernotify-archive-card");
card.setConfig({});
document.body.appendChild(card);
card.hass = hass;
await wait(120); card.hass = { ...hass }; await wait(150);
await card._select("a1111111", true);
await wait(120);

const det = () => card.shadowRoot.getElementById("det");
const t = txt(det());
ok(t.includes(`media_player.attic${X}`), "targets nobody took are listed");
ok(t.includes(`delivery: telegrm${X}`) && !t.includes("scenario: "), "unknown names, empty kinds left out");
ok(/1234 ms/.test(t) && /50%/.test(t), "timings and success rate");
ok(t.includes(`zoe${X}`), "the targets the call named for a channel");
ok(t.includes(`boom ${X}`), "the error of the failed channel");
const trace = det().querySelector(".trace");
ok(trace && txt(trace).includes(`implicit${X}`) && txt(trace).includes(`mobile_push${X}`) && txt(trace).includes(`done ${X}`), "the full trace");
ok(trace && /none\s*—/.test(txt(trace)), "an empty stage shows a dash");
ok(trace && !/filter/.test(txt(trace)) && txt(trace).includes("∅"), "unchanged stages are left out, an empty target set says so");
ok(!card.shadowRoot.querySelector(".inj"), "nothing from the record becomes markup");

// gone from the archive: said, and kept (final)
missing = { code: "service_validation_error", message: "archive_entry_not_found" };
await card._select("f9999999", true);
await wait(80);
const gone = txt(det().querySelector(".empty.err"));
ok(gone.length > 0 && !/archive_entry_not_found/.test(gone), `a purged notification says it is gone, in words (${gone})`);
// not readable now: the error itself, and the next look tries again
missing = { code: "unknown_error", message: `disk ${X}` };
await card._select("e8888888", true);
await wait(80);
ok(txt(det().querySelector(".empty.err")) === `disk ${X}` && !det().querySelector(".inj"), "a read that fails shows its error as text");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0);
