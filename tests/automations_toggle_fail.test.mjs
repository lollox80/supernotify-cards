// 2026-12-08: automations card - a turn_on/turn_off that fails (connection lost, permission) left the
// switch moved with an unhandled rejection. As the other cards since 1.0.0 (snToggleSafe): the switch
// goes back and says why in its tooltip.
import { boot, load, ok, wait, dom } from "./_harness.mjs";
import * as H from "./_harness.mjs";

boot();
load();
const rejections = [];
process.on("unhandledRejection", (e) => rejections.push(e));

const S = (state, attributes = {}) => ({ state, attributes });
const man = S("1", { generated: new Date().toISOString(),
  automations: [{ e: "automation.a", n: "Porta aperta", c: "Casa", s: "door_.yaml" }] });
const calls = [];
const hass = { language: "en", user: { is_admin: true },
  states: { "automation.a": S("off"), "sensor.supernotify_automations": man },
  callService: (d, s, data) => { calls.push([d, s, data]); return Promise.reject({ code: "unauthorized", message: "Unauthorized" }); },
  callWS: async () => ({}) };

const au = document.createElement("supernotify-automations-card");
au.setConfig({});
document.body.appendChild(au);
au.hass = hass;
await wait(30);
const inp = au.shadowRoot.querySelector(".row input");
inp.checked = true;
inp.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
await wait(30);
ok(calls.length === 1 && calls[0][0] === "automation" && calls[0][1] === "turn_on"
  && calls[0][2].entity_id === "automation.a", "automation.turn_on called");
ok(inp.checked === false, "the switch goes back when the call fails");
ok(/Unauthorized/.test(inp.closest(".sw").title || ""), `the tooltip says why (${inp.closest(".sw").title})`);
ok(rejections.length === 0, `no unhandled rejection (${rejections.length})`);

process.exit(H.fail ? 1 : 0);
