import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "What is the purpose of the heat exchanger in a furnace?", options: ["A. To filter the air", "B. To heat the air without mixing combustion gases into the air supply", "C. To control the thermostat", "D. To push air through the ducts"], correct: "B" },
  { q: "What should you do if you smell gas on a job site?", options: ["A. Open a window and continue working", "B. Find the source of the leak before leaving", "C. Leave the building immediately and call the gas company from outside", "D. Turn off the furnace and wait"], correct: "C" },
  { q: "What is the T&P valve on a water heater?", options: ["A. A temperature control valve", "B. A temperature and pressure relief valve — a safety device", "C. A shut-off valve for the cold water supply", "D. A valve that controls water flow to the tank"], correct: "B" },
  { q: "What are the copper pipes with black foam insulation connected to the outdoor A/C unit?", options: ["A. Gas supply lines", "B. Refrigerant lines", "C. Condensate drain lines", "D. Water supply lines"], correct: "B" },
  { q: "What is the main advantage of a tankless (on-demand) water heater?", options: ["A. It is less expensive to purchase", "B. It heats water only when needed — no standby heat loss", "C. It stores more water", "D. It requires no maintenance"], correct: "B" },
  { q: "What is the white or grey PVC pipe coming through the wall of a high-efficiency furnace?", options: ["A. A water drain pipe", "B. The combustion air intake and exhaust flue", "C. A condensate drain", "D. A gas supply line"], correct: "B" },
  { q: "Why must the furnace flue never be blocked?", options: ["A. It reduces heating efficiency", "B. A blocked flue traps combustion gases including carbon monoxide — potentially fatal", "C. It voids the warranty", "D. It causes the furnace to overheat"], correct: "B" },
  { q: "Who is the only person who can legally handle refrigerant in Canada?", options: ["A. Any licensed contractor", "B. A licensed HVAC technician with refrigerant handling certification", "C. The homeowner", "D. Any trades person on site"], correct: "B" },
  { q: "What is the evaporator coil in a central A/C system?", options: ["A. The outdoor unit that releases heat", "B. The indoor unit mounted on the furnace that absorbs heat from the air", "C. The thermostat", "D. The duct system"], correct: "B" },
  { q: "What should you do if you see water leaking from the evaporator coil?", options: ["A. Wipe it up and ignore it", "B. Report it to your supervisor — it can cause water damage and mold", "C. Tighten the connections yourself", "D. Turn off the furnace"], correct: "B" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "Heat exchanger heats air without mixing combustion gases — cracked heat exchanger = CO hazard." },
  { q: 2, correct: "C", explanation: "Leave immediately, call gas company from outside — do not use any switches or phone inside." },
  { q: 3, correct: "B", explanation: "T&P valve = temperature and pressure relief — critical safety device, never cap or plug it." },
  { q: 4, correct: "B", explanation: "Copper pipes with black foam = refrigerant lines — never kink, cut, or damage." },
  { q: 5, correct: "B", explanation: "Tankless heats on demand — no standby heat loss; more energy efficient." },
  { q: 6, correct: "B", explanation: "PVC pipes on high-efficiency furnace = combustion air intake and exhaust flue — never block." },
  { q: 7, correct: "B", explanation: "Blocked flue = CO trapped inside — odourless, colourless, potentially fatal." },
  { q: 8, correct: "B", explanation: "Only licensed HVAC technicians with refrigerant certification can legally handle refrigerant." },
  { q: 9, correct: "B", explanation: "Evaporator coil = indoor A/C component on furnace — absorbs heat from air." },
  { q: 10, correct: "B", explanation: "Leaking evaporator coil = blocked condensate drain or refrigerant leak — report to supervisor." },
];
export default function HVACTestPage() {
  return <TestTemplate moduleId="m23" moduleNumber="23" moduleTitle="HVAC General Knowledge" questions={questions} answers={answers} />;
}
