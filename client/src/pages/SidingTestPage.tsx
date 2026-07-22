import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "Why must vinyl siding be nailed in the center of the nailing slot?", options: ["A. To make it look better", "B. To allow the panel to expand and contract freely with temperature changes", "C. To prevent the panel from falling off", "D. To make removal easier"], correct: "B" },
  { q: "What is the purpose of house wrap (weather barrier) behind siding?", options: ["A. To add insulation value", "B. To act as a second line of defence against water", "C. To hold the siding in place", "D. To prevent air leakage only"], correct: "B" },
  { q: "What sets the angle of every vinyl siding panel above it?", options: ["A. The first field panel", "B. The starter strip", "C. The J-channel", "D. The corner post"], correct: "B" },
  { q: "What is flashing used for in siding installation?", options: ["A. To hold the siding panels together", "B. To direct water away from joints where water could enter the wall", "C. To add colour accents", "D. To connect the siding to the house wrap"], correct: "B" },
  { q: "What is the correct overlap direction for flashing?", options: ["A. Lower layers overlap upper layers", "B. Upper layers overlap lower layers — like shingles", "C. It does not matter", "D. Seal with caulk instead"], correct: "B" },
  { q: "What is the first layer of a three-coat stucco system called?", options: ["A. Brown coat", "B. Finish coat", "C. Scratch coat", "D. Base coat"], correct: "C" },
  { q: "Why is stucco prone to cracking in prairie climates?", options: ["A. Applied too thick", "B. Extreme temperature swings between summer and winter", "C. High humidity", "D. Poor quality materials"], correct: "B" },
  { q: "How should vinyl siding panel ends be overlapped?", options: ["A. No overlap — butt the ends together", "B. 1 inch overlap — stagger joints so they do not line up vertically", "C. 2 inch overlap — align joints vertically", "D. 3 inch overlap"], correct: "B" },
  { q: "What is installed around windows and doors before vinyl siding field panels?", options: ["A. Corner posts", "B. Starter strip", "C. J-channel", "D. House wrap"], correct: "C" },
  { q: "What type of siding is most common in residential construction in MB, SK, and AB?", options: ["A. Stucco", "B. Composite / fibre cement", "C. Vinyl siding", "D. Metal siding"], correct: "C" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "Center of slot + 1/16-inch gap allows expansion/contraction — nailing at ends causes buckling." },
  { q: 2, correct: "B", explanation: "House wrap = second line of defence — siding is a rain screen, not waterproof." },
  { q: 3, correct: "B", explanation: "Starter strip sets the angle for all panels above — must be perfectly level." },
  { q: 4, correct: "B", explanation: "Flashing directs water away from joints — critical at windows, doors, wall-roof intersections." },
  { q: 5, correct: "B", explanation: "Upper over lower — like shingles; reversed flashing directs water into the wall." },
  { q: 6, correct: "C", explanation: "Scratch coat = first layer over metal lath; scratched to create bonding surface for brown coat." },
  { q: 7, correct: "B", explanation: "Extreme temperature swings cause expansion/contraction cycles that crack stucco over time." },
  { q: 8, correct: "B", explanation: "1-inch overlap, staggered joints — no vertical lines of joints." },
  { q: 9, correct: "C", explanation: "J-channel installed first around all openings; field panels trim into it." },
  { q: 10, correct: "C", explanation: "Vinyl siding is most common in MB, SK, AB — low maintenance, wide colour range, good performance." },
];
export default function SidingTestPage() {
  return <TestTemplate moduleId="m25" moduleNumber="25" moduleTitle="Siding" questions={questions} answers={answers} />;
}
