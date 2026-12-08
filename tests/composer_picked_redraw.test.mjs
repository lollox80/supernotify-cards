// 2026-12-08: composer card - channels picked before a redraw (dark/light switch, theme picked).
// The card drew the chips again unselected but kept them in _picked: Send went to channels the
// card showed as not picked, also to one switched off in the meantime (no chip at all).
import { JSDOM } from "jsdom";
import fs from "fs";

const dom = new JSDOM("<!doctype html><html><body></body></html>", { pretendToBeVisual: true });
global.window = dom.window; global.document = dom.window.document; global.CustomEvent = dom.window.CustomEvent;
global.HTMLElement = dom.window.HTMLElement; global.customElements = dom.window.customElements;
dom.window.customCards = [];
dom.window.confirm = () => true;
new dom.window.Function(fs.readFileSync("dist/supernotify-control-card.js", "utf8"))();

let fail = 0;
const ok = (c, m) => { console.log((c ? "  PASS  " : "  FAIL  ") + m); if (!c) fail++; };

const services = [];
const dlv = (n, on = "on") => ({ [`switch.supernotify_delivery_${n}`]: {
  entity_id: `switch.supernotify_delivery_${n}`, state: on, attributes: { transport: "mobile_push" } } });
const mkHass = (dark, emailOn = "on") => ({
  language: "en", themes: { darkMode: dark }, services: {},
  states: { ...dlv("mobile_push"), ...dlv("email", emailOn) },
  callService: async (d, s, data) => { services.push([d, s, data]); },
  callWS: async () => ({}),
});

const card = document.createElement("supernotify-composer-card");
card.setConfig({});
document.body.appendChild(card);
card.hass = mkHass(false);
const chip = (n) => card.shadowRoot.querySelector(`#chips .chip[data-d="${n}"]`);
chip("email").click();
chip("mobile_push").click();
ok(chip("email").classList.contains("sel") && chip("mobile_push").classList.contains("sel"), "two channels picked");

// dark mode on: the card draws itself again
card.hass = mkHass(true);
const shown = [...card.shadowRoot.querySelectorAll("#chips .chip.sel")].map((c) => c.dataset.d).sort();
const sent = Object.keys(card._payload().delivery || {}).sort();
ok(JSON.stringify(shown) === JSON.stringify(sent), `chips shown picked = channels in the payload (${shown} / ${sent})`);

// email switched off: no chip for it, so it must not go out as picked
card.hass = mkHass(false, "off");
ok(!chip("email"), "email no longer offered");
const sent2 = Object.keys(card._payload().delivery || {}).sort();
ok(!sent2.includes("email"), `a channel without its chip is not sent (${sent2})`);

console.log(fail ? `\n${fail} TEST FALLITI` : "\nTUTTI I TEST OK");
process.exit(fail ? 1 : 0);
