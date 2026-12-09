// The delivery editor of the deliveries card (0.35.0): SuperNotify 2.20's supernotify/delivery/get, validate and
// save, for administrators only. A pencil on each delivery written in an editable YAML file, New delivery, a Form
// tab and a YAML tab that keep every key, the whole map sent back with only the edited delivery changed.
import { boot, load, ok, wait, txt, fail } from "./_harness.mjs";

const dom = boot({ url: "http://ha.local/", scroll: true });
dom.window.CSS = { escape: (x) => String(x) }; global.CSS = dom.window.CSS;
dom.window.fetch = async () => ({ ok: false });
const G = load("snYamlDump, snYamlParse, snDeFields, snDeList, snVau");

const S = (state, attributes = {}) => ({ state, attributes, last_updated: "t0", last_changed: "t0" });
const FIELDS = [
  { name: "action", type: "object", required: false }, { type: "boolean", name: "debug", required: false },
  { name: "data", type: "object", required: false }, { name: "target", type: "object", required: false },
  { type: "select", options: [["no_delivery", "no_delivery"], ["fixed", "fixed"]], name: "target_usage", required: false },
  { name: "inclusion", type: "object", required: false }, { name: "priority", type: "object", required: false },
  { type: "select", options: [["ANY", "ANY"], ["FIRST", "FIRST"], ["LAST", "LAST"]], name: "selection_rank", required: false },
  { type: "string", name: "alias", required: false }, { type: "string", allow_none: true, name: "message", required: false },
  { type: "string", allow_none: true, name: "title", required: false },
  { type: "select", options: [["all_in", "all_in"], ["any_in", "any_in"]], name: "occupancy", required: false },
  { type: "select", options: [["generic", "generic"], ["email", "email"], ["mobile_push", "mobile_push"]], name: "transport", required: true },
  { type: "boolean", name: "enabled", required: false }, { name: "fallback", type: "object", required: false },
];
const DELIVERIES = {
  mobile_push: { transport: "mobile_push", target: ["person.anna"], priority: ["high", "critical"], data: { push: { sound: "x" } } },
  mail: { transport: "email", action: "notify.smtp", data: { token: { "!secret": "smtp_token" } }, message: "{{ x }}\nline 2\n" },
  plain: { transport: "generic", action: "notify.dummy", target: { entity_id: ["media_player.a"] } },
};
let getResult, validateResult, saveResult, saveError, unknown = false;
const reset = () => {
  getResult = { editable: true, reason: null, file: "supernotify.yaml", revision: "rev1", deliveries: JSON.parse(JSON.stringify(DELIVERIES)),
    with_comments: ["mail"], transports: ["email", "generic", "mobile_push"], fields: FIELDS, ui_deliveries: { default_persistent: "default_standard" } };
  validateResult = { valid: true, errors: {} };
  saveResult = { revision: "rev2", changed: ["mobile_push"], backup: "supernotify/backups/supernotify.20261203-101010.yaml" };
  saveError = null; unknown = false;
};
reset();
const calls = [];
function makeHass(admin) {
  const states = {};
  for (const n of ["mobile_push", "mail", "plain", "default_persistent"]) {
    states[`switch.supernotify_delivery_${n}`] = S("on", { name: n, transport: n === "mail" ? "email" : n === "plain" ? "generic" : n, inclusion: ["default"] });
  }
  return {
    language: "en", themes: { darkMode: false }, user: { id: admin ? "a1" : "u1", is_admin: admin }, states, entities: {},
    services: { supernotify: {} }, connection: { subscribeEvents: () => Promise.resolve(() => {}) },
    callService: async () => {}, callApi: async () => ({}),
    callWS: async (m) => {
      calls.push(JSON.parse(JSON.stringify(m)));
      if (m.type.startsWith("supernotify/") && unknown) throw { code: "unknown_command", message: "Unknown command." };
      if (m.type === "supernotify/delivery/get") return JSON.parse(JSON.stringify(getResult));
      if (m.type === "supernotify/delivery/validate") return validateResult;
      if (m.type === "supernotify/delivery/save") { if (saveError) throw saveError; return saveResult; }
      return { response: {} };
    },
  };
}
const admin = makeHass(true), user = makeHass(false);
const mount = async (hass, cfg = { hide_defaults: false }) => {
  const el = document.createElement("supernotify-deliveries-card");
  el.setConfig(cfg);
  document.body.appendChild(el);
  el.hass = hass;
  await wait(20);
  return el;
};
const ws = (type) => calls.filter((c) => c.type === type);
const $ = (el, sel) => el.shadowRoot.querySelector(sel);
const $$ = (el, sel) => [...el.shadowRoot.querySelectorAll(sel)];
const pencil = (el, n) => $(el, `.ded[data-n="${n}"]`);
const setVal = (input, v) => { input.value = v; input.dispatchEvent(new dom.window.Event("input", { bubbles: true })); };

