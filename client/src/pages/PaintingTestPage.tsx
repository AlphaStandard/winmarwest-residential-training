import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "What primer should be used on new drywall and joint compound?", options: ["A. Oil-based primer", "B. Shellac-based primer (BIN)", "C. PVA drywall primer", "D. Bonding primer"], correct: "C" },
  { q: "What primer is best for blocking severe smoke damage and water stains?", options: ["A. PVA drywall primer", "B. Latex primer", "C. Oil-based primer", "D. Shellac-based primer (BIN)"], correct: "D" },
  { q: "In homes built before what year should you test for lead paint before sanding?", options: ["A. 1960", "B. 1978", "C. 1990", "D. 2000"], correct: "B" },
  { q: "What paint sheen is most appropriate for bathroom and kitchen walls?", options: ["A. Flat / Matte", "B. Eggshell", "C. Satin", "D. Gloss"], correct: "C" },
  { q: "What is the correct order for painting a room?", options: ["A. Trim first, then walls, then ceiling", "B. Ceiling first, then walls, then trim and doors", "C. Walls first, then ceiling, then trim", "D. Doors first, then trim, then walls, then ceiling"], correct: "B" },
  { q: "What is 'flashing' in drywall painting?", options: ["A. A shiny reflection from gloss paint", "B. Dull spots where joint compound absorbed paint differently than the drywall paper", "C. Paint that dried too fast", "D. Brush marks from a cheap brush"], correct: "B" },
  { q: "What is the key to a clean cut-in line?", options: ["A. Use a very wide brush", "B. Cut in the whole room and let it dry before rolling", "C. Keep a wet edge — roll the wall while the cut-in is still wet", "D. Use masking tape on every edge"], correct: "C" },
  { q: "What is the minimum temperature for exterior painting?", options: ["A. 0°C", "B. 5°C", "C. 10°C", "D. 15°C"], correct: "C" },
  { q: "What must be done before painting exterior surfaces?", options: ["A. Apply two coats of paint directly", "B. Pressure wash, scrape loose paint, caulk gaps, and prime bare wood", "C. Sand the entire surface with 40-grit sandpaper", "D. Apply interior primer first"], correct: "B" },
  { q: "What respirator is required when sanding lead paint?", options: ["A. A dust mask (N95)", "B. An N100 respirator (P100)", "C. No respirator needed outdoors", "D. A standard surgical mask"], correct: "B" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "C", explanation: "PVA drywall primer seals both paper and compound so paint absorbs evenly — prevents flashing." },
  { q: 2, correct: "D", explanation: "Shellac-based (BIN) is the strongest stain blocker — essential for smoke and severe water damage." },
  { q: 3, correct: "B", explanation: "Test for lead paint in any home built before 1978 before sanding or scraping." },
  { q: 4, correct: "C", explanation: "Satin is washable, moisture-resistant, and durable — ideal for kitchens and bathrooms." },
  { q: 5, correct: "B", explanation: "Ceiling → walls → trim → doors. Drips always fall on unpainted surfaces below." },
  { q: 6, correct: "B", explanation: "Flashing = dull spots from compound absorbing paint differently than drywall paper. Prevented by PVA primer." },
  { q: 7, correct: "C", explanation: "Roll while cut-in is still wet to blend edges — dried cut-in leaves a visible line." },
  { q: 8, correct: "C", explanation: "Minimum 10°C for exterior paint to cure properly — below this it will peel." },
  { q: 9, correct: "B", explanation: "Pressure wash, scrape, caulk, prime bare wood — all required before topcoat." },
  { q: 10, correct: "B", explanation: "N100 (P100) respirator required for lead dust — N95 is not sufficient." },
];
export default function PaintingTestPage() {
  return <TestTemplate moduleId="m15" moduleNumber="15" moduleTitle="Primer & Painting" questions={questions} answers={answers} />;
}
