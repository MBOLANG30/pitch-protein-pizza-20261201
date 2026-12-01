import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const pitch =
  "Picture it: a golden crust that crackles at the edges, tomato sauce bubbling under a blanket of mozzarella, and 300g of juicy chicken piled on top. This is a whole kilo of pizza \u2014 and it packs 143g of protein. The secret is the base: 200g cottage cheese and two eggs, pressed flat and baked crisp. Chicken brings 93g, cottage cheese 22g, mozzarella 22g, egg 6g. No protein powder, no weird flour, nothing you can't buy at the supermarket. Fifteen minutes at 220\u00b0C. One tray. One kilo. Tonight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");

// Read-back verification: the file must hold exactly the pitch, and pass the
// gate (UTF-8 text, 1-600 characters, not only whitespace).
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== pitch) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the pitch");
}
if (written.length < 1 || written.length > 600 || written.trim().length === 0) {
  throw new Error(`gate check failed: entry is ${written.length} characters`);
}