// ── YAML: round trip, tags, refusals ──
const all = { transport: "generic", enabled: false, alias: "Phone: Anna", target: ["a", "b"], data: { token: { "!secret": "t" }, n: 3, s: "12:30", y: "yes", e: {}, nul: null },
  message: "{{ 'x' }}\nline\n", list: [{ a: 1, b: [1, 2] }, "- x"], "on": true };
ok(JSON.stringify(G.snYamlParse(G.snYamlDump(all))) === JSON.stringify(all), "YAML: dump → parse restituisce lo stesso oggetto");
ok(/token: !secret t\n/.test(G.snYamlDump(all)) && /message: \|\n {2}\{\{ 'x' \}\}\n {2}line\n/.test(G.snYamlDump(all)), "YAML: !secret come tag, testo su più righe come blocco |");
const parsed = G.snYamlParse("# c\ntransport: generic  # x\ntarget:\n- a\n- 'b # c'\ndata:\n  k: !env_var HOME\n  f: [1, two]\n  m: {a: yes}\nmessage: >-\n  one\n  two\n");
ok(JSON.stringify(parsed) === JSON.stringify({ transport: "generic", target: ["a", "b # c"], data: { k: { "!env_var": "HOME" }, f: [1, "two"], m: { a: true } }, message: "one two" }),
  "YAML: commenti, liste allo stesso rientro, flow, tag, blocco >-");
const bad = ["a: &x 1", "a: !custom x", "a: 1\na: 2", "a: b\n  c", "a: [1"];
ok(bad.every((t) => { try { G.snYamlParse(t); return false; } catch (e) { return /line \d/.test(e.message); } }), "YAML: ancore, tag sconosciuti, doppioni e testo su più righe rifiutati con la riga");

// ── form helpers ──
const ff = G.snDeFields(FIELDS);
ok(ff.map((f) => f.key).join(",") === "transport,enabled,alias,action,target,inclusion,priority,fallback,selection_rank,target_usage,occupancy,title,message",
  "modulo: i campi più usati che lo schema conosce");
ok(ff.find((f) => f.key === "transport").kind === "select" && ff.find((f) => f.key === "target").kind === "list" && ff.find((f) => f.key === "enabled").kind === "bool",
  "modulo: select dallo schema, liste, interruttore");
ok(G.snDeFields(FIELDS.filter((f) => f.name !== "occupancy")).every((f) => f.key !== "occupancy"), "modulo: una chiave che lo schema non ha non compare");
ok(JSON.stringify(G.snDeList("priority", "high, 3", ["x"])) === '["high",3]' && G.snDeList("target", "a", "x") === "a" && G.snDeList("target", " ", ["a"]) === undefined,
  "modulo: liste da testo separato da virgole");

// ── non-admin: nothing, and no call ──
calls.length = 0;
const cu = await mount(user);
ok(!$(cu, ".ded") && !$(cu, ".dnew") && !$(cu, ".dfoot") && !ws("supernotify/delivery/get").length, "utente: niente matita, niente pulsante, nessuna chiamata");

// ── older SuperNotify: no pencil, one line for the admin ──
unknown = true;
const co = await mount(admin);
ok(!$(co, ".ded") && !$(co, ".dnew") && /SuperNotify 2\.20/.test(txt($(co, ".dfoot"))), "SuperNotify senza i comandi: nessuna matita, una riga per l'amministratore");
unknown = false;

