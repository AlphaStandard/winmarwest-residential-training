/**
 * The Alpha Standard — Project Manager Residential Reconstruction Training Program — Printable Test Template
 * Design: The Alpha Standard — dark navy, electric blue, Oswald/Inter/JetBrains Mono
 */
import { Link } from "wouter";
import { ChevronLeft, Printer, Mail, BookOpen } from "lucide-react";

const ALPHA_LOGO = "https://storage.manus.space/manus-storage/AlphaLogo2White_d17f4976.jpg";
const SUPERVISOR_EMAIL = "kylejacques@winmar.ca";
const COPYRIGHT = "© Copyright Kyle Jacques, 2025. All rights reserved.";

export interface TestQuestion {
  q: string;
  options: string[];
  correct: string;
}

export interface TestAnswer {
  q: number;
  correct: string;
  explanation: string;
}

export interface TestTemplateProps {
  moduleId: string;
  moduleNumber: string;
  moduleTitle: string;
  questions: TestQuestion[];
  answers: TestAnswer[];
}

const S = {
  bg: "oklch(0.12 0.02 260)",
  card: "oklch(0.16 0.02 260)",
  header: "oklch(0.10 0.02 260)",
  border: "oklch(0.25 0.03 260)",
  borderSubtle: "oklch(0.20 0.02 260)",
  blue: "oklch(0.62 0.2 240)",
  chrome: "oklch(0.85 0.005 260)",
  muted: "oklch(0.55 0.01 260)",
  mutedDim: "oklch(0.35 0.01 260)",
  success: "oklch(0.65 0.18 155)",
};

