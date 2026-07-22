import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "What is the purpose of construction adhesive when installing floor sheathing?", options: ["A. To waterproof the subfloor", "B. To prevent squeaking by bonding the panel to the joist", "C. To fill gaps between panels", "D. To speed up drying time"], correct: "B" },
  { q: "Why must floor sheathing end joints be staggered between rows?", options: ["A. To make the floor look better", "B. To prevent a continuous weak line that can flex and squeak", "C. To save material", "D. To make installation faster"], correct: "B" },
  { q: "What is the flatness requirement for subfloor under LVP?", options: ["A. Flat within 1 inch over 10 feet", "B. Flat within 1/2 inch over 10 feet", "C. Flat within 3/16 inch over 10 feet", "D. Perfectly flat — no tolerance"], correct: "C" },
  { q: "What underlay is required under ceramic tile?", options: ["A. Foam underlay", "B. Cork underlay", "C. Luan plywood", "D. Cement board (Durock)"], correct: "D" },
  { q: "What happens to OSB subfloor that gets wet?", options: ["A. Nothing — OSB is waterproof", "B. It swells at the edges, creating humps that telegraph through the finished floor", "C. It shrinks and gaps appear", "D. It becomes stronger when dried"], correct: "B" },
  { q: "What is the purpose of luan underlay over a wood subfloor before vinyl installation?", options: ["A. To add structural strength", "B. To provide a smooth, flat surface covering minor subfloor imperfections", "C. To add moisture protection", "D. To provide cushioning"], correct: "B" },
  { q: "What fasteners should be used for floor sheathing?", options: ["A. Nails only", "B. Screws only", "C. Glue and screws together", "D. Staples"], correct: "C" },
  { q: "What is used to level an uneven concrete slab before installing flooring?", options: ["A. Sand", "B. Thin-set mortar", "C. Self-levelling compound", "D. Floor levelling tape"], correct: "C" },
  { q: "What gap should be left between floor sheathing panels?", options: ["A. No gap", "B. 1/8-inch gap at all edges", "C. 1/2-inch gap at all edges", "D. 1-inch gap at all edges"], correct: "B" },
  { q: "What is the minimum screw spacing along the edges of floor sheathing panels?", options: ["A. 12 inches", "B. 10 inches", "C. 8 inches", "D. 6 inches"], correct: "D" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "Construction adhesive bonds panel to joist permanently — eliminates squeaking." },
  { q: 2, correct: "B", explanation: "Stagger joints by at least 4 feet to prevent a continuous weak line." },
  { q: 3, correct: "C", explanation: "LVP requires flatness within 3/16 inch over 10 feet — bumps telegraph through vinyl." },
  { q: 4, correct: "D", explanation: "Cement board (Durock) is rigid and moisture-resistant — required under tile." },
  { q: 5, correct: "B", explanation: "OSB swells when wet and does not return to original thickness — creates humps in floor." },
  { q: 6, correct: "B", explanation: "Luan covers minor subfloor imperfections that would telegraph through vinyl." },
  { q: 7, correct: "C", explanation: "Glue prevents movement (squeaking); screws provide mechanical strength." },
  { q: 8, correct: "C", explanation: "Self-levelling compound flows to fill low spots and levels itself over concrete." },
  { q: 9, correct: "B", explanation: "1/8-inch expansion gap at all edges — prevents buckling with humidity changes." },
  { q: 10, correct: "D", explanation: "6 inches along edges, 8 inches in the field — standard floor sheathing screw pattern." },
];
export default function FloorSheathingTestPage() {
  return <TestTemplate moduleId="m16" moduleNumber="16" moduleTitle="Floor Sheathing & Underlay" questions={questions} answers={answers} />;
}