// ── not editable: the reason, no pencil ──
getResult.editable = false; getResult.reason = "deliveries are spread across several files"; getResult.deliveries = {};
const cn = await mount(admin);
ok(!$(cn, ".ded") && !$(cn, ".dnew") && /several files/.test(txt($(cn, ".dfoot"))), "file non modificabile: il motivo, niente matita");
reset();

// ── admin + editable ──
calls.length = 0;
const c = await mount(admin);
ok(ws("supernotify/delivery/get").length === 1, "amministratore: get una volta");
ok(pencil(c, "mobile_push") && pencil(c, "mail") && pencil(c, "plain"), "matita sulle delivery scritte nel file");
ok(!pencil(c, "default_persistent") && $$(c, ".row").some((r) => /default_persistent|persistent/.test(txt(r)) && /not in the YAML/.test(txt(r))),
  "delivery creata da SuperNotify: segnata, senza matita");
ok($(c, ".dnew") && /supernotify\.yaml/.test(txt($(c, ".dfoot"))), "New delivery e il nome del file");

// ── open: get again, the form ──
calls.length = 0;
pencil(c, "mobile_push").click();
await wait(20);
ok(ws("supernotify/delivery/get").length === 1, "aprendo: get di nuovo (revisione aggiornata)");
const dlg = () => $(c, "#ded .sheet");
ok(dlg() && /Edit mobile_push/.test(txt($(c, "#edT"))) && /supernotify\.yaml/.test(txt($(c, "#ded .ef"))), "finestra: titolo e file");
ok(!$(c, "#ded .ewarn"), "nessun avviso commenti (mobile_push non ne ha)");
const f = (k) => $(c, `#ded [data-k="${k}"]:not(label)`);
ok(f("transport").value === "mobile_push" && f("target").value === "person.anna" && f("priority").value === "high, critical" && f("enabled").checked,
  "modulo: i valori della delivery");
ok(!f("__name"), "modulo: niente nome per una delivery esistente");

// form → YAML → form keeps unknown keys
setVal(f("alias"), "Phone");
setVal(f("target"), "person.anna, person.bruno");
$(c, '#ded [data-tab="yaml"]').click();
await wait(5);
const ta = $(c, "#edYaml");
ok(ta && /alias: Phone/.test(ta.value) && /push:\n {4}sound: x/.test(ta.value) && /- person\.bruno/.test(ta.value), "YAML: le modifiche del modulo e le chiavi che il modulo non mostra");
ta.value = ta.value.replace("sound: x", "sound: y") + "debug: true\n";
ta.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
$(c, '#ded [data-tab="form"]').click();
await wait(5);
ok(f("alias").value === "Phone" && c._ed.obj.data.push.sound === "y" && c._ed.obj.debug === true, "YAML → modulo: le chiavi in più restano");

// validate: errors shown next to the field and in the list
validateResult = { valid: false, errors: { mobile_push: [{ path: "occupancy", message: "value must be one of [all_in, any_in]" }], plain: [{ path: "", message: "broken" }] } };
calls.length = 0;
$(c, '#ded [data-a="validate"]').click();
await wait(20);
const v = ws("supernotify/delivery/validate")[0];
ok(v && Object.keys(v.deliveries).join(",") === "mobile_push,mail,plain", "validate: tutta la mappa delle delivery");
ok(/must be one of/.test(txt($(c, '#ded .fr[data-k="occupancy"] .fe'))) && /plain: broken/.test(txt($(c, "#ded .eerr"))) && /Not valid/.test(txt($(c, "#ded .emsg"))),
  "validate: errori accanto al campo e nell'elenco");
ok(!ws("supernotify/delivery/save").length, "non valida: nessun salvataggio");

// save: validate first, then {deliveries, revision} with only this delivery changed
validateResult = { valid: true, errors: {} };
calls.length = 0;
$(c, '#ded [data-a="save"]').click();
await wait(30);
const sv = ws("supernotify/delivery/save")[0];
ok(ws("supernotify/delivery/validate").length === 1 && sv && sv.revision === "rev1", "salva: prima validate, poi save con la revisione di get");
ok(Object.keys(sv.deliveries).join(",") === "mobile_push,mail,plain", "salva: nessuna delivery tolta dalla mappa");
ok(JSON.stringify(sv.deliveries.mail) === JSON.stringify(DELIVERIES.mail) && JSON.stringify(sv.deliveries.plain) === JSON.stringify(DELIVERIES.plain),
  "salva: le altre delivery come le ha date get (tag compresi)");
