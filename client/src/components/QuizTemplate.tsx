/**
 * The Alpha Standard — Project Manager Residential Reconstruction Training Program — Quiz Template
 * Design: The Alpha Standard — dark navy, electric blue, Oswald/Inter/JetBrains Mono
 */
import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, CheckCircle2, XCircle, RotateCcw, BookOpen, Mail, Trophy, ChevronRight } from "lucide-react";

const ALPHA_LOGO = "https://storage.manus.space/manus-storage/AlphaLogo2White_d17f4976.jpg";
const SUPERVISOR_EMAIL = "kylejacques@winmar.ca";
const COPYRIGHT = "© Copyright Kyle Jacques, 2025. All rights reserved.";

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface QuizTemplateProps {
  moduleId: string;
  moduleNumber: string;
  moduleTitle: string;
  accentColor?: string;
  questions: QuizQuestion[];
}

type QuizState = "name" | "question" | "result";

const S = {
  bg: "oklch(0.12 0.02 260)",
  card: "oklch(0.16 0.02 260)",
  header: "oklch(0.10 0.02 260)",
  border: "oklch(0.25 0.03 260)",
  borderSubtle: "oklch(0.20 0.02 260)",
  blue: "oklch(0.62 0.2 240)",
  blueBright: "oklch(0.72 0.22 230)",
  chrome: "oklch(0.85 0.005 260)",
  muted: "oklch(0.55 0.01 260)",
  mutedDim: "oklch(0.35 0.01 260)",
  success: "oklch(0.65 0.18 155)",
  warning: "oklch(0.75 0.18 75)",
  danger: "oklch(0.65 0.2 25)",
};

