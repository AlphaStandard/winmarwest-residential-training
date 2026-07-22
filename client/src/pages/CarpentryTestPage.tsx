import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "Why are coped joints preferred over mitered joints for inside corners on baseboard?", options: ["A. They are faster to cut", "B. They stay tight as the wood expands and contracts with humidity changes", "C. They look better", "D. They require less material"], correct: "B" },
  { q: "What is the standard rough opening size for a pre-hung door?", options: ["A. Exactly the same size as the door", "B. 1 inch wider and 1 inch taller", "C. 2 inches wider and 2 inches taller", "D. 4 inches wider and 4 inches taller"], correct: "C" },
  { q: "What is the correct reveal (gap) around an interior door when properly installed?", options: ["A. No gap", "B. 1/16 inch", "C. 1/8 inch", "D. 1/4 inch"], correct: "C" },
  { q: "What must be applied to the sill of a rough opening before installing an exterior door or window?", options: ["A. Construction adhesive", "B. Flashing tape", "C. Exterior caulk", "D. Low-expansion foam"], correct: "B" },
  { q: "What type of foam should be used to insulate around window frames?", options: ["A. High-expansion foam", "B. Low-expansion (window and door) foam", "C. Any foam", "D. No foam — use fibreglass batt only"], correct: "B" },
  { q: "What is the purpose of baseboard trim?", options: ["A. To add structural support to the wall", "B. To cover the gap between the wall and floor and protect the wall base", "C. To provide a surface for painting", "D. To hold the drywall in place at the bottom"], correct: "B" },
  { q: "Where should trim nails be driven?", options: ["A. Into the drywall only", "B. Into the studs or the door/window frame", "C. Into the floor", "D. Anywhere — drywall is strong enough"], correct: "B" },
  { q: "What is a casement window?", options: ["A. A window that slides horizontally", "B. A window that cranks open on a hinge, like a door", "C. A window that does not open", "D. A window that slides up and down"], correct: "B" },
  { q: "What is the purpose of quarter-round (shoe moulding) at the base of a baseboard?", options: ["A. To add decorative detail only", "B. To cover the gap between the baseboard and the floor", "C. To hold the baseboard in place", "D. To protect the floor from the baseboard"], correct: "B" },
  { q: "What is the difference between a pre-hung door and a door slab?", options: ["A. A pre-hung door is larger", "B. A pre-hung door comes with the frame, hinges, and door stop assembled; a slab is the door only", "C. A slab door is more expensive", "D. There is no difference"], correct: "B" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "Coped joints stay tight as wood moves — mitered inside corners open up over time." },
  { q: 2, correct: "C", explanation: "2 inches wider and 2 inches taller than the door size — allows for frame, shims, and adjustment." },
  { q: 3, correct: "C", explanation: "1/8-inch reveal on all sides — allows door to swing freely and provides room for paint." },
  { q: 4, correct: "B", explanation: "Flashing tape on the sill is critical — missing flashing leads to rot in floor framing." },
  { q: 5, correct: "B", explanation: "Low-expansion foam only around windows — high-expansion foam bows the frame." },
  { q: 6, correct: "B", explanation: "Baseboard covers the floor-wall gap and protects the wall base." },
  { q: 7, correct: "B", explanation: "Nails must go into studs or door/window frame — drywall alone will not hold." },
  { q: 8, correct: "B", explanation: "Casement window cranks open on a side hinge — excellent seal when closed." },
  { q: 9, correct: "B", explanation: "Quarter-round covers the gap between baseboard and floor — needed for floating floor expansion." },
  { q: 10, correct: "B", explanation: "Pre-hung = complete unit (door + frame + hinges); slab = door panel only." },
];
export default function CarpentryTestPage() {
  return <TestTemplate moduleId="m18" moduleNumber="18" moduleTitle="Basic Carpentry" questions={questions} answers={answers} />;
}
