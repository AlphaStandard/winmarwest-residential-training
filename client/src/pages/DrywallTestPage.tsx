/*
  Design: The Alpha Standard — Module 2 Drywall Printable Test
  Clean print-optimized layout, trainee test + instructor answer sheet
*/
import { Link } from "wouter";
import { Home, Printer, ChevronLeft, MapPin, Mail } from "lucide-react";

const SUPERVISOR_EMAIL = "kylejacques@winmar.ca";

const WINMAR_LOGO = "https://storage.googleapis.com/manus-webdev-static-assets/insulation-training/WinmarLogo_1__1748e7e9.jpg";

const questions = [
  {
    q: "You reach an inside corner and the second wall has no stud at the corner edge. What must you do before hanging?",
    options: ["A. Hang the sheet and fill the gap with mud", "B. Add a backer stud to the corner so the sheet edge has solid support", "C. Use extra screws along the edge", "D. Skip that corner and move on"],
    answer: "B",
    explanation: "A blind corner must have a backer stud added before hanging. Without it, the corner will flex and crack.",
  },
  {
    q: "What drywall type and thickness is required by the National Building Code between a garage and living space?",
    options: ["A. 1/4 inch standard", "B. 1/2 inch standard", "C. 5/8 inch Type X (fire-rated)", "D. 3/8 inch moisture-resistant"],
    answer: "C",
    explanation: "5/8 inch Type X is required by code in garage-to-living-space assemblies. Standard 1/2 inch will fail inspection.",
  },
  {
    q: "Which direction should the long edge of a drywall sheet run when hanging on a ceiling?",
    options: ["A. Parallel to the joists", "B. Perpendicular to the joists (across the framing)", "C. Diagonal at 45 degrees", "D. Direction does not matter"],
    answer: "B",
    explanation: "Sheets always run perpendicular to framing. This creates a stronger assembly and reduces the number of seams.",
  },
  {
    q: "A screw has punched through the paper face of the drywall. What is the correct fix?",
    options: ["A. Fill the hole with mud and move on", "B. Pull the screw and try again in the same hole", "C. Drive a new screw 2 inches away, recess the bad screw, and fill both with mud", "D. Leave it — it will not cause problems"],
    answer: "C",
    explanation: "A torn paper face means the screw has lost holding power. Drive a new screw nearby, recess the bad one, and fill both dimples.",
  },
  {
    q: "What is the safest and most efficient tool for hanging drywall on a ceiling alone?",
    options: ["A. A ladder and a helper", "B. A drywall lift (panel lift)", "C. Stack sheets and screw from below", "D. Nail up quickly with a hammer"],
    answer: "B",
    explanation: "A drywall lift holds the sheet against the joists, freeing both hands to drive screws safely.",
  },
  {
    q: "What does it mean to stagger the seams when hanging drywall?",
    options: ["A. Cut sheets at random lengths", "B. Leave gaps between sheets for expansion", "C. Offset the seams of adjacent rows by at least 4 feet so no two seams line up vertically", "D. Alternate between 1/2 inch and 5/8 inch sheets"],
    answer: "C",
    explanation: "Staggered seams create a stronger wall and prevent cracks from running straight up the wall.",
  },
  {
    q: "When using a Rotozip to cut out an electrical box after hanging the sheet, what is the correct technique?",
    options: ["A. Mark the box on the sheet before hanging and cut from the front", "B. Plunge near the box centre, find the box edge, then follow the outside edge all the way around", "C. Cut a large square hole and patch with mud", "D. Remove the sheet, cut on the floor, then rehang"],
    answer: "B",
    explanation: "The Rotozip plunges near the box, finds the edge, then rides along the outside of the box as a guide for the full cutout.",
  },
  {
    q: "The framing has bowed studs and you need the wall to be flat AND quieter. What is the best solution?",
    options: ["A. Hang directly and use extra mud to fill low spots", "B. Use 1/4 inch drywall because it is more flexible", "C. Install resilient channel (RC-1) across the studs", "D. Sand the high spots after hanging"],
    answer: "C",
    explanation: "Resilient channel creates a flat plane and decouples the drywall from the framing, reducing sound transmission.",
  },
  {
    q: "You hang a sheet and notice the bottom edge is sitting on the floor. What is wrong?",
    options: ["A. Nothing — the sheet should touch the floor for support", "B. The sheet will wick moisture and rot — it must be held half an inch off the floor", "C. It looks bad but will not cause real problems", "D. Only a problem on concrete floors"],
    answer: "B",
    explanation: "Drywall must always be held off the floor. Contact with the floor causes moisture wicking and deterioration.",
  },
  {
    q: "When should you replace a damaged or badly cut sheet rather than trying to patch it with mud?",
    options: ["A. Only if the damage is larger than a dinner plate", "B. Almost always — replacing is faster and cheaper than patching, and the result will be better", "C. Never — mud can fix anything with enough coats", "D. Only if the inspector is coming the next day"],
    answer: "B",
    explanation: "The golden rule: replace the sheet. Mud is for seams and dimples, not for fixing structural problems or large damage.",
  },
];

