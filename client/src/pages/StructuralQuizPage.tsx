import QuizTemplate, { QuizQuestion } from "@/components/QuizTemplate";

const questions: QuizQuestion[] = [
  { question: "A wall that runs perpendicular to the floor joists is most likely:", options: ["Non-load-bearing", "A partition wall only", "Load-bearing", "A decorative wall"], correct: 2, explanation: "Walls running perpendicular to floor joists are typically load-bearing because they support the ends of the joists. This is one of the key indicators to check." },
  { question: "What is the golden rule when you are unsure if a wall is load-bearing?", options: ["Remove it carefully and see what happens", "Ask a coworker to guess", "Do not remove it — stop and call your supervisor", "Remove the drywall first to check"], correct: 2, explanation: "When in doubt, do not remove it. It is always better to stop and ask than to remove a structural member and cause serious damage or injury." },
  { question: "Before removing a load-bearing wall, what must be erected first?", options: ["A new permanent beam", "Temporary supporting walls (shoring walls)", "Extra drywall on adjacent walls", "Nothing — just work quickly"], correct: 1, explanation: "Temporary supporting walls must be in place and confirmed to be carrying the load before any structural member is removed. They carry the load while the permanent structure is replaced." },
  { question: "What must be placed under a temporary support wall to protect the floor?", options: ["Nothing needed", "A rubber mat", "Plywood to spread the load", "Cardboard"], correct: 2, explanation: "The concentrated load of a temp wall can damage flooring and the subfloor. Plywood spreads the load over a larger area and protects the floor." },
  { question: "How close to the wall being removed should a temporary support wall be placed?", options: ["As far away as possible", "Directly on top of the wall being removed", "Typically within 24 inches of the wall being removed", "Distance does not matter"], correct: 2, explanation: "Temp walls must be close to the wall being removed — typically within 24 inches. Placing them too far away causes floor joists to deflect and can damage finishes above." },
  { question: "An LVL beam is:", options: ["A steel I-beam painted to look like wood", "Laminated Veneer Lumber — an engineered wood beam stronger than solid lumber", "A type of glue-laminated timber", "A light-gauge steel beam"], correct: 1, explanation: "LVL (Laminated Veneer Lumber) is an engineered wood product made from thin wood veneers glued together. It is stronger and more consistent than solid lumber and is commonly used for headers and beams." },
  { question: "Which of the following is a sign that a wall is likely load-bearing?", options: ["It runs parallel to the floor joists", "There is nothing above or below it in the structure", "There is a wall, post, or column directly below it in the basement", "It is an interior wall that only divides rooms"], correct: 2, explanation: "A wall, post, or column directly below a wall in the basement is a strong indicator that the wall above is load-bearing — the load is being transferred down through the structure." },
  { question: "What is the load path?", options: ["The route workers take through a building", "The route that gravity takes through a building from roof to foundation", "The path electrical wires take through a wall", "The direction water drains off a roof"], correct: 1, explanation: "The load path is the route gravity takes through a building — from the roof, through trusses, walls, beams, and posts, down to the foundation. Understanding it helps identify structural elements." },
  { question: "When must you involve a professional engineer in structural work?", options: ["Only for new construction, not restoration", "Only when removing exterior walls", "When removing any load-bearing wall, repairing damaged structural members, or adding new openings in load-bearing walls", "Engineers are not needed for residential work"], correct: 2, explanation: "Engineers must be involved when removing load-bearing walls, repairing structural damage, adding openings in load-bearing walls, addressing foundation concerns, or jacking and levelling a structure." },
  { question: "What happens if a temporary support wall is not tight to the ceiling?", options: ["It still works fine", "It carries no load — a loose temp wall provides no support", "It works better because it can flex", "It is safer because it will not damage the ceiling"], correct: 1, explanation: "A temp wall that is not in full contact with the ceiling carries no load at all. Use shims to ensure full, tight contact before removing any structural member." },
];

export default function StructuralQuizPage() {
  return (
    <QuizTemplate
      moduleId="m06"
      moduleNumber="06"
      moduleTitle="Structural Identification"
      accentColor="bg-stone-700"
      questions={questions}
    />
  );
}
