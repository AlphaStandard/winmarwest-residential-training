/*
  Design: The Alpha Standard — Module 3 Fire-Rated Assemblies Printable Test
  Clean print-optimized layout, trainee test + instructor answer sheet + email submit
*/
import { Link } from "wouter";
import { Home, Printer, ChevronLeft, MapPin, Mail } from "lucide-react";

const WINMAR_LOGO = "https://storage.googleapis.com/manus-webdev-static-assets/insulation-training/WinmarLogo_1__1748e7e9.jpg";
const SUPERVISOR_EMAIL = "kylejacques@winmar.ca";

const questions = [
  {
    q: "You are restoring a wall between a garage and the living space. What type and thickness of drywall is required by the National Building Code?",
    options: ["A. 1/2 inch standard drywall", "B. 5/8 inch Type X (fire-rated) drywall on all walls and ceilings separating the garage from the house", "C. 3/8 inch moisture-resistant drywall", "D. Any thickness as long as it is taped and mudded"],
    answer: "B",
    explanation: "The NBC requires 5/8 inch Type X drywall on all surfaces separating a garage from living space. This is a life-safety requirement.",
  },
  {
    q: "When installing double-layer drywall for a 1-hour fire rating, how should the second layer be oriented relative to the first?",
    options: ["A. Same direction as the first layer, seams lined up", "B. Perpendicular to the first layer, with seams staggered so they do not align", "C. At a 45-degree angle to the first layer", "D. Direction does not matter"],
    answer: "B",
    explanation: "The second layer runs perpendicular to the first with staggered seams. Aligned seams create a continuous gap — a direct path for fire.",
  },
  {
    q: "What must you apply to the seams of the FIRST layer of drywall in a double-layer fire-rated assembly before hanging the second layer?",
    options: ["A. Nothing — leave the seams open", "B. Standard all-purpose joint compound, taped and finished", "C. Setting-type joint compound or firestop caulk to seal the seam gap", "D. Construction adhesive to bond the layers"],
    answer: "C",
    explanation: "First layer seams are sealed with setting compound or firestop caulk — not taped and finished. This seals the air gap and improves the fire rating.",
  },
  {
    q: "What makes fire caulk (intumescent sealant) different from regular caulk?",
    options: ["A. It is a different colour so inspectors can identify it", "B. It expands and hardens when exposed to heat, sealing the opening and blocking fire and smoke", "C. It is waterproof, which regular caulk is not", "D. It dries faster than regular caulk"],
    answer: "B",
    explanation: "Fire caulk expands up to 8 times its size when heated, sealing the opening. Regular caulk burns away, making the opening larger.",
  },
  {
    q: "You need to seal a large opening around a bundle of wires passing through a fire-rated wall. What is the correct product?",
    options: ["A. Standard Great Stuff expanding foam", "B. Regular silicone caulk applied generously", "C. ULC-listed fire foam (fireblock foam) — a firestop-rated expanding foam product", "D. Drywall mud packed tightly around the wires"],
    answer: "C",
    explanation: "Large openings require ULC-listed fire foam. Standard expanding foam is NOT fire-rated and will burn away in a fire.",
  },
  {
    q: "A plastic ABS drain pipe passes through a fire-rated wall. What firestop product is specifically required?",
    options: ["A. Fire caulk around the pipe is sufficient", "B. No firestop is needed — the drywall seals it", "C. A fire collar (intumescent pipe collar) installed on both sides of the wall", "D. Fire foam packed around the pipe on one side only"],
    answer: "C",
    explanation: "Plastic pipe requires a fire collar on both sides. The collar expands inward when heated, crushing the pipe shut and sealing the opening.",
  },
  {
    q: "You find a duct passing through a fire-rated wall with no fire damper installed. What do you do?",
    options: ["A. Seal around the duct with fire caulk and continue", "B. Stop work, notify your supervisor, document with photos, and do not close up the wall until a qualified HVAC contractor installs the damper", "C. Install a fire collar around the duct", "D. Fill the gap with fire foam and proceed"],
    answer: "B",
    explanation: "A missing fire damper is a serious life-safety deficiency. Stop work, notify your supervisor, and do not close up the wall.",
  },
  {
    q: "What screw length is needed for the second layer of a double-layer assembly using two sheets of 5/8 inch drywall?",
    options: ["A. Standard 1-5/8 inch drywall screw", "B. At least 2 inches — must pass through both layers and penetrate the stud by at least 3/4 inch", "C. Any length as long as the head is flush", "D. 3 inch screws are always required"],
    answer: "B",
    explanation: "Two layers of 5/8 inch = 1.25 inches. Add 3/4 inch stud penetration = minimum 2 inch screw. Wrong screw length is a very common failure point.",
  },
  {
    q: "Where must fire caulk be applied on a fire-rated wall, beyond just pipe and wire penetrations?",
    options: ["A. Only at penetrations — the rest does not need sealing", "B. At the top plate gap (where drywall meets ceiling) and the bottom gap (where drywall meets floor)", "C. Only on the garage side of a garage wall", "D. Fire caulk is only needed if the inspector requests it"],
    answer: "B",
    explanation: "Top and bottom plate gaps are often overlooked but are direct paths for fire and smoke. These must be sealed with fire caulk on every fire-rated wall.",
  },
  {
    q: "You are about to seal around a pipe in a fire-rated wall. The can says 'Expanding Foam Sealant' but does NOT say 'Fireblock' or 'Firestop'. What do you do?",
    options: ["A. Use it — all expanding foam provides some fire resistance", "B. Use it only if the gap is small", "C. Do not use it. Only ULC-listed firestop products are acceptable. Find the correct fire foam or fire caulk before proceeding", "D. Apply two coats to compensate"],
    answer: "C",
    explanation: "Standard expanding foam is NOT fire-rated. Always check the label for a ULC firestop listing. If it does not say Fireblock or Firestop, do not use it.",
  },
];

