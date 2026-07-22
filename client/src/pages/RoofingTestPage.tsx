import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "How far from the eave must ice and water shield be installed in MB, SK, and AB?", options: ["A. 1 metre", "B. 2 metres", "C. 3 metres", "D. The full roof"], correct: "B" },
  { q: "What is the purpose of the drip edge at the eave?", options: ["A. To hold the first shingle in place", "B. To direct water off the roof edge and away from the fascia", "C. To provide a nailing surface for the underlayment", "D. To prevent ice dams"], correct: "B" },
  { q: "What causes ice dams on a roof?", options: ["A. Too much snow on the roof", "B. Heat escaping from the attic melts snow, which refreezes at the cold eave", "C. Ice forming in the gutters", "D. Wind driving snow under the shingles"], correct: "B" },
  { q: "What is the purpose of soffit vents in a roof ventilation system?", options: ["A. To exhaust hot air from the attic", "B. To draw cool outside air into the attic as intake", "C. To prevent ice dams", "D. To ventilate the living space below"], correct: "B" },
  { q: "What is step flashing used for?", options: ["A. To flash around plumbing vents", "B. To flash the intersection where a roof meets a vertical wall", "C. To flash the ridge of the roof", "D. To flash around skylights"], correct: "B" },
  { q: "Where are nails placed on an asphalt shingle?", options: ["A. At the very bottom edge", "B. In the nailing zone marked on the shingle", "C. At the very top edge", "D. Anywhere — nail placement does not matter"], correct: "B" },
  { q: "What is the difference between a ridge vent and a turtle vent?", options: ["A. They are the same thing", "B. A ridge vent runs along the entire peak; a turtle vent is a small individual vent", "C. A turtle vent is more effective", "D. A ridge vent is for intake; a turtle vent is for exhaust"], correct: "B" },
  { q: "Why must solar panel electrical connections never be touched by restoration workers?", options: ["A. To avoid voiding the warranty", "B. Solar panels generate lethal DC voltage whenever exposed to light", "C. Only the homeowner can touch them", "D. They are too fragile"], correct: "B" },
  { q: "What is the minimum pitch for using asphalt shingles (standard installation)?", options: ["A. 1:12", "B. 2:12", "C. 4:12", "D. 6:12"], correct: "C" },
  { q: "What happens if soffit vents are blocked by insulation?", options: ["A. The attic gets too cold", "B. The ventilation system stops working — no intake means no exhaust", "C. The insulation gets wet", "D. Nothing — soffit vents are not important"], correct: "B" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "2 metres from eave — required by NBC for MB, SK, AB to protect against ice dams." },
  { q: 2, correct: "B", explanation: "Drip edge directs water off the edge and away from the fascia — installed under underlayment at eave." },
  { q: 3, correct: "B", explanation: "Heat from attic melts snow; meltwater refreezes at cold eave — proper insulation and ventilation prevents this." },
  { q: 4, correct: "B", explanation: "Soffit vents = intake; ridge/exhaust vents = exhaust; balanced system moves heat and moisture out." },
  { q: 5, correct: "B", explanation: "Step flashing at wall-roof intersections — one piece per shingle course, woven between shingles and wall." },
  { q: 6, correct: "B", explanation: "Nailing zone marked on shingle — too high = wind lift; too low = punctures exposed tab." },
  { q: 7, correct: "B", explanation: "Ridge vent = continuous along peak; turtle vent = small individual vent; ridge vent is more effective." },
  { q: 8, correct: "B", explanation: "Solar panels generate lethal DC voltage in any light — only licensed electricians can disconnect them." },
  { q: 9, correct: "C", explanation: "4:12 minimum for standard shingle installation; 2:12 minimum with double underlayment." },
  { q: 10, correct: "B", explanation: "Blocked soffit vents = no intake = ventilation system fails = heat/moisture buildup, ice dams, shingle failure." },
];
export default function RoofingTestPage() {
  return <TestTemplate moduleId="m26" moduleNumber="26" moduleTitle="Roofing" questions={questions} answers={answers} />;
}
