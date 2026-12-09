// The delivery editor's YAML (0.35.0): text that ends in line breaks keeps exactly its line breaks when it goes
// through the YAML tab (snYamlDump, then snYamlParse). A `|+` block at the end of the text took one more line
// break each time (the text's own last line break was read as a blank line of the block), and a text that is only
// a line break was written as an empty `|` block, read back as "".
import { boot, load, ok, fail } from "./_harness.mjs";

boot({ url: "http://ha.local/" });
const G = load("snYamlDump, snYamlParse");

const back = (v) => { try { return G.snYamlParse(G.snYamlDump(v)); } catch (e) { return "THROWS " + e.message; } };
const same = (v) => JSON.stringify(back(v)) === JSON.stringify(v);

for (const v of [
  { message: "a\n\n" },
  { message: "line 1\nline 2\n\n\n" },
  { data: { lines: ["a\n\n"] } },
  { message: "\n" },
  { message: "\n\n" },
  { message: "a\n\n", title: "t" },
  { message: "a\n", title: "t" },
  { message: "a\nb" },
]) ok(same(v), `round trip keeps the line breaks of ${JSON.stringify(v)} (got ${JSON.stringify(back(v))})`);

// written by hand: a keep block at the end of the text, with and without a blank line after it
const p = (t) => { try { return G.snYamlParse(t); } catch (e) { return "THROWS " + e.message; } };
ok(JSON.stringify(p("message: |+\n  a\n")) === JSON.stringify({ message: "a\n" }), "`|+` at the end of the text: its last line break only");
ok(JSON.stringify(p("message: |+\n  a\n\n")) === JSON.stringify({ message: "a\n\n" }), "`|+` at the end with a blank line: two line breaks");
ok(JSON.stringify(p("message: |\n  a\n")) === JSON.stringify({ message: "a\n" }), "`|` at the end: one line break");
ok(JSON.stringify(p("message: |-\n  a\n")) === JSON.stringify({ message: "a" }), "`|-` at the end: none");
ok(p("") === null && p("\n") === null, "empty text is still null");

process.exit(fail ? 1 : 0);
