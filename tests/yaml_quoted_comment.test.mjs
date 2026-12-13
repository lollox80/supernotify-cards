// The delivery editor's YAML (0.35.0): a # inside a single-quoted value after an escaped quote ('it''s # here') is
// text, not the start of a comment. The comment finder closed the quote at the first ' of '' and cut the line at
// the #, so the value was refused as "not closed".
import { boot, load, ok, fail } from "./_harness.mjs";

boot({ url: "http://ha.local/" });
const G = load("snYamlParse");
const p = (t) => { try { return JSON.stringify(G.snYamlParse(t)); } catch (e) { return "THROWS " + e.message; } };
const is = (t, v, m) => ok(p(t) === JSON.stringify(v), `${m} (got ${p(t)})`);

is("title: 'it''s # here'\n", { title: "it's # here" }, "'' then # inside single quotes");
is("title: 'it''s # here' # a comment\n", { title: "it's # here" }, "and a real comment after it is still dropped");
is("target: ['a''b # c', d]\n", { target: ["a'b # c", "d"] }, "inside [ ]");
is("- 'x''y # z'\n", ["x'y # z"], "after '- '");
is("title: 'a' # c\n", { title: "a" }, "a plain single-quoted value and a comment, as before");
is('title: "a \\" # b" # c\n', { title: 'a " # b' }, "double quotes with \\\" as before");

process.exit(fail ? 1 : 0);
