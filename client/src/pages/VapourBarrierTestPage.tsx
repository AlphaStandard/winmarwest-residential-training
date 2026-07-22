import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";

const questions: TestQuestion[] = [
  { q: "On which side of the insulation does the vapour barrier go in a Canadian climate?", options: ["A. The cold (exterior) side", "B. The warm (interior) side", "C. The middle of the insulation", "D. Either side works equally well"], correct: "B" },
  { q: "What is the minimum overlap required at vapour barrier seams?", options: ["A. 1 inch", "B. 3 inches", "C. 6 inches", "D. 12 inches"], correct: "C" },
  { q: "What product is used to seal electrical boxes to the vapour barrier?", options: ["A. Regular caulking", "B. Acoustical sealant (vapour barrier sealant)", "C. Expanding foam", "D. Duct tape"], correct: "B" },
  { q: "What thickness of polyethylene is standard for vapour barriers?", options: ["A. 2-mil", "B. 4-mil", "C. 6-mil", "D. 10-mil"], correct: "C" },
  { q: "What happens if the vapour barrier seams are not taped?", options: ["A. Nothing — the overlap is enough", "B. Moisture can bypass the barrier through the unsealed seam", "C. The barrier becomes stronger", "D. The drywall holds the seam closed"], correct: "B" },
  { q: "The vapour barrier must be:", options: ["A. Installed only on exterior walls", "B. A continuous envelope — wall to ceiling to wall with no gaps", "C. Installed after the drywall", "D. Only installed in bathrooms and kitchens"], correct: "B" },
  { q: "What is a 'smart vapour barrier' (such as MemBrain)?", options: ["A. A vapour barrier with a built-in sensor", "B. A variable-permeance membrane that blocks moisture in winter but allows drying in summer", "C. A thicker version of standard 6-mil poly", "D. A vapour barrier with a reflective foil surface"], correct: "B" },
  { q: "Why must the vapour barrier be installed before the drywall?", options: ["A. It does not matter which goes first", "B. The drywall holds the poly in place", "C. The vapour barrier must be between the insulation and the drywall", "D. Building code requires it to be visible"], correct: "C" },
  { q: "What should you do if the vapour barrier gets torn during installation?", options: ["A. Leave it — small tears do not matter", "B. Repair it with poly tape before the drywall goes up", "C. Replace the entire sheet", "D. Cover it with an extra layer of drywall"], correct: "B" },
  { q: "In which climate zones does the NBC require a vapour barrier?", options: ["A. Only in Zone 8 (Arctic)", "B. All climate zones in Canada", "C. Climate zones 6 and 7 — which includes all of MB, SK, and AB", "D. Only in zones 1 through 4"], correct: "C" },
];

const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "Vapour barrier goes on the WARM (interior) side. Wrong side traps moisture and causes mold." },
  { q: 2, correct: "C", explanation: "Minimum 6-inch overlap at seams, over a stud, taped or sealed with acoustical sealant." },
  { q: 3, correct: "B", explanation: "Acoustical sealant stays flexible and maintains a permanent air and vapour seal at penetrations." },
  { q: 4, correct: "C", explanation: "6-mil polyethylene is the standard — meets NBC permeance requirement and resists tearing." },
  { q: 5, correct: "B", explanation: "Untaped seams allow moisture bypass — every seam must be taped or sealed." },
  { q: 6, correct: "B", explanation: "Continuous envelope wall-to-ceiling-to-wall — gaps at top or bottom are major leakage points." },
  { q: 7, correct: "B", explanation: "Smart barriers have variable permeance — tight in winter, more open in summer for drying." },
  { q: 8, correct: "C", explanation: "Vapour barrier must be between insulation and drywall to be on the warm side of the assembly." },
  { q: 9, correct: "B", explanation: "Repair tears with poly tape before drywall — even small tears allow significant moisture movement." },
  { q: 10, correct: "C", explanation: "NBC requires vapour barriers in zones 6 and 7 — all of MB, SK, and AB fall in these zones." },
];

export default function VapourBarrierTestPage() {
  return (
    <TestTemplate
      moduleId="m10"
      moduleNumber="10"
      moduleTitle="Vapour Barrier Installation"
      questions={questions}
      answers={answers}
    />
  );
}
