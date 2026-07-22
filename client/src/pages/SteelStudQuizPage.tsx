import QuizTemplate, { QuizQuestion } from "@/components/QuizTemplate";

const questions: QuizQuestion[] = [
  { question: "In steel stud framing, what carries the vertical structural loads?", options: ["The steel studs", "The track", "The building's structural steel frame, not the stud walls", "The drywall"], correct: 2, explanation: "Steel studs are non-structural — they carry no vertical load. Structural loads in steel-framed buildings are carried by the building's structural frame. Studs only support finishes." },
  { question: "What is the most common steel stud width for standard interior walls with insulation?", options: ["1-5/8 inch", "2-1/2 inch", "3-5/8 inch", "6 inch"], correct: 2, explanation: "3-5/8 inch steel studs match the thickness of a standard 2x4 wood wall and allow room for insulation in interior partitions." },
  { question: "What does a lower gauge number mean for steel studs?", options: ["Thinner metal", "Thicker metal — stronger", "Lighter weight", "Smaller width"], correct: 1, explanation: "In steel gauge measurement, lower numbers mean thicker metal. 20-gauge steel is thicker and stronger than 25-gauge steel." },
  { question: "What tool is used to cut light-gauge steel studs without power tools?", options: ["Hacksaw", "Circular saw", "Aviation snips (tin snips)", "Jigsaw"], correct: 2, explanation: "Aviation snips (tin snips) are the standard hand tool for cutting light-gauge steel studs. They make clean cuts without sparks and are safer than power tools for light work." },
  { question: "What PPE is always required when handling cut steel studs?", options: ["Safety glasses only", "Hard hat only", "Heavy leather gloves — cut edges are razor sharp", "No PPE needed for steel studs"], correct: 2, explanation: "Cut steel stud edges are razor sharp and can cause serious lacerations with even light contact. Heavy leather gloves are mandatory when handling cut steel." },
  { question: "What type of door frame is most commonly used in steel stud walls?", options: ["Welded frame", "Knock-down (KD) frame assembled on site", "Masonry frame", "Wood frame"], correct: 1, explanation: "Knock-down frames come in three pieces (two jambs and a head) and are assembled on site. They are easier to ship and install in steel stud walls than pre-welded frames." },
  { question: "What must you verify before hanging a door in a commercial frame?", options: ["The wall colour", "That the frame is plumb and square — measure diagonals to confirm", "That the door is painted", "That the hinges are the right colour"], correct: 1, explanation: "The frame must be perfectly plumb and square before hanging the door. Measure the diagonals — if they are equal, the frame is square. An out-of-square frame will cause the door to swing and not latch." },
  { question: "What is the required clearance at the top and sides of a commercial door in its frame?", options: ["1/16 inch", "1/8 inch", "1/4 inch", "1/2 inch"], correct: 1, explanation: "Commercial doors require 1/8 inch clearance at the top and both sides of the door in the frame for proper operation and to maintain the fire rating gap requirements." },
  { question: "What must a fire-rated door always do when released?", options: ["Stay open for easy passage", "Self-close and latch automatically", "Lock automatically", "Open outward only"], correct: 1, explanation: "Fire doors must self-close and latch every time they are released. This is a life-safety requirement. A fire door that does not close and latch provides no fire protection." },
  { question: "What is the consequence of propping a fire door open?", options: ["No consequence — it is just a door", "It is a life-safety violation and a major insurance and liability issue", "It voids only the door warranty", "It is allowed during business hours"], correct: 1, explanation: "Propping a fire door open defeats its entire purpose. It is a life-safety code violation, an insurance liability, and can result in serious consequences if a fire occurs." },
];

export default function SteelStudQuizPage() {
  return (
    <QuizTemplate
      moduleId="m05"
      moduleNumber="05"
      moduleTitle="Steel Stud Framing"
      accentColor="bg-gray-700"
      questions={questions}
    />
  );
}
