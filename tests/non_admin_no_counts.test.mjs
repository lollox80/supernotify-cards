// CHANGELOG
// 2026-11-25 - overview 0.42.2: a user who is not an administrator, with no notification in the counter's statistics
//   for 30 days (a new install, or the recorder excludes the counter), was told "no channel failed" - something only
//   the archive knows. The overview now decides by who is looking (snAccess), not by the rows it got back.
import { boot, load, ok, wait, txt, fail } from "./_harness.mjs";

const dom = boot({ url: "http://ha.local/", scroll: true });
dom.window.CSS = { escape: (x) => String(x) }; global.CSS = dom.window.CSS;
dom.window.fetch = async () => ({ ok: false });
const G = load("snStatsDaily");

const S = (state, attributes = {}) => ({ state, attributes, last_updated: "t0", last_changed: "t0" });
const calls = [];
const user = {
  language: "it", themes: { darkMode: false }, user: { id: "u1", is_admin: false },
  entities: {},
  states: {
    "sensor.supernotify_notifications": S("0"),
    "switch.supernotify_delivery_mobile_push": S("on", { name: "mobile_push" }),
  },
  services: { supernotify: { snooze: {}, silence: {}, unsnooze: {}, enquire_snoozes: {}, enquire_archive: { fields: {} } } },
  connection: { subscribeEvents: () => Promise.resolve(() => {}) },
  callService: async () => {},
  callApi: async () => ({}),
  callWS: async (m) => {
    calls.push(m.type === "call_service" ? m.service : m.type);
    // no row at all: nothing counted in 30 days
    if (m.type === "recorder/statistics_during_period") return {};
    if (m.service === "enquire_snoozes") return { response: { snoozes: [] } };
    return { response: {} };
  },
};

G.snStatsDaily.cmemo = null;
const ov = document.createElement("supernotify-overview-card");
ov.setConfig({});
document.body.appendChild(ov);
ov.hass = user;
await wait(80);
ov.hass = { ...user };
await wait(40);
const stats = txt(ov.shadowRoot.getElementById("stats"));
ok(calls.includes("recorder/statistics_during_period") && !calls.includes("enquire_archive"), "panoramica: letti i contatori, non l'archivio");
ok(!/nessun canale fallito/.test(stats), `panoramica (utente, nessuna notifica): non dice «nessun canale fallito» (${stats.slice(0, 160)})`);
ok(/amministratori/.test(stats), "panoramica (utente, nessuna notifica): canali falliti solo per amministratori");

console.log(fail ? `\n${fail} FAIL` : "\nall ok");
process.exit(fail ? 1 : 0);
