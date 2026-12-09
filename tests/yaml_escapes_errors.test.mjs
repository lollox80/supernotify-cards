// The delivery editor's YAML tab: the escapes of a double-quoted string, round trips of control characters, and
// the refusals, each with the number of the line that is wrong.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const { snYamlParse, snYamlDump } = load("snYamlParse, snYamlDump");
const val = (yamlValue) => snYamlParse(`a: ${yamlValue}\n`).a;

const GOOD = [
  ['"\\x41\\u00e9\\U0001F600"', "Aé😀"],
  ['"tab\\there\\nnew \\\\ \\"q\\" \\/"', 'tab\there\nnew \\ "q" /'],
  ['"\\0\\a\\b\\v\\f\\r\\e"', "\0\x07\b\v\f\r\x1b"],
  ['"\\N\\_\\L\\P"', "\u0085\u00a0\u2028\u2029"],
  ["'\\x41 stays'", "\\x41 stays"], // no escapes between single quotes
];
for (const [src, want] of GOOD) ok(val(src) === want, `${src} -> ${JSON.stringify(want)} (${JSON.stringify(val(src))})`);

for (const text of ["bell\x07here", "esc\x1b[0m", "nbsp\u00a0and\u2028sep", "\u0085", "emoji 😀 \\ \"x\"", "\ttab first", "cr\rlf"]) {
  const back = snYamlParse(snYamlDump({ a: text, l: [text], m: { k: text } }));
  ok(back.a === text && back.l[0] === text && back.m.k === text, `round trip of ${JSON.stringify(text)} (${JSON.stringify(back.a)})`);
}

const BAD = [
  ['a: "\\q"', /bad escape/], ['a: "\\x4"', /bad escape/], ['a: "\\uZZZZ"', /bad escape/],
  ['a: "open', /not closed/], ["a: 'open", /not closed/],
  ["a: [1, 2", /closing bracket/], ["a: {k: 1", /not closed|expected/],
  ['a: ["x" "y"]', /expected ,/], ["a: [*x]", /anchors/], ["a: [!secret x]", /tags/], ["a: {[1]: 2}", /key must be text/],
  ["a: {k: 1, k: 2}", /twice/], ["a: 1\n\tb: 2", /tab/],
];
for (const [src, re] of BAD) {
  let msg = "";
  try { snYamlParse(`first: ok\n${src}\n`); } catch (e) { msg = e.message; }
  const line = 2 + src.split("\n").length - 1;
  ok(re.test(msg) && msg.startsWith(`line ${line}: `), `${JSON.stringify(src)} refused with its line (${msg || "accepted"})`);
}

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
process.exit(0);
