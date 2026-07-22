import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";

const questions: TestQuestion[] = [
  { q: "What is the minimum thickness of poly vapour barrier required in a crawlspace per the NBC?", options: ["A. 3-mil", "B. 4-mil", "C. 6-mil", "D. 10-mil"], correct: "C" },
  { q: "How much should vapour barrier sheets overlap at seams?", options: ["A. 2 inches", "B. 6 inches", "C. 12 inches", "D. 24 inches"], correct: "C" },
  { q: "In a vented crawlspace, what is the required ratio of vent area to floor area per the NBC?", options: ["A. 1 sq ft per 100 sq ft", "B. 1 sq ft per 300 sq ft", "C. 1 sq ft per 500 sq ft", "D. 1 sq ft per 1000 sq ft"], correct: "C" },
  { q: "What is the minimum crawlspace access hatch size required by the NBC?", options: ["A. 300 mm x 600 mm", "B. 550 mm x 900 mm", "C. 600 mm x 1200 mm", "D. Any size that fits a person"], correct: "B" },
  { q: "What is a sign of moisture problems in a crawlspace?", options: ["A. Dry wood framing", "B. White powdery deposits on concrete", "C. Clean vapour barrier", "D. No smell"], correct: "B" },
  { q: "Why is a sealed crawlspace often better in prairie climates?", options: ["A. It costs less to build", "B. Summer outside air can be humid and bring moisture in through vents", "C. It requires no vapour barrier", "D. Vented crawlspaces are not allowed"], correct: "B" },
  { q: "What PPE is required when working in a crawlspace?", options: ["A. No PPE needed", "B. Safety glasses only", "C. N95 respirator, gloves, and eye protection", "D. Hard hat only"], correct: "C" },
  { q: "What happens when batt insulation in a crawlspace sags and touches the ground?", options: ["A. It performs better", "B. It absorbs moisture, loses R-value, and attracts pests and mold", "C. Nothing — it is still effective", "D. It provides additional vapour barrier protection"], correct: "B" },
  { q: "What material is preferred over foam for sealing crawlspace openings against rodents?", options: ["A. Spray foam", "B. Caulk", "C. Metal mesh", "D. Rubber gaskets"], correct: "C" },
  { q: "Where should the vapour barrier be run on the foundation walls?", options: ["A. Floor only", "B. Up the walls at least 6 inches and fastened", "C. Up to the ceiling of the crawlspace", "D. Only on exterior walls"], correct: "B" },
];

const answers: TestAnswer[] = [
  { q: 1, correct: "C", explanation: "NBC requires minimum 0.15 mm (6-mil) polyethylene vapour barrier on crawlspace ground." },
  { q: 2, correct: "C", explanation: "12-inch minimum overlap, taped or sealed to prevent moisture passing through gaps." },
  { q: 3, correct: "C", explanation: "1 sq ft of net free vent area per 500 sq ft of floor area, distributed for cross-ventilation." },
  { q: 4, correct: "B", explanation: "NBC requires minimum 550 mm x 900 mm access opening for crawlspace inspection." },
  { q: 5, correct: "B", explanation: "Efflorescence (white powder) on concrete indicates water is moving through the foundation wall." },
  { q: 6, correct: "B", explanation: "Humid summer air brought in through vents can increase crawlspace moisture in prairie climates." },
  { q: 7, correct: "C", explanation: "N95 respirator, gloves, and eye protection required — mold, hantavirus, and fibre hazards present." },
  { q: 8, correct: "B", explanation: "Insulation touching ground absorbs moisture, loses R-value, and becomes habitat for pests and mold." },
  { q: 9, correct: "C", explanation: "Rodents chew through foam; metal mesh is required for openings larger than 6 mm." },
  { q: 10, correct: "B", explanation: "Vapour barrier must run up foundation walls at least 6 inches and be fastened to seal the perimeter." },
];

export default function CrawlspaceTestPage() {
  return (
    <TestTemplate
      moduleId="m03"
      moduleNumber="03"
      moduleTitle="Crawlspace Systems"
      questions={questions}
      answers={answers}
    />
  );
}
