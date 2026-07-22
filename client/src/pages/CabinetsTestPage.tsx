import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "What is the standard height of base kitchen cabinets?", options: ["A. 30 inches", "B. 32 inches", "C. 34.5 inches", "D. 36 inches"], correct: "C" },
  { q: "Why must upper cabinets be screwed into studs?", options: ["A. Studs look better than drywall anchors", "B. Upper cabinets can weigh hundreds of pounds — screws into drywall alone will pull out", "C. Building code requires it for aesthetic reasons", "D. It is optional — wall anchors work just as well"], correct: "B" },
  { q: "Which cabinets should be installed first?", options: ["A. Base cabinets first", "B. Upper cabinets first", "C. It does not matter", "D. Both at the same time"], correct: "B" },
  { q: "What determines the height of the base cabinet level line?", options: ["A. The lowest point of the floor", "B. The highest point of the floor", "C. The centre of the floor", "D. The door height"], correct: "B" },
  { q: "What is the standard countertop overhang beyond the face of the base cabinet?", options: ["A. 0 inches", "B. 0.75 inches", "C. 1.5 inches", "D. 3 inches"], correct: "C" },
  { q: "What must be applied under a vanity top before setting it on the vanity cabinet?", options: ["A. Construction adhesive", "B. Silicone caulk", "C. Thin-set mortar", "D. Nothing"], correct: "B" },
  { q: "Where must countertop seams land?", options: ["A. Seams can be anywhere", "B. Directly over a cabinet wall or support block", "C. At least 6 inches from any support", "D. In the centre of the cabinet run"], correct: "B" },
  { q: "What is a vanity top with an integrated sink called?", options: ["A. A drop-in top", "B. A cultured marble top", "C. An undermount top", "D. A farmhouse top"], correct: "B" },
  { q: "What is the minimum number of screws per stud when mounting upper cabinets?", options: ["A. 1 screw per stud", "B. 2 screws per stud", "C. 3 screws per stud", "D. 4 screws per stud"], correct: "B" },
  { q: "What should be done to adjacent cabinets before mounting them to the wall?", options: ["A. Paint them first", "B. Clamp and screw through the face frames to join them", "C. Leave a gap between them for expansion", "D. Mount each one independently"], correct: "B" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "C", explanation: "34.5 inches — with 1.5-inch countertop = 36-inch finished counter height." },
  { q: 2, correct: "B", explanation: "Hundreds of pounds of load — screws into drywall alone will pull out." },
  { q: 3, correct: "B", explanation: "Upper cabinets first — more room to work, easier to use a ledger board." },
  { q: 4, correct: "B", explanation: "Highest floor point sets the height — shim up from there." },
  { q: 5, correct: "C", explanation: "1.5-inch overhang is standard — protects cabinet face from drips." },
  { q: 6, correct: "B", explanation: "Silicone under vanity top — prevents water seeping in and rotting the cabinet." },
  { q: 7, correct: "B", explanation: "Seams over cabinet walls or support blocks — unsupported seams crack." },
  { q: 8, correct: "B", explanation: "Cultured marble top = pre-made with integrated sink bowl." },
  { q: 9, correct: "B", explanation: "Minimum 2 screws per stud — redundancy if one screw fails." },
  { q: 10, correct: "B", explanation: "Clamp and screw face frames together first — creates unified run, aligns doors and drawers." },
];
export default function CabinetsTestPage() {
  return <TestTemplate moduleId="m20" moduleNumber="20" moduleTitle="Cabinets & Vanities" questions={questions} answers={answers} />;
}