ok(JSON.stringify(sv.deliveries.mobile_push) === JSON.stringify({ transport: "mobile_push", target: ["person.anna", "person.bruno"], priority: ["high", "critical"],
  data: { push: { sound: "y" } }, alias: "Phone", debug: true }), "salva: la delivery modificata, chiavi sconosciute comprese");
ok(/Saved/.test(txt($(c, "#ded .emsg"))) && /supernotify\/backups\/supernotify\.20261203-101010\.yaml/.test(txt($(c, "#ded .emsg"))), "salvata: messaggio con il backup");
ok(ws("supernotify/delivery/get").length === 1, "salvata: get di nuovo (nuova revisione)");

// tags survive the round trip through both tabs
$(c, '#ded [data-a="cancel"]').click();
pencil(c, "mail").click();
await wait(20);
ok(/comments inside this delivery/.test(txt($(c, "#ded .ewarn"))), "mail: avviso che i commenti andranno persi");
$(c, '#ded [data-tab="yaml"]').click();
await wait(5);
ok(/token: !secret smtp_token/.test($(c, "#edYaml").value), "YAML: !secret mostrato come tag");
const t2 = $(c, "#edYaml");
t2.value = t2.value + "title: hello\n";
t2.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
calls.length = 0;
$(c, '#ded [data-a="save"]').click();
await wait(30);
const sv2 = ws("supernotify/delivery/save")[0];
ok(sv2 && JSON.stringify(sv2.deliveries.mail.data.token) === '{"!secret":"smtp_token"}' && sv2.deliveries.mail.title === "hello"
  && sv2.deliveries.mail.message === "{{ x }}\nline 2\n", "salva dal tab YAML: tag e testo su più righe intatti");

// a target the form can't show: in the YAML tab, untouched
$(c, '#ded [data-a="cancel"]').click();
pencil(c, "plain").click();
await wait(20);
ok(f("target") === null && /in the YAML tab/.test($(c, '#ded .fr[data-k="target"] input').value), "target come mappa: modificabile solo nel tab YAML");

// stale revision
saveError = { code: "changed_on_disk", message: "supernotify.yaml changed on disk, reload it before saving" };
setVal(f("alias"), "Plain");
calls.length = 0;
$(c, '#ded [data-a="save"]').click();
await wait(30);
ok(/changed since the editor read it/.test(txt($(c, "#ded .emsg"))) && $(c, '#ded [data-a="reload"]'), "file cambiato: messaggio e Ricarica");
$(c, '#ded [data-a="reload"]').click();
await wait(20);
ok(!$(c, "#ded .sheet") && ws("supernotify/delivery/get").length === 1, "Ricarica: chiude e rilegge");
saveError = { code: "reload_failed", message: "the new deliveries did not load, the previous file has been put back" };
pencil(c, "plain").click();
await wait(20);
setVal(f("alias"), "Plain");
$(c, '#ded [data-a="save"]').click();
await wait(30);
ok(/previous file has been put back/.test(txt($(c, "#ded .emsg"))), "ricarica fallita: il file precedente è tornato");
saveError = null;
$(c, '#ded [data-a="cancel"]').click();

// bad YAML: stays in the YAML tab, nothing sent
pencil(c, "plain").click();
await wait(20);
$(c, '#ded [data-tab="yaml"]').click();
await wait(5);
$(c, "#edYaml").value = "transport: generic\nalias: &a x\n";
$(c, "#edYaml").dispatchEvent(new dom.window.Event("input", { bubbles: true }));
calls.length = 0;
$(c, '#ded [data-tab="form"]').click();
await wait(5);
ok($(c, "#edYaml") && /line 2/.test(txt($(c, "#ded .emsg"))), "YAML illeggibile: resta nel tab, con la riga");
$(c, '#ded [data-a="validate"]').click();
await wait(10);
ok(!ws("supernotify/delivery/validate").length, "YAML illeggibile: nessuna chiamata");
$(c, '#ded [data-a="cancel"]').click();

