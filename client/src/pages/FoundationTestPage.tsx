/*
  Design: Prairie Workbook — Module 01 Printable Test
  WINMAR® Residential Reconstruction Training — Foundation Knowledge
*/
import { Link } from "wouter";
import { ChevronLeft, Printer, Mail, BookOpen } from "lucide-react";

const WINMAR_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663422870127/JWKw6jodTCiNcGmKpK25yj/winmar-logo_5cb1e720.jpg";
const SUPERVISOR_EMAIL = "kylejacques@winmar.ca";

const questions = [
  {
    q: "In Manitoba, Saskatchewan, and Alberta, how deep must a foundation extend below the frost line?",
    options: ["A. 1 to 2 feet (0.3 to 0.6 m)", "B. 2 to 3 feet (0.6 to 0.9 m)", "C. 4 to 6 feet (1.2 to 1.8 m)", "D. 8 to 10 feet (2.4 to 3 m)"],
    correct: "C",
  },
  {
    q: "You see horizontal cracks in a concrete block foundation wall. What does this most likely mean?",
    options: ["A. Normal settling — no action needed", "B. The wall is being pushed inward by soil pressure and may need structural repair", "C. The foundation is too dry and needs water", "D. The cracks are from temperature changes only"],
    correct: "B",
  },
  {
    q: "What is 'weeping tile' and what does it do?",
    options: ["A. A decorative tile used on basement floors", "B. A type of waterproofing membrane applied to walls", "C. A perforated pipe at the base of the foundation that drains water away", "D. A moisture sensor installed in the sump pit"],
    correct: "C",
  },
  {
    q: "What is the minimum slope the ground must have away from a foundation according to the NBC?",
    options: ["A. 1 inch per foot for 3 feet", "B. 2 inches per foot for 6 feet", "C. 3 inches per foot for 4 feet", "D. No slope is required if there is a sump pump"],
    correct: "B",
  },
  {
    q: "A basement window well keeps filling with water and leaking inside. What is most likely the cause?",
    options: ["A. The window is too large", "B. The well is made of the wrong material", "C. The window needs to be replaced", "D. There is no gravel at the bottom of the well for drainage"],
    correct: "D",
  },
  {
    q: "Where should a sump pump discharge pipe release water?",
    options: ["A. Back into the weeping tile system", "B. Directly into the sump pit", "C. At least 6 feet away from the foundation", "D. Into the nearest floor drain"],
    correct: "C",
  },
  {
    q: "What is 'hydrostatic pressure' in the context of foundations?",
    options: ["A. The weight of the house pushing down on the foundation", "B. Water in the soil building up and pushing against the outside of the foundation wall", "C. The pressure from a sump pump forcing water out", "D. Air pressure trapped inside a hollow block wall"],
    correct: "B",
  },
  {
    q: "Which type of foundation is most common in Canadian homes built after 2000?",
    options: ["A. Stone and rubble", "B. Concrete block (CMU)", "C. Preserved wood foundation (PWF)", "D. Insulated Concrete Form (ICF)"],
    correct: "D",
  },
  {
    q: "White chalky stains on a basement wall are called efflorescence. What do they indicate?",
    options: ["A. The concrete is curing normally", "B. Water has been moving through the wall, leaving mineral deposits behind", "C. The paint is too old and needs repainting", "D. The wall was cleaned with bleach"],
    correct: "B",
  },
  {
    q: "Why is a backup power system important for a sump pump?",
    options: ["A. The primary pump makes too much noise", "B. Power outages often occur during the same storms that cause flooding", "C. Backup systems are required by the NBC in all provinces", "D. The backup pump is quieter than the primary"],
    correct: "B",
  },
];

const answers = [
  { q: 1, correct: "C", explanation: "The NBC requires foundations to extend below the frost line, which in MB, SK, and AB is typically 4 to 6 feet." },
  { q: 2, correct: "B", explanation: "Horizontal cracks indicate the wall is being pushed inward by lateral soil pressure — a structural concern." },
  { q: 3, correct: "C", explanation: "Weeping tile is a perforated pipe buried in gravel at the base of the foundation that collects and drains groundwater away." },
  { q: 4, correct: "B", explanation: "The NBC requires ground to slope away from the foundation at least 2 inches per foot for the first 6 feet." },
  { q: 5, correct: "D", explanation: "Window wells need at least 6 inches of clear gravel at the bottom to allow water to drain away." },
  { q: 6, correct: "C", explanation: "Sump pump discharge must be directed at least 6 feet from the foundation. Never discharge back into the weeping tile." },
  { q: 7, correct: "B", explanation: "Hydrostatic pressure is groundwater in the soil building up and pushing against the outside of the foundation wall." },
  { q: 8, correct: "D", explanation: "ICF (Insulated Concrete Form) became very common in Canadian homes built after 2000." },
  { q: 9, correct: "B", explanation: "Efflorescence is a mineral deposit left when water moves through concrete and evaporates — a sign of water infiltration." },
  { q: 10, correct: "B", explanation: "Power outages frequently occur during heavy storms — the exact times when the sump pump is needed most." },
];

