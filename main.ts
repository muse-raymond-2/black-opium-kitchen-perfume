const fs = require("node:fs");
const entry = `Black Opium-inspired kitchen perfume (30 g, ~15% perfume oils)
Ingredients (grams):
- Perfumer's alcohol: 25.50
- Vanilla fragrance oil: 1.80
- Black coffee fragrance oil: 1.20
- Jasmine fragrance oil: 0.60
- Orange blossom oil: 0.30
- Pear fragrance oil: 0.30
- Pink pepper essential oil: 0.10
- Patchouli essential oil: 0.10
- Cedarwood essential oil: 0.10
Total: 30.00 g; oils 4.50 g = 15% dilution.
Steps:
1. Weigh oils into a glass bottle: vanilla, coffee, jasmine, orange blossom, pear, pink pepper, patchouli, cedar.
2. Add alcohol slowly, swirl until clear. Cap tightly and label with the date.
3. Macerate 2-4 weeks in a dark, cool place; shake gently once daily for first week, then weekly.
4. Optional: chill 24h and filter through coffee filter into spray bottle.
Safety: Patch test a drop inside elbow, wait 24h; stop if redness/itch. Do not ingest; avoid eyes, broken skin, children/pets. Flammable: keep from flame/heat. Use cosmetic-grade oils; if irritation occurs, discontinue.`;
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry);
console.log(entry);
