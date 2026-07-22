import QuizTemplate, { QuizQuestion } from "@/components/QuizTemplate";

const questions: QuizQuestion[] = [
  { question: "What is the minimum slope required for drain pipes to flow properly?", options: ["1/8 inch per foot", "1/4 inch per foot", "1/2 inch per foot", "1 inch per foot"], correct: 1, explanation: "Drain pipes require a minimum slope of 1/4 inch per foot (about 2%) to ensure water and waste flow by gravity without sitting in the pipe and causing clogs." },
  { question: "What is the most common toilet rough-in dimension from the finished wall to the centre of the drain?", options: ["10 inches", "12 inches", "14 inches", "16 inches"], correct: 1, explanation: "The standard toilet rough-in is 12 inches from the finished wall to the centre of the drain. Some older toilets use 10 or 14 inches — always check the fixture spec sheet." },
  { question: "In residential plumbing, which side is the hot water supply on?", options: ["Right side", "Left side", "Either side — it does not matter", "Hot water is always on the bottom"], correct: 1, explanation: "Hot water is always on the left side and cold water is on the right side. This is a universal plumbing standard that applies to all fixtures." },
  { question: "What is the purpose of a P-trap under a sink?", options: ["To slow down the water flow", "To hold water and create a seal that prevents sewer gas from entering the building", "To filter debris from the drain", "To reduce water pressure"], correct: 1, explanation: "The P-trap holds water in its U-shaped curve, creating a water seal that blocks sewer gases (including toxic hydrogen sulfide and methane) from entering the building through the drain." },
  { question: "What happens to a trap without a vent pipe?", options: ["It works better without a vent", "The water in the trap gets siphoned out, allowing sewer gas in", "Nothing — vents are optional", "The trap fills up with water and overflows"], correct: 1, explanation: "Without a vent, negative pressure created by draining water siphons the water out of the trap, breaking the seal and allowing sewer gas to enter the building." },
  { question: "What type of pipe is most commonly used for supply lines in modern Canadian residential construction?", options: ["Copper only", "Galvanized steel", "PEX (cross-linked polyethylene)", "PVC"], correct: 2, explanation: "PEX is now the most common supply pipe in modern Canadian residential construction. It is flexible, freeze-resistant, easy to install, and less expensive than copper." },
  { question: "What colour is ABS drain pipe?", options: ["White", "Black", "Grey", "Orange"], correct: 1, explanation: "ABS (Acrylonitrile Butadiene Styrene) drain pipe is black. PVC drain pipe is white. Both are used for drain, waste, and vent systems in Canadian residential construction." },
  { question: "What type of shut-off valve is most reliable and is used on main supply lines?", options: ["Gate valve", "Globe valve", "Ball valve — quarter-turn", "Angle stop"], correct: 2, explanation: "Ball valves are the most reliable shut-off valve — they use a quarter-turn operation and rarely fail. Gate valves are older and prone to seizing. Ball valves are the standard for main supply lines." },
  { question: "Who is legally allowed to perform rough-in plumbing work in MB, SK, and AB?", options: ["Any construction worker", "Only engineers", "A licensed journeyman plumber, or workers under direct plumber supervision", "Anyone with a general contractor licence"], correct: 2, explanation: "In all three prairie provinces, plumbing work must be performed by or under the direct supervision of a licensed journeyman plumber. Working independently without a licence is illegal." },
  { question: "What should you always do before starting any plumbing work on a restoration job?", options: ["Start cutting pipes immediately", "Locate the main water shut-off and test all shut-off valves", "Remove all drywall first", "Call the city water department"], correct: 1, explanation: "Always locate the main shut-off before starting plumbing work. Test all shut-off valves — corroded valves may not close fully. Never assume a valve works until you test it." },
];

export default function RoughPlumbingQuizPage() {
  return (
    <QuizTemplate
      moduleId="m07"
      moduleNumber="07"
      moduleTitle="Rough-In Plumbing"
      accentColor="bg-blue-800"
      questions={questions}
    />
  );
}
