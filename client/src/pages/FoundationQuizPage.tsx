/*
  Design: Prairie Workbook — Module 01 Digital Quiz
  WINMAR® Residential Reconstruction Training — Foundation Knowledge
*/
import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle, AlertTriangle, RotateCcw, Printer, BookOpen, Home, Mail } from "lucide-react";

const WINMAR_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663422870127/JWKw6jodTCiNcGmKpK25yj/winmar-logo_5cb1e720.jpg";
const SUPERVISOR_EMAIL = "kylejacques@winmar.ca";

const questions = [
  {
    question: "In Manitoba, Saskatchewan, and Alberta, how deep must a foundation extend below the frost line?",
    options: ["1 to 2 feet (0.3 to 0.6 m)", "2 to 3 feet (0.6 to 0.9 m)", "4 to 6 feet (1.2 to 1.8 m)", "8 to 10 feet (2.4 to 3 m)"],
    correct: 2,
    explanation: "The NBC requires foundations to extend below the frost line, which in MB, SK, and AB is typically 4 to 6 feet depending on location.",
  },
  {
    question: "You see horizontal cracks in a concrete block foundation wall. What does this mean?",
    options: ["Normal settling — no action needed", "The wall is being pushed inward by soil pressure and may need structural repair", "The foundation is too dry and needs water", "The cracks are from temperature changes only"],
    correct: 1,
    explanation: "Horizontal cracks are serious. They indicate the wall is being pushed inward by lateral soil pressure. This is a structural concern requiring professional assessment.",
  },
  {
    question: "What is 'weeping tile' and what does it do?",
    options: ["A decorative tile used on basement floors", "A perforated pipe at the base of the foundation that drains water away", "A type of waterproofing membrane applied to walls", "A moisture sensor installed in the sump pit"],
    correct: 1,
    explanation: "Weeping tile is a perforated pipe (usually 4 inches) buried in gravel at the base of the foundation. It collects groundwater and drains it away from the house.",
  },
  {
    question: "What is the minimum slope the ground must have away from a foundation according to the NBC?",
    options: ["1 inch per foot for 3 feet", "2 inches per foot for 6 feet", "3 inches per foot for 4 feet", "No slope is required if there is a sump pump"],
    correct: 1,
    explanation: "The NBC requires the ground to slope away from the foundation at least 2 inches per foot for the first 6 feet to direct surface water away.",
  },
  {
    question: "A homeowner has a basement window well that keeps filling with water and leaking inside. What is most likely the cause?",
    options: ["The window is too large", "There is no gravel at the bottom of the well for drainage", "The well is made of the wrong material", "The window needs to be replaced"],
    correct: 1,
    explanation: "Window wells must have at least 6 inches of clear gravel at the bottom to allow drainage. Without it, water pools and leaks through the window frame or foundation.",
  },
  {
    question: "Where should a sump pump discharge pipe release water?",
    options: ["Back into the weeping tile system", "Directly into the sump pit", "At least 6 feet away from the foundation", "Into the nearest floor drain"],
    correct: 2,
    explanation: "Sump pump discharge must be directed at least 6 feet away from the foundation. Discharging near the foundation or back into the weeping tile defeats the purpose.",
  },
  {
    question: "What is 'hydrostatic pressure' in the context of foundations?",
    options: ["The weight of the house pushing down on the foundation", "Water in the soil building up and pushing against the outside of the foundation wall", "The pressure from a sump pump forcing water out", "Air pressure trapped inside a hollow block wall"],
    correct: 1,
    explanation: "Hydrostatic pressure is water in the surrounding soil building up and pushing against the foundation wall. It is one of the two main ways water enters a basement.",
  },
  {
    question: "Which type of foundation is most common in Canadian homes built after 2000?",
    options: ["Stone and rubble", "Concrete block (CMU)", "Preserved wood foundation (PWF)", "Insulated Concrete Form (ICF)"],
    correct: 3,
    explanation: "ICF (Insulated Concrete Form) became very common in newer Canadian construction. It uses foam forms filled with concrete, creating a strong and well-insulated foundation.",
  },
  {
    question: "White chalky stains on a basement wall are called efflorescence. What do they indicate?",
    options: ["The concrete is curing normally", "Water has been moving through the wall, leaving mineral deposits behind", "The paint is too old and needs repainting", "The wall was cleaned with bleach"],
    correct: 1,
    explanation: "Efflorescence is a white chalky deposit left behind when water moves through concrete and evaporates. It is a clear sign of water infiltration through the wall.",
  },
  {
    question: "A sump pump fails during a spring melt event. What is the most important reason to have a backup system?",
    options: ["The primary pump makes too much noise", "Power outages often occur during the same storms that cause flooding", "Backup systems are required by the NBC in all provinces", "The backup pump is quieter than the primary"],
    correct: 1,
    explanation: "Power outages frequently occur during heavy rain and storm events — the exact times when the sump pump is needed most. A battery backup or water-powered backup keeps the system running when power fails.",
  },
];