// new delivery: the name
$(c, ".dnew").click();
await wait(20);
ok(/New delivery/.test(txt($(c, "#edT"))) && f("__name") && f("transport").value === "email", "nuova: nome e primo transport");
calls.length = 0;
setVal(f("__name"), "Bad Name");
ok(/lowercase/.test(txt($(c, '#ded .fr[data-k="__name"] .fe'))), "nuova: nome non valido segnalato subito");
$(c, '#ded [data-a="save"]').click();
await wait(10);
ok(!ws("supernotify/delivery/validate").length && !ws("supernotify/delivery/save").length, "nuova: nome non valido, nessuna chiamata");
setVal(f("__name"), "mail");
ok(/already a delivery/.test(txt($(c, '#ded .fr[data-k="__name"] .fe'))), "nuova: nome già usato");
setVal(f("__name"), "default_persistent");
ok(/already a delivery/.test(txt($(c, '#ded .fr[data-k="__name"] .fe'))), "nuova: nome di una delivery creata da SuperNotify");
setVal(f("__name"), "door_chime");
setVal(f("action"), "notify.chime");
saveResult = { revision: "rev3", changed: ["door_chime"], backup: null };
$(c, '#ded [data-a="save"]').click();
await wait(30);
const sv3 = ws("supernotify/delivery/save")[0];
ok(sv3 && Object.keys(sv3.deliveries).join(",") === "mobile_push,mail,plain,door_chime"
  && JSON.stringify(sv3.deliveries.door_chime) === '{"transport":"email","action":"notify.chime"}', "nuova: aggiunta in fondo alla mappa");
ok(/^Saved, SuperNotify reloaded$/.test(txt($(c, "#ded .emsg"))), "nuova: salvata (senza backup)");
$(c, '#ded [data-a="cancel"]').click();

// refused or failed calls (2026-12-09): said in words, the dialog stays with the buttons usable
pencil(c, "plain").click();
await wait(20);
setVal(f("alias"), "Plain");
const msg = () => txt($(c, "#ded .emsg"));
const saveAs = async (err) => { saveError = err; calls.length = 0; $(c, '#ded [data-a="save"]').click(); await wait(30); };
await saveAs({ code: "unauthorized", message: "Unauthorized" });
ok(/not allowed.*administrator/.test(msg()),`senza permesso: detto a parole (${msg()})`);
await saveAs({ code: "not_editable", message: "the file is read only" });
ok(/the file is read only/.test(msg()), `file non più modificabile: il motivo (${msg()})`);
await saveAs({ code: "unknown_error", message: "disk full" });
ok(/disk full/.test(msg()) && !$(c, '#ded [data-a="reload"]'), `altro errore: il suo testo, senza Ricarica (${msg()})`);
ok(dlg() && !$(c, '#ded [data-a="save"]').disabled && f("alias").value === "Plain", "la finestra resta, con quanto scritto e Salva usabile");
saveError = null;
const realWS = admin.callWS;
admin.callWS = async (m) => { if (m.type === "supernotify/delivery/validate") { calls.push(m); throw { message: "validation crashed" }; } return realWS(m); };
await saveAs(null);
ok(/validation crashed/.test(msg()) && !ws("supernotify/delivery/save").length && !$(c, '#ded [data-a="save"]').disabled,
  `validate che fallisce: nessun salvataggio (${msg()})`);
admin.callWS = realWS;
$(c, '#ded [data-a="cancel"]').click();

// view as user: the pencil goes, no editor call
G.snVau.set(true);
await wait(20);
calls.length = 0;
ok(!$(c, ".ded") && !$(c, ".dnew"), "guardando come utente: niente editor");
G.snVau.set(false);
await wait(20);
ok(!!$(c, ".ded"), "di nuovo amministratore: la matita torna");

console.log(fail ? `\n${fail} FAIL` : "\nall pass");
process.exit(fail ? 1 : 0);
