import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";

const questions: TestQuestion[] = [
  { q: "What finish level is most commonly required for restoration work with flat paint?", options: ["A. Level 1", "B. Level 2", "C. Level 3", "D. Level 4"], correct: "D" },
  { q: "What is the purpose of paper tape in drywall finishing?", options: ["A. To add colour to the seam", "B. To reinforce the seam and prevent cracking", "C. To hold the drywall sheets together", "D. To fill the gap between sheets"], correct: "B" },
  { q: "What type of joint compound sets by chemical reaction and does not shrink?", options: ["A. All-purpose compound", "B. Lightweight compound", "C. Setting compound (hot mud)", "D. Topping compound"], correct: "C" },
  { q: "Each successive coat of compound should be applied:", options: ["A. Narrower than the previous coat", "B. The same width as the previous coat", "C. Wider than the previous coat — feathering out further each time", "D. Only over the tape"], correct: "C" },
  { q: "What tool is used to check for ridges and imperfections in dried compound?", options: ["A. A level", "B. A flashlight held at a low angle (raking light)", "C. A moisture meter", "D. A tape measure"], correct: "B" },
  { q: "What happens if you apply a new coat before the previous coat is fully dry?", options: ["A. It dries faster", "B. It creates a stronger bond", "C. It causes cracking, bubbling, and shrinkage", "D. Nothing — wet-on-wet is fine"], correct: "C" },
  { q: "What is installed on outside corners before applying compound?", options: ["A. Paper tape only", "B. Mesh tape", "C. Metal or vinyl corner bead", "D. Nothing — compound is applied directly"], correct: "C" },
  { q: "Why must drywall be primed before painting?", options: ["A. Primer adds colour", "B. Primer prevents flashing — compound absorbs paint differently than drywall paper", "C. Primer makes the wall stronger", "D. Primer is only needed on new construction"], correct: "B" },
  { q: "What should you do if you accidentally sand through the drywall paper face?", options: ["A. Paint over it", "B. Apply a thin skim coat of compound to seal the paper fibres before priming", "C. Replace the entire sheet", "D. Apply two extra coats of paint"], correct: "B" },
  { q: "When finishing inside corners, what is the correct technique?", options: ["A. Finish both sides at the same time", "B. Finish one side at a time — let one side dry before doing the other", "C. Only apply compound to one side", "D. Use corner bead on inside corners"], correct: "B" },
];

const answers: TestAnswer[] = [
  { q: 1, correct: "D", explanation: "Level 4 (three coats, sanded smooth) is standard for most restoration work with flat paint." },
  { q: 2, correct: "B", explanation: "Paper tape reinforces seams and prevents cracking — must be fully embedded in first coat." },
  { q: 3, correct: "C", explanation: "Setting compound (hot mud) sets by chemical reaction — does not shrink; used for first coat and large gaps." },
  { q: 4, correct: "C", explanation: "Each coat is wider than the last (feathering) to taper compound with no visible ridge." },
  { q: 5, correct: "B", explanation: "Raking light reveals every ridge and imperfection — fix all before priming." },
  { q: 6, correct: "C", explanation: "Wet over wet causes cracking and bubbling — always wait for full drying (compound must be white, not grey)." },
  { q: 7, correct: "C", explanation: "Metal or vinyl corner bead protects outside corners and provides a straight guide for the knife." },
  { q: 8, correct: "B", explanation: "Without primer, compound absorbs paint differently than drywall paper, causing dull flashing spots." },
  { q: 9, correct: "B", explanation: "Skim coat seals sanded-through paper fibres before priming — prevents fuzz showing through paint." },
  { q: 10, correct: "B", explanation: "Inside corners: one side at a time — let first side dry before finishing the other to avoid pulling." },
];

export default function DrywallFinishTestPage() {
  return (
    <TestTemplate
      moduleId="m13"
      moduleNumber="13"
      moduleTitle="Drywall Finishing"
      questions={questions}
      answers={answers}
    />
  );
}
