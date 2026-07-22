/*
  Design: The Alpha Standard — interactive quiz
  One question at a time, colour-coded feedback, animated progress bar,
  final score screen with PASS / REVIEW / FAIL result and printable summary
*/
import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, Home, CheckCircle2, XCircle, RotateCcw, Printer, Trophy, AlertTriangle, BookOpen, Mail } from "lucide-react";

const SUPERVISOR_EMAIL = "kylejacques@winmar.ca";

const WINMAR_LOGO = "https://storage.googleapis.com/manus-webdev-static-assets/insulation-training/WinmarLogo_1__1748e7e9.jpg";

type QuizState = "intro" | "name" | "quiz" | "result";

const questions = [
  {
    question: "What is the main purpose of a vapor barrier — the thick plastic sheet on the inside of the wall?",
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
    explanation: "RockWool Safe'n'Sound is designed specifically for sound dampening in interior walls. It is not designed to keep the cold out and should never be used in exterior walls.",
  },
  {
    question: "What happens if you take a thick batt of insulation and squish it hard to fit into a small wall cavity?",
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
    question: "When installing batt insulation around an electrical wire in the wall, what is the correct method?",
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

export default function QuizPage() {
  const [quizState, setQuizState] = useState<QuizState>("intro");
  const [traineeName, setTraineeName] = useState("");
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [dateCompleted] = useState(() => new Date().toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" }));

  const score = answers.filter((a, i) => a === questions[i].correct).length;
  const percent = Math.round((score / questions.length) * 100);
  const resultLevel = score >= 8 ? "pass" : score >= 6 ? "review" : "fail";

  const handleSelectAnswer = (idx: number) => {
    if (confirmed) return;
    setSelectedAnswer(idx);
  };

  const handleConfirm = () => {
    if (selectedAnswer === null) return;
    const newAnswers = [...answers];
    newAnswers[currentQ] = selectedAnswer;
    setAnswers(newAnswers);
    setConfirmed(true);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelectedAnswer(null);
      setConfirmed(false);
    } else {
      setQuizState("result");
    }
  };

  const buildEmailBody = () => {
    const resultLabel = resultLevel === "pass" ? "PASS" : resultLevel === "review" ? "REVIEW REQUIRED" : "FAIL";
    const wrongOnes = questions
      .map((q, i) => answers[i] !== q.correct ? `Q${i + 1}: ${q.question} — Answered: ${answers[i] !== null ? q.options[answers[i]!] : "No answer"} — Correct: ${q.options[q.correct]}` : null)
      .filter(Boolean)
      .join("\n");
    return encodeURIComponent(
      `WINMAR Staff Training — Module 1: Insulation Installation\n` +
      `Trainee: ${traineeName}\nDate: ${dateCompleted}\nScore: ${score}/10 (${percent}%)\nResult: ${resultLabel}\n\n` +
      (wrongOnes ? `Questions Missed:\n${wrongOnes}` : "All questions answered correctly.")
    );
  };

  const handleRestart = () => {
    setCurrentQ(0);
    setSelectedAnswer(null);
    setConfirmed(false);
    setAnswers(Array(questions.length).fill(null));
    setQuizState("name");
  };

  const q = questions[currentQ];
  const isCorrect = confirmed && selectedAnswer === q.correct;
  const isWrong = confirmed && selectedAnswer !== q.correct;

  return (
    <div className="min-h-screen bg-[oklch(0.12_0.02_260)]">
      {/* Header */}
      <header className="border-b border-[oklch(0.25_0.03_260)] bg-[oklch(0.16_0.02_260)]/80  sticky top-0 z-50 no-print">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link href="/">
              <button className="flex items-center gap-2 text-[oklch(0.55_0.01_260)] hover:text-[oklch(0.85_0.005_260)] transition-colors">
                <Home className="w-4 h-4" />
                <span className="text-sm hidden sm:inline">Home</span>
              </button>
            </Link>
            <span className="text-border">|</span>
            <img src={WINMAR_LOGO} alt="WINMAR" className="h-8 w-auto object-contain" />
            <span className="text-sm font-semibold text-[oklch(0.85_0.005_260)] hidden sm:inline">Module 1 — Digital Quiz</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[oklch(0.55_0.01_260)]">
            <Link href="/test">
              <button className="inline-flex items-center gap-1.5 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-[oklch(0.16_0.02_260)] transition-colors">
                <Printer className="w-3 h-3" />
                Printable Test
              </button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container py-10 max-w-2xl mx-auto">

        {/* ── INTRO SCREEN ── */}
        {quizState === "intro" && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-[oklch(0.62_0.2_240)]/10 text-[oklch(0.62_0.2_240)] flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-8 h-8" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.62_0.2_240)] mb-2">Module 1 — Knowledge Test</p>
            <h1 className="text-3xl font-bold text-[oklch(0.85_0.005_260)] mb-3" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
              Digital Quiz
            </h1>
            <p className="text-[oklch(0.55_0.01_260)] mb-8 max-w-md mx-auto leading-relaxed">
              This quiz has <strong>10 questions</strong>. Read each question carefully and pick the best answer. You will get instant feedback after each question. The pass mark is <strong>8 out of 10</strong>.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-8 text-center">
              <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-xl p-4">
                <p className="text-2xl font-bold text-[oklch(0.62_0.2_240)]">10</p>
                <p className="text-xs text-[oklch(0.55_0.01_260)] mt-1">Questions</p>
              </div>
              <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-xl p-4">
                <p className="text-2xl font-bold text-[oklch(0.62_0.2_240)]">8/10</p>
                <p className="text-xs text-[oklch(0.55_0.01_260)] mt-1">Pass Mark</p>
              </div>
              <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-xl p-4">
                <p className="text-2xl font-bold text-[oklch(0.62_0.2_240)]">~5 min</p>
                <p className="text-xs text-[oklch(0.55_0.01_260)] mt-1">Est. Time</p>
              </div>
            </div>
            <button
              onClick={() => setQuizState("name")}
              className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground font-semibold px-8 py-3 rounded-xl hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors"
            >
              Begin Quiz
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ── NAME SCREEN ── */}
        {quizState === "name" && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-[oklch(0.62_0.2_240)]/10 text-[oklch(0.62_0.2_240)] flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-[oklch(0.85_0.005_260)] mb-2" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
              Enter Your Name
            </h2>
            <p className="text-[oklch(0.55_0.01_260)] mb-8">Your name will appear on your result card.</p>
            <div className="max-w-sm mx-auto mb-6">
              <input
                type="text"
                value={traineeName}
                onChange={(e) => setTraineeName(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && traineeName.trim()) setQuizState("quiz"); }}
                placeholder="Your full name"
                className="w-full border-2 border-[oklch(0.25_0.03_260)] rounded-xl px-4 py-3 text-[oklch(0.85_0.005_260)] bg-[oklch(0.16_0.02_260)] text-center text-lg focus:outline-none focus:border-primary transition-colors"
                autoFocus
              />
            </div>
            <button
              onClick={() => { if (traineeName.trim()) setQuizState("quiz"); }}
              disabled={!traineeName.trim()}
              className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground font-semibold px-8 py-3 rounded-xl hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Start Quiz
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ── QUIZ SCREEN ── */}
        {quizState === "quiz" && (
          <div>
            {/* Progress */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-[oklch(0.55_0.01_260)] font-medium">Question {currentQ + 1} of {questions.length}</span>
                <span className="text-[oklch(0.55_0.01_260)]">{Math.round(((currentQ) / questions.length) * 100)}% complete</span>
              </div>
              <div className="h-2 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-[oklch(0.62_0.2_240)] rounded-full transition-all duration-500"
                  style={{ width: `${((currentQ) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question card */}
            <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-2xl overflow-hidden mb-4">
              <div className="bg-[oklch(0.62_0.2_240)] px-6 py-4">
                <p className="text-[oklch(0.62_0.2_240)]-foreground/70 text-xs font-semibold uppercase tracking-widest mb-1">Question {currentQ + 1}</p>
                <p className="text-[oklch(0.98_0_0)] font-semibold text-lg leading-snug" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  {q.question}
                </p>
              </div>

              <div className="p-4 space-y-3">
                {q.options.map((opt, i) => {
                  let style = "border-[oklch(0.25_0.03_260)] bg-[oklch(0.12_0.02_260)] hover:border-primary/40 hover:bg-[oklch(0.62_0.2_240)]/5 cursor-pointer";
                  if (confirmed) {
                    if (i === q.correct) style = "border-green-400 bg-[oklch(0.65_0.18_155/0.08)] cursor-default";
                    else if (i === selectedAnswer && i !== q.correct) style = "border-red-400 bg-[oklch(0.65_0.2_25/0.08)] cursor-default";
                    else style = "border-[oklch(0.25_0.03_260)] bg-[oklch(0.12_0.02_260)] opacity-50 cursor-default";
                  } else if (selectedAnswer === i) {
                    style = "border-primary bg-[oklch(0.62_0.2_240)]/10 cursor-pointer";
                  }

                  return (
                    <button
                      key={i}
                      onClick={() => handleSelectAnswer(i)}
                      className={`w-full flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all ${style}`}
                    >
                      <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 transition-colors ${
                        confirmed && i === q.correct ? "border-green-500 bg-[oklch(0.65_0.18_155/0.08)]0 text-[oklch(0.98_0_0)]" :
                        confirmed && i === selectedAnswer && i !== q.correct ? "border-red-500 bg-[oklch(0.65_0.2_25/0.08)]0 text-[oklch(0.98_0_0)]" :
                        selectedAnswer === i && !confirmed ? "border-primary bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground" :
                        "border-[oklch(0.25_0.03_260)] text-[oklch(0.55_0.01_260)]"
                      }`}>
                        {confirmed && i === q.correct ? <CheckCircle2 className="w-4 h-4" /> :
                         confirmed && i === selectedAnswer && i !== q.correct ? <XCircle className="w-4 h-4" /> :
                         String.fromCharCode(65 + i)}
                      </span>
                      <span className={`text-sm leading-relaxed ${
                        confirmed && i === q.correct ? "text-green-800 font-semibold" :
                        confirmed && i === selectedAnswer && i !== q.correct ? "text-red-800" :
                        "text-[oklch(0.85_0.005_260)]"
                      }`}>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feedback box */}
            {confirmed && (
              <div className={`rounded-xl p-4 mb-4 border ${isCorrect ? "bg-[oklch(0.65_0.18_155/0.08)] border-[oklch(0.65_0.18_155/0.3)]" : "bg-[oklch(0.65_0.2_25/0.08)] border-[oklch(0.65_0.2_25/0.3)]"}`}>
                <div className="flex items-start gap-3">
                  {isCorrect
                    ? <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    : <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  }
                  <div>
                    <p className={`font-semibold mb-1 ${isCorrect ? "text-green-800" : "text-red-800"}`}>
                      {isCorrect ? "Correct!" : "Not quite."}
                    </p>
                    <p className={`text-sm leading-relaxed ${isCorrect ? "text-[oklch(0.55_0.18_155)]" : "text-[oklch(0.55_0.2_25)]"}`}>
                      {q.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-between items-center">
              <span className="text-xs text-[oklch(0.55_0.01_260)]">
                {!confirmed && selectedAnswer === null && "Select an answer above"}
                {!confirmed && selectedAnswer !== null && "Ready to confirm?"}
              </span>
              <div className="flex gap-3">
                {!confirmed && (
                  <button
                    onClick={handleConfirm}
                    disabled={selectedAnswer === null}
                    className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground font-semibold px-6 py-2.5 rounded-xl hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Confirm Answer
                  </button>
                )}
                {confirmed && (
                  <button
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground font-semibold px-6 py-2.5 rounded-xl hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors"
                  >
                    {currentQ < questions.length - 1 ? "Next Question" : "See My Results"}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── RESULT SCREEN ── */}
        {quizState === "result" && (
          <div>
            {/* Result card - printable */}
            <div className="bg-[oklch(0.10_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-2xl overflow-hidden shadow-sm mb-6">
              {/* Result header */}
              <div className={`p-6 text-[oklch(0.98_0_0)] ${
                resultLevel === "pass" ? "bg-green-700" :
                resultLevel === "review" ? "bg-amber-600" :
                "bg-red-700"
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">WINMAR® Staff Training — Module 1</p>
                    <h2 className="text-2xl font-bold" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                      {resultLevel === "pass" ? "🎉 Congratulations — You Passed!" :
                       resultLevel === "review" ? "⚠ Review Required" :
                       "✗ Please Retake the Module"}
                    </h2>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-bold">{score}/10</p>
                    <p className="text-sm opacity-80">{percent}%</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {/* Trainee info */}
                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-[oklch(0.25_0.03_260)] text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Trainee</p>
                    <p className="font-semibold text-[oklch(0.85_0.005_260)]">{traineeName}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Date Completed</p>
                    <p className="font-semibold text-[oklch(0.85_0.005_260)]">{dateCompleted}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Module</p>
                    <p className="font-semibold text-[oklch(0.85_0.005_260)]">Module 1 — Insulation Installation</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Result</p>
                    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                      resultLevel === "pass" ? "bg-green-100 text-green-800" :
                      resultLevel === "review" ? "bg-amber-100 text-amber-800" :
                      "bg-red-100 text-red-800"
                    }`}>
                      {resultLevel === "pass" ? "✓ PASS" : resultLevel === "review" ? "⚠ REVIEW REQUIRED" : "✗ FAIL"}
                    </span>
                  </div>
                </div>

                {/* Score breakdown */}
                <h3 className="font-semibold text-[oklch(0.85_0.005_260)] mb-3" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Question Review</h3>
                <div className="space-y-3 mb-6">
                  {questions.map((q, i) => {
                    const userAnswer = answers[i];
                    const correct = userAnswer === q.correct;
                    return (
                      <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border ${correct ? "bg-[oklch(0.65_0.18_155/0.08)] border-[oklch(0.65_0.18_155/0.3)]" : "bg-[oklch(0.65_0.2_25/0.08)] border-[oklch(0.65_0.2_25/0.3)]"}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${correct ? "bg-[oklch(0.65_0.18_155/0.08)]0" : "bg-[oklch(0.65_0.2_25/0.08)]0"}`}>
                          {correct
                            ? <CheckCircle2 className="w-4 h-4 text-[oklch(0.98_0_0)]" />
                            : <XCircle className="w-4 h-4 text-[oklch(0.98_0_0)]" />
                          }
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-semibold ${correct ? "text-green-800" : "text-red-800"}`}>
                            Q{i + 1}: {q.question.length > 70 ? q.question.slice(0, 70) + "…" : q.question}
                          </p>
                          {!correct && (
                            <p className="text-xs text-red-600 mt-0.5">
                              Your answer: <span className="line-through">{userAnswer !== null ? q.options[userAnswer] : "No answer"}</span>
                              {" "}→ Correct: <strong>{q.options[q.correct]}</strong>
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Email submit button */}
                <a
                  href={`mailto:${SUPERVISOR_EMAIL}?subject=${encodeURIComponent(`Training Result — Module 1 Insulation — ${traineeName}`)}&body=${buildEmailBody()}`}
                  className="w-full flex items-center justify-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-6 py-3 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors mb-4"
                >
                  <Mail className="w-4 h-4" />
                  Email Result to Supervisor
                </a>
                <p className="text-xs text-[oklch(0.55_0.01_260)] text-center mb-4">Opens your email app with your result pre-filled and addressed to {SUPERVISOR_EMAIL}</p>

                {/* Next steps */}
                <div className={`rounded-xl p-4 border ${
                  resultLevel === "pass" ? "bg-[oklch(0.65_0.18_155/0.08)] border-[oklch(0.65_0.18_155/0.3)]" :
                  resultLevel === "review" ? "bg-[oklch(0.75_0.18_75/0.08)] border-[oklch(0.75_0.18_75/0.3)]" :
                  "bg-[oklch(0.65_0.2_25/0.08)] border-[oklch(0.65_0.2_25/0.3)]"
                }`}>
                  <div className="flex items-start gap-3">
                    {resultLevel === "pass"
                      ? <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                      : <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    }
                    <div>
                      <p className={`font-semibold mb-1 ${
                        resultLevel === "pass" ? "text-green-800" :
                        resultLevel === "review" ? "text-amber-800" :
                        "text-red-800"
                      }`}>
                        {resultLevel === "pass" ? "Next Step: Email your result to your supervisor using the button above." :
                         resultLevel === "review" ? "Next Step: Re-read the sections you missed, then retake the quiz." :
                         "Next Step: Review the full module with your supervisor before retaking."}
                      </p>
                      <p className={`text-sm ${
                        resultLevel === "pass" ? "text-[oklch(0.55_0.18_155)]" :
                        resultLevel === "review" ? "text-[oklch(0.60_0.18_75)]" :
                        "text-[oklch(0.55_0.2_25)]"
                      }`}>
                        {resultLevel === "pass"
                          ? "You have demonstrated a solid understanding of insulation installation. You are cleared for supervised field work on this task."
                          : "Take a screenshot of this page or print it and bring it to your supervisor. Review the questions you got wrong in the training module before trying again."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 no-print">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-xl hover:bg-[oklch(0.16_0.02_260)] transition-colors"
              >
                <Printer className="w-4 h-4" />
                Print Result
              </button>
              <button
                onClick={handleRestart}
                className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-xl hover:bg-[oklch(0.16_0.02_260)] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Quiz
              </button>
              <Link href="/module/1">
                <button className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-xl hover:bg-[oklch(0.16_0.02_260)] transition-colors">
                  <BookOpen className="w-4 h-4" />
                  Back to Module
                </button>
              </Link>
              <Link href="/">
                <button className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground font-semibold px-5 py-2.5 rounded-xl hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors">
                  <Home className="w-4 h-4" />
                  Home
                </button>
              </Link>
            </div>
          </div>
        )}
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
