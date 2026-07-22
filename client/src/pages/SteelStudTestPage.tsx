import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";

const questions: TestQuestion[] = [
  { q: "In steel stud framing, what carries the vertical structural loads?", options: ["A. The steel studs", "B. The track", "C. The building's structural steel frame, not the stud walls", "D. The drywall"], correct: "C" },
  { q: "What is the most common steel stud width for standard interior walls with insulation?", options: ["A. 1-5/8 inch", "B. 2-1/2 inch", "C. 3-5/8 inch", "D. 6 inch"], correct: "C" },
  { q: "What does a lower gauge number mean for steel studs?", options: ["A. Thinner metal", "B. Thicker metal — stronger", "C. Lighter weight", "D. Smaller width"], correct: "B" },
  { q: "What tool is used to cut light-gauge steel studs without power tools?", options: ["A. Hacksaw", "B. Circular saw", "C. Aviation snips (tin snips)", "D. Jigsaw"], correct: "C" },
  { q: "What PPE is always required when handling cut steel studs?", options: ["A. Safety glasses only", "B. Hard hat only", "C. Heavy leather gloves — cut edges are razor sharp", "D. No PPE needed"], correct: "C" },
  { q: "What type of door frame is most commonly used in steel stud walls?", options: ["A. Welded frame", "B. Knock-down (KD) frame assembled on site", "C. Masonry frame", "D. Wood frame"], correct: "B" },
  { q: "What must you verify before hanging a door in a commercial frame?", options: ["A. The wall colour", "B. That the frame is plumb and square — measure diagonals to confirm", "C. That the door is painted", "D. That the hinges are the right colour"], correct: "B" },
  { q: "What is the required clearance at the top and sides of a commercial door?", options: ["A. 1/16 inch", "B. 1/8 inch", "C. 1/4 inch", "D. 1/2 inch"], correct: "B" },
  { q: "What must a fire-rated door always do when released?", options: ["A. Stay open for easy passage", "B. Self-close and latch automatically", "C. Lock automatically", "D. Open outward only"], correct: "B" },
  { q: "What is the consequence of propping a fire door open?", options: ["A. No consequence", "B. It is a life-safety violation and a major insurance and liability issue", "C. It voids only the door warranty", "D. It is allowed during business hours"], correct: "B" },
];

const answers: TestAnswer[] = [
  { q: 1, correct: "C", explanation: "Steel studs are non-structural — loads are carried by the building's structural frame." },
  { q: 2, correct: "C", explanation: "3-5/8 inch studs match standard 2x4 wall thickness and allow room for insulation." },
  { q: 3, correct: "B", explanation: "Lower gauge = thicker metal. 20-gauge is thicker and stronger than 25-gauge." },
  { q: 4, correct: "C", explanation: "Aviation snips cut light-gauge steel cleanly without sparks." },
  { q: 5, correct: "C", explanation: "Cut steel edges are razor sharp — heavy leather gloves are mandatory." },
  { q: 6, correct: "B", explanation: "Knock-down frames are assembled on site from three pieces — easiest for steel stud walls." },
  { q: 7, correct: "B", explanation: "Frame must be plumb and square before hanging the door — equal diagonals confirm square." },
  { q: 8, correct: "B", explanation: "1/8 inch clearance at top and sides is required for proper operation and fire rating." },
  { q: 9, correct: "B", explanation: "Fire doors must self-close and latch — this is a life-safety requirement." },
  { q: 10, correct: "B", explanation: "Propping a fire door open is a life-safety violation with serious insurance and legal consequences." },
];

export default function SteelStudTestPage() {
  return (
    <TestTemplate
      moduleId="m05"
      moduleNumber="05"
      moduleTitle="Steel Stud Framing"
      questions={questions}
      answers={answers}
    />
  );
}
