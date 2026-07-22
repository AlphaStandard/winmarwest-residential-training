import TestTemplate, { TestQuestion, TestAnswer } from "@/components/TestTemplate";
const questions: TestQuestion[] = [
  { q: "Popcorn texture in a home built before 1985 must be assumed to contain:", options: ["A. Lead paint", "B. Asbestos", "C. Formaldehyde", "D. Silica dust"], correct: "B" },
  { q: "What must happen before you remove or disturb popcorn ceiling texture in an older home?", options: ["A. Get permission from the homeowner", "B. Test for asbestos by a certified lab", "C. Wet it down first", "D. Apply a primer coat"], correct: "B" },
  { q: "What is the correct timing for knocking down knockdown texture?", options: ["A. Immediately after applying", "B. After it has fully dried", "C. After 5–15 minutes — when it has lost its sheen but is still slightly soft", "D. After 24 hours"], correct: "C" },
  { q: "What does 'skim coating' mean?", options: ["A. Applying a thick layer of texture", "B. Applying a thin layer of joint compound over the entire surface to create a smooth base", "C. Removing existing texture with a scraper", "D. Applying primer before texture"], correct: "B" },
  { q: "Orange peel texture is adjusted by:", options: ["A. Changing the type of paint", "B. Adjusting air pressure and compound thickness", "C. Changing the knife size", "D. Adjusting the drying time"], correct: "B" },
  { q: "What should you do before applying texture to new drywall?", options: ["A. Apply texture directly", "B. Prime the drywall first", "C. Sand the drywall smooth", "D. Wet the drywall surface"], correct: "B" },
  { q: "When is skim coating preferred over removing existing texture?", options: ["A. When the texture contains asbestos", "B. When the texture is intact and the homeowner wants smooth walls", "C. When the texture is falling off", "D. Skim coating is never preferred"], correct: "B" },
  { q: "How do you remove popcorn texture safely (after confirming no asbestos)?", options: ["A. Dry scrape with a wide knife", "B. Wet the texture, let soak 15 minutes, then scrape at a low angle", "C. Sand it off with a belt sander", "D. Apply new drywall over it"], correct: "B" },
  { q: "After removing popcorn texture, what must be done before painting?", options: ["A. Paint immediately", "B. Skim coat the ceiling to smooth it, then prime before painting", "C. Apply new popcorn texture", "D. Sand with 60-grit sandpaper"], correct: "B" },
  { q: "What is the main reason texture is used in restoration work?", options: ["A. It is cheaper than smooth walls", "B. To hide minor imperfections and match the existing finish in the home", "C. It is required by building code", "D. It makes walls easier to clean"], correct: "B" },
];
const answers: TestAnswer[] = [
  { q: 1, correct: "B", explanation: "Assume asbestos in any popcorn texture in homes built before 1985 — test before disturbing." },
  { q: 2, correct: "B", explanation: "Certified asbestos lab test required before any popcorn texture is disturbed." },
  { q: 3, correct: "C", explanation: "5–15 minutes: compound lost its sheen but still soft. Too early = smearing; too late = tearing." },
  { q: 4, correct: "B", explanation: "Skim coating = thin layer of compound over entire surface to create a smooth base." },
  { q: 5, correct: "B", explanation: "More air pressure = finer texture; thicker compound = larger bumps. Test on scrap first." },
  { q: 6, correct: "B", explanation: "Prime new drywall before texture — prevents compound from drying too fast and poor adhesion." },
  { q: 7, correct: "B", explanation: "Skim coating over intact texture is faster and less messy than removal." },
  { q: 8, correct: "B", explanation: "Wet thoroughly, soak 15 minutes, scrape at low angle in small sections." },
  { q: 9, correct: "B", explanation: "Skim coat after removal to smooth surface, then prime before painting." },
  { q: 10, correct: "B", explanation: "In restoration, matching the existing texture is the primary goal — unmatched patches are immediately visible." },
];
export default function TextureTestPage() {
  return <TestTemplate moduleId="m14" moduleNumber="14" moduleTitle="Drywall Texture" questions={questions} answers={answers} />;
}