export default function FoundationTestPage() {
  const emailSubject = encodeURIComponent("Training Test — Module 01 Foundation Knowledge — [Your Name]");
  const emailBody = encodeURIComponent(
    `WINMAR® Residential Reconstruction Training\nModule 01 — Foundation Knowledge\nPrintable Test Completion\n\nTrainee Name: [Your Name]\nDate: ${new Date().toLocaleDateString("en-CA")}\nScore: __ / 10\n\nPlease attach a photo or scan of the completed test.`
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Screen-only header */}
      <header className="border-b border-border bg-white sticky top-0 z-50 print:hidden">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link href="/module/m01">
              <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <ChevronLeft className="w-4 h-4" /><span className="text-sm">Back to Module</span>
              </button>
            </Link>
            <span className="text-border">|</span>
            <img src={WINMAR_LOGO} alt="WINMAR" className="h-8 w-auto object-contain" />
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${SUPERVISOR_EMAIL}?subject=${emailSubject}&body=${emailBody}`}
              className="inline-flex items-center gap-1.5 bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-blue-800 transition-colors"
            >
              <Mail className="w-3 h-3" /> Email Supervisor
            </a>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Printer className="w-3 h-3" /> Print Test
            </button>
            <Link href="/quiz/m01">
              <button className="inline-flex items-center gap-1.5 border border-border text-foreground text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-accent transition-colors">
                <BookOpen className="w-3 h-3" /> Digital Quiz
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Screen instructions */}
      <div className="container max-w-3xl py-6 print:hidden">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
          <Printer className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-blue-800 mb-1">Printable Test — Module 01: Foundation Knowledge</p>
            <p className="text-sm text-blue-700">Click <strong>Print Test</strong> above to print the trainee copy. The instructor answer key prints on a separate page automatically. When complete, email your score to your supervisor using the <strong>Email Supervisor</strong> button.</p>
          </div>
        </div>
      </div>

      {/* TRAINEE TEST */}
      <div className="container max-w-3xl pb-10 print:py-0 print:max-w-none">
        <div className="bg-white border border-border rounded-2xl p-8 mb-8 print:border-none print:rounded-none print:p-0 print:mb-0">
          {/* Test header */}
          <div className="flex items-start justify-between mb-6 pb-6 border-b border-border">
            <div>
              <img src={WINMAR_LOGO} alt="WINMAR" className="h-10 w-auto object-contain mb-3" />
              <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Module 01 — Foundation Knowledge</h1>
              <p className="text-sm text-muted-foreground">WINMAR® Residential Reconstruction Training — MB · SK · AB</p>
            </div>
            <div className="text-right text-sm">
              <p className="font-semibold text-foreground">Score: _____ / 10</p>
              <p className="text-muted-foreground mt-1">Pass: 8/10 (80%)</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div><span className="font-semibold">Trainee Name:</span> <span className="border-b border-foreground inline-block w-48 ml-1">&nbsp;</span></div>
            <div><span className="font-semibold">Date:</span> <span className="border-b border-foreground inline-block w-40 ml-1">&nbsp;</span></div>
            <div><span className="font-semibold">Supervisor:</span> <span className="border-b border-foreground inline-block w-44 ml-1">&nbsp;</span></div>
            <div><span className="font-semibold">Location:</span> <span className="border-b border-foreground inline-block w-44 ml-1">&nbsp;</span></div>
          </div>
          <p className="text-sm text-muted-foreground mb-6 italic">Circle the best answer for each question. Pass mark is 8 out of 10 (80%).</p>

          <div className="space-y-6">
            {questions.map((q, i) => (
              <div key={i} className="pb-5 border-b border-border last:border-0">
                <p className="font-semibold text-foreground mb-3 text-sm leading-relaxed">
                  {i + 1}. {q.q}
                </p>
                <div className="grid grid-cols-1 gap-1.5 pl-2">
                  {q.options.map((opt, j) => (
                    <p key={j} className="text-sm text-foreground">{opt}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div><span className="font-semibold">Final Score:</span> <span className="border-b border-foreground inline-block w-16 ml-1">&nbsp;</span> / 10</div>
              <div><span className="font-semibold">Result:</span> <span className="border-b border-foreground inline-block w-24 ml-1">&nbsp;</span></div>
              <div><span className="font-semibold">Supervisor Initials:</span> <span className="border-b border-foreground inline-block w-16 ml-1">&nbsp;</span></div>
            </div>
          </div>
        </div>

        {/* PAGE BREAK */}
        <div className="print-page-break" />

        {/* INSTRUCTOR ANSWER KEY */}
        <div className="bg-white border border-border rounded-2xl p-8 print:border-none print:rounded-none print:p-0">
          <div className="flex items-start justify-between mb-6 pb-6 border-b border-border">
            <div>
              <img src={WINMAR_LOGO} alt="WINMAR" className="h-10 w-auto object-contain mb-3" />
              <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Module 01 — Foundation Knowledge</h1>
              <p className="text-sm text-muted-foreground">WINMAR® Residential Reconstruction Training — INSTRUCTOR COPY — MB · SK · AB</p>
            </div>
            <div className="bg-stone-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg">ANSWER KEY</div>
          </div>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-stone-700 text-white">
                  <th className="text-left px-4 py-3 font-semibold">Q#</th>
                  <th className="text-left px-4 py-3 font-semibold">Answer</th>
                  <th className="text-left px-4 py-3 font-semibold">Explanation</th>
                </tr>
              </thead>
              <tbody>
                {answers.map((a, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-background" : "bg-card"}>
                    <td className="px-4 py-3 font-bold text-foreground">{a.q}</td>
                    <td className="px-4 py-3 font-bold text-green-700">{a.correct}</td>
                    <td className="px-4 py-3 text-muted-foreground">{a.explanation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-sm">
            <p className="font-semibold text-stone-800 mb-2">Scoring Guide</p>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-green-100 rounded-lg p-2"><p className="font-bold text-green-800">8–10 / 10</p><p className="text-xs text-green-700">PASS</p></div>
              <div className="bg-amber-100 rounded-lg p-2"><p className="font-bold text-amber-800">6–7 / 10</p><p className="text-xs text-amber-700">REVIEW REQUIRED</p></div>
              <div className="bg-red-100 rounded-lg p-2"><p className="font-bold text-red-800">0–5 / 10</p><p className="text-xs text-red-700">RETAKE MODULE</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