export default function TestTemplate({ moduleId, moduleNumber, moduleTitle, questions, answers }: TestTemplateProps) {
  const emailSubject = encodeURIComponent(`Training Test — Module ${moduleNumber} ${moduleTitle} — [Your Name]`);
  const emailBody = encodeURIComponent(
    `The Alpha Standard — Project Manager Residential Reconstruction Training Program\nModule ${moduleNumber} — ${moduleTitle}\nPrintable Test Completion\n\nTrainee Name: [Your Name]\nDate: ${new Date().toLocaleDateString("en-CA")}\nScore: __ / ${questions.length}\n\nPlease attach a photo or scan of the completed test.`
  );

  return (
    <div className="min-h-screen flex flex-col" style={{ background: S.bg, fontFamily: "var(--font-sans)" }}>

      {/* Screen-only header */}
      <header className="sticky top-0 z-50 print:hidden" style={{ background: S.header, borderBottom: `1px solid ${S.border}` }}>
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link href={`/module/${moduleId}`}>
              <button className="flex items-center gap-1.5" style={{ color: S.muted, fontFamily: "var(--font-display)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", background: "transparent", border: "none" }}>
                <ChevronLeft size={14} /> Back to Module
              </button>
            </Link>
            <div style={{ width: "1px", height: "20px", background: S.border }} />
            <img src={ALPHA_LOGO} alt="The Alpha Standard" className="h-8 w-auto object-contain" style={{ borderRadius: "3px" }} />
          </div>
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${SUPERVISOR_EMAIL}?subject=${emailSubject}&body=${emailBody}`}
              style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontFamily: "var(--font-display)", fontSize: "0.7rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: S.blue, color: "oklch(0.98 0 0)", borderRadius: "0.25rem", padding: "0.375rem 0.875rem", textDecoration: "none", transition: "all 0.15s" }}
            >
              <Mail size={11} /> Email Supervisor
            </a>
            <button
              onClick={() => window.print()}
              style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontFamily: "var(--font-display)", fontSize: "0.7rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: "transparent", color: S.muted, border: `1px solid ${S.border}`, borderRadius: "0.25rem", padding: "0.375rem 0.875rem", cursor: "pointer", transition: "all 0.15s" }}
            >
              <Printer size={11} /> Print Test
            </button>
          </div>
        </div>
      </header>

      {/* Screen intro */}
      <div className="print:hidden" style={{ background: "oklch(0.14 0.025 260)", borderBottom: `1px solid ${S.border}`, padding: "1.5rem 0" }}>
        <div className="container">
          <div className="callout-box" style={{ maxWidth: "700px" }}>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", color: S.muted, lineHeight: 1.7 }}>
              This is the <strong style={{ color: S.chrome }}>printable pen-and-paper test</strong> for Module {moduleNumber}. Print the test and have the trainee complete it by hand. The instructor answer sheet is included at the end. A score of <strong style={{ color: S.chrome }}>80% or higher (8/10)</strong> is a pass. Use the Email Supervisor button to notify the supervisor of completion.
            </p>
          </div>
        </div>
      </div>

      {/* Printable content */}
      <main className="flex-1" style={{ padding: "2rem 0" }}>
        <div className="container" style={{ maxWidth: "800px" }}>

          {/* Print header */}
          <div style={{ marginBottom: "2rem", paddingBottom: "1.5rem", borderBottom: `2px solid ${S.border}` }}>
            <div className="flex items-start justify-between">
              <div>
                <img src={ALPHA_LOGO} alt="The Alpha Standard" style={{ height: "40px", width: "auto", objectFit: "contain", marginBottom: "0.75rem", borderRadius: "3px" }} />
                <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.02em", marginBottom: "0.25rem" }}>
                  Module {moduleNumber} — {moduleTitle}
                </h1>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: S.blue, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  THE ALPHA STANDARD — PROJECT MANAGER RESIDENTIAL RECONSTRUCTION TRAINING
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: S.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>MB · SK · AB</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: S.muted, marginBottom: "0.25rem" }}>Pass mark: 80% (8/10)</div>
              </div>
            </div>

            {/* Trainee info fields */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginTop: "1.5rem" }}>
              {["Trainee Name", "Date", "Score"].map(label => (
                <div key={label}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: S.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.375rem" }}>{label}</div>
                  <div style={{ height: "32px", borderBottom: `1px solid ${S.border}`, width: "100%" }} />
                </div>
              ))}
            </div>
          </div>

          {/* Questions */}
          <div style={{ marginBottom: "3rem" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 600, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{ width: "3px", height: "20px", background: S.blue, borderRadius: "2px" }} />
              Written Test — {questions.length} Questions
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {questions.map((q, i) => (
                <div key={i} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: "0.5rem", padding: "1.25rem" }}>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", color: S.chrome, lineHeight: 1.6, marginBottom: "1rem", fontWeight: 500 }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: S.blue, marginRight: "0.5rem" }}>Q{i + 1}.</span>
                    {q.q}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {q.options.map((opt, oi) => (
                      <div key={oi} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                        <div style={{ width: "18px", height: "18px", borderRadius: "50%", border: `1.5px solid ${S.border}`, flexShrink: 0, marginTop: "1px" }} />
                        <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: S.muted, lineHeight: 1.5 }}>
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: S.mutedDim, marginRight: "0.375rem" }}>{String.fromCharCode(65 + oi)}.</span>
                          {opt}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Page break before answer sheet */}
          <div className="print-page-break" />

          {/* Answer Sheet */}
          <div style={{ marginTop: "2rem", paddingTop: "2rem", borderTop: `2px solid ${S.border}` }}>
            <div style={{ background: "oklch(0.62 0.2 240 / 0.08)", border: `1px solid oklch(0.62 0.2 240 / 0.3)`, borderRadius: "0.5rem", padding: "1rem 1.25rem", marginBottom: "1.5rem" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 600, color: S.blue, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                INSTRUCTOR ANSWER SHEET — Do not distribute to trainees
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1.5rem" }}>
              {answers.map((ans) => (
                <div key={ans.q} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: "0.375rem", padding: "0.875rem" }}>
                  <div className="flex items-center gap-2 mb-1">
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: S.blue, background: "oklch(0.62 0.2 240 / 0.12)", border: `1px solid oklch(0.62 0.2 240 / 0.3)`, borderRadius: "0.2rem", padding: "0.1rem 0.35rem" }}>Q{ans.q}</span>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 700, color: S.success, textTransform: "uppercase", letterSpacing: "0.05em" }}>Answer: {ans.correct}</span>
                  </div>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", color: S.muted, lineHeight: 1.5 }}>{ans.explanation}</p>
                </div>
              ))}
            </div>

            {/* Scoring guide */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem" }}>
              {[
                { label: "Pass", range: "8–10 correct", color: S.success },
                { label: "Review", range: "6–7 correct", color: "oklch(0.75 0.18 75)" },
                { label: "Fail", range: "0–5 correct", color: "oklch(0.65 0.2 25)" },
              ].map(item => (
                <div key={item.label} style={{ background: `${item.color}10`, border: `1px solid ${item.color}40`, borderRadius: "0.375rem", padding: "0.75rem", textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", fontWeight: 700, color: item.color, textTransform: "uppercase", letterSpacing: "0.05em" }}>{item.label}</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: S.muted, marginTop: "0.2rem" }}>{item.range}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="print:hidden" style={{ background: "oklch(0.10 0.02 260)", borderTop: `1px solid ${S.borderSubtle}`, padding: "1.25rem 0", marginTop: "2rem" }}>
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2">
          <img src={ALPHA_LOGO} alt="The Alpha Standard" className="h-7 w-auto object-contain opacity-60" style={{ borderRadius: "3px" }} />
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "oklch(0.40 0.01 260)", letterSpacing: "0.03em" }}>{COPYRIGHT}</p>
        </div>
      </footer>

      {/* Print footer */}
      <div className="hidden print:block" style={{ borderTop: `1px solid ${S.borderSubtle}`, padding: "0.75rem 0", marginTop: "2rem", textAlign: "center" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: S.mutedDim, letterSpacing: "0.03em" }}>{COPYRIGHT} — The Alpha Standard — Module {moduleNumber}</p>
      </div>
    </div>
  );
}
