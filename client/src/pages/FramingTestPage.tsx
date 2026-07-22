import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";

const questions: TestQuestion[] = [
  { q: "What type of lumber must be used for a sill plate (wood touching concrete)?", options: ["A. Standard SPF", "B. Pressure-treated lumber", "C. Fire-retardant treated lumber", "D. Any grade of lumber"], correct: "B" },
  { q: "What is the most common stud spacing for load-bearing and exterior walls?", options: ["A. 12 inches on centre", "B. 16 inches on centre", "C. 24 inches on centre", "D. 32 inches on centre"], correct: "B" },
  { q: "What is the purpose of a header over a door or window opening?", options: ["A. To hold drywall in place", "B. To carry the load from above and transfer it to the king studs", "C. To provide a nailing surface for trim", "D. To support floor joists"], correct: "B" },
  { q: "What is a jack stud (trimmer stud)?", options: ["A. A full-height stud beside an opening", "B. A short stud that supports the header", "C. A stud used in non-load-bearing walls only", "D. A stud made from engineered lumber"], correct: "B" },
  { q: "What should you NEVER do to a pre-fabricated roof truss?", options: ["A. Install it with a crane", "B. Paint it", "C. Cut, notch, or modify it without engineering approval", "D. Use metal connector plates"], correct: "C" },
  { q: "What is the maximum rise for each step in a residential staircase per the NBC?", options: ["A. 150 mm", "B. 175 mm", "C. 200 mm", "D. 225 mm"], correct: "C" },
  { q: "What is fire blocking in wall framing?", options: ["A. Fire-retardant treated lumber for all studs", "B. Horizontal pieces of lumber in wall cavities that slow fire spread", "C. The double top plate on load-bearing walls", "D. Metal fire stops at electrical boxes"], correct: "B" },
  { q: "What is the advantage of engineered I-joists over solid lumber floor joists?", options: ["A. They are cheaper", "B. They are stronger, lighter, and more dimensionally stable", "C. They can be cut and notched freely", "D. They do not require hangers"], correct: "B" },
  { q: "What is the minimum run (horizontal depth) for each step per the NBC?", options: ["A. 180 mm", "B. 200 mm", "C. 235 mm", "D. 280 mm"], correct: "C" },
  { q: "When replacing damaged floor joists that appear undersized, what should you do?", options: ["A. Replace them in kind", "B. Consult an engineer — the floor may need to be upgraded", "C. Use smaller joists to save cost", "D. Add extra joists without checking span tables"], correct: "B" },
];

const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "Pressure-treated lumber is required wherever wood contacts concrete — standard SPF will rot and attract insects." },
  { q: 2, correct: "B", explanation: "16 inches OC is standard for load-bearing and exterior walls." },
  { q: 3, correct: "B", explanation: "The header carries structural load over openings and transfers it to the king studs." },
  { q: 4, correct: "B", explanation: "The jack stud (trimmer) runs from the bottom plate to the header, directly supporting it." },
  { q: 5, correct: "C", explanation: "Any truss modification without engineering approval risks catastrophic structural failure." },
  { q: 6, correct: "C", explanation: "NBC maximum rise is 200 mm (approximately 8 inches) for residential stairs." },
  { q: 7, correct: "B", explanation: "Fire blocking is horizontal lumber in wall cavities required by code to slow fire spread." },
  { q: 8, correct: "B", explanation: "Engineered I-joists are stronger, lighter, and dimensionally stable — they do not warp or shrink." },
  { q: 9, correct: "C", explanation: "NBC minimum run is 235 mm (approximately 9.25 inches) for residential stairs." },
  { q: 10, correct: "B", explanation: "Older homes may have undersized framing; an engineer must assess before replacing in kind." },
];

export default function FramingTestPage() {
  return (
    <TestTemplate
      moduleId="m04"
      moduleNumber="04"
      moduleTitle="Basic Residential Framing"
      questions={questions}
      answers={answers}
    />
  );
}
