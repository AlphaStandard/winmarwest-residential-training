import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "What is the correct slope for gutters?", options: ["A. Level — no slope", "B. 1/4 inch per 10 feet toward the downspout", "C. 1 inch per 10 feet toward the downspout", "D. 1/4 inch per foot toward the downspout"], correct: "B" },
  { q: "How far from the foundation must a downspout discharge water?", options: ["A. 1 foot", "B. 3 feet", "C. 6 feet", "D. 10 feet"], correct: "C" },
  { q: "What is the maximum spacing for gutter hangers?", options: ["A. 12 inches", "B. 24 inches", "C. 36 inches", "D. 48 inches"], correct: "B" },
  { q: "What is the purpose of soffit vents?", options: ["A. To exhaust hot air from the attic", "B. To provide intake air for the attic ventilation system", "C. To ventilate the living space", "D. To prevent insects from entering the attic"], correct: "B" },
  { q: "What is the fascia board?", options: ["A. The panel under the eave overhang", "B. The horizontal board along the roof edge where gutters are mounted", "C. The channel that holds the soffit panels", "D. The flashing at the roof edge"], correct: "B" },
  { q: "What type of fasteners should be used for fascia installation?", options: ["A. Regular wood screws", "B. Stainless or galvanized fasteners", "C. Drywall screws", "D. Aluminum nails only"], correct: "B" },
  { q: "What is installed along the wall and fascia to hold soffit panels?", options: ["A. J-channel only", "B. F-channel or J-channel", "C. Starter strip", "D. Drip edge"], correct: "B" },
  { q: "What happens if all solid soffit panels are installed with no vented panels?", options: ["A. The soffit looks better", "B. Attic ventilation intake is blocked — leading to heat buildup, ice dams, and mold", "C. The attic stays warmer in winter", "D. Nothing — vented soffit is optional"], correct: "B" },
  { q: "What is the purpose of a downspout extension or splash block?", options: ["A. To make the downspout look better", "B. To direct water away from the foundation after it exits the downspout", "C. To slow the water flow", "D. To filter the water"], correct: "B" },
  { q: "What is the soffit?", options: ["A. The board along the roof edge", "B. The panel installed on the underside of the eave overhang", "C. The channel that holds the gutter", "D. The flashing at the wall-roof intersection"], correct: "B" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "1/4 inch per 10 feet toward the downspout — enough slope to drain without looking crooked." },
  { q: 2, correct: "C", explanation: "6 feet minimum from foundation — prevents water from seeping into the basement." },
  { q: 3, correct: "B", explanation: "24-inch maximum spacing — prevents sagging under ice and snow weight." },
  { q: 4, correct: "B", explanation: "Soffit vents = intake air for attic ventilation system — cool air in, hot moist air out at ridge." },
  { q: 5, correct: "B", explanation: "Fascia = horizontal board at roof edge — mounting surface for gutters, closes rafter tails." },
  { q: 6, correct: "B", explanation: "Stainless or galvanized — regular steel rusts, stains, and splits wood in freeze-thaw cycles." },
  { q: 7, correct: "B", explanation: "F-channel or J-channel at wall and fascia — soffit panels slide in, allowing expansion/contraction." },
  { q: 8, correct: "B", explanation: "All solid soffit blocks intake — no intake means no ventilation — heat, ice dams, mold, shingle failure." },
  { q: 9, correct: "B", explanation: "Downspout extension/splash block directs water 6+ feet from foundation." },
  { q: 10, correct: "B", explanation: "Soffit = panel under eave overhang — finishes the eave and provides ventilation intake." },
];
export default function GutterTestPage() {
  return <TestTemplate moduleId="m27" moduleNumber="27" moduleTitle="Gutters, Soffit & Fascia" questions={questions} answers={answers} />;
}