type QuizState = "name" | "question" | "result";

export default function FoundationQuizPage() {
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
  const handleConfirm = () => { if (selected === null) return; const next = [...answers]; next[currentQ] = selected; setAnswers(next); setConfirmed(true); };
  const handleNext = () => { setSelected(null); setConfirmed(false); if (currentQ < questions.length - 1) { setCurrentQ(q => q + 1); } else { setQuizState("result"); } };
  const handleRestart = () => { setQuizState("name"); setTraineeName(""); setCurrentQ(0); setAnswers(Array(questions.length).fill(null)); setSelected(null); setConfirmed(false); };

  const buildEmailBody = () => {
    const lines = [
      `WINMAR® Residential Reconstruction Training`,
      `Module 01 — Foundation Knowledge`,
      ``,
      `Trainee: ${traineeName}`,
      `Date: ${dateCompleted}`,
      `Score: ${score}/${questions.length} (${percent}%)`,
      `Result: ${resultLevel.toUpperCase()}`,
      ``,
      `Question Review:`,
      ...questions.map((q, i) => `Q${i + 1}: ${answers[i] === q.correct ? "CORRECT" : "WRONG"} — ${q.question}`),
    ];
    return encodeURIComponent(lines.join("\n"));
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-white sticky top-0 z-50">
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
          <span className="text-sm font-semibold text-foreground hidden sm:inline">Module 01 — Knowledge Quiz</span>
        </div>
      </header>

      <div className="container max-w-2xl py-10">
        {/* Name entry */}
        {quizState === "name" && (
          <div className="bg-card border border-border rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-stone-700" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">WINMAR® Residential Reconstruction Training</p>
            <h1 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Module 01 — Foundation Knowledge</h1>
            <p className="text-muted-foreground mb-6">10 questions · Pass mark: 80%</p>
            <div className="max-w-sm mx-auto mb-6">
              <label className="block text-sm font-semibold text-foreground mb-2 text-left">Your Full Name</label>
              <input
                type="text"
                value={traineeName}
                onChange={e => setTraineeName(e.target.value)}
                placeholder="Enter your name"
                className="w-full border border-border rounded-xl px-4 py-3 text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button
              onClick={() => traineeName.trim() && setQuizState("question")}
              disabled={!traineeName.trim()}
              className="inline-flex items-center gap-2 bg-stone-700 text-white font-semibold px-8 py-3 rounded-xl hover:bg-stone-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Start Quiz <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Question */}
        {quizState === "question" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Question {currentQ + 1} of {questions.length}</span>
              <span className="text-sm font-semibold text-foreground">{traineeName}</span>
            </div>
            <div className="h-2 bg-muted rounded-full mb-6 overflow-hidden">
              <div className="h-full bg-stone-700 rounded-full transition-all" style={{ width: `${((currentQ) / questions.length) * 100}%` }} />
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 mb-4">
              <p className="font-semibold text-foreground text-lg leading-relaxed" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                {questions[currentQ].question}
              </p>
            </div>
            <div className="space-y-3 mb-4">
              {questions[currentQ].options.map((opt, idx) => {
                let cls = "border border-border bg-card text-foreground hover:border-stone-400";
                if (confirmed) {
                  if (idx === questions[currentQ].correct) cls = "border-green-500 bg-green-50 text-green-800";
                  else if (idx === selected) cls = "border-red-400 bg-red-50 text-red-800";
                  else cls = "border-border bg-card text-muted-foreground opacity-60";
                } else if (idx === selected) cls = "border-stone-600 bg-stone-50 text-foreground";
                return (
                  <button key={idx} onClick={() => handleSelect(idx)} className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${cls}`}>
                    <span className="font-semibold mr-2">{String.fromCharCode(65 + idx)}.</span>{opt}
                  </button>
                );
              })}
            </div>
            {confirmed && (
              <div className={`rounded-xl p-4 border mb-4 ${answers[currentQ] === questions[currentQ].correct ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
                <div className="flex items-start gap-3">
                  {answers[currentQ] === questions[currentQ].correct
                    ? <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    : <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />}
                  <p className={`text-sm ${answers[currentQ] === questions[currentQ].correct ? "text-green-800" : "text-red-800"}`}>
                    {questions[currentQ].explanation}
                  </p>
                </div>
              </div>
            )}
            <div className="flex gap-3">
              {!confirmed && (
                <button onClick={handleConfirm} disabled={selected === null} className="inline-flex items-center gap-2 bg-stone-700 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-stone-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                  Submit Answer
                </button>
              )}
              {confirmed && (
                <button onClick={handleNext} className="inline-flex items-center gap-2 bg-stone-700 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-stone-800 transition-colors">
                  {currentQ < questions.length - 1 ? "Next Question" : "See My Results"}
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Result */}
        {quizState === "result" && (
          <div>
            <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm mb-6">
              <div className={`p-6 text-white ${resultLevel === "pass" ? "bg-green-700" : resultLevel === "review" ? "bg-amber-600" : "bg-red-700"}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">WINMAR® Residential Reconstruction Training — Module 01</p>
                    <h2 className="text-2xl font-bold" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                      {resultLevel === "pass" ? "Congratulations — You Passed!" : resultLevel === "review" ? "Review Required" : "Please Retake the Module"}
                    </h2>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold">{score}/10</p>
                    <p className="text-sm opacity-80">{percent}%</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-border text-sm">
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Trainee</p><p className="font-semibold">{traineeName}</p></div>
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Date</p><p className="font-semibold">{dateCompleted}</p></div>
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Module</p><p className="font-semibold">Module 01 — Foundation Knowledge</p></div>
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Result</p>
                    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${resultLevel === "pass" ? "bg-green-100 text-green-800" : resultLevel === "review" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>
                      {resultLevel === "pass" ? "PASS" : resultLevel === "review" ? "REVIEW REQUIRED" : "FAIL"}
                    </span>
                  </div>
                </div>
                <h3 className="font-semibold mb-3" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Question Review</h3>
                <div className="space-y-3 mb-6">
                  {questions.map((q, i) => {
                    const correct = answers[i] === q.correct;
                    return (
                      <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border ${correct ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${correct ? "bg-green-500" : "bg-red-500"}`}>
                          {correct ? <CheckCircle2 className="w-4 h-4 text-white" /> : <XCircle className="w-4 h-4 text-white" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-semibold ${correct ? "text-green-800" : "text-red-800"}`}>Q{i + 1}: {q.question.length > 70 ? q.question.slice(0, 70) + "…" : q.question}</p>
                          {!correct && <p className="text-xs text-red-600 mt-0.5">Your answer: <span className="line-through">{answers[i] !== null ? q.options[answers[i]!] : "No answer"}</span> → Correct: <strong>{q.options[q.correct]}</strong></p>}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className={`rounded-xl p-4 border mb-4 ${resultLevel === "pass" ? "bg-green-50 border-green-200" : resultLevel === "review" ? "bg-amber-50 border-amber-200" : "bg-red-50 border-red-200"}`}>
                  <div className="flex items-start gap-3">
                    {resultLevel === "pass" ? <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" /> : <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />}
                    <p className={`text-sm font-semibold ${resultLevel === "pass" ? "text-green-800" : resultLevel === "review" ? "text-amber-800" : "text-red-800"}`}>
                      {resultLevel === "pass" ? "Next Step: Email your result to your supervisor using the button below." : "Re-read the sections you missed, then retake the quiz."}
                    </p>
                  </div>
                </div>
                <a
                  href={`mailto:${SUPERVISOR_EMAIL}?subject=${encodeURIComponent(`Training Result — Module 01 Foundation Knowledge — ${traineeName}`)}&body=${buildEmailBody()}`}
                  className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-800 transition-colors mb-2"
                >
                  <Mail className="w-4 h-4" /> Email Result to Supervisor
                </a>
                <p className="text-xs text-muted-foreground text-center mb-4">Opens your email app pre-filled and addressed to {SUPERVISOR_EMAIL}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => window.print()} className="inline-flex items-center gap-2 border border-border text-foreground font-medium px-5 py-2.5 rounded-xl hover:bg-card transition-colors">
                <Printer className="w-4 h-4" /> Print Result
              </button>
              <button onClick={handleRestart} className="inline-flex items-center gap-2 border border-border text-foreground font-medium px-5 py-2.5 rounded-xl hover:bg-card transition-colors">
                <RotateCcw className="w-4 h-4" /> Retake Quiz
              </button>
              <Link href="/module/m01">
                <button className="inline-flex items-center gap-2 border border-border text-foreground font-medium px-5 py-2.5 rounded-xl hover:bg-card transition-colors">
                  <BookOpen className="w-4 h-4" /> Back to Module
                </button>
              </Link>
              <Link href="/">
                <button className="inline-flex items-center gap-2 bg-stone-700 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-stone-800 transition-colors">
                  <Home className="w-4 h-4" /> Home
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
