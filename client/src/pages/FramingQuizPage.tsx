import QuizTemplate, { QuizQuestion } from "@/components/QuizTemplate";

const questions: QuizQuestion[] = [
  { question: "What type of lumber must be used for a sill plate (wood touching concrete)?", options: ["Standard SPF", "Pressure-treated lumber", "Fire-retardant treated lumber", "Any grade of lumber"], correct: 1, explanation: "Pressure-treated lumber is required wherever wood contacts concrete or masonry. Standard SPF will absorb moisture, rot, and attract insects." },
  { question: "What is the most common stud spacing for load-bearing and exterior walls?", options: ["12 inches on centre", "16 inches on centre", "24 inches on centre", "32 inches on centre"], correct: 1, explanation: "16 inches on centre (OC) is the standard spacing for load-bearing and exterior walls, providing structural strength and proper support for drywall." },
  { question: "What is the purpose of a header over a door or window opening?", options: ["To hold the drywall in place", "To carry the load from above and transfer it to the king studs", "To provide a nailing surface for trim", "To support the floor joists"], correct: 1, explanation: "A header spans the opening and carries the structural load from above, transferring it to the king studs on each side. Without it, the opening will sag." },
  { question: "What is a jack stud (trimmer stud)?", options: ["A full-height stud beside an opening", "A short stud that supports the header", "A stud used in non-load-bearing walls only", "A stud made from engineered lumber"], correct: 1, explanation: "The jack stud (also called a trimmer stud) is the shorter stud that runs from the bottom plate up to the header, directly supporting the header from below." },
  { question: "What should you NEVER do to a pre-fabricated roof truss?", options: ["Install it with a crane", "Paint it", "Cut, notch, or modify it without engineering approval", "Use metal connector plates"], correct: 2, explanation: "Pre-fabricated trusses are engineered assemblies. Any modification without engineering approval can cause catastrophic structural failure — even a small cut to a web member." },
  { question: "What is the maximum rise (vertical height) for each step in a residential staircase per the NBC?", options: ["150 mm (6 inches)", "175 mm (7 inches)", "200 mm (8 inches)", "225 mm (9 inches)"], correct: 2, explanation: "The NBC allows a maximum rise of 200 mm (approximately 8 inches) for residential stairs. Steeper steps are a tripping hazard and a code violation." },
  { question: "What is fire blocking in wall framing?", options: ["Fire-retardant treated lumber used for all studs", "Horizontal pieces of lumber in wall cavities that slow fire spread", "The double top plate on load-bearing walls", "Metal fire stops at electrical boxes"], correct: 1, explanation: "Fire blocking is horizontal lumber installed in wall cavities at mid-height to slow the spread of fire through the wall cavity. It is required by code and often missing in older homes." },
  { question: "What is the advantage of engineered I-joists (TJI joists) over solid lumber floor joists?", options: ["They are cheaper than solid lumber", "They are stronger, lighter, and more dimensionally stable — they do not warp or shrink", "They can be cut and notched freely", "They do not require hangers or fasteners"], correct: 1, explanation: "Engineered I-joists are stronger for their weight, do not warp or shrink like solid lumber, and allow longer spans. They are now standard in new residential construction." },
  { question: "What is the minimum run (horizontal depth) for each step in a residential staircase per the NBC?", options: ["180 mm (7 inches)", "200 mm (8 inches)", "235 mm (9.25 inches)", "280 mm (11 inches)"], correct: 2, explanation: "The NBC requires a minimum run of 235 mm (approximately 9.25 inches) to ensure there is enough foot space on each step for safe use." },
  { question: "When replacing damaged floor joists in an older home, what should you do if the existing joists appear undersized for the span?", options: ["Replace them in kind — match what was there", "Consult an engineer before replacing — the floor may need to be upgraded", "Use smaller joists to save cost", "Add extra joists without checking span tables"], correct: 1, explanation: "Older homes often have undersized framing that does not meet current code. Replacing in kind perpetuates the problem. An engineer must assess whether the floor needs to be upgraded." },
];

export default function FramingQuizPage() {
  return (
    <QuizTemplate
      moduleId="m04"
      moduleNumber="04"
      moduleTitle="Basic Residential Framing"
      accentColor="bg-amber-800"
      questions={questions}
    />
  );
}