export default function DrywallTestPage() {
  return (
    <div className="min-h-screen bg-[oklch(0.12_0.02_260)]">
      {/* Screen-only header */}
      <header className="border-b border-[oklch(0.25_0.03_260)] bg-[oklch(0.16_0.02_260)]/80  sticky top-0 z-50 no-print">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link href="/module/2">
              <button className="flex items-center gap-2 text-[oklch(0.55_0.01_260)] hover:text-[oklch(0.85_0.005_260)] transition-colors">
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm">Back to Module</span>
              </button>
            </Link>
            <span className="text-border">|</span>
            <div className="flex items-center gap-2">
              <img src={WINMAR_LOGO} alt="WINMAR" className="h-8 w-auto object-contain" />
              <span className="text-sm font-semibold text-[oklch(0.85_0.005_260)] hidden sm:inline">Module 2 — Knowledge Test</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[oklch(0.55_0.01_260)]">
              <MapPin className="w-3 h-3" />
              <span>MB · SK · AB</span>
            </div>
            <Link href="/">
              <button className="flex items-center gap-2 text-[oklch(0.55_0.01_260)] hover:text-[oklch(0.85_0.005_260)] transition-colors">
                <Home className="w-4 h-4" />
                <span className="text-sm hidden sm:inline">Home</span>
              </button>
            </Link>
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
        {/* Screen intro */}
        <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-2xl p-6 mb-8 no-print">
          <h1 className="text-2xl font-bold text-[oklch(0.85_0.005_260)] mb-2" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
            Module 2 — Printable Knowledge Test
          </h1>
          <p className="text-[oklch(0.55_0.01_260)] text-sm mb-4">
            This page contains the <strong>trainee test</strong> followed by the <strong>instructor answer sheet</strong>. Click Print to send both to your printer. The answer sheet will start on a new page automatically.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground font-semibold px-6 py-2.5 rounded-xl hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print Test + Answer Sheet
            </button>
            <a
              href={`mailto:${SUPERVISOR_EMAIL}?subject=${encodeURIComponent("Completed Test — Module 2 Drywall Installation")}&body=${encodeURIComponent("Trainee Name:\nDate Completed:\nScore: __ / 10\nResult: PASS / REVIEW / FAIL\n\nNotes:")}`}
              className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-6 py-2.5 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email Score to Supervisor
            </a>
          </div>
          <p className="text-xs text-[oklch(0.55_0.01_260)] mt-2">Email button opens pre-addressed to {SUPERVISOR_EMAIL} — fill in trainee name and score before sending.</p>
        </div>

        {/* ── TRAINEE TEST ── */}
        <div className="print-page">
          {/* Print header */}
          <div className="flex items-start justify-between mb-6 pb-4 border-b-2 border-foreground">
            <div>
              <img src={WINMAR_LOGO} alt="WINMAR Property Restoration Specialists" className="h-12 w-auto object-contain mb-2" />
              <p className="text-xs text-[oklch(0.55_0.01_260)]">Residential Reconstruction Training — Internal Use Only</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Module 02</p>
              <p className="text-lg font-bold text-[oklch(0.85_0.005_260)]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Drywall Installation</p>
              <p className="text-sm text-[oklch(0.55_0.01_260)]">Knowledge Test — Hang Only</p>
            </div>
          </div>

          {/* Trainee info fields */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Trainee Name</p>
              <div className="border-b-2 border-foreground h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Date</p>
              <div className="border-b-2 border-foreground h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Score</p>
              <div className="border-b-2 border-foreground h-7" />
            </div>
          </div>

          <div className="bg-[oklch(0.16_0.02_260)]/30 rounded-lg p-3 mb-6 text-sm">
            <strong>Instructions:</strong> Circle the letter of the best answer for each question. Pass mark is 8 out of 10. Hand this completed test to your supervisor.
          </div>

          {/* Questions */}
          <div className="space-y-7">
            {questions.map((item, i) => (
              <div key={i} className="border-b border-[oklch(0.25_0.03_260)] pb-6 last:border-0">
                <p className="font-semibold text-[oklch(0.85_0.005_260)] mb-3 leading-relaxed">
                  {i + 1}. {item.q}
                </p>
                <div className="grid grid-cols-1 gap-1.5 ml-4">
                  {item.options.map((opt, j) => (
                    <p key={j} className="text-sm text-[oklch(0.85_0.005_260)]">{opt}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-4 border-t border-[oklch(0.25_0.03_260)] text-xs text-[oklch(0.55_0.01_260)] text-center">
            WINMAR® Residential Reconstruction Training — Module 02: Drywall Installation (Hang Only) — MB · SK · AB
          </div>
        </div>

        {/* ── ANSWER SHEET (new print page) ── */}
        <div className="print-page-break print-page mt-12">
          {/* Print header */}
          <div className="flex items-start justify-between mb-6 pb-4 border-b-2 border-foreground">
            <div>
              <img src={WINMAR_LOGO} alt="WINMAR Property Restoration Specialists" className="h-12 w-auto object-contain mb-2" />
              <p className="text-xs text-[oklch(0.55_0.01_260)]">Residential Reconstruction Training — Internal Use Only</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Module 02 — INSTRUCTOR COPY</p>
              <p className="text-lg font-bold text-[oklch(0.85_0.005_260)]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Answer Sheet</p>
              <p className="text-sm text-[oklch(0.55_0.01_260)]">Drywall Installation — Hang Only</p>
            </div>
          </div>

          {/* Scoring guide */}
          <div className="grid grid-cols-3 gap-4 mb-6 text-center text-sm">
            <div className="border-2 border-green-500 rounded-lg p-3">
              <p className="font-bold text-[oklch(0.55_0.18_155)] text-lg">8–10</p>
              <p className="text-[oklch(0.55_0.18_155)] font-semibold">PASS</p>
              <p className="text-xs text-[oklch(0.55_0.01_260)]">Cleared for supervised field work</p>
            </div>
            <div className="border-2 border-amber-500 rounded-lg p-3">
              <p className="font-bold text-[oklch(0.60_0.18_75)] text-lg">6–7</p>
              <p className="text-[oklch(0.60_0.18_75)] font-semibold">REVIEW</p>
              <p className="text-xs text-[oklch(0.55_0.01_260)]">Review missed sections, retest</p>
            </div>
            <div className="border-2 border-red-500 rounded-lg p-3">
              <p className="font-bold text-[oklch(0.55_0.2_25)] text-lg">0–5</p>
              <p className="text-[oklch(0.55_0.2_25)] font-semibold">FAIL</p>
              <p className="text-xs text-[oklch(0.55_0.01_260)]">Full module review required</p>
            </div>
          </div>

          {/* Answers */}
          <div className="space-y-5">
            {questions.map((item, i) => (
              <div key={i} className="border border-[oklch(0.25_0.03_260)] rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground flex items-center justify-center text-sm font-bold shrink-0">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[oklch(0.85_0.005_260)] mb-1">{item.q}</p>
                    <p className="text-sm">
                      <span className="font-bold text-[oklch(0.55_0.18_155)]">Correct Answer: {item.answer}</span>
                      {" — "}{item.options.find(o => o.startsWith(item.answer + "."))}
                    </p>
                    <p className="text-xs text-[oklch(0.55_0.01_260)] mt-1 italic">{item.explanation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-4 border-t border-[oklch(0.25_0.03_260)] text-xs text-[oklch(0.55_0.01_260)] text-center">
            WINMAR® Residential Reconstruction Training — Module 02: Drywall Installation (Hang Only) — INSTRUCTOR COPY — MB · SK · AB
          </div>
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
