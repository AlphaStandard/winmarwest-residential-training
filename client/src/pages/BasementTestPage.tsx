import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";

const questions: TestQuestion[] = [
  { q: "What is the main cause of basement problems in MB, SK, and AB?", options: ["A. Heavy rainfall", "B. The freeze-thaw cycle", "C. Poor concrete quality", "D. Improper roof drainage"], correct: "B" },
  { q: "When jacking a house, how much should you lift per day maximum?", options: ["A. 1 inch per day", "B. 1/2 inch per day", "C. 1/8 inch per day", "D. As fast as possible"], correct: "C" },
  { q: "What material should be placed directly against a foundation wall when backfilling?", options: ["A. Clay soil", "B. Topsoil", "C. Granular material such as gravel or crushed stone", "D. Frozen soil"], correct: "C" },
  { q: "In what layers should backfill soil be compacted?", options: ["A. All at once", "B. 12-inch layers", "C. 6 to 8 inch layers", "D. 2-inch layers"], correct: "C" },
  { q: "What must be placed under a basement concrete slab before pouring?", options: ["A. Sand only", "B. Rigid insulation only", "C. A 6-mil poly vapour barrier", "D. Nothing — concrete is waterproof"], correct: "C" },
  { q: "What is the minimum compressive strength required for a basement slab per the NBC?", options: ["A. 10 MPa", "B. 15 MPa", "C. 20 MPa", "D. 30 MPa"], correct: "C" },
  { q: "How long does concrete take to reach full strength?", options: ["A. 24 hours", "B. 7 days", "C. 28 days", "D. 3 months"], correct: "C" },
  { q: "What is the preferred method of basement waterproofing?", options: ["A. Interior drain system", "B. Hydraulic cement on cracks", "C. Exterior membrane applied during excavation", "D. Waterproof interior paint"], correct: "C" },
  { q: "What should be at the bottom of a window well for proper drainage?", options: ["A. Topsoil", "B. Concrete", "C. A minimum of 6 inches of gravel", "D. Nothing needed"], correct: "C" },
  { q: "When should you apply waterproofing to a new concrete foundation wall?", options: ["A. Immediately after forming is removed", "B. After the concrete is clean, dry, and free of form oil", "C. While the concrete is still wet", "D. After backfilling is complete"], correct: "B" },
];

const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "The freeze-thaw cycle causes soil to expand and contract, shifting foundations over time." },
  { q: 2, correct: "C", explanation: "Lifting more than 1/8 inch per day risks cracking walls and breaking plumbing." },
  { q: 3, correct: "C", explanation: "Granular material drains water away from the foundation; clay holds water against it." },
  { q: 4, correct: "C", explanation: "6 to 8 inch compacted lifts ensure proper density and prevent future settling." },
  { q: 5, correct: "C", explanation: "A 6-mil poly vapour barrier prevents ground moisture from wicking up through the slab." },
  { q: 6, correct: "C", explanation: "The NBC requires 20 MPa minimum for basement slabs in freeze-thaw conditions." },
  { q: 7, correct: "C", explanation: "Concrete reaches full design strength at 28 days; moisture test before applying flooring." },
  { q: 8, correct: "C", explanation: "Exterior waterproofing stops water before it reaches the wall — always the preferred method." },
  { q: 9, correct: "C", explanation: "6 inches of gravel at the bottom of a window well allows rainwater to drain freely." },
  { q: 10, correct: "B", explanation: "Waterproofing membranes require a clean, dry, oil-free surface to bond and perform correctly." },
];

export default function BasementTestPage() {
  return (
    <TestTemplate
      moduleId="m02"
      moduleNumber="02"
      moduleTitle="Basement & Slab Work"
      questions={questions}
      answers={answers}
    />
  );
}
