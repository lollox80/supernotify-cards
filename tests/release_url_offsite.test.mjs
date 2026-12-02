// CHANGELOG
// 2026-11-25 - snSafeUrl let "/\evil.example" and "/<tab>/evil.example" through as "a path of this Home Assistant":
//   a browser reads a backslash as a slash and drops tabs and newlines, so both open another site (the check
//   already refused "//evil.example"). A path is now kept only when it stays on this Home Assistant.
import { boot, load, ok, fail } from "./_harness.mjs";

const dom = boot({ url: "http://ha.local:8123/lovelace/0" });
const { snSafeUrl } = load("snSafeUrl");
const host = (u) => new dom.window.URL(u, "http://ha.local:8123/").host;

for (const bad of ["/\\evil.example", "/\\\\evil.example/x", "/\t/evil.example", "/\n/evil.example", "/\r\\evil.example"]) {
  ok(host(bad) !== "ha.local:8123", `il browser apre un altro sito con ${JSON.stringify(bad)} (${host(bad)})`);
  ok(snSafeUrl(bad) === "", `rifiutato: ${JSON.stringify(bad)}`);
}
for (const good of ["/config/repairs", "/hacs/repository/123", "/a\\b", "https://github.com/x/y/releases/tag/v1"]) {
  ok(snSafeUrl(good) === good, `tenuto: ${JSON.stringify(good)}`);
}

console.log(fail ? `\n${fail} FAIL` : "\nall ok");
process.exit(fail ? 1 : 0);
