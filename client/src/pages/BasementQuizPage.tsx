import QuizTemplate, { QuizQuestion } from "@/components/QuizTemplate";

const questions: QuizQuestion[] = [
  {
    question: "What is the main cause of basement problems in MB, SK, and AB?",
    options: ["Heavy rainfall", "The freeze-thaw cycle", "Poor concrete quality", "Improper roof drainage"],
    correct: 1,
    explanation: "The freeze-thaw cycle causes soil to expand and contract repeatedly, which shifts foundations, cracks slabs, and causes uneven floors over time.",
  },
  {
    question: "When jacking a house, how much should you lift per day maximum?",
    options: ["1 inch per day", "1/2 inch per day", "1/8 inch per day", "As fast as possible"],
    correct: 2,
    explanation: "Lifting more than 1/8 inch per day can crack walls, break plumbing connections, and cause structural damage. Slow and steady is critical.",
  },
  {
    question: "What material should be placed directly against a foundation wall when backfilling?",
    options: ["Clay soil", "Topsoil", "Granular material such as gravel or crushed stone", "Frozen soil"],
    correct: 2,
    explanation: "Granular material drains water away from the foundation. Clay and fine soils hold water against the wall, increasing hydrostatic pressure and the risk of leaks.",
  },
  {
    question: "In what layers should backfill soil be compacted?",
    options: ["All at once", "12-inch layers", "6 to 8 inch layers", "2-inch layers"],
    correct: 2,
    explanation: "Compacting in 6 to 8 inch lifts ensures each layer is fully compacted before the next is added. Dumping all soil at once leaves voids that settle over time.",
  },
  {
    question: "What must be placed under a basement concrete slab before pouring?",
    options: ["Sand only", "Rigid insulation only", "A 6-mil poly vapour barrier", "Nothing — concrete is waterproof on its own"],
    correct: 2,
    explanation: "A 6-mil poly vapour barrier on the gravel base stops ground moisture from wicking up through the slab, which prevents mold, efflorescence, and flooring failures.",
  },
  {
    question: "What is the minimum compressive strength required for a basement slab in freeze-thaw conditions per the NBC?",
    options: ["10 MPa", "15 MPa", "20 MPa", "30 MPa"],
    correct: 2,
    explanation: "The National Building Code requires a minimum of 20 MPa for basement slabs exposed to freeze-thaw conditions to ensure the concrete is durable enough for Canadian climates.",
  },
  {
    question: "How long does concrete take to reach full strength?",
    options: ["24 hours", "7 days", "28 days", "3 months"],
    correct: 2,
    explanation: "Concrete reaches approximately 70% strength in 7 days but requires 28 days for full design strength. Flooring and coatings should not be applied until moisture testing confirms it is ready.",
  },
  {
    question: "What is the preferred method of basement waterproofing?",
    options: ["Interior drain system", "Hydraulic cement on cracks", "Exterior membrane applied during excavation", "Painting the inside walls with waterproof paint"],
    correct: 2,
    explanation: "Exterior waterproofing stops water before it reaches the wall. Interior systems only manage water after it has already entered — they are a last resort, not a true waterproofing solution.",
  },
  {
    question: "What should be at the bottom of a window well for proper drainage?",
    options: ["Topsoil", "Concrete", "A minimum of 6 inches of gravel", "Nothing — the soil drains naturally"],
    correct: 2,
    explanation: "At least 6 inches of gravel at the bottom of a window well allows rainwater to drain freely. Without it, water pools in the well and leaks into the basement.",
  },
  {
    question: "When should you apply waterproofing to a new concrete foundation wall?",
    options: ["Immediately after forming is removed", "After the concrete is clean, dry, and free of form oil", "While the concrete is still wet", "After backfilling is complete"],
    correct: 1,
    explanation: "Waterproofing membranes require a clean, dry, oil-free surface to bond properly. Applying to a wet or contaminated surface causes the membrane to fail and peel away.",
  },
];

export default function BasementQuizPage() {
  return (
    <QuizTemplate
      moduleId="m02"
      moduleNumber="02"
      moduleTitle="Basement & Slab Work"
      accentColor="bg-slate-700"
      questions={questions}
    />
  );
}
