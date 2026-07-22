import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "What is the purpose of a P-trap under a sink?", options: ["A. To slow the water flow", "B. To hold water and block sewer gas from entering the home", "C. To filter the drain water", "D. To connect the supply lines"], correct: "B" },
  { q: "What is the required slope for drain lines?", options: ["A. Level — no slope", "B. 1/8 inch per foot", "C. 1/4 inch per foot", "D. 1/2 inch per foot"], correct: "C" },
  { q: "What is a wax ring used for?", options: ["A. To seal the supply line connections", "B. To seal the base of the toilet to the floor flange and block sewer gas", "C. To level the toilet", "D. To cushion the toilet base"], correct: "B" },
  { q: "What happens if a toilet rocks after installation?", options: ["A. It is normal", "B. The wax ring seal is broken — sewer water leaks under the toilet with every flush", "C. The flange bolts are too tight", "D. The supply line is not connected properly"], correct: "B" },
  { q: "When should the faucet and drain assembly be installed on a sink?", options: ["A. After the sink is set in the countertop", "B. Before the sink is set in the countertop — easier to work on a bench", "C. It does not matter", "D. After all plumbing connections are made"], correct: "B" },
  { q: "What must be installed under every plumbing fixture?", options: ["A. A pressure regulator", "B. A shut-off valve", "C. A water filter", "D. A backflow preventer"], correct: "B" },
  { q: "How should toilet flange bolts be tightened?", options: ["A. As tight as possible", "B. Until snug, then 1/4 turn more — do not overtighten", "C. Hand-tight only", "D. Use a torque wrench"], correct: "B" },
  { q: "What is the correct way to lower a toilet onto the floor flange?", options: ["A. Slide it into position", "B. Lower it straight down — do not slide it", "C. Drop it from above", "D. It does not matter"], correct: "B" },
  { q: "What type of shower door requires no swing clearance?", options: ["A. Hinged (pivot) door", "B. Sliding (bypass) door", "C. Bi-fold door", "D. Frameless door"], correct: "B" },
  { q: "How long should you run water after installing a plumbing fixture before checking for leaks?", options: ["A. 10 seconds", "B. 30 seconds", "C. 2 minutes", "D. 10 minutes"], correct: "C" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "P-trap holds water to block sewer gas — never remove or cap it." },
  { q: 2, correct: "C", explanation: "1/4 inch per foot slope — too little causes clogs; too much causes waste to separate." },
  { q: 3, correct: "B", explanation: "Wax ring seals toilet base to floor flange — one-time use, always replace when toilet is removed." },
  { q: 4, correct: "B", explanation: "Rocking toilet = broken wax ring = sewer water under the floor. Re-set immediately." },
  { q: 5, correct: "B", explanation: "Install faucet and drain on bench before setting sink — much easier than working inside a cabinet." },
  { q: 6, correct: "B", explanation: "Shut-off valve under every fixture — required by code; allows servicing without shutting off whole house." },
  { q: 7, correct: "B", explanation: "Snug + 1/4 turn — porcelain base cracks if overtightened." },
  { q: 8, correct: "B", explanation: "Straight down only — sliding smears the wax ring and breaks the seal." },
  { q: 9, correct: "B", explanation: "Sliding door — two panels bypass each other; no swing clearance needed." },
  { q: 10, correct: "C", explanation: "2 minutes minimum — some leaks only appear under sustained flow." },
];
export default function PlumbingFixturesTestPage() {
  return <TestTemplate moduleId="m21" moduleNumber="21" moduleTitle="Plumbing Fixtures" questions={questions} answers={answers} />;
}
