import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "What diameter PVC pipe is used for central vacuum systems?", options: ["A. 1 inch", "B. 1.5 inch", "C. 2 inch", "D. 3 inch"], correct: "C" },
  { q: "What is the standard height for installing an inlet valve?", options: ["A. 6 inches from the floor", "B. 12 inches from the floor", "C. 36 inches from the floor", "D. 48 inches from the floor"], correct: "B" },
  { q: "What reduces suction in a central vacuum pipe run?", options: ["A. Longer pipe runs", "B. 90-degree elbows", "C. Larger pipe diameter", "D. More inlet valves"], correct: "B" },
  { q: "What must be done to every PVC pipe joint?", options: ["A. Tape with duct tape", "B. Clean, prime, and cement each joint", "C. Hand-tighten only", "D. Use rubber couplings"], correct: "B" },
  { q: "What does the low-voltage wire in a central vacuum system do?", options: ["A. Powers the motor", "B. Signals the power unit to start when the hose is plugged in", "C. Connects the inlet valves to each other", "D. Provides power to the inlet valve lights"], correct: "B" },
  { q: "Where should the central vacuum power unit be mounted?", options: ["A. In the attic", "B. In an accessible utility area — basement, garage, or mechanical room", "C. In a bedroom closet", "D. Behind the furnace"], correct: "B" },
  { q: "How far does a standard 30-foot hose reach from an inlet valve?", options: ["A. The entire house from one valve", "B. Most of the room where the valve is located", "C. Only 10 feet", "D. The entire floor"], correct: "B" },
  { q: "What happens if the low-voltage wire is not connected to an inlet valve?", options: ["A. The inlet valve will not open", "B. The power unit will not start automatically at that valve", "C. The pipe will leak air", "D. Nothing — the system still works"], correct: "B" },
  { q: "What is the advantage of exhausting the central vacuum outside the home?", options: ["A. It makes the system quieter", "B. It prevents dust and allergens from being recirculated into the home", "C. It increases suction power", "D. It reduces electricity consumption"], correct: "B" },
  { q: "What type of elbow minimizes suction loss in central vacuum pipe runs?", options: ["A. Sharp 90-degree elbows", "B. Sweep elbows (gradual curves)", "C. T-fittings", "D. Reducer elbows"], correct: "B" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "C", explanation: "2-inch PVC pipe — standard for all residential central vacuum systems." },
  { q: 2, correct: "B", explanation: "12 inches from the floor — same as electrical outlets." },
  { q: 3, correct: "B", explanation: "90-degree elbows reduce suction — use sweep elbows wherever possible." },
  { q: 4, correct: "B", explanation: "Clean, prime, and cement every joint — uncemented joints leak air and reduce suction." },
  { q: 5, correct: "B", explanation: "Low-voltage wire signals the power unit to auto-start when hose is plugged in." },
  { q: 6, correct: "B", explanation: "Accessible utility area — must be reachable for regular canister emptying." },
  { q: 7, correct: "B", explanation: "30-foot hose reaches most of the room; place valves near doorways for maximum coverage." },
  { q: 8, correct: "B", explanation: "Power unit won't auto-start at that valve — user must start it manually." },
  { q: 9, correct: "B", explanation: "Outside exhaust prevents recirculation of dust and allergens — major health advantage." },
  { q: 10, correct: "B", explanation: "Sweep elbows allow smooth airflow — sharp elbows cause turbulence and suction loss." },
];
export default function CentralVacuumTestPage() {
  return <TestTemplate moduleId="m24" moduleNumber="24" moduleTitle="Central Vacuum Systems" questions={questions} answers={answers} />;
}