export default function QuizTemplate({ moduleId, moduleNumber, moduleTitle, questions }: QuizTemplateProps) {
  const [quizState, setQuizState] = useState<QuizState>("name");
  const [traineeName, setTraineeName] = useState("");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [dateCompleted] = useState(() => new Date().toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" }));

  const score = answers.filter((a, i) => a === questions[i].correct).length;
  const percent = Math.round((score / questions.length) * 100);
  const resultLevel = percent >= 80 ? "pass" : percent >= 60 ? "review" : "fail";

  const handleSelect = (idx: number) => { if (!confirmed) setSelected(idx); };
  const handleConfirm = () => {
    if (selected === null) return;
    const next = [...answers];
    next[currentQ] = selected;
    setAnswers(next);
    setConfirmed(true);
  };
  const handleNext = () => {
    setSelected(null);
    setConfirmed(false);
    if (currentQ < questions.length - 1) {
      setCurrentQ(q => q + 1);
    } else {
      setQuizState("result");
    }
  };
  const handleRestart = () => {
    setQuizState("name");
    setTraineeName("");
    setCurrentQ(0);
    setAnswers(Array(questions.length).fill(null));
    setSelected(null);
    setConfirmed(false);
  };

  const buildEmailBody = () => {
    const lines = [
      `The Alpha Standard — Project Manager Residential Reconstruction Training Program`,
      `Module ${moduleNumber}: ${moduleTitle}`,
      `Digital Quiz Results`,
      ``,
      `Trainee: ${traineeName}`,
      `Date: ${dateCompleted}`,
      `Score: ${score}/${questions.length} (${percent}%)`,
      `Result: ${resultLevel.toUpperCase()}`,
      ``,
      `--- Question Breakdown ---`,
      ...questions.map((q, i) => {
        const ans = answers[i];
        const correct = ans === q.correct;
        return `Q${i + 1}: ${correct ? "✓" : "✗"} ${q.question}\n  Your answer: ${ans !== null ? q.options[ans] : "No answer"}\n  Correct: ${q.options[q.correct]}`;
      }),
    ];
    return encodeURIComponent(lines.join("\n"));
  };

  const resultColor = resultLevel === "pass" ? S.success : resultLevel === "review" ? S.warning : S.danger;
  const resultLabel = resultLevel === "pass" ? "PASS" : resultLevel === "review" ? "REVIEW" : "FAIL";

  return (
    <div className="min-h-screen flex flex-col" style={{ background: S.bg, fontFamily: "var(--font-sans)" }}>

      {/* Header */}
      <header className="sticky top-0 z-50" style={{ background: S.header, borderBottom: `1px solid ${S.border}` }}>
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link href={`/module/${moduleId}`}>
              <button className="flex items-center gap-1.5" style={{ color: S.muted, fontFamily: "var(--font-display)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", background: "transparent", border: "none" }}>
                <ChevronLeft size={14} /> Module
              </button>
            </Link>
            <div style={{ width: "1px", height: "20px", background: S.border }} />
            <img src={ALPHA_LOGO} alt="The Alpha Standard" className="h-8 w-auto object-contain" style={{ borderRadius: "3px" }} />
          </div>
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: S.blue, background: "oklch(0.62 0.2 240 / 0.1)", border: `1px solid oklch(0.62 0.2 240 / 0.3)`, borderRadius: "0.25rem", padding: "0.2rem 0.6rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              MODULE {moduleNumber} — DIGITAL QUIZ
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-start justify-center" style={{ padding: "2rem 1rem" }}>
        <div style={{ width: "100%", maxWidth: "640px" }}>

          {/* Name Entry */}
          {quizState === "name" && (
            <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: "0.5rem", overflow: "hidden" }}>
              <div className="alpha-grid" style={{ background: "oklch(0.14 0.025 260)", padding: "2rem", borderBottom: `1px solid ${S.border}`, position: "relative" }}>
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, ${S.blue}, transparent)` }} />
                <div className="section-marker mb-2" style={{ color: S.blue }}>MODULE {moduleNumber}</div>
                <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.02em", marginBottom: "0.5rem" }}>
                  {moduleTitle}
                </h1>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: S.blue, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Digital Quiz — {questions.length} Questions
                </p>
              </div>
              <div style={{ padding: "2rem" }}>
                <div className="callout-box mb-6">
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", color: S.muted, lineHeight: 1.7 }}>
                    Answer all {questions.length} questions. You will get instant feedback after each one. A score of <strong style={{ color: S.chrome }}>80% or higher</strong> is a pass. Your results will be emailed to your supervisor.
                  </p>
                </div>
                <label style={{ display: "block", fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 600, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>
                  Your Full Name
                </label>
                <input
                  type="text"
                  value={traineeName}
                  onChange={e => setTraineeName(e.target.value)}
                  placeholder="Enter your full name"
                  style={{ width: "100%", background: "oklch(0.14 0.02 260)", border: `1px solid ${S.border}`, borderRadius: "0.375rem", padding: "0.75rem 1rem", color: S.chrome, fontFamily: "var(--font-sans)", fontSize: "0.9rem", outline: "none", marginBottom: "1.25rem" }}
                  onKeyDown={e => { if (e.key === "Enter" && traineeName.trim()) setQuizState("question"); }}
                />
                <button
                  onClick={() => traineeName.trim() && setQuizState("question")}
                  disabled={!traineeName.trim()}
                  style={{ width: "100%", fontFamily: "var(--font-display)", fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: traineeName.trim() ? S.blue : S.mutedDim, color: "oklch(0.98 0 0)", border: "none", borderRadius: "0.375rem", padding: "0.875rem", cursor: traineeName.trim() ? "pointer" : "not-allowed", transition: "all 0.15s" }}
                >
                  Begin Quiz
                </button>
              </div>
            </div>
          )}

          {/* Question */}
          {quizState === "question" && (
            <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: "0.5rem", overflow: "hidden" }}>
              {/* Progress bar */}
              <div style={{ height: "3px", background: S.borderSubtle }}>
                <div style={{ height: "100%", width: `${((currentQ + 1) / questions.length) * 100}%`, background: `linear-gradient(90deg, ${S.blue}, ${S.blueBright})`, transition: "width 0.3s ease" }} />
              </div>
              <div style={{ padding: "1.25rem 1.5rem", borderBottom: `1px solid ${S.borderSubtle}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: S.blue, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Question {currentQ + 1} of {questions.length}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: S.muted }}>
                  {traineeName}
                </span>
              </div>
              <div style={{ padding: "1.75rem 1.5rem" }}>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", color: S.chrome, lineHeight: 1.7, marginBottom: "1.5rem", fontWeight: 500 }}>
                  {questions[currentQ].question}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", marginBottom: "1.25rem" }}>
                  {questions[currentQ].options.map((opt, idx) => {
                    let borderColor = S.border;
                    let bgColor = "transparent";
                    let textColor = S.muted;
                    if (selected === idx && !confirmed) { borderColor = S.blue; bgColor = "oklch(0.62 0.2 240 / 0.1)"; textColor = S.chrome; }
                    if (confirmed) {
                      if (idx === questions[currentQ].correct) { borderColor = S.success; bgColor = "oklch(0.65 0.18 155 / 0.1)"; textColor = S.success; }
                      else if (idx === selected && selected !== questions[currentQ].correct) { borderColor = S.danger; bgColor = "oklch(0.65 0.2 25 / 0.1)"; textColor = S.danger; }
                    }
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelect(idx)}
                        style={{ textAlign: "left", padding: "0.875rem 1rem", background: bgColor, border: `1px solid ${borderColor}`, borderRadius: "0.375rem", color: textColor, fontFamily: "var(--font-sans)", fontSize: "0.875rem", lineHeight: 1.5, cursor: confirmed ? "default" : "pointer", transition: "all 0.15s", display: "flex", alignItems: "center", gap: "0.75rem" }}
                      >
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: borderColor, background: `${borderColor}20`, border: `1px solid ${borderColor}40`, borderRadius: "0.2rem", padding: "0.1rem 0.4rem", flexShrink: 0 }}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {confirmed && (
                  <div className={answers[currentQ] === questions[currentQ].correct ? "callout-success" : "callout-danger"} style={{ marginBottom: "1.25rem" }}>
                    <div className="flex items-center gap-2 mb-1">
                      {answers[currentQ] === questions[currentQ].correct
                        ? <CheckCircle2 size={15} style={{ color: S.success }} />
                        : <XCircle size={15} style={{ color: S.danger }} />}
                      <span style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 600, color: answers[currentQ] === questions[currentQ].correct ? S.success : S.danger, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        {answers[currentQ] === questions[currentQ].correct ? "Correct" : "Incorrect"}
                      </span>
                    </div>
                    <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.825rem", color: S.muted, lineHeight: 1.6 }}>
                      {questions[currentQ].explanation}
                    </p>
                  </div>
                )}

                {!confirmed ? (
                  <button onClick={handleConfirm} disabled={selected === null} style={{ width: "100%", fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: selected !== null ? S.blue : S.mutedDim, color: "oklch(0.98 0 0)", border: "none", borderRadius: "0.375rem", padding: "0.75rem", cursor: selected !== null ? "pointer" : "not-allowed", transition: "all 0.15s" }}>
                    Confirm Answer
                  </button>
                ) : (
                  <button onClick={handleNext} style={{ width: "100%", fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: S.blue, color: "oklch(0.98 0 0)", border: "none", borderRadius: "0.375rem", padding: "0.75rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", transition: "all 0.15s" }}>
                    {currentQ < questions.length - 1 ? <><span>Next Question</span><ChevronRight size={14} /></> : <span>See Results</span>}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Result */}
          {quizState === "result" && (
            <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: "0.5rem", overflow: "hidden" }}>
              <div style={{ background: `${resultColor}18`, borderBottom: `1px solid ${resultColor}40`, padding: "2rem", textAlign: "center" }}>
                <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: `${resultColor}20`, border: `2px solid ${resultColor}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
                  {resultLevel === "pass" ? <CheckCircle2 size={28} style={{ color: resultColor }} /> : <XCircle size={28} style={{ color: resultColor }} />}
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: resultColor, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
                  MODULE {moduleNumber} QUIZ RESULT
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "3rem", fontWeight: 700, color: resultColor, letterSpacing: "0.05em", lineHeight: 1 }}>
                  {percent}%
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 600, color: resultColor, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: "0.25rem" }}>
                  {resultLabel}
                </div>
              </div>

              <div style={{ padding: "1.5rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem", marginBottom: "1.5rem" }}>
                  {[
                    { label: "Trainee", value: traineeName },
                    { label: "Score", value: `${score}/${questions.length}` },
                    { label: "Date", value: dateCompleted },
                  ].map(item => (
                    <div key={item.label} style={{ background: "oklch(0.14 0.02 260)", border: `1px solid ${S.border}`, borderRadius: "0.375rem", padding: "0.75rem", textAlign: "center" }}>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: S.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>{item.label}</div>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 600, color: S.chrome, textTransform: "uppercase" }}>{item.value}</div>
                    </div>
                  ))}
                </div>

                {/* Question breakdown */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 600, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.75rem" }}>Question Breakdown</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {questions.map((q, i) => {
                      const correct = answers[i] === q.correct;
                      return (
                        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", padding: "0.75rem", background: correct ? "oklch(0.65 0.18 155 / 0.06)" : "oklch(0.65 0.2 25 / 0.06)", border: `1px solid ${correct ? "oklch(0.65 0.18 155 / 0.2)" : "oklch(0.65 0.2 25 / 0.2)"}`, borderRadius: "0.375rem" }}>
                          {correct ? <CheckCircle2 size={14} style={{ color: S.success, flexShrink: 0, marginTop: "2px" }} /> : <XCircle size={14} style={{ color: S.danger, flexShrink: 0, marginTop: "2px" }} />}
                          <div>
                            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: S.chrome, marginBottom: "0.2rem" }}>{q.question}</p>
                            {!correct && <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", color: S.muted }}>Correct: {q.options[q.correct]}</p>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action buttons */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                  <a
                    href={`mailto:${SUPERVISOR_EMAIL}?subject=${encodeURIComponent(`Quiz Results — Module ${moduleNumber}: ${moduleTitle} — ${traineeName} — ${percent}% ${resultLabel}`)}&body=${buildEmailBody()}`}
                    style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: S.blue, color: "oklch(0.98 0 0)", borderRadius: "0.375rem", padding: "0.75rem", textDecoration: "none", transition: "all 0.15s" }}
                  >
                    <Mail size={14} /> Email Results to Supervisor
                  </a>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.625rem" }}>
                    <button onClick={handleRestart} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: "transparent", color: S.muted, border: `1px solid ${S.border}`, borderRadius: "0.375rem", padding: "0.625rem", cursor: "pointer" }}>
                      <RotateCcw size={12} /> Retake
                    </button>
                    <Link href={`/module/${moduleId}`}>
                      <button style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: "transparent", color: S.muted, border: `1px solid ${S.border}`, borderRadius: "0.375rem", padding: "0.625rem", cursor: "pointer" }}>
                        <BookOpen size={12} /> Back to Module
                      </button>
                    </Link>
                  </div>
                  <Link href="/">
                    <button style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: "transparent", color: S.mutedDim, border: `1px solid ${S.borderSubtle}`, borderRadius: "0.375rem", padding: "0.5rem", cursor: "pointer" }}>
                      Module Library
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer style={{ background: "oklch(0.10 0.02 260)", borderTop: `1px solid ${S.borderSubtle}`, padding: "1.25rem 0", marginTop: "2rem" }}>
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2">
          <img src={ALPHA_LOGO} alt="The Alpha Standard" className="h-7 w-auto object-contain opacity-60" style={{ borderRadius: "3px" }} />
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "oklch(0.40 0.01 260)", letterSpacing: "0.03em" }}>{COPYRIGHT}</p>
        </div>
      </footer>
    </div>
  );
}
