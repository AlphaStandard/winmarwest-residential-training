/*
  Design: The Alpha Standard — Module 3 Fire-Rated Assemblies Digital Quiz
  10 questions, instant feedback, result card with email submit to kylejacques@winmar.ca
*/
import { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, Home, CheckCircle2, XCircle, RotateCcw, Printer, Trophy, AlertTriangle, BookOpen, Mail } from "lucide-react";

const WINMAR_LOGO = "https://storage.googleapis.com/manus-webdev-static-assets/insulation-training/WinmarLogo_1__1748e7e9.jpg";
const SUPERVISOR_EMAIL = "kylejacques@winmar.ca";

type QuizState = "intro" | "name" | "quiz" | "result";

const questions = [
  {
    question: "You are restoring a wall between a garage and the living space. What type and thickness of drywall is required by the National Building Code?",
    options: [
      "1/2 inch standard drywall — it is the most common type",
      "5/8 inch Type X (fire-rated) drywall on all walls and ceilings separating the garage from the house",
      "3/8 inch moisture-resistant drywall",
      "Any thickness is acceptable as long as it is taped and mudded",
    ],
    correct: 1,
    explanation: "The NBC requires 5/8 inch Type X drywall on all surfaces separating a garage from living space. This is a life-safety requirement and will fail inspection if not followed.",
  },
  {
    question: "When installing double-layer drywall for a 1-hour fire rating, how should the second layer be oriented relative to the first?",
    options: [
      "The same direction as the first layer, with seams lined up for a tight fit",
      "Perpendicular to the first layer, with seams staggered so they do not align",
      "At a 45-degree angle to the first layer",
      "Direction does not matter as long as all screws reach the studs",
    ],
    correct: 1,
    explanation: "The second layer must run perpendicular to the first, with seams staggered. Aligned seams create a continuous gap through both layers — a direct path for fire. Staggered seams and perpendicular orientation are what give the assembly its fire rating.",
  },
  {
    question: "What must you apply to the seams of the FIRST layer of drywall in a double-layer fire-rated assembly before hanging the second layer?",
    options: [
      "Nothing — leave the seams open so the layers can breathe",
      "Standard all-purpose joint compound, taped and finished",
      "Setting-type joint compound or firestop caulk to seal the seam gap",
      "Construction adhesive to bond the two layers together",
    ],
    correct: 2,
    explanation: "The first layer seams are sealed with setting-type compound or firestop caulk — NOT taped and finished. This seals the air gap at the seam and improves the fire rating. The first layer is never taped and mudded like a finished wall.",
  },
  {
    question: "What makes fire caulk (intumescent sealant) different from regular caulk?",
    options: [
      "It is a different colour so inspectors can identify it",
      "It expands and hardens when exposed to heat, sealing the opening and blocking fire and smoke",
      "It is waterproof, which regular caulk is not",
      "It dries faster than regular caulk",
    ],
    correct: 1,
    explanation: "Fire caulk contains intumescent material that expands up to 8 times its original size when exposed to heat. This expansion seals the opening and blocks fire and smoke. Regular caulk burns away, making the opening larger.",
  },
  {
    question: "You need to seal a large opening around a bundle of wires passing through a fire-rated wall. What is the correct product to use?",
    options: [
      "Standard Great Stuff expanding foam — it fills any gap",
      "Regular silicone caulk applied generously",
      "ULC-listed fire foam (fireblock foam) — a firestop-rated expanding foam product",
      "Drywall mud packed tightly around the wires",
    ],
    correct: 2,
    explanation: "Large openings around wire bundles require ULC-listed fire foam. Standard expanding foam is NOT fire-rated and will burn away in a fire. Only products with a ULC firestop listing are acceptable in fire-rated assemblies.",
  },
  {
    question: "A plastic ABS drain pipe passes through a fire-rated wall. What firestop product is specifically required for this type of penetration?",
    options: [
      "Fire caulk applied around the pipe is sufficient",
      "No firestop is needed — the pipe is already sealed by the drywall",
      "A fire collar (intumescent pipe collar) installed on both sides of the wall",
      "Fire foam packed around the pipe on one side",
    ],
    correct: 2,
    explanation: "Plastic pipe requires a fire collar on both sides of the wall. Plastic pipe melts in a fire, leaving a large hole. The fire collar expands inward when heated, crushing the pipe shut and sealing the opening before fire can pass through.",
  },
  {
    question: "You find a duct passing through a fire-rated wall with no fire damper installed. What do you do?",
    options: [
      "Seal around the duct with fire caulk and continue the job",
      "Stop work, notify your supervisor, document with photos, and do not close up the wall until a qualified HVAC contractor installs the damper",
      "Install a fire collar around the duct — it serves the same purpose",
      "Fill the gap around the duct with fire foam and proceed",
    ],
    correct: 1,
    explanation: "A missing fire damper is a serious life-safety deficiency. Stop work and notify your supervisor. Only a qualified HVAC contractor can install a fire damper. Never close up a wall with a missing damper.",
  },
  {
    question: "What screw length is needed for the second layer of a double-layer assembly using two sheets of 5/8 inch drywall?",
    options: [
      "Standard 1-5/8 inch drywall screw — same as a single layer",
      "At least 2 inches — the screw must pass through both layers and penetrate the stud by at least 3/4 inch",
      "Any length is fine as long as the screw head is flush",
      "3 inch screws are always required for double-layer work",
    ],
    correct: 1,
    explanation: "Two layers of 5/8 inch drywall = 1.25 inches total. Add 3/4 inch minimum stud penetration = minimum 2 inch screw. Using the wrong screw length is a very common failure point in double-layer work.",
  },
  {
    question: "Where must fire caulk be applied on a fire-rated wall, beyond just pipe and wire penetrations?",
    options: [
      "Only at penetrations — the rest of the wall does not need sealing",
      "At the top plate gap (where the drywall meets the ceiling) and the bottom gap (where the drywall meets the floor)",
      "Only on the garage side of a garage wall, not the living space side",
      "Fire caulk is only needed if the inspector requests it",
    ],
    correct: 1,
    explanation: "The top and bottom plate gaps are often overlooked but are direct paths for fire and smoke to travel between floors or units. These gaps must be sealed with fire caulk on every fire-rated wall.",
  },
  {
    question: "You are about to apply a product to seal around a pipe in a fire-rated wall. The can says 'Expanding Foam Sealant' but does NOT say 'Fireblock' or 'Firestop'. What do you do?",
    options: [
      "Use it — all expanding foam provides some fire resistance",
      "Use it only if the gap is small",
      "Do not use it. Only ULC-listed firestop products are acceptable. Find the correct fire foam or fire caulk before proceeding",
      "Apply two coats to compensate for the lack of fire rating",
    ],
    correct: 2,
    explanation: "Standard expanding foam is NOT fire-rated. It will burn away in a fire, making the opening larger. Always check the label for a ULC firestop listing. If the product does not say 'Fireblock' or 'Firestop', do not use it in a fire-rated assembly.",
  },
];

