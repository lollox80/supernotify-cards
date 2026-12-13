// 2026-12-08: a pause with no end (until resumed) next to one with an end. The badge / tile feature
// (snPauseText) and the overview's "Silence" box said "until <end of the other one>", as if every pause
// ended then; the control card already says "until resumed" (endOf, snooze tile).
import { boot, load, ok, wait, txt } from "./_harness.mjs";
import * as H from "./_harness.mjs";

boot();
const { snPauseText, snLiveSnoozes, snNativeT, snT } = load("snPauseText, snLiveSnoozes, snNativeT, snT");

const inOneHour = new Date(Date.now() + 3600e3).toISOString();
const timed = { target_type: "EVERYTHING", recipient_type: "EVERYONE", snooze_until: inOneHour };
const open = { target_type: "DELIVERY", target: "email", recipient_type: "EVERYONE" };
const hass = { language: "en", states: {}, user: { is_admin: true } };

const T = snNativeT(hass);
const one = snPauseText(hass, snLiveSnoozes([timed]), T);
ok(one.includes(T.until), `one pause with an end: "until" (${one})`);
const both = snPauseText(hass, snLiveSnoozes([timed, open]), T);
ok(!both.includes(T.until), `a pause with no end too: no "until" (${both})`);

// overview, numbers part
const hassOv = {
  ...hass, language: "en", themes: { darkMode: false },
  services: { supernotify: { enquire_archive: {}, enquire_snoozes: {} } },
  callWS: async (msg) => {
    if (msg.service === "enquire_snoozes") return { response: { snoozes: [timed, open] } };
    return { response: {} };
  },
  callService: async () => {},
};
const ov = document.createElement("supernotify-overview-card");
ov.setConfig({ parts: ["numbers"] });
document.body.appendChild(ov);
ov.hass = { ...hassOv };
await wait(80);
ov.hass = { ...hassOv };
await wait(80);
ov._update();
const all = txt(ov.shadowRoot.getElementById("stats"));
const ST = snT({}, hassOv);
console.log("    stats:", all);
ok(/2 [a-z ]*pauses/.test(all), "two pauses counted");
ok(!new RegExp(`${ST.until} \\d`).test(all), "no \"until <time>\" with a pause that has no end");

process.exit(H.fail ? 1 : 0);
