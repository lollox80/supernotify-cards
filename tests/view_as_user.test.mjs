// View as user: an administrator sees the cards as a user who is not one would, in this browser only. The
// toggle is in the tools card (real administrators only); every card draws the user's variant and shows a chip
// with the way back; no administrator action is called meanwhile; a real user is never given anything.
import { boot, load, ok, wait, txt, fail } from "./_harness.mjs";

const dom = boot({ url: "http://ha.local/", scroll: true });
dom.window.CSS = { escape: (x) => String(x) }; global.CSS = dom.window.CSS;
dom.window.fetch = async () => ({ ok: false });
global.MutationObserver = dom.window.MutationObserver; // the redraw below is caught by the cards' observer
const G = load("snAccess, snWS, snVau, snIsAdmin, snRealAdmin, SN_VAU_KEY");

const S = (state, attributes = {}) => ({ state, attributes, last_updated: "t0", last_changed: "t0" });
const calls = [];
function makeHass(admin) {
  return {
    language: "en", themes: { darkMode: false }, user: { id: admin ? "a1" : "u1", is_admin: admin },
    entities: { "button.supernotify_reset_overrides": { platform: "supernotify", translation_key: "reset_overrides" } },
    states: {
      "sensor.supernotify_notifications": S("12"),
      "button.supernotify_reset_overrides": S("unknown"),
      "switch.supernotify_delivery_mobile_push": S("on", { name: "mobile_push", transport: "mobile_push" }),
    },
    services: { supernotify: { snooze: {}, unsnooze: {}, enquire_snoozes: {}, clear_snoozes: {}, enquire_archive: { fields: {} },
      enquire_last_notification: {}, enquire_configuration: {}, reset_overrides: {}, purge_archive: {}, purge_media: {} } },
    connection: { subscribeEvents: () => Promise.resolve(() => {}) },
    callService: async (d, s, data) => { calls.push(["svc", d, s, data]); },
    callApi: async () => ({}),
    callWS: async (m) => {
      calls.push(["ws", m.type === "call_service" ? m.service : m.type, m]);
      if (m.service === "enquire_archive") return { response: { notifications: [], days: [] } };
      if (m.type === "supernotify/delivery/get") return { editable: true, deliveries: {}, transports: [], fields: [], ui_deliveries: {}, with_comments: [] };
      return { response: {} };
    },
  };
}
const admin = makeHass(true);
const user = makeHass(false);
const adminWS = () => calls.filter((c) => c[0] === "ws" && (c[1] === "enquire_archive" || c[1] === "enquire_last_notification"
  || c[1] === "clear_snoozes" || c[1] === "purge_archive" || String(c[1]).startsWith("supernotify/")));

const mount = (tag, hass, cfg = {}) => {
  const el = document.createElement(tag);
  el.setConfig(cfg);
  document.body.appendChild(el);
  el.hass = hass;
  return el;
};

// ── off by default ──
ok(!G.snVau.on() && G.snIsAdmin(admin) && G.snAccess(admin).admin, "spento: l'amministratore è amministratore");

// ── the toggle: real administrators only ──
const toolsU = mount("supernotify-tools-card", user);
await wait(10);
ok(!toolsU.shadowRoot.getElementById("vau"), "utente vero: nessun interruttore");
const tools = mount("supernotify-tools-card", admin);
await wait(10);
const vau = tools.shadowRoot.getElementById("vau");
ok(!!vau && /View as user/.test(txt(vau)) && !!tools.shadowRoot.getElementById("purgeArch"), "amministratore: interruttore e pulizie");
ok(!tools.shadowRoot.querySelector(".sn-vau"), "spento: nessun chip");

const arch = mount("supernotify-archive-card", admin);
await wait(30);
ok(!arch.shadowRoot.querySelector(".adm"), "archivio (amministratore): nessuna riga «solo per amministratori»");

// ── switch it on ──
calls.length = 0;
tools.shadowRoot.getElementById("vau").click();
await wait(30);
ok(G.snVau.on() && window.localStorage.getItem(G.SN_VAU_KEY) === "1", "acceso e salvato in questo browser");
ok(!G.snIsAdmin(admin) && G.snRealAdmin(admin) && !G.snAccess(admin).admin && !G.snAccess(admin).archive, "snAccess risponde da utente");
let sr = tools.shadowRoot;
ok(!sr.getElementById("purgeArch") && !sr.getElementById("kind") && /administrators only/.test(txt(sr.querySelector(".adm"))),
  "strumenti: la variante da utente");
