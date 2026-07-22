import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "What are the long primary grid members in a suspended ceiling called?", options: ["A. Cross tees", "B. Wall angles", "C. Main tees (runners)", "D. Hanger wires"], correct: "C" },
  { q: "What is the minimum residential ceiling height after a suspended ceiling is installed?", options: ["A. 6 feet 8 inches", "B. 7 feet", "C. 7 feet 6 inches", "D. 8 feet"], correct: "C" },
  { q: "What is the maximum spacing for hanger wires along a main tee?", options: ["A. 2 feet", "B. 4 feet", "C. 6 feet", "D. 8 feet"], correct: "B" },
  { q: "What is the purpose of the wall angle (L-channel)?", options: ["A. To support the hanger wires", "B. To provide perimeter support for the grid and panels at the walls", "C. To hold the main tees together", "D. To anchor the light fixtures"], correct: "B" },
  { q: "What is the minimum border tile size that looks professional?", options: ["A. Any size", "B. At least 1/4 of a tile", "C. At least 1/2 of a tile", "D. At least 3/4 of a tile"], correct: "C" },
  { q: "How are suspended ceiling panels cut?", options: ["A. With a circular saw", "B. With a jigsaw", "C. Score with a utility knife and snap", "D. With tin snips"], correct: "C" },
  { q: "What additional support is required for light fixtures in a suspended ceiling?", options: ["A. No additional support needed", "B. Safety wires attached to the structure above", "C. Adhesive to the grid", "D. Extra cross tees around the fixture"], correct: "B" },
  { q: "What type of light fixture is required if insulation is above the suspended ceiling?", options: ["A. Any fixture", "B. IC-rated (insulation contact) fixtures", "C. High-temperature fixtures only", "D. Fluorescent fixtures only"], correct: "B" },
  { q: "What is the standard panel size for a 2x4 suspended ceiling grid?", options: ["A. 12x12 inches", "B. 24x24 inches (2x2)", "C. 24x48 inches (2x4)", "D. 48x48 inches (4x4)"], correct: "C" },
  { q: "Which component is installed first in a suspended ceiling?", options: ["A. Main tees", "B. Cross tees", "C. Ceiling panels", "D. Wall angle (L-channel)"], correct: "D" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "C", explanation: "Main tees (runners) are the long primary grid members. Cross tees connect between them." },
  { q: 2, correct: "C", explanation: "7 feet 6 inches minimum finished height — required by National Building Code." },
  { q: 3, correct: "B", explanation: "Maximum 4-foot spacing for hanger wires — wider spacing causes sag." },
  { q: 4, correct: "B", explanation: "Wall angle provides perimeter support — main tees and border panels rest on it." },
  { q: 5, correct: "C", explanation: "Border tiles must be at least half a tile — adjust layout starting point to achieve this." },
  { q: 6, correct: "C", explanation: "Score with utility knife along straight edge, then snap — clean edge, no dust." },
  { q: 7, correct: "B", explanation: "Safety wires to structure above — code requirement; prevents fixture from falling if grid fails." },
  { q: 8, correct: "B", explanation: "IC-rated fixtures required when insulation may contact fixture — non-IC fixtures can overheat." },
  { q: 9, correct: "C", explanation: "2x4 grid uses 24x48-inch panels. 2x2 grid uses 24x24-inch panels." },
  { q: 10, correct: "D", explanation: "Wall angle first — sets the finished ceiling height; everything else hangs from or rests on it." },
];
export default function SuspendedCeilingTestPage() {
  return <TestTemplate moduleId="m22" moduleNumber="22" moduleTitle="Suspended Ceilings" questions={questions} answers={answers} />;
}
