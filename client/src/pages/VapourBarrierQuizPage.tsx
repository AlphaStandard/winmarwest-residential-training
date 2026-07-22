import QuizTemplate, { QuizQuestion } from "@/components/QuizTemplate";

const questions: QuizQuestion[] = [
  { question: "On which side of the insulation does the vapour barrier go in a Canadian climate?", options: ["The cold (exterior) side", "The warm (interior) side", "The middle of the insulation", "Either side works equally well"], correct: 1, explanation: "The vapour barrier always goes on the WARM side — the interior (room) side of the wall. Installing it on the cold side traps moisture in the wall and causes mold and rot." },
  { question: "What is the minimum overlap required at vapour barrier seams?", options: ["1 inch", "3 inches", "6 inches", "12 inches"], correct: 2, explanation: "Seams must overlap by at least 6 inches, and the overlap should occur over a stud so the seam can be taped to a solid surface. Staples alone do not create a vapour seal." },
  { question: "What product is used to seal electrical boxes to the vapour barrier?", options: ["Regular caulking", "Acoustical sealant (vapour barrier sealant)", "Expanding foam", "Duct tape"], correct: 1, explanation: "Acoustical sealant (also called vapour barrier sealant) is used to seal electrical boxes and all penetrations. It stays flexible and maintains a permanent air and vapour seal." },
  { question: "What thickness of polyethylene is standard for vapour barriers in residential construction?", options: ["2-mil", "4-mil", "6-mil", "10-mil"], correct: 2, explanation: "6-mil (6 thousandths of an inch) polyethylene is the standard for residential vapour barriers in Canada. It meets the NBC permeance requirement and is durable enough to resist tearing during installation." },
  { question: "What happens if the vapour barrier seams are not taped?", options: ["Nothing — the overlap is enough", "Moisture can bypass the barrier through the unsealed seam, defeating its purpose", "The barrier becomes stronger", "The drywall holds the seam closed"], correct: 1, explanation: "Untaped seams allow warm moist air to bypass the barrier. Every seam must be taped or sealed with acoustical sealant — staples and overlaps alone are not sufficient." },
  { question: "The vapour barrier must be:", options: ["Installed only on exterior walls", "A continuous envelope — wall to ceiling to wall with no gaps", "Installed after the drywall", "Only installed in bathrooms and kitchens"], correct: 1, explanation: "The vapour barrier must be a continuous envelope connecting wall to ceiling to wall. Gaps at the top or bottom of the wall are major moisture leakage points." },
  { question: "What is a 'smart vapour barrier' (such as MemBrain)?", options: ["A vapour barrier with a built-in sensor", "A variable-permeance membrane that blocks moisture in winter but allows drying in summer", "A thicker version of standard 6-mil poly", "A vapour barrier with a reflective foil surface"], correct: 1, explanation: "Smart vapour barriers (like MemBrain) have variable permeance — they are tight in cold dry conditions (winter) and more open in warm humid conditions (summer), allowing walls to dry while still blocking winter moisture." },
  { question: "Why must the vapour barrier be installed before the drywall?", options: ["It does not matter which goes first", "The drywall holds the poly in place", "The vapour barrier must be on the warm side of the wall assembly — between the insulation and the drywall", "Building code requires it to be visible"], correct: 2, explanation: "The vapour barrier must be between the insulation and the interior finish (drywall) to be on the warm side of the wall assembly. Installing it after the drywall would put it on the wrong side." },
  { question: "What should you do if the vapour barrier gets torn during installation?", options: ["Leave it — small tears do not matter", "Repair it with poly tape before the drywall goes up", "Replace the entire sheet", "Cover it with an extra layer of drywall"], correct: 1, explanation: "Tears must be repaired with poly tape before the drywall goes up. A torn barrier is as bad as no barrier in that area — even small tears allow significant moisture movement." },
  { question: "In which climate zones does the NBC require a vapour barrier? (MB, SK, AB are in zones 6 and 7)", options: ["Only in Zone 8 (Arctic)", "All climate zones in Canada", "Climate zones 6 and 7 — which includes all of MB, SK, and AB", "Only in zones 1 through 4"], correct: 2, explanation: "The NBC requires vapour barriers in climate zones 6 and 7, which covers all of Manitoba, Saskatchewan, and Alberta. The extreme cold in these provinces makes vapour control essential." },
];

export default function VapourBarrierQuizPage() {
  return (
    <QuizTemplate
      moduleId="m10"
      moduleNumber="10"
      moduleTitle="Vapour Barrier Installation"
      accentColor="bg-teal-700"
      questions={questions}
    />
  );
}
