// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one complete 10-minute, high-protein student breakfast recipe
// to /output/entry.txt (gate: UTF-8 text, 1-1000 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `The 07:12 Lecture-Saver: One-Pan Cheesy Egg & Oat Skillet

Total: $2.32 · 10 minutes · ~44 g protein · 1 serving · one pan.

Ingredients
- 2 large eggs — $0.50
- 40 g rolled oats — $0.12
- 150 g plain Greek yogurt — $0.90
- 30 g cheddar, grated — $0.35
- 80 g frozen peas & sweetcorn — $0.25
- 1 slice bread — $0.15
- Oil, salt, chilli flakes — $0.05

Steps
1. Kettle on. Frozen veg in a mug, cover with boiling water, leave 2 minutes.
2. Oil in a pan, medium heat. Toast the oats 60 seconds until nutty.
3. Crack both eggs in, stir through the oats. Lid on, 2 minutes.
4. Drain the veg, scatter over the eggs with the cheddar. Lid on, 1 minute, until the cheese melts.
5. Slide onto the bread, spoon the yogurt over, chilli flakes last.

Protein: ~44 g per serving (eggs 12 + yogurt 15 + cheddar 7 + oats 5 + veg 3 + bread 2).

Eat it straight from the pan if the 07:12 bus leaves in nine minutes: the plate you never wash is the 30 seconds that gets you there.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
