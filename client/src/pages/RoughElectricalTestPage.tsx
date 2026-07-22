import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";

const questions: TestQuestion[] = [
  { q: "What is the first thing you must do before working on any electrical circuit?", options: ["A. Put on rubber gloves", "B. Turn off the breaker, lock it out, and verify with a non-contact tester", "C. Remove the outlet cover", "D. Check the circuit breaker label"], correct: "B" },
  { q: "What wire gauge is required for a 20-amp circuit?", options: ["A. 14-gauge", "B. 12-gauge", "C. 10-gauge", "D. 8-gauge"], correct: "B" },
  { q: "What colour is the hot wire in standard residential NMD90 cable?", options: ["A. White", "B. Green", "C. Black", "D. Red"], correct: "C" },
  { q: "On a standard receptacle, the hot (black) wire connects to which screw?", options: ["A. Silver-coloured screw (left side)", "B. Green screw", "C. Brass-coloured screw (right side)", "D. Any screw — it does not matter"], correct: "C" },
  { q: "Where is GFCI protection required by the NBC?", options: ["A. Only in the main electrical panel", "B. Bathrooms, kitchens, garages, outdoors, and within 1.5m of any water source", "C. Only in new construction", "D. Only on 240V circuits"], correct: "B" },
  { q: "What does AFCI protection guard against?", options: ["A. Ground faults near water", "B. Electrical fires caused by arcing in damaged or worn wiring", "C. Power surges from the utility", "D. Overloaded circuits"], correct: "B" },
  { q: "What is the standard height for a receptacle (outlet) above the finished floor?", options: ["A. 6 to 8 inches", "B. 12 to 18 inches", "C. 24 to 30 inches", "D. 42 to 48 inches"], correct: "B" },
  { q: "What is the maximum distance between receptacles along any wall per the NBC?", options: ["A. 0.9m (3 ft)", "B. 1.8m (6 ft)", "C. 2.4m (8 ft)", "D. 3.6m (12 ft)"], correct: "B" },
  { q: "What type of electrical box is required when installing a ceiling fan?", options: ["A. Any standard ceiling box", "B. A fan-rated electrical box", "C. A plastic box only", "D. No box needed"], correct: "B" },
  { q: "What is the NMD90 cable sheath colour for a 15-amp lighting circuit?", options: ["A. Yellow", "B. Orange", "C. White", "D. Black"], correct: "C" },
];

const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "Turn off breaker, lock out, and verify with non-contact tester before touching any wire." },
  { q: 2, correct: "B", explanation: "12-gauge wire for 20-amp circuits. 14-gauge on a 20A circuit is a fire hazard." },
  { q: 3, correct: "C", explanation: "Black is hot, white is neutral, bare copper or green is ground." },
  { q: 4, correct: "C", explanation: "Black (hot) to brass screw (right). White (neutral) to silver screw (left). Reversing creates shock hazard." },
  { q: 5, correct: "B", explanation: "GFCI required in all wet/damp locations: bathrooms, kitchens, garages, outdoors, within 1.5m of water." },
  { q: 6, correct: "B", explanation: "AFCI detects arcing from damaged wiring and trips before a fire starts — required in bedrooms." },
  { q: 7, correct: "B", explanation: "Standard receptacle height is 12 to 18 inches above finished floor." },
  { q: 8, correct: "B", explanation: "NBC requires receptacles no more than 1.8m (6 ft) apart — no point on a wall more than 0.9m from a receptacle." },
  { q: 9, correct: "B", explanation: "Fan-rated boxes are required for ceiling fans — standard boxes cannot support fan weight and movement." },
  { q: 10, correct: "C", explanation: "White NMD90 sheath = 14-gauge = 15-amp. Yellow = 12-gauge (20A), Orange = 10-gauge (30A)." },
];

export default function RoughElectricalTestPage() {
  return (
    <TestTemplate
      moduleId="m08"
      moduleNumber="08"
      moduleTitle="Rough-In Electrical"
      questions={questions}
      answers={answers}
    />
  );
}
