import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";

const questions: TestQuestion[] = [
  { q: "What is the minimum slope required for drain pipes to flow properly?", options: ["A. 1/8 inch per foot", "B. 1/4 inch per foot", "C. 1/2 inch per foot", "D. 1 inch per foot"], correct: "B" },
  { q: "What is the most common toilet rough-in dimension from the finished wall to the centre of the drain?", options: ["A. 10 inches", "B. 12 inches", "C. 14 inches", "D. 16 inches"], correct: "B" },
  { q: "In residential plumbing, which side is the hot water supply on?", options: ["A. Right side", "B. Left side", "C. Either side", "D. Hot water is always on the bottom"], correct: "B" },
  { q: "What is the purpose of a P-trap under a sink?", options: ["A. To slow down water flow", "B. To hold water and create a seal that prevents sewer gas from entering the building", "C. To filter debris from the drain", "D. To reduce water pressure"], correct: "B" },
  { q: "What happens to a trap without a vent pipe?", options: ["A. It works better without a vent", "B. The water in the trap gets siphoned out, allowing sewer gas in", "C. Nothing — vents are optional", "D. The trap fills up and overflows"], correct: "B" },
  { q: "What type of pipe is most commonly used for supply lines in modern Canadian residential construction?", options: ["A. Copper only", "B. Galvanized steel", "C. PEX (cross-linked polyethylene)", "D. PVC"], correct: "C" },
  { q: "What colour is ABS drain pipe?", options: ["A. White", "B. Black", "C. Grey", "D. Orange"], correct: "B" },
  { q: "What type of shut-off valve is most reliable for main supply lines?", options: ["A. Gate valve", "B. Globe valve", "C. Ball valve — quarter-turn", "D. Angle stop"], correct: "C" },
  { q: "Who is legally allowed to perform rough-in plumbing work in MB, SK, and AB?", options: ["A. Any construction worker", "B. Only engineers", "C. A licensed journeyman plumber, or workers under direct plumber supervision", "D. Anyone with a general contractor licence"], correct: "C" },
  { q: "What should you always do before starting any plumbing work on a restoration job?", options: ["A. Start cutting pipes immediately", "B. Locate the main water shut-off and test all shut-off valves", "C. Remove all drywall first", "D. Call the city water department"], correct: "B" },
];

const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "Minimum 1/4 inch per foot slope ensures gravity drainage without water sitting in the pipe." },
  { q: 2, correct: "B", explanation: "Standard toilet rough-in is 12 inches from finished wall to drain centre. Always check fixture spec sheet." },
  { q: 3, correct: "B", explanation: "Hot water is always on the left, cold on the right — a universal plumbing standard." },
  { q: 4, correct: "B", explanation: "The P-trap water seal blocks sewer gases (hydrogen sulfide and methane) from entering the building." },
  { q: 5, correct: "B", explanation: "Without a vent, negative pressure siphons the trap water out, breaking the gas seal." },
  { q: 6, correct: "C", explanation: "PEX is the most common modern supply pipe — flexible, freeze-resistant, and easy to install." },
  { q: 7, correct: "B", explanation: "ABS drain pipe is black; PVC drain pipe is white. Both are used for DWV systems." },
  { q: 8, correct: "C", explanation: "Ball valves are most reliable — quarter-turn operation, rarely fail, standard for main lines." },
  { q: 9, correct: "C", explanation: "Licensed journeyman plumber required in MB, SK, AB — or direct supervision by one." },
  { q: 10, correct: "B", explanation: "Always locate the main shut-off and test all valves before starting any plumbing work." },
];

export default function RoughPlumbingTestPage() {
  return (
    <TestTemplate
      moduleId="m07"
      moduleNumber="07"
      moduleTitle="Rough-In Plumbing"
      questions={questions}
      answers={answers}
    />
  );
}
