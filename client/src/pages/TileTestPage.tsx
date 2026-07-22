import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "What substrate is required behind tile in a shower?", options: ["A. Regular drywall", "B. Moisture-resistant (green) drywall", "C. Cement board (Durock) with a waterproof membrane", "D. Plywood"], correct: "C" },
  { q: "Inside corners in a shower must be:", options: ["A. Grouted with unsanded grout", "B. Grouted with sanded grout", "C. Caulked with silicone — never grouted", "D. Left open for drainage"], correct: "C" },
  { q: "What is 'back-buttering' a tile?", options: ["A. Applying thin-set to the back of the tile in addition to the substrate", "B. Cleaning the back of the tile before installation", "C. Applying grout to the back of the tile", "D. Cutting the tile from the back side"], correct: "A" },
  { q: "What is the correct consistency for mixed thin-set mortar?", options: ["A. Very liquid — like water", "B. Peanut butter consistency — thick but workable", "C. Very stiff — like dry sand", "D. Any consistency"], correct: "B" },
  { q: "How long should thin-set cure before grouting?", options: ["A. 1 hour", "B. 4 hours", "C. 24 hours minimum", "D. 72 hours"], correct: "C" },
  { q: "What is the purpose of tile spacers?", options: ["A. To hold the tile to the wall while thin-set dries", "B. To maintain consistent grout joint width between tiles", "C. To prevent the tile from cracking", "D. To level the tiles"], correct: "B" },
  { q: "What is the correct order for tiling a shower?", options: ["A. Walls first, then floor", "B. Floor first, then walls", "C. It does not matter", "D. Ceiling first, then walls, then floor"], correct: "B" },
  { q: "What type of tile is harder, denser, and more water-resistant than ceramic?", options: ["A. Natural stone", "B. Mosaic tile", "C. Porcelain", "D. Glass tile"], correct: "C" },
  { q: "What is a Schluter strip used for?", options: ["A. To waterproof the shower floor", "B. To protect the exposed edge of tile at transitions", "C. To level the substrate", "D. To apply grout"], correct: "B" },
  { q: "What is the most common cause of tile falling off shower walls within 1–3 years?", options: ["A. Wrong grout colour", "B. Regular drywall used as the substrate instead of cement board", "C. Tiles installed too close together", "D. Thin-set mixed too thick"], correct: "B" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "C", explanation: "Cement board + waterproof membrane required in showers — regular drywall fails within 1–3 years." },
  { q: 2, correct: "C", explanation: "Silicone caulk at inside corners — never grout. Grout cracks as walls move independently." },
  { q: 3, correct: "A", explanation: "Back-buttering = thin-set on back of tile AND substrate. Required for large tiles to prevent voids." },
  { q: 4, correct: "B", explanation: "Peanut butter consistency — holds a notch from the trowel but still workable." },
  { q: 5, correct: "C", explanation: "24-hour minimum cure before grouting — grouting too soon disturbs tiles and weakens bond." },
  { q: 6, correct: "B", explanation: "Spacers maintain consistent grout joint width for a professional, even appearance." },
  { q: 7, correct: "B", explanation: "Floor first, then walls — wall tile sits on top of floor tile for a clean overlap." },
  { q: 8, correct: "C", explanation: "Porcelain is harder and denser than ceramic — preferred for floors and wet areas." },
  { q: 9, correct: "B", explanation: "Schluter strip protects exposed tile edges at transitions and countertop edges." },
  { q: 10, correct: "B", explanation: "Regular drywall in showers is the most common expensive tile failure — always use cement board." },
];
export default function TileTestPage() {
  return <TestTemplate moduleId="m19" moduleNumber="19" moduleTitle="Ceramic Tile" questions={questions} answers={answers} />;
}
