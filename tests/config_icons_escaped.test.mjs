// T-017: icons from the card configuration went into the HTML as they were - a tile's `icon` (control card), a
// band's `icon` (bands card) and the `icons:` of the scenarios / simulator cards. Markup or a '"' in them broke
// the card's HTML. Emoji and mdi: icons must stay as they were.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const { snScenarioIcon } = load("snScenarioIcon");
const st = (s) => ({ state: s });
const BAD = '<b class="x">i</b>';

// control card: a tile's icon, as text and as an mdi: name with a '"'
const hassC = {
  language: "en", themes: { darkMode: false }, user: { is_admin: true },
  states: { "switch.a": st("on"), "switch.b": st("off"), "switch.c": st("off") },
  callService: async () => {}, callWS: async () => ({}), connection: { subscribeMessage: async () => () => {} },
};
const cc = document.createElement("supernotify-control-card");
cc.setConfig({ icons: "emoji", tiles: [
  { toggle: "switch.a", name: "A", icon: BAD },
  { toggle: "switch.b", name: "B", icon: 'mdi:bell" data-x="1' },
  { toggle: "switch.c", name: "C", icon: "mdi:bell" },
] });
document.body.appendChild(cc);
try { cc.hass = hassC; } catch (e) { /* other parts may need more state */ }
const tiles = [...cc.shadowRoot.querySelectorAll(".ctile")];
ok(tiles.length === 3, `three tiles (${tiles.length})`);
ok(!cc.shadowRoot.querySelector(".ctile b.x"), "no markup from a tile's icon");
ok(tiles[0] && tiles[0].querySelector(".ti").textContent === BAD, "the text icon is shown as text");
const hi = tiles[1] && tiles[1].querySelector("ha-icon.ti");
ok(hi && hi.getAttribute("icon") === 'mdi:bell" data-x="1' && !hi.hasAttribute("data-x"), "the mdi: icon stays in its attribute");
const ok3 = tiles[2] && tiles[2].querySelector("ha-icon.ti");
ok(ok3 && ok3.getAttribute("icon") === "mdi:bell", "a plain mdi: icon is unchanged");

// bands card: a band's icon
const bc = document.createElement("supernotify-bands-card");
bc.setConfig({ style: "flat", icons: "emoji", bands: {
  morning: { start: "input_datetime.m", volume: "input_number.m", icon: BAD },
  evening: { start: "input_datetime.s", volume: "input_number.s", icon: "🌇" },
} });
document.body.appendChild(bc);
bc.hass = { language: "en", themes: { darkMode: false }, states: {
  "input_datetime.m": st("07:00:00"), "input_number.m": st("30"),
  "input_datetime.s": st("19:00:00"), "input_number.s": st("40"),
} };
ok(!bc.shadowRoot.querySelector(".who b.x"), "no markup from a band's icon");
const who = [...bc.shadowRoot.querySelectorAll(".who b")].map((b) => b.textContent);
ok(who.some((t) => t.startsWith(BAD)), `the band's icon is shown as text (${who.join(" | ")})`);
ok(who.some((t) => t.startsWith("🌇")), "an emoji icon is unchanged");

// scenarios / simulator: the icons of your own
ok(snScenarioIcon({ icons: { away: BAD } }, "away") === "&lt;b class=&quot;x&quot;&gt;i&lt;/b&gt;", "a scenario icon of your own is escaped");
ok(snScenarioIcon({ icons: { away: "🚗" } }, "away") === "🚗", "an emoji scenario icon is unchanged");
ok(snScenarioIcon({}, "nobody_knows") === "🎬", "the default icon is unchanged");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0); // the control card leaves timers running
