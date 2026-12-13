// The delivery editor's YAML (0.35.0): keys are read as they are written. `__proto__:` in a block map was dropped
// without a word (the assignment set the object's prototype), `{toString: 1}` or `{constructor: 1}` in a flow map
// was refused as "there twice" (the check saw the names every object has), and a quoted key with an escape on the
// first line ('a''b': 1, "a\"b": 1) or after "- " was not seen as a key.
import { boot, load, ok, fail } from "./_harness.mjs";

boot({ url: "http://ha.local/" });
const G = load("snYamlDump, snYamlParse");
const p = (t) => { try { return JSON.stringify(G.snYamlParse(t)); } catch (e) { return "THROWS " + e.message; } };
const is = (t, v, m) => ok(p(t) === JSON.stringify(v), `${m} (got ${p(t)})`);

is("data:\n  toString: 1\n", { data: { toString: 1 } }, "block map: toString is a key like any other");
is("data: {toString: 1, constructor: 2}\n", { data: { toString: 1, constructor: 2 } }, "flow map: toString and constructor are not 'there twice'");
is("data: {a: 1}\n", { data: { a: 1 } }, "flow map: a plain key");
ok(/twice/.test(p("data: {a: 1, a: 2}\n")), "flow map: a key really there twice is still refused");
is("data:\n  __proto__: 1\n  b: 2\n", JSON.parse('{"data":{"__proto__":1,"b":2}}'), "block map: __proto__ is kept as a key, not dropped");
is("data: {__proto__: 1}\n", JSON.parse('{"data":{"__proto__":1}}'), "flow map: __proto__ is kept as a key");
const pr = G.snYamlParse("x:\n  __proto__:\n    polluted: 1\n");
ok(pr && pr.x && pr.x.polluted === undefined && Object.prototype.hasOwnProperty.call(pr.x, "__proto__"), "__proto__ does not change what the map inherits");
is("'a''b': 1\nc: 2\n", { "a'b": 1, c: 2 }, "first line: a single-quoted key with '' in it");
is('"a\\"b": 1\nc: 2\n', { 'a"b': 1, c: 2 }, "first line: a double-quoted key with \\\" in it");
is("- 'a''b': 1\n  c: 2\n", [{ "a'b": 1, c: 2 }], "after '- ': a quoted key with '' in it");
const own = { data: { '"x': 1, "y'": 2 } };
ok(p(G.snYamlDump({ '"x': 1, b: 2 })) === JSON.stringify({ '"x': 1, b: 2 }), "a key that starts with \" goes through the YAML tab (first line)");
ok(p(G.snYamlDump([{ '"x': 1 }])) === JSON.stringify([{ '"x': 1 }]), "and as the first key of a list item");
ok(p(G.snYamlDump(own)) === JSON.stringify(own), "and nested");

process.exit(fail ? 1 : 0);
