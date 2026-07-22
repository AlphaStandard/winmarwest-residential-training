import QuizTemplate, { QuizQuestion } from "@/components/QuizTemplate";

const questions: QuizQuestion[] = [
  { question: "What finish level is most commonly required for restoration work with flat paint?", options: ["Level 1", "Level 2", "Level 3", "Level 4"], correct: 3, explanation: "Level 4 (tape + three coats, sanded smooth) is the standard for most restoration work with flat or eggshell paint. Level 5 is required for gloss paint or critical lighting conditions." },
  { question: "What is the purpose of paper tape in drywall finishing?", options: ["To add colour to the seam", "To reinforce the seam and prevent cracking", "To hold the drywall sheets together", "To fill the gap between sheets"], correct: 1, explanation: "Paper tape reinforces the seam and prevents cracking. It must be fully embedded in the first coat of compound — bubbles under the tape will crack and peel over time." },
  { question: "What type of joint compound sets by chemical reaction and does not shrink?", options: ["All-purpose compound", "Lightweight compound", "Setting compound (hot mud)", "Topping compound"], correct: 2, explanation: "Setting compound (hot mud) sets by chemical reaction — not by drying — so it does not shrink. It is used for the first coat over tape and for filling large gaps. Available in 20, 45, and 90-minute set times." },
  { question: "Each successive coat of compound should be applied:", options: ["Narrower than the previous coat", "The same width as the previous coat", "Wider than the previous coat — feathering out further each time", "Only over the tape — not beyond it"], correct: 2, explanation: "Each coat is applied wider than the last — this is feathering. The goal is to gradually taper the compound out so there is no visible ridge. First coat: 6 inches, second: 10 inches, third: 12–14 inches." },
  { question: "What tool is used to check for ridges and imperfections in dried compound?", options: ["A level", "A flashlight held at a low angle (raking light)", "A moisture meter", "A tape measure"], correct: 1, explanation: "Holding a flashlight or work light at a low angle (raking light) across the wall reveals every ridge, hollow, and tool mark. Fix all imperfections before priming — paint makes them more visible, not less." },
  { question: "What happens if you apply a new coat of compound before the previous coat is fully dry?", options: ["It dries faster", "It creates a stronger bond", "It causes cracking, bubbling, and shrinkage", "Nothing — wet-on-wet is fine"], correct: 2, explanation: "Wet compound applied over wet compound causes cracking, bubbling, and shrinkage as both coats dry and move at different rates. Always wait until the compound is fully white (not grey) before applying the next coat." },
  { question: "What is installed on outside (exterior) corners before applying compound?", options: ["Paper tape only", "Mesh tape", "Metal or vinyl corner bead", "Nothing — compound is applied directly"], correct: 2, explanation: "Metal or vinyl corner bead is nailed or crimped to outside corners before compound is applied. The bead protects the corner from impact damage and provides a straight guide for the knife." },
  { question: "Why must drywall be primed before painting?", options: ["Primer adds colour", "Primer prevents the compound from absorbing paint differently than the drywall paper, which causes flashing", "Primer makes the wall stronger", "Primer is only needed on new construction — not restoration"], correct: 1, explanation: "Joint compound absorbs paint differently than drywall paper, creating dull spots called flashing. A coat of drywall primer seals both surfaces so the paint coat goes on uniformly." },
  { question: "What should you do if you accidentally sand through the drywall paper face?", options: ["Paint over it — it will be fine", "Apply a thin skim coat of compound to seal the paper fibres before priming", "Replace the entire drywall sheet", "Apply two extra coats of paint"], correct: 1, explanation: "Sanding through the paper creates a fuzzy surface that will show through paint. Apply a thin skim coat of compound to seal the fibres, let dry, sand smooth, then prime." },
  { question: "When finishing inside corners, what is the correct technique?", options: ["Finish both sides at the same time while both are wet", "Finish one side at a time — let one side dry before doing the other", "Only apply compound to one side of an inside corner", "Use corner bead on inside corners the same as outside corners"], correct: 1, explanation: "Inside corners are finished one side at a time. Finishing both sides while wet causes the knife to pull compound from the side you just finished. Let one side dry completely before finishing the other." },
];

export default function DrywallFinishQuizPage() {
  return (
    <QuizTemplate
      moduleId="m13"
      moduleNumber="13"
      moduleTitle="Drywall Finishing"
      accentColor="bg-slate-600"
      questions={questions}
    />
  );
}
