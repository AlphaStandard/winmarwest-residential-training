import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "Which flooring type is 100% waterproof and most common in restoration work?", options: ["A. Laminate", "B. Solid hardwood", "C. LVP (Luxury Vinyl Plank)", "D. Engineered hardwood"], correct: "C" },
  { q: "What is the required expansion gap at walls when installing LVP or laminate?", options: ["A. No gap needed", "B. 1/8 inch", "C. 1/4 inch", "D. 1/2 inch"], correct: "C" },
  { q: "Why is a power stretcher required for carpet installation?", options: ["A. It cuts the carpet faster", "B. It ensures the carpet is stretched tight enough to prevent ripples and waves over time", "C. It installs the tack strip", "D. It is only needed for commercial carpet"], correct: "B" },
  { q: "What is the purpose of tack strip in carpet installation?", options: ["A. To hold the underpad in place", "B. To anchor the stretched carpet at the perimeter of the room", "C. To protect the wall from the carpet edge", "D. To provide cushioning under the carpet"], correct: "B" },
  { q: "Can laminate flooring be installed in a bathroom?", options: ["A. Yes — laminate is waterproof", "B. Yes — if sealed with caulk at the edges", "C. No — laminate is not waterproof and will swell and delaminate", "D. Yes — if a moisture barrier is installed underneath"], correct: "C" },
  { q: "What warning applies to vinyl sheet flooring installed before 1985?", options: ["A. It may contain lead paint", "B. It may contain asbestos and must be tested before sanding or scraping", "C. It must be removed before installing new flooring", "D. It is not compatible with modern adhesives"], correct: "B" },
  { q: "How far from the wall should tack strip be installed?", options: ["A. Touching the wall", "B. 3/8 inch from the wall", "C. 1 inch from the wall", "D. 2 inches from the wall"], correct: "B" },
  { q: "What is rubber or vinyl base used for?", options: ["A. To protect the floor from furniture", "B. To cover the gap between the floor and wall and protect the wall base", "C. To provide cushioning under flooring", "D. To waterproof the floor edge"], correct: "B" },
  { q: "What is the minimum end joint stagger required between rows of LVP?", options: ["A. No stagger required", "B. 2 inches", "C. 6 inches", "D. 12 inches"], correct: "C" },
  { q: "What tool is used to cut LVP planks without a saw?", options: ["A. A circular saw", "B. A utility knife — score and snap", "C. A jigsaw", "D. A table saw"], correct: "B" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "C", explanation: "LVP is 100% waterproof, click-lock install, most common in restoration." },
  { q: 2, correct: "C", explanation: "1/4-inch expansion gap at all walls — covered by base moulding." },
  { q: 3, correct: "B", explanation: "Power stretcher prevents ripples — knee kicker alone is not sufficient for large rooms." },
  { q: 4, correct: "B", explanation: "Tack strip anchors stretched carpet at perimeter — tacks grip the carpet backing." },
  { q: 5, correct: "C", explanation: "Laminate is NOT waterproof — swells and delaminates in wet areas. Use LVP or tile." },
  { q: 6, correct: "B", explanation: "Pre-1985 vinyl may contain asbestos — test before sanding or scraping." },
  { q: 7, correct: "B", explanation: "3/8 inch from wall — allows carpet edge to be tucked between strip and wall." },
  { q: 8, correct: "B", explanation: "Rubber/vinyl base covers floor-wall gap and protects wall in commercial/utility spaces." },
  { q: 9, correct: "C", explanation: "Minimum 6-inch stagger between rows — prevents weak H-pattern." },
  { q: 10, correct: "B", explanation: "Score with utility knife and snap — fastest and quietest method for LVP cuts." },
];
export default function FlooringTestPage() {
  return <TestTemplate moduleId="m17" moduleNumber="17" moduleTitle="Flooring Installation" questions={questions} answers={answers} />;
}
