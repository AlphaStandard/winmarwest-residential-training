import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";

const questions: TestQuestion[] = [
  { q: "A wall that runs perpendicular to the floor joists is most likely:", options: ["A. Non-load-bearing", "B. A partition wall only", "C. Load-bearing", "D. A decorative wall"], correct: "C" },
  { q: "What is the golden rule when you are unsure if a wall is load-bearing?", options: ["A. Remove it carefully and see what happens", "B. Ask a coworker to guess", "C. Do not remove it — stop and call your supervisor", "D. Remove the drywall first to check"], correct: "C" },
  { q: "Before removing a load-bearing wall, what must be erected first?", options: ["A. A new permanent beam", "B. Temporary supporting walls (shoring walls)", "C. Extra drywall on adjacent walls", "D. Nothing — just work quickly"], correct: "B" },
  { q: "What must be placed under a temporary support wall to protect the floor?", options: ["A. Nothing needed", "B. A rubber mat", "C. Plywood to spread the load", "D. Cardboard"], correct: "C" },
  { q: "How close to the wall being removed should a temporary support wall be placed?", options: ["A. As far away as possible", "B. Directly on top of the wall being removed", "C. Typically within 24 inches of the wall being removed", "D. Distance does not matter"], correct: "C" },
  { q: "An LVL beam is:", options: ["A. A steel I-beam painted to look like wood", "B. Laminated Veneer Lumber — an engineered wood beam stronger than solid lumber", "C. A type of glue-laminated timber", "D. A light-gauge steel beam"], correct: "B" },
  { q: "Which is a sign that a wall is likely load-bearing?", options: ["A. It runs parallel to the floor joists", "B. There is nothing above or below it", "C. There is a wall, post, or column directly below it in the basement", "D. It is an interior wall that only divides rooms"], correct: "C" },
  { q: "What is the load path?", options: ["A. The route workers take through a building", "B. The route that gravity takes through a building from roof to foundation", "C. The path electrical wires take through a wall", "D. The direction water drains off a roof"], correct: "B" },
  { q: "When must you involve a professional engineer in structural work?", options: ["A. Only for new construction", "B. Only when removing exterior walls", "C. When removing load-bearing walls, repairing structural damage, or adding openings in load-bearing walls", "D. Engineers are not needed for residential work"], correct: "C" },
  { q: "What happens if a temporary support wall is not tight to the ceiling?", options: ["A. It still works fine", "B. It carries no load — a loose temp wall provides no support", "C. It works better because it can flex", "D. It is safer because it will not damage the ceiling"], correct: "B" },
];

const answers: TestAnswer[] = [
  { q: 1, correct: "C", explanation: "Walls perpendicular to floor joists typically support joist ends — a key load-bearing indicator." },
  { q: 2, correct: "C", explanation: "When in doubt, stop and call your supervisor — never guess with structural elements." },
  { q: 3, correct: "B", explanation: "Temporary shoring walls must be in place and carrying the load before any structural removal." },
  { q: 4, correct: "C", explanation: "Plywood spreads the concentrated load of the temp wall and protects the floor below." },
  { q: 5, correct: "C", explanation: "Within 24 inches — too far away causes joist deflection and damage to finishes above." },
  { q: 6, correct: "B", explanation: "LVL is Laminated Veneer Lumber — engineered wood that is stronger and more consistent than solid lumber." },
  { q: 7, correct: "C", explanation: "A wall, post, or column below a wall in the basement indicates the load is being transferred down." },
  { q: 8, correct: "B", explanation: "The load path is the route gravity takes from roof to foundation through all structural elements." },
  { q: 9, correct: "C", explanation: "Engineers are required for load-bearing wall removal, structural damage repair, and new openings in load-bearing walls." },
  { q: 10, correct: "B", explanation: "A temp wall not in full contact with the ceiling carries zero load — shim it tight before proceeding." },
];

export default function StructuralTestPage() {
  return (
    <TestTemplate
      moduleId="m06"
      moduleNumber="06"
      moduleTitle="Structural Identification"
      questions={questions}
      answers={answers}
    />
  );
}
