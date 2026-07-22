/*
  Design: The Alpha Standard — Module 2 Drywall Digital Quiz
  10 questions, one at a time, colour-coded feedback, result card with print option
*/
import { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, Home, CheckCircle2, XCircle, RotateCcw, Printer, Trophy, AlertTriangle, BookOpen, Mail } from "lucide-react";

const SUPERVISOR_EMAIL = "kylejacques@winmar.ca";

const WINMAR_LOGO = "https://storage.googleapis.com/manus-webdev-static-assets/insulation-training/WinmarLogo_1__1748e7e9.jpg";

type QuizState = "intro" | "name" | "quiz" | "result";

const questions = [
  {
    question: "You are hanging drywall on a wall. You reach an inside corner and notice the second wall has no stud right at the corner edge. What do you do?",
    options: [
      "Hang the sheet anyway — the mud will hold it in place",
      "Add a backer stud to the corner before hanging so the sheet edge has something to fasten to",
      "Use extra screws along the edge and hope for the best",
      "Skip that sheet and move to the next wall",
    ],
    correct: 1,
    explanation: "This is called a blind corner. Every sheet edge must land on solid framing. Without a backer stud, the corner will flex, crack, and fail. Always add blocking before hanging.",
  },
  {
    question: "What thickness of drywall is required by the National Building Code on walls and ceilings that separate a garage from the living space?",
    options: [
      "1/4 inch — the thinnest available",
      "3/8 inch — standard for curved walls",
      "1/2 inch — standard residential",
      "5/8 inch Type X — fire-rated",
    ],
    correct: 3,
    explanation: "The NBC requires 5/8 inch Type X (fire-rated) drywall on all surfaces separating a garage from living space. Using standard 1/2 inch here is a code violation and will fail inspection.",
  },
  {
    question: "When hanging drywall on a ceiling, which direction should the long edge of the sheet run?",
    options: [
      "Parallel to the joists — the same direction as the framing",
      "Perpendicular to the joists — across the framing",
      "It does not matter — either direction is fine",
      "Diagonal — at a 45-degree angle",
    ],
    correct: 1,
    explanation: "Sheets always run perpendicular (across) the framing. This makes the assembly stronger because each sheet spans multiple framing members, and it reduces the number of seams.",
  },
  {
    question: "You drive a screw into a wall sheet and notice the screw head has punched through the paper face of the drywall. What is the correct fix?",
    options: [
      "Fill the hole with mud — it will be fine",
      "Drive a new screw 2 inches away, then recess the bad screw slightly and fill both dimples with mud",
      "Pull the screw out and try again in the same hole",
      "Leave it — screws always look like that",
    ],
    correct: 1,
    explanation: "A screw that tears the paper has lost most of its holding power and will eventually pop. Drive a new screw nearby for holding power, recess the bad one, and fill both with mud.",
  },
  {
    question: "You are hanging drywall on a ceiling alone. What is the safest and most efficient tool to use?",
    options: [
      "A ladder and a helper",
      "Stack sheets on the floor and screw from below",
      "A drywall lift (panel lift) to hold the sheet against the joists while you fasten",
      "Nail the sheet up quickly with a hammer",
    ],
    correct: 2,
    explanation: "A drywall lift holds the sheet firmly against the ceiling joists, freeing both your hands to drive screws. It is the standard tool for ceiling work and prevents injury from holding heavy sheets overhead.",
  },
  {
    question: "What does it mean to 'stagger the seams' when hanging drywall?",
    options: [
      "Cut sheets at random lengths to use up offcuts",
      "Offset the seams of adjacent rows by at least 4 feet so no two seams line up vertically",
      "Leave a gap between sheets so they can expand",
      "Alternate between 1/2 inch and 5/8 inch sheets",
    ],
    correct: 1,
    explanation: "Staggering seams means the vertical joints of one row do not line up with the joints of the row above or below. This creates a much stronger wall and prevents cracks from running straight up the wall.",
  },
  {
    question: "You are using a Rotozip to cut out an electrical box after hanging the sheet. What is the correct technique?",
    options: [
      "Mark the box location on the sheet before hanging, then cut from the front",
      "Plunge the bit near the centre of where the box is, find the box edge, then follow the outside edge of the box all the way around",
      "Cut a large square hole and patch the extra space with mud",
      "Remove the sheet, cut the hole on the floor, then rehang",
    ],
    correct: 1,
    explanation: "The Rotozip technique is to plunge near the box centre, find the box edge, then ride the bit along the outside of the box all the way around. The box itself acts as the guide for the cut.",
  },
  {
    question: "The framing on one wall has several bowed studs that stick out unevenly. You need the finished wall to be flat AND quieter than normal. What is the best solution?",
    options: [
      "Hang the drywall directly and use extra mud to fill the low spots",
      "Install resilient channel (RC-1) across the studs — it creates a flat surface and isolates the drywall from the framing to reduce sound",
      "Use 1/4 inch drywall because it is more flexible",
      "Hang the drywall and sand the high spots after",
    ],
    correct: 1,
    explanation: "Resilient channel solves two problems at once: it creates a flat plane for the drywall even when studs are uneven, and it decouples the drywall from the framing to reduce sound transmission.",
  },
  {
    question: "You hang a sheet on the wall and notice the bottom edge is sitting right on the floor. What is wrong with this?",
    options: [
      "Nothing — the sheet should touch the floor for support",
      "The sheet will wick moisture from the floor and rot from the bottom up — it must be held half an inch off the floor",
      "It looks bad but will not cause any real problems",
      "Only a problem on concrete floors, not wood subfloors",
    ],
    correct: 1,
    explanation: "Drywall must always be held off the floor by at least half an inch. Drywall that touches the floor will absorb moisture, swell, and deteriorate. Use drywall lifters (plastic wedges) to hold the sheet up while fastening.",
  },
  {
    question: "When should you replace a damaged or badly cut sheet of drywall rather than trying to fix it with mud?",
    options: [
      "Only if the damage is larger than a dinner plate",
      "Almost always — replacing a sheet is faster and cheaper than patching a bad one, and the result will always be better",
      "Never — mud can fix anything if you apply enough coats",
      "Only if the inspector is coming the next day",
    ],
    correct: 1,
    explanation: "The golden rule of drywall hanging: replace the sheet. Mud is for finishing seams and dimples — not for fixing structural problems, large holes, or badly cut sheets. A replaced sheet takes minutes; a badly patched sheet takes hours and still looks wrong.",
  },
];