export default function FireRatedTestPage() {
  const handleEmailScore = () => {
    const subject = encodeURIComponent("Training Test Completed — Module 3 Fire-Rated Assemblies");
    const body = encodeURIComponent(
      "WINMAR Staff Training — Module 3: Fire-Rated Assemblies\n\n" +
      "Trainee Name: ________________________________\n" +
      "Date Completed: ________________________________\n" +
      "Score: _______ / 10\n" +
      "Result: [ ] PASS (8-10)   [ ] REVIEW (6-7)   [ ] FAIL (0-5)\n\n" +
      "Supervisor signature: ________________________________\n\n" +
      "Please attach the completed test to this email."
    );
    window.location.href = `mailto:${SUPERVISOR_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[oklch(0.12_0.02_260)]">
      {/* Screen-only header */}
      <header className="border-b border-[oklch(0.25_0.03_260)] bg-[oklch(0.16_0.02_260)]/80  sticky top-0 z-50 no-print">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link href="/module/3"><button className="flex items-center gap-2 text-[oklch(0.55_0.01_260)] hover:text-[oklch(0.85_0.005_260)] transition-colors"><ChevronLeft className="w-4 h-4" /><span className="text-sm">Back to Module</span></button></Link>
            <span className="text-border">|</span>
            <div className="flex items-center gap-2">
              <img src={WINMAR_LOGO} alt="WINMAR" className="h-8 w-auto object-contain" />
              <span className="text-sm font-semibold text-[oklch(0.85_0.005_260)] hidden sm:inline">Module 3 — Knowledge Test</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[oklch(0.55_0.01_260)]"><MapPin className="w-3 h-3" /><span>MB · SK · AB</span></div>
            <Link href="/"><button className="flex items-center gap-2 text-[oklch(0.55_0.01_260)] hover:text-[oklch(0.85_0.005_260)] transition-colors"><Home className="w-4 h-4" /><span className="text-sm hidden sm:inline">Home</span></button></Link>
            <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors"><Printer className="w-3 h-3" />Print Test</button>
          </div>
        </div>
      </header>

      <div className="container py-8 max-w-3xl mx-auto">
        {/* Screen intro */}
        <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-2xl p-6 mb-8 no-print">
          <h1 className="text-2xl font-bold text-[oklch(0.85_0.005_260)] mb-2" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Module 3 — Printable Knowledge Test</h1>
          <p className="text-[oklch(0.55_0.01_260)] text-sm mb-4">This page contains the <strong>trainee test</strong> followed by the <strong>instructor answer sheet</strong>. Print both, or use the email button to send your completed score directly to your supervisor.</p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => window.print()} className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground font-semibold px-6 py-2.5 rounded-xl hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors"><Printer className="w-4 h-4" />Print Test + Answer Sheet</button>
            <button onClick={handleEmailScore} className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-6 py-2.5 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors"><Mail className="w-4 h-4" />Email Score to Supervisor</button>
          </div>
        </div>

        {/* ── TRAINEE TEST ── */}
        <div className="print-page">
          <div className="flex items-start justify-between mb-6 pb-4 border-b-2 border-foreground">
            <div>
              <img src={WINMAR_LOGO} alt="WINMAR Property Restoration Specialists" className="h-12 w-auto object-contain mb-2" />
              <p className="text-xs text-[oklch(0.55_0.01_260)]">Residential Reconstruction Training — Internal Use Only</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Module 03</p>
              <p className="text-lg font-bold text-[oklch(0.85_0.005_260)]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Fire-Rated Assemblies</p>
              <p className="text-sm text-[oklch(0.55_0.01_260)]">Knowledge Test</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-8">
            <div><p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Trainee Name</p><div className="border-b-2 border-foreground h-7" /></div>
            <div><p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Date</p><div className="border-b-2 border-foreground h-7" /></div>
            <div><p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Score</p><div className="border-b-2 border-foreground h-7" /></div>
          </div>

          <div className="bg-[oklch(0.16_0.02_260)]/30 rounded-lg p-3 mb-6 text-sm">
            <strong>Instructions:</strong> Circle the letter of the best answer for each question. Pass mark is 8 out of 10. Hand this completed test to your supervisor or email your score to {SUPERVISOR_EMAIL}.
          </div>

          <div className="space-y-7">
            {questions.map((item, i) => (
              <div key={i} className="border-b border-[oklch(0.25_0.03_260)] pb-6 last:border-0">
                <p className="font-semibold text-[oklch(0.85_0.005_260)] mb-3 leading-relaxed">{i + 1}. {item.q}</p>
                <div className="grid grid-cols-1 gap-1.5 ml-4">
                  {item.options.map((opt, j) => <p key={j} className="text-sm text-[oklch(0.85_0.005_260)]">{opt}</p>)}
                </div>
              </div>
            ))}
          </div>

          {/* Email score section on printable test */}
          <div className="mt-8 pt-4 border-t-2 border-foreground">
            <p className="text-sm font-semibold text-[oklch(0.85_0.005_260)] mb-2">Submit Your Score</p>
            <p className="text-sm text-[oklch(0.55_0.01_260)] mb-1">Email your completed score to your supervisor at: <strong>{SUPERVISOR_EMAIL}</strong></p>
            <p className="text-xs text-[oklch(0.55_0.01_260)]">Or use the digital quiz at the training website to submit your result automatically.</p>
          </div>

          <div className="mt-6 pt-4 border-t border-[oklch(0.25_0.03_260)] text-xs text-[oklch(0.55_0.01_260)] text-center">
            WINMAR® Residential Reconstruction Training — Module 03: Fire-Rated Assemblies — MB · SK · AB
          </div>
        </div>

        {/* ── ANSWER SHEET ── */}
        <div className="print-page-break print-page mt-12">
          <div className="flex items-start justify-between mb-6 pb-4 border-b-2 border-foreground">
            <div>
              <img src={WINMAR_LOGO} alt="WINMAR Property Restoration Specialists" className="h-12 w-auto object-contain mb-2" />
              <p className="text-xs text-[oklch(0.55_0.01_260)]">Residential Reconstruction Training — Internal Use Only</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)]">Module 03 — INSTRUCTOR COPY</p>
              <p className="text-lg font-bold text-[oklch(0.85_0.005_260)]" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Answer Sheet</p>
              <p className="text-sm text-[oklch(0.55_0.01_260)]">Fire-Rated Assemblies</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6 text-center text-sm">
            <div className="border-2 border-green-500 rounded-lg p-3"><p className="font-bold text-[oklch(0.55_0.18_155)] text-lg">8–10</p><p className="text-[oklch(0.55_0.18_155)] font-semibold">PASS</p><p className="text-xs text-[oklch(0.55_0.01_260)]">Cleared for supervised field work</p></div>
            <div className="border-2 border-amber-500 rounded-lg p-3"><p className="font-bold text-[oklch(0.60_0.18_75)] text-lg">6–7</p><p className="text-[oklch(0.60_0.18_75)] font-semibold">REVIEW</p><p className="text-xs text-[oklch(0.55_0.01_260)]">Review missed sections, retest</p></div>
            <div className="border-2 border-red-500 rounded-lg p-3"><p className="font-bold text-[oklch(0.55_0.2_25)] text-lg">0–5</p><p className="text-[oklch(0.55_0.2_25)] font-semibold">FAIL</p><p className="text-xs text-[oklch(0.55_0.01_260)]">Full module review required</p></div>
          </div>

          <div className="space-y-5">
            {questions.map((item, i) => (
              <div key={i} className="border border-[oklch(0.25_0.03_260)] rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground flex items-center justify-center text-sm font-bold shrink-0">{i + 1}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[oklch(0.85_0.005_260)] mb-1">{item.q}</p>
                    <p className="text-sm"><span className="font-bold text-[oklch(0.55_0.18_155)]">Correct Answer: {item.answer}</span>{" — "}{item.options.find(o => o.startsWith(item.answer + "."))}</p>
                    <p className="text-xs text-[oklch(0.55_0.01_260)] mt-1 italic">{item.explanation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-4 border-t border-[oklch(0.25_0.03_260)] text-xs text-[oklch(0.55_0.01_260)] text-center">
            WINMAR® Residential Reconstruction Training — Module 03: Fire-Rated Assemblies — INSTRUCTOR COPY — MB · SK · AB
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
