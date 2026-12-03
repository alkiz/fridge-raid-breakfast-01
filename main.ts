// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one complete 10-minute, high-protein student breakfast recipe
// to /output/entry.txt (gate: UTF-8 text, 1-1000 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `The 07:12 Bus-Catcher: One-Pan Cheesy Egg & Oat Skillet

Total: $2.50 · 10 min · ~48 g protein · 1 serving · 1 pan.

Ingredients
- 2 large eggs — $0.50
- 50 g rolled oats — $0.15
- 170 g plain Greek yogurt — $1.00
- 30 g grated cheddar — $0.35
- 100 g frozen peas & corn — $0.30
- 1 slice bread — $0.15
- Oil, salt, chilli flakes — $0.05

Steps
1. Kettle on. Frozen veg in a mug, cover with boiling water, 2 minutes.
2. Oil in a pan, medium heat. Toast the oats 60 seconds until nutty.
3. Crack both eggs in, stir through the oats. Lid on, 2 minutes.
4. Drain the veg, scatter over the eggs with the cheddar. Lid on, 1 minute, until melted.
5. Slide onto the bread, spoon the yogurt over, chilli flakes last.

Protein: ~48 g per serving (eggs 12 + yogurt 17 + cheddar 7 + oats 6 + veg 4 + bread 2).

Snoozed twice, bus at 07:12, nine minutes to eat: eat it standing up, straight from the pan — the plate you never wash is the 30 seconds that gets you on the bus.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