export default function DrywallQuizPage() {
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
      `WINMAR Staff Training — Module 2: Drywall Installation (Hang Only)\n` +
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
            <span className="text-sm font-semibold text-[oklch(0.85_0.005_260)] hidden sm:inline">Module 2 — Drywall Digital Quiz</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[oklch(0.55_0.01_260)]">
            <Link href="/test/2">
              <button className="inline-flex items-center gap-1.5 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-[oklch(0.16_0.02_260)] transition-colors">
                <Printer className="w-3 h-3" />
                Printable Test
              </button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container py-10 max-w-2xl mx-auto">

        {/* INTRO */}
        {quizState === "intro" && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-[oklch(0.62_0.2_240)] flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-8 h-8" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.62_0.2_240)] mb-2">Module 2 — Knowledge Test</p>
            <h1 className="text-3xl font-bold text-[oklch(0.85_0.005_260)] mb-3" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
              Drywall Installation Quiz
            </h1>
            <p className="text-[oklch(0.55_0.01_260)] mb-8 max-w-md mx-auto leading-relaxed">
              This quiz has <strong>10 questions</strong> on drywall hanging. Read each question carefully and pick the best answer. You will get instant feedback after each one. Pass mark is <strong>8 out of 10</strong>.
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
              className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-8 py-3 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors"
            >
              Begin Quiz
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* NAME */}
        {quizState === "name" && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-[oklch(0.62_0.2_240)] flex items-center justify-center mx-auto mb-6">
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
                className="w-full border-2 border-[oklch(0.25_0.03_260)] rounded-xl px-4 py-3 text-[oklch(0.85_0.005_260)] bg-[oklch(0.16_0.02_260)] text-center text-lg focus:outline-none focus:border-blue-600 transition-colors"
                autoFocus
              />
            </div>
            <button
              onClick={() => { if (traineeName.trim()) setQuizState("quiz"); }}
              disabled={!traineeName.trim()}
              className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-8 py-3 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Start Quiz
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* QUIZ */}
        {quizState === "quiz" && (
          <div>
            <div className="mb-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-[oklch(0.55_0.01_260)] font-medium">Question {currentQ + 1} of {questions.length}</span>
                <span className="text-[oklch(0.55_0.01_260)]">{Math.round((currentQ / questions.length) * 100)}% complete</span>
              </div>
              <div className="h-2 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-[oklch(0.62_0.2_240)] rounded-full transition-all duration-500" style={{ width: `${(currentQ / questions.length) * 100}%` }} />
              </div>
            </div>

            <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-2xl overflow-hidden mb-4">
              <div className="bg-[oklch(0.62_0.2_240)] px-6 py-4">
                <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest mb-1">Question {currentQ + 1}</p>
                <p className="text-[oklch(0.98_0_0)] font-semibold text-lg leading-snug" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
                  {q.question}
                </p>
              </div>
              <div className="p-4 space-y-3">
                {q.options.map((opt, i) => {
                  let style = "border-[oklch(0.25_0.03_260)] bg-[oklch(0.12_0.02_260)] hover:border-blue-400/40 hover:bg-[oklch(0.62_0.2_240/0.08)]/30 cursor-pointer";
                  if (confirmed) {
                    if (i === q.correct) style = "border-green-400 bg-[oklch(0.65_0.18_155/0.08)] cursor-default";
                    else if (i === selectedAnswer && i !== q.correct) style = "border-red-400 bg-[oklch(0.65_0.2_25/0.08)] cursor-default";
                    else style = "border-[oklch(0.25_0.03_260)] bg-[oklch(0.12_0.02_260)] opacity-50 cursor-default";
                  } else if (selectedAnswer === i) {
                    style = "border-blue-600 bg-[oklch(0.62_0.2_240/0.08)] cursor-pointer";
                  }
                  return (
                    <button key={i} onClick={() => handleSelectAnswer(i)} className={`w-full flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all ${style}`}>
                      <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 transition-colors ${
                        confirmed && i === q.correct ? "border-green-500 bg-[oklch(0.65_0.18_155/0.08)]0 text-[oklch(0.98_0_0)]" :
                        confirmed && i === selectedAnswer && i !== q.correct ? "border-red-500 bg-[oklch(0.65_0.2_25/0.08)]0 text-[oklch(0.98_0_0)]" :
                        selectedAnswer === i && !confirmed ? "border-blue-600 bg-[oklch(0.55_0.2_240)] text-[oklch(0.98_0_0)]" :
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

            {confirmed && (
              <div className={`rounded-xl p-4 mb-4 border ${isCorrect ? "bg-[oklch(0.65_0.18_155/0.08)] border-[oklch(0.65_0.18_155/0.3)]" : "bg-[oklch(0.65_0.2_25/0.08)] border-[oklch(0.65_0.2_25/0.3)]"}`}>
                <div className="flex items-start gap-3">
                  {isCorrect ? <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />}
                  <div>
                    <p className={`font-semibold mb-1 ${isCorrect ? "text-green-800" : "text-red-800"}`}>{isCorrect ? "Correct!" : "Not quite."}</p>
                    <p className={`text-sm leading-relaxed ${isCorrect ? "text-[oklch(0.55_0.18_155)]" : "text-[oklch(0.55_0.2_25)]"}`}>{q.explanation}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center">
              <span className="text-xs text-[oklch(0.55_0.01_260)]">
                {!confirmed && selectedAnswer === null && "Select an answer above"}
                {!confirmed && selectedAnswer !== null && "Ready to confirm?"}
              </span>
              <div className="flex gap-3">
                {!confirmed && (
                  <button onClick={handleConfirm} disabled={selectedAnswer === null} className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-6 py-2.5 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                    Confirm Answer
                  </button>
                )}
                {confirmed && (
                  <button onClick={handleNext} className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-6 py-2.5 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors">
                    {currentQ < questions.length - 1 ? "Next Question" : "See My Results"}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* RESULT */}
        {quizState === "result" && (
          <div>
            <div className="bg-[oklch(0.10_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-2xl overflow-hidden shadow-sm mb-6">
              <div className={`p-6 text-[oklch(0.98_0_0)] ${resultLevel === "pass" ? "bg-green-700" : resultLevel === "review" ? "bg-amber-600" : "bg-red-700"}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">WINMAR® Staff Training — Module 2</p>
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
                    <p className="font-semibold text-[oklch(0.85_0.005_260)]">Module 2 — Drywall Installation (Hang Only)</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Result</p>
                    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${resultLevel === "pass" ? "bg-green-100 text-green-800" : resultLevel === "review" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>
                      {resultLevel === "pass" ? "PASS" : resultLevel === "review" ? "REVIEW REQUIRED" : "FAIL"}
                    </span>
                  </div>
                </div>

                <h3 className="font-semibold text-[oklch(0.85_0.005_260)] mb-3" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Question Review</h3>
                <div className="space-y-3 mb-6">
                  {questions.map((q, i) => {
                    const userAnswer = answers[i];
                    const correct = userAnswer === q.correct;
                    return (
                      <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border ${correct ? "bg-[oklch(0.65_0.18_155/0.08)] border-[oklch(0.65_0.18_155/0.3)]" : "bg-[oklch(0.65_0.2_25/0.08)] border-[oklch(0.65_0.2_25/0.3)]"}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${correct ? "bg-[oklch(0.65_0.18_155/0.08)]0" : "bg-[oklch(0.65_0.2_25/0.08)]0"}`}>
                          {correct ? <CheckCircle2 className="w-4 h-4 text-[oklch(0.98_0_0)]" /> : <XCircle className="w-4 h-4 text-[oklch(0.98_0_0)]" />}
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

                <div className={`rounded-xl p-4 border ${resultLevel === "pass" ? "bg-[oklch(0.65_0.18_155/0.08)] border-[oklch(0.65_0.18_155/0.3)]" : resultLevel === "review" ? "bg-[oklch(0.75_0.18_75/0.08)] border-[oklch(0.75_0.18_75/0.3)]" : "bg-[oklch(0.65_0.2_25/0.08)] border-[oklch(0.65_0.2_25/0.3)]"}`}>
                  <div className="flex items-start gap-3">
                    {resultLevel === "pass" ? <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" /> : <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />}
                    <div>
                      <p className={`font-semibold mb-1 ${resultLevel === "pass" ? "text-green-800" : resultLevel === "review" ? "text-amber-800" : "text-red-800"}`}>
                        {resultLevel === "pass" ? "Next Step: Email your result to your supervisor using the button below." : "Next Step: Re-read the sections you missed, then retake the quiz."}
                      </p>
                      <p className={`text-sm ${resultLevel === "pass" ? "text-[oklch(0.55_0.18_155)]" : resultLevel === "review" ? "text-[oklch(0.60_0.18_75)]" : "text-[oklch(0.55_0.2_25)]"}`}>
                        {resultLevel === "pass"
                          ? "You have demonstrated a solid understanding of drywall hanging. You are cleared for supervised field work on this task."
                          : "Take a screenshot or print this page and bring it to your supervisor. Review the questions you got wrong before trying again."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email submit button */}
                <a
                  href={`mailto:${SUPERVISOR_EMAIL}?subject=${encodeURIComponent(`Training Result — Module 2 Drywall — ${traineeName}`)}&body=${buildEmailBody()}`}
                  className="w-full flex items-center justify-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-6 py-3 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors mt-4 mb-2"
                >
                  <Mail className="w-4 h-4" />
                  Email Result to Supervisor
                </a>
                <p className="text-xs text-[oklch(0.55_0.01_260)] text-center mb-2">Opens your email app with your result pre-filled and addressed to {SUPERVISOR_EMAIL}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 no-print">
              <button onClick={() => window.print()} className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-xl hover:bg-[oklch(0.16_0.02_260)] transition-colors">
                <Printer className="w-4 h-4" /> Print Result
              </button>
              <button onClick={handleRestart} className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-xl hover:bg-[oklch(0.16_0.02_260)] transition-colors">
                <RotateCcw className="w-4 h-4" /> Retake Quiz
              </button>
              <Link href="/module/2">
                <button className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-xl hover:bg-[oklch(0.16_0.02_260)] transition-colors">
                  <BookOpen className="w-4 h-4" /> Back to Module
                </button>
              </Link>
              <Link href="/">
                <button className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-5 py-2.5 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors">
                  <Home className="w-4 h-4" /> Home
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
