// Unreleased: snDeFits - whether the delivery editor's form can show a value, else the delivery opens in the YAML
// tab (a value the form cannot hold must never be lost by a save from the form) - and snDeList on single values.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
const H = load("snDeFits, snDeList");
const F = H.snDeFits;

ok(F("str", undefined) && F("list", undefined) && F("bool", undefined) && F("text", undefined), "a key not set: any field shows it (empty)");
ok(F("str", null) && F("list", null) && !F("bool", null), "null: empty in a text or list field, not a yes / no");
ok(F("str", "x") && F("text", "a\nb") && F("select", "mobile_push"), "text in a text, message or select field");
ok(!F("str", 3) && !F("str", true) && !F("str", { "!secret": "x" }) && !F("str", ["a"]), "a number, a yes / no, a tag or a list: not in a text field");
ok(F("list", "a") && F("list", 3) && F("list", ["a", 2]) && F("list", []), "a list field: one text or number, or a list of them");
ok(!F("list", [["a"]]) && !F("list", [{ a: 1 }]) && !F("list", { a: 1 }) && !F("list", [true]) && !F("list", [null]),
  "a list field: nested lists, maps, yes / no or empty items do not fit");
ok(F("bool", true) && F("bool", false) && !F("bool", "true") && !F("bool", 1), "yes / no: only a real boolean");

ok(H.snDeList("priority", "-1, 2, high", undefined).join("|") === "-1|2|high" && typeof H.snDeList("priority", "-1", undefined)[0] === "number",
  "priority: whole numbers back as numbers (a list when it was not set)");
ok(H.snDeList("target", "1", undefined)[0] === "1", "other lists: numbers stay text");
ok(H.snDeList("target", "a,,b ,", undefined).join() === "a,b", "empty items dropped");
ok(H.snDeList("priority", "5", 4) === 5, "a single value that was a single value stays one");
ok(Array.isArray(H.snDeList("target", "a", ["b"])), "a single item that was a list stays a list");

if (fail) { console.log(`FAIL ${fail}`); process.exit(1); }
console.log("all ok");
process.exit(0);