ok(sr.getElementById("vau") && /Back to administrator/.test(txt(sr.getElementById("vau"))), "strumenti: l'interruttore resta, per tornare indietro");
const chip = sr.querySelector(".sn-vau");
ok(chip && /Viewing the cards as a user/.test(txt(chip)) && chip.querySelector("button"), "strumenti: chip con il pulsante per tornare");
ok(/administrators/.test(txt(arch.shadowRoot.querySelector(".adm"))) && arch.shadowRoot.querySelector(".sn-vau"),
  "archivio: ridisegnato da utente, con il chip");
const qs = [...sr.querySelectorAll(".q")].map((b) => b.dataset.q);
ok(!qs.includes("enquire_configuration") && !qs.includes("enquire_last_notification"), "strumenti: solo le richieste per tutti");

// ── no administrator action while viewing as a user ──
let refused = null;
try { await G.snWS(admin, { type: "call_service", domain: "supernotify", service: "enquire_archive", service_data: {} }); } catch (e) { refused = e; }
ok(refused && refused.code === "unauthorized", "snWS: azione da amministratore rifiutata");
refused = null;
try { await G.snWS(admin, { type: "supernotify/delivery/get" }); } catch (e) { refused = e; }
ok(refused && refused.code === "unauthorized", "snWS: comandi websocket di SuperNotify rifiutati");
sr.getElementById("clear").click();
await wait(30);
ok(calls.some((c) => c[1] === "enquire_snoozes") && !calls.some((c) => c[1] === "clear_snoozes"), "riprendi tutte: come un utente (unsnooze), non clear_snoozes");
const dels = mount("supernotify-deliveries-card", admin);
await wait(30);
ok(!dels.shadowRoot.querySelector(".ded") && !dels.shadowRoot.querySelector(".dnew"), "deliveries: niente editor");
ok(adminWS().length === 0, `nessuna azione da amministratore chiamata (${adminWS().map((c) => c[1]).join(",")})`);

// ── the chip survives a card drawing itself again ──
tools._rendered = false;
tools._render();
await wait(10);
ok(tools.shadowRoot.querySelector(".sn-vau"), "il chip torna dopo un ridisegno completo");

// ── a reload of the page: still on ──
G.snVau.v = null;
ok(G.snVau.on(), "dopo un ricaricamento resta acceso");

// ── a real user with the same browser: nothing given, no chip ──
const aU = G.snAccess(user);
ok(!aU.admin && !aU.archive && !aU.purge, "utente vero: come sempre");
const toolsU2 = mount("supernotify-tools-card", user);
await wait(10);
ok(!toolsU2.shadowRoot.querySelector(".sn-vau") && !toolsU2.shadowRoot.getElementById("vau"), "utente vero: né chip né interruttore");
G.snVau.set(false);
await wait(10);
ok(!G.snAccess(user).admin && !G.snAccess(user).archive, "utente vero, spento: nulla concesso");
G.snVau.set(true);
await wait(10);

// ── back from the chip ──
tools.shadowRoot.querySelector(".sn-vau button").click();
await wait(30);
ok(!G.snVau.on() && window.localStorage.getItem(G.SN_VAU_KEY) === null, "dal chip: spento e tolto dal browser");
ok(!!tools.shadowRoot.getElementById("purgeArch") && !tools.shadowRoot.querySelector(".sn-vau"), "strumenti: di nuovo da amministratore, senza chip");
ok(!arch.shadowRoot.querySelector(".adm") && !arch.shadowRoot.querySelector(".sn-vau"), "archivio: di nuovo da amministratore");

// ── storage not available (private mode): no error, off ──
G.snVau.v = null;
const ls = Object.getOwnPropertyDescriptor(dom.window, "localStorage");
Object.defineProperty(dom.window, "localStorage", { configurable: true, get() { throw new Error("denied"); } });
let threw = false;
try { ok(!G.snVau.on(), "senza localStorage: spento"); G.snVau.set(true); ok(G.snVau.on(), "senza localStorage: acceso per questa pagina"); G.snVau.set(false); }
catch (e) { threw = true; }
ok(!threw, "senza localStorage: nessun errore");
Object.defineProperty(dom.window, "localStorage", ls);

console.log(fail ? `\n${fail} FAIL` : "\nall pass");
process.exit(fail ? 1 : 0);
