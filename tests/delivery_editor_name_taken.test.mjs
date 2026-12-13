// Delivery editor, a new delivery's name: "already used" was checked with `in`, which also sees what every
// object inherits: "constructor" is a valid name (lowercase letters) and was refused as taken.
// Only the deliveries themselves count.
import { boot, load, ok, fail } from "./_harness.mjs";

boot();
load();

const Card = customElements.get("supernotify-deliveries-card");
const card = new Card();
const T = { de_name_bad: "bad", de_name_taken: "taken" };
const data = { deliveries: { alexa: {} }, ui_deliveries: { mine: {} } };
card._deData = () => data;
const err = (name) => { card._ed = { isNew: true, name }; return card._edNameErr(T); };

ok(err("constructor") === "", `"constructor" is free (${err("constructor")})`);
ok(err("hasownproperty") === "", `"hasownproperty" is free (${err("hasownproperty")})`);
ok(err("alexa") === "taken", "a delivery of the file: taken, as before");
ok(err("mine") === "taken", "a delivery made in the card: taken, as before");
ok(err("Bad-Name") === "bad", "a name not allowed: as before");
ok(err("nuova") === "", "a new name: free, as before");

if (fail) { console.log(`\n${fail} FAILED`); process.exit(1); }
console.log("\nALL TESTS OK");
