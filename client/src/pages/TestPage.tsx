/* 
  Design: The Alpha Standard — printable test page
  Clean, high-contrast layout optimized for printing
  Trainee test and instructor answer sheet on separate print pages
*/
import { Link } from "wouter";
import { Home, Printer, ChevronLeft, MapPin, Mail } from "lucide-react";

const SUPERVISOR_EMAIL = "kylejacques@winmar.ca";

const WINMAR_LOGO = "https://storage.googleapis.com/manus-webdev-static-assets/insulation-training/WinmarLogo_1__1748e7e9.jpg";

export default function TestPage() {
  return (
    <div className="min-h-screen bg-[oklch(0.12_0.02_260)]">
      {/* Header - hidden on print */}
      <header className="border-b border-[oklch(0.25_0.03_260)] bg-[oklch(0.16_0.02_260)]/80  sticky top-0 z-50 no-print">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link href="/module/1">
              <button className="flex items-center gap-2 text-[oklch(0.55_0.01_260)] hover:text-[oklch(0.85_0.005_260)] transition-colors">
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm">Back to Module</span>
              </button>
            </Link>
            <span className="text-border">|</span>
            <div className="flex items-center gap-2">
              <img src={WINMAR_LOGO} alt="WINMAR" className="h-8 w-auto object-contain" />
              <span className="text-sm font-semibold text-[oklch(0.85_0.005_260)] hidden sm:inline">Module 1 — Knowledge Test</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[oklch(0.55_0.01_260)]">
              <MapPin className="w-3 h-3" />
              <span>MB · SK · AB</span>
            </div>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors"
            >
              <Printer className="w-3 h-3" />
              Print Test
            </button>
          </div>
        </div>
      </header>

      <div className="container py-8 max-w-3xl mx-auto">
        {/* Print instructions - screen only */}
        <div className="no-print mb-8 p-5 bg-[oklch(0.75_0.18_75/0.08)] border border-[oklch(0.75_0.18_75/0.3)] rounded-xl">
          <p className="font-semibold text-amber-800 mb-1">How to use this test</p>
          <p className="text-sm text-[oklch(0.60_0.18_75)]">
            Click <strong>Print Test</strong> above to print this page. The trainee test and the instructor answer sheet will print on separate pages. The trainee completes the test with a pen and hands it to their supervisor for marking.
          </p>
          <div className="mt-4 pt-4 border-t border-[oklch(0.75_0.18_75/0.3)]">
            <p className="font-semibold text-amber-800 mb-2">Supervisor — submit completed test by email</p>
            <a
              href={`mailto:${SUPERVISOR_EMAIL}?subject=${encodeURIComponent("Completed Test — Module 1 Insulation Installation")}&body=${encodeURIComponent("Trainee Name:\nDate Completed:\nScore: __ / 10\nResult: PASS / REVIEW / FAIL\n\nNotes:")}`}
              className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-5 py-2.5 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors text-sm"
            >
              <Mail className="w-4 h-4" />
              Email Score to kylejacques@winmar.ca
            </a>
            <p className="text-xs text-amber-600 mt-2">Opens your email app pre-addressed to the training coordinator. Fill in the trainee name and score before sending.</p>
          </div>
        </div>

        {/* ===== TRAINEE TEST ===== */}
        <div className="bg-[oklch(0.10_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-2xl overflow-hidden mb-8 shadow-sm">
          {/* Test header */}
          <div className="bg-[oklch(0.62_0.2_240)] p-6 text-[oklch(0.62_0.2_240)]-foreground">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.62_0.2_240)]-foreground/70 mb-1">Residential Reconstruction Training — Module 1</p>
                <h1 className="text-2xl font-bold" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  Insulation Installation
                </h1>
                <p className="text-[oklch(0.62_0.2_240)]-foreground/80 text-sm mt-1">Knowledge Test — Wall Cavities &amp; Attic Spaces</p>
              </div>
              <div className="text-right text-xs text-[oklch(0.62_0.2_240)]-foreground/70">
                <p>NBC 2020 — MB · SK · AB</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Trainee info */}
            <div className="grid grid-cols-2 gap-6 mb-8 pb-6 border-b border-[oklch(0.25_0.03_260)]">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Trainee Name</label>
                <div className="mt-2 border-b-2 border-foreground h-8" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Date</label>
                <div className="mt-2 border-b-2 border-foreground h-8" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Supervisor / Trainer</label>
                <div className="mt-2 border-b-2 border-foreground h-8" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Score &nbsp;&nbsp; _____ / 10 &nbsp;&nbsp; Pass mark: 8/10</label>
                <div className="mt-2 border-b-2 border-foreground h-8" />
              </div>
            </div>

            <p className="text-sm text-[oklch(0.55_0.01_260)] mb-6 italic">
              Instructions: Read each question carefully and circle the letter of the best answer.
            </p>

            {/* Questions */}
            <div className="space-y-8">
              {questions.map((q, i) => (
                <div key={i} className="pb-6 border-b border-[oklch(0.25_0.03_260)] last:border-0">
                  <p className="font-semibold text-[oklch(0.85_0.005_260)] mb-3 leading-relaxed">
                    <span className="text-[oklch(0.62_0.2_240)] font-bold mr-2">{i + 1}.</span>
                    {q.question}
                  </p>
                  <div className="space-y-2 ml-4">
                    {q.options.map((opt, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <span className="font-bold text-[oklch(0.55_0.01_260)] min-w-[1.5rem] text-sm">{String.fromCharCode(65 + j)})</span>
                        <span className="text-sm text-[oklch(0.85_0.005_260)]">{opt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Signature line */}
            <div className="mt-8 pt-6 border-t border-[oklch(0.25_0.03_260)] grid grid-cols-2 gap-8">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Trainee Signature</label>
                <div className="mt-2 border-b-2 border-foreground h-8" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Supervisor Signature</label>
                <div className="mt-2 border-b-2 border-foreground h-8" />
              </div>
            </div>
          </div>
        </div>

        {/* ===== ANSWER SHEET ===== */}
        <div className="bg-[oklch(0.10_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-2xl overflow-hidden shadow-sm" style={{ pageBreakBefore: "always" }}>
          {/* Answer sheet header */}
          <div className="bg-slate-800 p-6 text-[oklch(0.98_0_0)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">Instructor / Supervisor Use Only</p>
                <h2 className="text-2xl font-bold" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  Answer Key
                </h2>
                <p className="text-slate-300 text-sm mt-1">Module 1 — Insulation Installation Knowledge Test</p>
              </div>
              <div className="bg-red-600 text-[oklch(0.98_0_0)] text-xs font-bold px-3 py-1.5 rounded-lg">
                DO NOT DISTRIBUTE
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-2 gap-4 mb-8 pb-6 border-b border-[oklch(0.25_0.03_260)]">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Trainee Name</label>
                <div className="mt-2 border-b-2 border-foreground h-8" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Date Completed</label>
                <div className="mt-2 border-b-2 border-foreground h-8" />
              </div>
            </div>

            <div className="space-y-6">
              {questions.map((q, i) => (
                <div key={i} className="pb-5 border-b border-[oklch(0.25_0.03_260)] last:border-0">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="font-bold text-[oklch(0.62_0.2_240)] min-w-[1.5rem]">{i + 1}.</span>
                    <p className="text-sm font-semibold text-[oklch(0.85_0.005_260)]">{q.question}</p>
                  </div>
                  <div className="ml-6">
                    <div className="inline-flex items-center gap-2 bg-[oklch(0.65_0.18_155/0.08)] border border-[oklch(0.65_0.18_155/0.3)] text-green-800 text-sm font-bold px-3 py-1 rounded-lg mb-2">
                      ✓ Correct Answer: {String.fromCharCode(65 + q.correct)}) {q.options[q.correct]}
                    </div>
                    <p className="text-xs text-[oklch(0.55_0.01_260)] leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Scoring guide */}
            <div className="mt-8 pt-6 border-t border-[oklch(0.25_0.03_260)]">
              <h3 className="font-semibold text-[oklch(0.85_0.005_260)] mb-3" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Scoring Guide</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-[oklch(0.65_0.18_155/0.08)] border border-[oklch(0.65_0.18_155/0.3)] rounded-xl">
                  <p className="text-2xl font-bold text-[oklch(0.55_0.18_155)]">8–10</p>
                  <p className="text-xs font-semibold text-green-600 mt-1">PASS</p>
                  <p className="text-xs text-green-600">Cleared for supervised field work</p>
                </div>
                <div className="text-center p-3 bg-[oklch(0.75_0.18_75/0.08)] border border-[oklch(0.75_0.18_75/0.3)] rounded-xl">
                  <p className="text-2xl font-bold text-[oklch(0.60_0.18_75)]">6–7</p>
                  <p className="text-xs font-semibold text-amber-600 mt-1">REVIEW REQUIRED</p>
                  <p className="text-xs text-amber-600">Re-read failed sections, retest</p>
                </div>
                <div className="text-center p-3 bg-[oklch(0.65_0.2_25/0.08)] border border-[oklch(0.65_0.2_25/0.3)] rounded-xl">
                  <p className="text-2xl font-bold text-[oklch(0.55_0.2_25)]">0–5</p>
                  <p className="text-xs font-semibold text-red-600 mt-1">FAIL</p>
                  <p className="text-xs text-red-600">Full module review, supervisor meeting</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[oklch(0.25_0.03_260)] grid grid-cols-2 gap-8">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Supervisor Signature</label>
                <div className="mt-2 border-b-2 border-foreground h-8" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Result: Pass / Review / Fail</label>
                <div className="mt-2 border-b-2 border-foreground h-8" />
              </div>
            </div>
          </div>
        </div>

        {/* Back button - screen only */}
        <div className="no-print mt-8 flex gap-3">
          <Link href="/module/1">
            <button className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-lg hover:bg-[oklch(0.16_0.02_260)] transition-colors">
              <ChevronLeft className="w-4 h-4" />
              Back to Module
            </button>
          </Link>
          <Link href="/">
            <button className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-lg hover:bg-[oklch(0.16_0.02_260)] transition-colors">
              <Home className="w-4 h-4" />
              Home
            </button>
          </Link>
        </div>
      </div>
      {/* Alpha Standard Footer */}
      <footer style={{ background: "oklch(0.10 0.02 260)", borderTop: "1px solid oklch(0.20 0.02 260)", padding: "1.25rem 0", marginTop: "auto" }}>
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2">
          <img src={WINMAR_LOGO} alt="WINMAR®" style={{ height: "28px", width: "auto", objectFit: "contain", opacity: 0.6 }} />
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "oklch(0.40 0.01 260)", letterSpacing: "0.03em" }}>© Copyright Kyle Jacques, 2025. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}

// Test questions data
const questions = [
  {
    question: "What is the main purpose of a vapor barrier (the thick plastic sheet on the inside of the wall)?",
    options: [
      "To keep bugs out of the house",
      "To stop warm, wet air from the house from getting into the wall and causing mold",
      "To make the wall stronger",
      "To make the insulation look neat",
    ],
    correct: 1,
    explanation: "The vapor barrier stops warm, humid air from inside the house from passing through the wall. Without it, that air hits the cold outside wall, turns to water, and causes mold and rot in the wood frame.",
  },
  {
    question: "Which type of insulation should you use if you want to block sound between two interior bedrooms?",
    options: [
      "Fiberglass Batts (R-20)",
      "RockWool Safe'n'Sound",
      "Rigid Foam Board",
      "Blown-in Cellulose",
    ],
    correct: 1,
    explanation: "RockWool Safe'n'Sound is designed specifically for acoustic dampening in interior walls. It is not designed to keep the cold out and should never be used in exterior walls.",
  },
  {
    question: "What happens if you take a thick batt of insulation and squish (compress) it hard to fit into a small wall cavity?",
    options: [
      "It gets warmer because it is packed tighter",
      "It loses its R-value and will not keep the house as warm",
      "It becomes fireproof",
      "Nothing happens — it works exactly the same",
    ],
    correct: 1,
    explanation: "Insulation works by trapping tiny pockets of still air. Squishing it squeezes the air out, which destroys its ability to resist heat flow. A compressed R-20 batt may only perform like an R-10.",
  },
  {
    question: "In Manitoba, Saskatchewan, and Alberta, what is the minimum R-value we usually aim for in an ATTIC?",
    options: [
      "R-12",
      "R-20",
      "R-50 or higher",
      "R-100",
    ],
    correct: 2,
    explanation: "Because heat rises and prairie winters are extremely cold, the National Building Code requires very high insulation levels in attics — typically R-50 to R-60 in MB, SK, and AB.",
  },
  {
    question: "When you are installing batt insulation around an electrical wire in the wall, what is the correct method?",
    options: [
      "Stuff the whole batt tightly behind the wire",
      "Push the whole batt in front of the wire",
      "Cut the wire out of the way",
      "Split the batt in half like a hot dog bun — half behind the wire, half in front",
    ],
    correct: 3,
    explanation: "Splitting the batt ensures there are no gaps or voids behind or in front of the wire. Stuffing the whole batt behind the wire leaves an empty void in front, which allows cold air and moisture to pass through.",
  },
  {
    question: "True or False: It is safe to push attic insulation tightly against old, non-rated pot lights and chimneys.",
    options: [
      "True — insulation is fireproof so it does not matter",
      "False — insulation must not touch hot lights or chimneys because it can cause a fire",
      "True — the insulation will keep the light cooler",
      "False — but only if it is fiberglass, not RockWool",
    ],
    correct: 1,
    explanation: "Old, non-rated pot lights and chimneys generate significant heat. Insulation packed against them can overheat and ignite. Always leave a gap or build a box around these heat sources before insulating.",
  },
  {
    question: "Why do we install plastic chutes (baffles) at the bottom edge of the roof in an attic before adding insulation?",
    options: [
      "To give birds a place to nest",
      "To stop the insulation from blowing away in the wind",
      "To allow fresh air to flow up from the soffit vents so the roof can breathe",
      "To make the insulation look nice and straight",
    ],
    correct: 2,
    explanation: "Without baffles, blown-in or batt insulation blocks the soffit vents. This traps moisture in the attic, rots the roof boards, and causes ice dams on the roof in winter.",
  },
  {
    question: "Which side of the exterior wall does the plastic vapor barrier go on?",
    options: [
      "On the outside of the house, under the siding",
      "On the inside of the house (the warm side), stapled to the wood studs",
      "Right in the middle of the insulation",
      "We do not need a vapor barrier in Canada",
    ],
    correct: 1,
    explanation: "In cold climates like the Canadian prairies, the vapor barrier must always be on the warm (interior) side of the wall assembly. Putting it on the wrong side traps moisture inside the wall.",
  },
  {
    question: "What personal protective equipment (PPE) MUST you wear when installing fiberglass or mineral wool insulation?",
    options: [
      "Just safety glasses",
      "Just work boots and a hard hat",
      "Dust mask or N95, safety glasses, gloves, and long sleeves",
      "A hard hat and a safety vest only",
    ],
    correct: 2,
    explanation: "Insulation fibers are itchy and harmful to your lungs and eyes. Full protection — respirator, eye protection, gloves, and skin coverage — is required before handling any insulation product.",
  },
  {
    question: "What happens if you leave empty gaps or voids around the edges of the insulation in a wall cavity?",
    options: [
      "Cold air shoots straight through the gap, creating a cold spot that can lead to mold",
      "The wall breathes better, which is good for the house",
      "It saves money on insulation and works just fine",
      "The drywall installer will fill the gaps with mud later",
    ],
    correct: 0,
    explanation: "Any gap in the insulation acts like an open window for heat loss. Cold air passes through, the wall surface gets cold, warm interior air condenses on it, and mold begins to grow. Every cavity must be filled completely.",
  },
];
