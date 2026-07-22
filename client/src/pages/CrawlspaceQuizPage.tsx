import QuizTemplate, { QuizQuestion } from "@/components/QuizTemplate";

const questions: QuizQuestion[] = [
  { question: "What is the minimum thickness of poly vapour barrier required in a crawlspace per the NBC?", options: ["3-mil", "4-mil", "6-mil", "10-mil"], correct: 2, explanation: "The NBC requires a minimum 0.15 mm (6-mil) polyethylene vapour barrier on the ground of all crawlspaces to stop ground moisture from entering the space." },
  { question: "How much should vapour barrier sheets overlap at seams?", options: ["2 inches", "6 inches", "12 inches", "24 inches"], correct: 2, explanation: "Seams must overlap at least 12 inches and be taped or sealed. Smaller overlaps allow moisture to pass through gaps between sheets." },
  { question: "In a vented crawlspace, what is the required ratio of vent area to floor area per the NBC?", options: ["1 sq ft per 100 sq ft", "1 sq ft per 300 sq ft", "1 sq ft per 500 sq ft", "1 sq ft per 1000 sq ft"], correct: 2, explanation: "The NBC requires 1 square foot of net free vent area for every 500 square feet of crawlspace floor area, distributed for cross-ventilation." },
  { question: "What is the minimum crawlspace access hatch size required by the NBC?", options: ["300 mm x 600 mm", "550 mm x 900 mm", "600 mm x 1200 mm", "Any size that fits a person"], correct: 1, explanation: "The NBC requires a minimum opening of 550 mm x 900 mm (approximately 22 x 35 inches) for crawlspace access to allow inspection and maintenance." },
  { question: "What is a sign of moisture problems in a crawlspace?", options: ["Dry wood framing", "White powdery deposits on concrete", "Clean vapour barrier", "No smell"], correct: 1, explanation: "White powdery deposits (efflorescence) on concrete indicate water is moving through the foundation wall, bringing dissolved minerals with it — a clear sign of moisture intrusion." },
  { question: "Why is a sealed (conditioned) crawlspace often better in prairie climates?", options: ["It costs less to build", "Summer outside air can be humid and bring moisture in through vents", "It requires no vapour barrier", "Vented crawlspaces are not allowed in MB, SK, AB"], correct: 1, explanation: "In summer, outside air can be more humid than the crawlspace, so venting actually brings moisture in. A sealed crawlspace with a complete vapour barrier controls moisture better in cold climates." },
  { question: "What PPE is required when working in a crawlspace?", options: ["No PPE needed", "Safety glasses only", "N95 respirator, gloves, and eye protection", "Hard hat only"], correct: 2, explanation: "Crawlspaces may contain mold spores, rodent droppings (hantavirus risk), and insulation fibres. An N95 respirator, gloves, and eye protection are required minimum PPE." },
  { question: "What happens when batt insulation in a crawlspace sags and touches the ground?", options: ["It performs better because it is compressed", "It absorbs moisture, loses R-value, and attracts pests and mold", "Nothing — it is still effective", "It provides additional vapour barrier protection"], correct: 1, explanation: "Insulation touching the ground absorbs moisture and loses all R-value. It also becomes a habitat for pests and mold growth, creating bigger problems." },
  { question: "What material is preferred over foam for sealing crawlspace openings against rodents?", options: ["Spray foam", "Caulk", "Metal mesh", "Rubber gaskets"], correct: 2, explanation: "Rodents can chew through foam and caulk. Metal mesh is preferred for any opening larger than 6 mm (1/4 inch) because rodents cannot chew through it." },
  { question: "Where should the vapour barrier be run on the foundation walls?", options: ["It stays on the floor only", "Up the walls at least 6 inches and fastened", "Up to the ceiling of the crawlspace", "Only on exterior walls"], correct: 1, explanation: "The vapour barrier should be run up the foundation walls at least 6 inches and fastened to prevent moisture from entering at the wall-floor junction." },
];

export default function CrawlspaceQuizPage() {
  return (
    <QuizTemplate
      moduleId="m03"
      moduleNumber="03"
      moduleTitle="Crawlspace Systems"
      accentColor="bg-zinc-700"
      questions={questions}
    />
  );
}