export default function FireRatedQuizPage() {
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

  const handleSelectAnswer = (idx: number) => { if (!confirmed) setSelectedAnswer(idx); };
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
  const handleRestart = () => {
    setCurrentQ(0);
    setSelectedAnswer(null);
    setConfirmed(false);
    setAnswers(Array(questions.length).fill(null));
    setQuizState("name");
  };

  const buildEmailBody = () => {
    const resultLabel = resultLevel === "pass" ? "PASS" : resultLevel === "review" ? "REVIEW REQUIRED" : "FAIL";
    const wrongOnes = questions
      .map((q, i) => answers[i] !== q.correct ? `Q${i + 1}: ${q.question} — Answered: ${answers[i] !== null ? q.options[answers[i]!] : "No answer"} — Correct: ${q.options[q.correct]}` : null)
      .filter(Boolean)
      .join("\n");
    return encodeURIComponent(
      `WINMAR Staff Training — Module 3: Fire-Rated Assemblies\n` +
      `Trainee: ${traineeName}\nDate: ${dateCompleted}\nScore: ${score}/10 (${percent}%)\nResult: ${resultLabel}\n\n` +
      (wrongOnes ? `Questions Missed:\n${wrongOnes}` : "All questions answered correctly.")
    );
  };

  const q = questions[currentQ];
  const isCorrect = confirmed && selectedAnswer === q.correct;

  return (
    <div className="min-h-screen bg-[oklch(0.12_0.02_260)]">
      <header className="border-b border-[oklch(0.25_0.03_260)] bg-[oklch(0.16_0.02_260)]/80  sticky top-0 z-50 no-print">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link href="/"><button className="flex items-center gap-2 text-[oklch(0.55_0.01_260)] hover:text-[oklch(0.85_0.005_260)] transition-colors"><Home className="w-4 h-4" /><span className="text-sm hidden sm:inline">Home</span></button></Link>
            <span className="text-border">|</span>
            <img src={WINMAR_LOGO} alt="WINMAR" className="h-8 w-auto object-contain" />
            <span className="text-sm font-semibold text-[oklch(0.85_0.005_260)] hidden sm:inline">Module 3 — Fire-Rated Assemblies Quiz</span>
          </div>
          <Link href="/test/3"><button className="inline-flex items-center gap-1.5 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-[oklch(0.16_0.02_260)] transition-colors"><Printer className="w-3 h-3" />Printable Test</button></Link>
        </div>
      </header>

      <div className="container py-10 max-w-2xl mx-auto">

        {quizState === "intro" && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-red-100 text-[oklch(0.55_0.2_25)] flex items-center justify-center mx-auto mb-6"><Trophy className="w-8 h-8" /></div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.55_0.2_25)] mb-2">Module 3 — Knowledge Test</p>
            <h1 className="text-3xl font-bold text-[oklch(0.85_0.005_260)] mb-3" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Fire-Rated Assemblies Quiz</h1>
            <p className="text-[oklch(0.55_0.01_260)] mb-8 max-w-md mx-auto leading-relaxed">This quiz has <strong>10 questions</strong> on fire-rated assemblies. Read each question carefully. Pass mark is <strong>8 out of 10</strong>. Your result can be emailed directly to your supervisor.</p>
            <div className="grid grid-cols-3 gap-4 mb-8 text-center">
              <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-xl p-4"><p className="text-2xl font-bold text-[oklch(0.55_0.2_25)]">10</p><p className="text-xs text-[oklch(0.55_0.01_260)] mt-1">Questions</p></div>
              <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-xl p-4"><p className="text-2xl font-bold text-[oklch(0.55_0.2_25)]">8/10</p><p className="text-xs text-[oklch(0.55_0.01_260)] mt-1">Pass Mark</p></div>
              <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-xl p-4"><p className="text-2xl font-bold text-[oklch(0.55_0.2_25)]">~5 min</p><p className="text-xs text-[oklch(0.55_0.01_260)] mt-1">Est. Time</p></div>
            </div>
            <button onClick={() => setQuizState("name")} className="inline-flex items-center gap-2 bg-red-700 text-[oklch(0.98_0_0)] font-semibold px-8 py-3 rounded-xl hover:bg-red-800 transition-colors">Begin Quiz<ChevronRight className="w-4 h-4" /></button>
          </div>
        )}

        {quizState === "name" && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-red-100 text-[oklch(0.55_0.2_25)] flex items-center justify-center mx-auto mb-6"><BookOpen className="w-8 h-8" /></div>
            <h2 className="text-2xl font-bold text-[oklch(0.85_0.005_260)] mb-2" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Enter Your Name</h2>
            <p className="text-[oklch(0.55_0.01_260)] mb-8">Your name will appear on your result card and in the email to your supervisor.</p>
            <div className="max-w-sm mx-auto mb-6">
              <input type="text" value={traineeName} onChange={(e) => setTraineeName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && traineeName.trim()) setQuizState("quiz"); }} placeholder="Your full name" className="w-full border-2 border-[oklch(0.25_0.03_260)] rounded-xl px-4 py-3 text-[oklch(0.85_0.005_260)] bg-[oklch(0.16_0.02_260)] text-center text-lg focus:outline-none focus:border-red-600 transition-colors" autoFocus />
            </div>
            <button onClick={() => { if (traineeName.trim()) setQuizState("quiz"); }} disabled={!traineeName.trim()} className="inline-flex items-center gap-2 bg-red-700 text-[oklch(0.98_0_0)] font-semibold px-8 py-3 rounded-xl hover:bg-red-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">Start Quiz<ChevronRight className="w-4 h-4" /></button>
          </div>
        )}

        {quizState === "quiz" && (
          <div>
            <div className="mb-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-[oklch(0.55_0.01_260)] font-medium">Question {currentQ + 1} of {questions.length}</span>
                <span className="text-[oklch(0.55_0.01_260)]">{Math.round((currentQ / questions.length) * 100)}% complete</span>
              </div>
              <div className="h-2 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-red-700 rounded-full transition-all duration-500" style={{ width: `${(currentQ / questions.length) * 100}%` }} />
              </div>
            </div>

            <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-2xl overflow-hidden mb-4">
              <div className="bg-red-700 px-6 py-4">
                <p className="text-red-200 text-xs font-semibold uppercase tracking-widest mb-1">Question {currentQ + 1}</p>
                <p className="text-[oklch(0.98_0_0)] font-semibold text-lg leading-snug" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>{q.question}</p>
              </div>
              <div className="p-4 space-y-3">
                {q.options.map((opt, i) => {
                  let style = "border-[oklch(0.25_0.03_260)] bg-[oklch(0.12_0.02_260)] hover:border-red-400/40 hover:bg-[oklch(0.65_0.2_25/0.08)]/30 cursor-pointer";
                  if (confirmed) {
                    if (i === q.correct) style = "border-green-400 bg-[oklch(0.65_0.18_155/0.08)] cursor-default";
                    else if (i === selectedAnswer && i !== q.correct) style = "border-red-400 bg-[oklch(0.65_0.2_25/0.08)] cursor-default";
                    else style = "border-[oklch(0.25_0.03_260)] bg-[oklch(0.12_0.02_260)] opacity-50 cursor-default";
                  } else if (selectedAnswer === i) {
                    style = "border-red-600 bg-[oklch(0.65_0.2_25/0.08)] cursor-pointer";
                  }
                  return (
                    <button key={i} onClick={() => handleSelectAnswer(i)} className={`w-full flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all ${style}`}>
                      <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 transition-colors ${confirmed && i === q.correct ? "border-green-500 bg-[oklch(0.65_0.18_155/0.08)]0 text-[oklch(0.98_0_0)]" : confirmed && i === selectedAnswer && i !== q.correct ? "border-red-500 bg-[oklch(0.65_0.2_25/0.08)]0 text-[oklch(0.98_0_0)]" : selectedAnswer === i && !confirmed ? "border-red-600 bg-red-600 text-[oklch(0.98_0_0)]" : "border-[oklch(0.25_0.03_260)] text-[oklch(0.55_0.01_260)]"}`}>
                        {confirmed && i === q.correct ? <CheckCircle2 className="w-4 h-4" /> : confirmed && i === selectedAnswer && i !== q.correct ? <XCircle className="w-4 h-4" /> : String.fromCharCode(65 + i)}
                      </span>
                      <span className={`text-sm leading-relaxed ${confirmed && i === q.correct ? "text-green-800 font-semibold" : confirmed && i === selectedAnswer && i !== q.correct ? "text-red-800" : "text-[oklch(0.85_0.005_260)]"}`}>{opt}</span>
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
              <span className="text-xs text-[oklch(0.55_0.01_260)]">{!confirmed && selectedAnswer === null && "Select an answer above"}{!confirmed && selectedAnswer !== null && "Ready to confirm?"}</span>
              <div className="flex gap-3">
                {!confirmed && <button onClick={handleConfirm} disabled={selectedAnswer === null} className="inline-flex items-center gap-2 bg-red-700 text-[oklch(0.98_0_0)] font-semibold px-6 py-2.5 rounded-xl hover:bg-red-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">Confirm Answer</button>}
                {confirmed && <button onClick={handleNext} className="inline-flex items-center gap-2 bg-red-700 text-[oklch(0.98_0_0)] font-semibold px-6 py-2.5 rounded-xl hover:bg-red-800 transition-colors">{currentQ < questions.length - 1 ? "Next Question" : "See My Results"}<ChevronRight className="w-4 h-4" /></button>}
              </div>
            </div>
          </div>
        )}

        {quizState === "result" && (
          <div>
            <div className="bg-[oklch(0.10_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-2xl overflow-hidden shadow-sm mb-6">
              <div className={`p-6 text-[oklch(0.98_0_0)] ${resultLevel === "pass" ? "bg-green-700" : resultLevel === "review" ? "bg-amber-600" : "bg-red-700"}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">WINMAR® Staff Training — Module 3</p>
                    <h2 className="text-2xl font-bold" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>{resultLevel === "pass" ? "Congratulations — You Passed!" : resultLevel === "review" ? "Review Required" : "Please Retake the Module"}</h2>
                  </div>
                  <div className="text-right"><p className="text-4xl font-bold">{score}/10</p><p className="text-sm opacity-80">{percent}%</p></div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-[oklch(0.25_0.03_260)] text-sm">
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Trainee</p><p className="font-semibold text-[oklch(0.85_0.005_260)]">{traineeName}</p></div>
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Date Completed</p><p className="font-semibold text-[oklch(0.85_0.005_260)]">{dateCompleted}</p></div>
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Module</p><p className="font-semibold text-[oklch(0.85_0.005_260)]">Module 3 — Fire-Rated Assemblies</p></div>
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-[oklch(0.55_0.01_260)] mb-1">Result</p><span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${resultLevel === "pass" ? "bg-green-100 text-green-800" : resultLevel === "review" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>{resultLevel === "pass" ? "PASS" : resultLevel === "review" ? "REVIEW REQUIRED" : "FAIL"}</span></div>
                </div>

                <h3 className="font-semibold text-[oklch(0.85_0.005_260)] mb-3" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Question Review</h3>
                <div className="space-y-3 mb-6">
                  {questions.map((q, i) => {
                    const userAnswer = answers[i];
                    const correct = userAnswer === q.correct;
                    return (
                      <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border ${correct ? "bg-[oklch(0.65_0.18_155/0.08)] border-[oklch(0.65_0.18_155/0.3)]" : "bg-[oklch(0.65_0.2_25/0.08)] border-[oklch(0.65_0.2_25/0.3)]"}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${correct ? "bg-[oklch(0.65_0.18_155/0.08)]0" : "bg-[oklch(0.65_0.2_25/0.08)]0"}`}>{correct ? <CheckCircle2 className="w-4 h-4 text-[oklch(0.98_0_0)]" /> : <XCircle className="w-4 h-4 text-[oklch(0.98_0_0)]" />}</div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-semibold ${correct ? "text-green-800" : "text-red-800"}`}>Q{i + 1}: {q.question.length > 70 ? q.question.slice(0, 70) + "…" : q.question}</p>
                          {!correct && <p className="text-xs text-red-600 mt-0.5">Your answer: <span className="line-through">{userAnswer !== null ? q.options[userAnswer] : "No answer"}</span> → Correct: <strong>{q.options[q.correct]}</strong></p>}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className={`rounded-xl p-4 border mb-4 ${resultLevel === "pass" ? "bg-[oklch(0.65_0.18_155/0.08)] border-[oklch(0.65_0.18_155/0.3)]" : resultLevel === "review" ? "bg-[oklch(0.75_0.18_75/0.08)] border-[oklch(0.75_0.18_75/0.3)]" : "bg-[oklch(0.65_0.2_25/0.08)] border-[oklch(0.65_0.2_25/0.3)]"}`}>
                  <div className="flex items-start gap-3">
                    {resultLevel === "pass" ? <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" /> : <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />}
                    <div>
                      <p className={`font-semibold mb-1 ${resultLevel === "pass" ? "text-green-800" : resultLevel === "review" ? "text-amber-800" : "text-red-800"}`}>{resultLevel === "pass" ? "Next Step: Email your result to your supervisor." : "Next Step: Re-read the sections you missed, then retake the quiz."}</p>
                      <p className={`text-sm ${resultLevel === "pass" ? "text-[oklch(0.55_0.18_155)]" : resultLevel === "review" ? "text-[oklch(0.60_0.18_75)]" : "text-[oklch(0.55_0.2_25)]"}`}>{resultLevel === "pass" ? "You have demonstrated a solid understanding of fire-rated assemblies. Use the button below to send your result directly to your supervisor." : "Review the questions you got wrong before trying again. Your supervisor can be notified using the email button below."}</p>
                    </div>
                  </div>
                </div>

                {/* Email submit button */}
                <a
                  href={`mailto:${SUPERVISOR_EMAIL}?subject=${encodeURIComponent(`Training Result — Module 3 Fire-Rated Assemblies — ${traineeName}`)}&body=${buildEmailBody()}`}
                  className="w-full flex items-center justify-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.98_0_0)] font-semibold px-6 py-3 rounded-xl hover:bg-[oklch(0.50_0.2_240)] transition-colors mb-2"
                >
                  <Mail className="w-4 h-4" />
                  Email Result to Supervisor
                </a>
                <p className="text-xs text-[oklch(0.55_0.01_260)] text-center mb-4">Opens your email app with your result pre-filled and addressed to {SUPERVISOR_EMAIL}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 no-print">
              <button onClick={() => window.print()} className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-xl hover:bg-[oklch(0.16_0.02_260)] transition-colors"><Printer className="w-4 h-4" /> Print Result</button>
              <button onClick={handleRestart} className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-xl hover:bg-[oklch(0.16_0.02_260)] transition-colors"><RotateCcw className="w-4 h-4" /> Retake Quiz</button>
              <Link href="/module/3"><button className="inline-flex items-center gap-2 border border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)] font-medium px-5 py-2.5 rounded-xl hover:bg-[oklch(0.16_0.02_260)] transition-colors"><BookOpen className="w-4 h-4" /> Back to Module</button></Link>
              <Link href="/"><button className="inline-flex items-center gap-2 bg-red-700 text-[oklch(0.98_0_0)] font-semibold px-5 py-2.5 rounded-xl hover:bg-red-800 transition-colors"><Home className="w-4 h-4" /> Home</button></Link>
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
