// The overview and stats cards link the version of SuperNotify and of the cards to the `release_url` attribute of
// an update entity. The link was escaped but its scheme never checked, so a `javascript:` URL set by any
// integration's update entity became a clickable script link. Only http(s) and paths of this Home Assistant now.
import { boot, load, ok, fail, wait } from "./_harness.mjs";

boot({ scroll: true });
const { snVersionInfo, snSafeUrl } = load("snVersionInfo, snSafeUrl");

ok(snSafeUrl("https://github.com/x/y/releases/tag/v1") === "https://github.com/x/y/releases/tag/v1", "https kept");
ok(snSafeUrl(" HTTP://example.org ") === "HTTP://example.org", "http kept (any case, trimmed)");
ok(snSafeUrl("/config/repairs") === "/config/repairs", "a path of this Home Assistant kept");
for (const bad of ["javascript:alert(1)", " JavaScript:alert(1)", "data:text/html,x", "//evil.example", "vbscript:x", "", null, undefined]) {
  ok(snSafeUrl(bad) === "", `refused: ${JSON.stringify(bad)}`);
}

const upd = (url) => ({ state: "on", attributes: { installed_version: "1.0.0", latest_version: "1.1.0", release_url: url, title: "SuperNotify" } });
ok(snVersionInfo({ states: { "update.sn": upd("javascript:alert(1)") } }, "update.sn").url === "", "snVersionInfo: no script url");
ok(snVersionInfo({ states: { "update.sn": upd("https://x.org/r") } }, "update.sn").url === "https://x.org/r", "snVersionInfo: https url");

// the cards themselves, with both update entities pointing at a script
const BAD = "javascript:alert(document.cookie)";
const hass = { language: "en", themes: { darkMode: false, theme: "default" }, entities: {}, user: { is_admin: true },
  services: { supernotify: {} }, callService: async () => {}, callApi: async () => ({}), callWS: async () => ({ response: {} }),
  states: { "update.supernotify_update": upd(BAD), "update.supernotify_cards_update": { ...upd(BAD), attributes: { ...upd(BAD).attributes, latest_version: "9.9.9" } } } };
const cfg = { update_entity: "update.supernotify_update", cards_update_entity: "update.supernotify_cards_update" };
for (const tag of ["supernotify-overview-card", "supernotify-stats-card"]) {
  const el = document.createElement(tag);
  el.setConfig({ ...cfg });
  document.body.appendChild(el);
  el.hass = hass;
  await wait(150);
  el.hass = { ...hass };
  await wait(150);
  const html = el.shadowRoot.innerHTML;
  ok(/1\.1\.0|9\.9\.9/.test(html), `${tag}: the versions are drawn`);
  ok(!/href="\s*javascript:/i.test(html), `${tag}: no javascript: link`);
}

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0); // the cards keep their refresh timers
