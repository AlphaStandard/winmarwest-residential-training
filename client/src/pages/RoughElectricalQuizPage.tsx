import QuizTemplate, { QuizQuestion } from "@/components/QuizTemplate";

const questions: QuizQuestion[] = [
  { question: "What is the first thing you must do before working on any electrical circuit?", options: ["Put on rubber gloves", "Turn off the breaker, lock it out, and verify with a non-contact tester", "Remove the outlet cover", "Check the circuit breaker label"], correct: 1, explanation: "Always turn off the breaker, lock it out (so no one can turn it back on), and verify with a non-contact voltage tester that the circuit is dead before touching any wire." },
  { question: "What wire gauge is required for a 20-amp circuit?", options: ["14-gauge", "12-gauge", "10-gauge", "8-gauge"], correct: 1, explanation: "12-gauge wire is required for 20-amp circuits. Using 14-gauge wire on a 20-amp circuit is a fire hazard — the wire will overheat before the breaker trips." },
  { question: "What colour is the hot wire in standard residential NMD90 cable?", options: ["White", "Green", "Black", "Red"], correct: 2, explanation: "The hot wire is black (or red for the second hot in 240V circuits). White is neutral, and bare copper or green is ground." },
  { question: "On a standard receptacle, the hot (black) wire connects to which screw?", options: ["Silver-coloured screw (left side)", "Green screw", "Brass-coloured screw (right side)", "Any screw — it does not matter"], correct: 2, explanation: "Black (hot) connects to the brass-coloured screw on the right side. White (neutral) connects to the silver screw on the left. Reversing these creates a shock hazard." },
  { question: "Where is GFCI protection required by the NBC?", options: ["Only in the main electrical panel", "Bathrooms, kitchens, garages, outdoors, and within 1.5m of any water source", "Only in new construction — not required in restoration", "Only on 240V circuits"], correct: 1, explanation: "GFCI protection is required in all wet and damp locations: bathrooms, kitchens, garages, outdoors, and within 1.5m (5 ft) of any water source. This is a code requirement in MB, SK, and AB." },
  { question: "What does AFCI protection guard against?", options: ["Ground faults near water", "Electrical fires caused by arcing in damaged or worn wiring", "Power surges from the utility", "Overloaded circuits"], correct: 1, explanation: "AFCI (Arc Fault Circuit Interrupter) breakers detect arcing caused by damaged or worn wiring and trip before a fire can start. Required on bedroom circuits and increasingly on all circuits." },
  { question: "What is the standard height for a receptacle (outlet) above the finished floor?", options: ["6 to 8 inches", "12 to 18 inches", "24 to 30 inches", "42 to 48 inches"], correct: 1, explanation: "Standard receptacle height is 12 to 18 inches above the finished floor. Switch height is 42 to 48 inches. These are standard practice heights — code specifies spacing requirements." },
  { question: "What is the maximum distance between receptacles along any wall per the NBC?", options: ["0.9m (3 ft)", "1.8m (6 ft)", "2.4m (8 ft)", "3.6m (12 ft)"], correct: 1, explanation: "The NBC requires receptacles so that no point along a wall is more than 0.9m (3 ft) from a receptacle — meaning receptacles must be spaced no more than 1.8m (6 ft) apart." },
  { question: "What type of electrical box is required when installing a ceiling fan?", options: ["Any standard ceiling box", "A fan-rated electrical box designed to support the weight and movement of a ceiling fan", "A plastic box only", "No box needed — fans mount directly to drywall"], correct: 1, explanation: "Ceiling fans require a fan-rated electrical box specifically designed to support the weight and movement of a ceiling fan. Standard ceiling boxes are not rated for fan loads and can fail." },
  { question: "What is the NMD90 cable sheath colour for a 15-amp lighting circuit?", options: ["Yellow", "Orange", "White", "Black"], correct: 2, explanation: "White-sheathed NMD90 cable contains 14-gauge wire and is used for 15-amp lighting circuits. Yellow is 12-gauge (20A), orange is 10-gauge (30A), and black is 8-gauge (40A)." },
];

export default function RoughElectricalQuizPage() {
  return (
    <QuizTemplate
      moduleId="m08"
      moduleNumber="08"
      moduleTitle="Rough-In Electrical"
      accentColor="bg-yellow-700"
      questions={questions}
    />
  );
}
