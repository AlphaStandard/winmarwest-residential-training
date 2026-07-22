import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "Why must deck footings extend below the frost line in MB, SK, and AB?", options: ["A. To make the deck stronger", "B. To prevent frost heave from pushing the footings up", "C. To meet electrical code", "D. To prevent water from pooling under the deck"], correct: "B" },
  { q: "What is the ledger board on a deck?", options: ["A. The outer rim joist", "B. The board bolted to the house wall that joists attach to", "C. The top decking board", "D. The beam spanning between posts"], correct: "B" },
  { q: "What is the most common and costly deck failure?", options: ["A. Decking boards warping", "B. Ledger board not properly flashed — water rots the wall framing", "C. Posts rotting at the base", "D. Joists sagging"], correct: "B" },
  { q: "What is the minimum slope for a patio slab away from the house?", options: ["A. No slope required", "B. 1/8 inch per foot", "C. 1/4 inch per foot", "D. 1/2 inch per foot"], correct: "B" },
  { q: "What is required behind all retaining walls?", options: ["A. Concrete backfill", "B. Gravel backfill and a drainage pipe at the base", "C. Compacted soil only", "D. Nothing — retaining walls do not need drainage"], correct: "B" },
  { q: "What is the maximum riser height for concrete steps?", options: ["A. 5 inches", "B. 6 inches", "C. 7 inches", "D. 8 inches"], correct: "C" },
  { q: "What is the advantage of composite decking over pressure-treated wood?", options: ["A. It is less expensive", "B. It is low maintenance — no sealing, staining, or painting required", "C. It is stronger", "D. It stays cooler in the sun"], correct: "B" },
  { q: "What is the most important factor in sundeck longevity?", options: ["A. The type of membrane used", "B. Proper slope toward a drain or the outer edge", "C. The thickness of the decking boards", "D. The type of fasteners used"], correct: "B" },
  { q: "What is the minimum depth for fence posts in MB, SK, and AB?", options: ["A. 1 foot", "B. 2 feet", "C. 3 feet", "D. 4 feet"], correct: "D" },
  { q: "What structural component spans between deck posts and supports the joists?", options: ["A. The ledger board", "B. The rim joist", "C. The beam", "D. The footing"], correct: "C" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "Frost line in MB/SK/AB is ~4 feet — footings above this get pushed up by frost heave each spring." },
  { q: 2, correct: "B", explanation: "Ledger board bolted to house wall — must be flashed to prevent water entry and rot." },
  { q: 3, correct: "B", explanation: "Unflashed ledger = water behind ledger = rot in rim joist and wall framing — most common deck failure." },
  { q: 4, correct: "B", explanation: "1/8 inch per foot minimum slope away from house — prevents water from running toward foundation." },
  { q: 5, correct: "B", explanation: "Gravel backfill + drainage pipe at base — relieves hydrostatic pressure that pushes walls over." },
  { q: 6, correct: "C", explanation: "7-inch maximum riser height — code requirement for safe, comfortable stair climbing." },
  { q: 7, correct: "B", explanation: "Composite = low maintenance; no sealing/staining/painting — higher upfront cost, lower long-term cost." },
  { q: 8, correct: "B", explanation: "Proper slope (1/8 inch/foot) prevents pooling — pooled water finds its way through membrane." },
  { q: 9, correct: "D", explanation: "4-foot minimum depth in MB/SK/AB — must extend below frost line to prevent frost heave." },
  { q: 10, correct: "C", explanation: "Beam spans between posts — supports joists; transfers load to posts and footings." },
];
export default function DecksTestPage() {
  return <TestTemplate moduleId="m28" moduleNumber="28" moduleTitle="Decks, Fencing & Outdoor Structures" questions={questions} answers={answers} />;
}
