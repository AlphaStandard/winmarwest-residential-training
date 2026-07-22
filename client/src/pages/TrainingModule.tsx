/* 
  Design: The Alpha Standard — section-by-section workbook layout
  Left-border green accent on section cards, large muted section numbers, warm card backgrounds
  Videos embedded in full-width cards, warning callouts for failure points
*/
import { useState, useRef } from "react";
import { Link } from "wouter";
import { ChevronRight, ChevronDown, ChevronUp, Home, ClipboardList, MapPin, AlertTriangle, PlayCircle, CheckCircle2 } from "lucide-react";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663422870127/JWKw6jodTCiNcGmKpK25yj/hero-insulation-Nb3UpvXZMrGnLSxyDrwndK.webp";
const WINMAR_LOGO = "https://storage.googleapis.com/manus-webdev-static-assets/insulation-training/WinmarLogo_1__1748e7e9.jpg";
const ATTIC_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663422870127/JWKw6jodTCiNcGmKpK25yj/attic-insulation-dJJmPWfgowKeNaiNc9mGRG.webp";
const TYPES_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663422870127/JWKw6jodTCiNcGmKpK25yj/insulation-types-nBaPbpgB5qZ47KewgNSBcZ.webp";
const PPE_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663422870127/JWKw6jodTCiNcGmKpK25yj/ppe-safety-Fys4ESQcadNywrhRDnkkrq.webp";

export default function TrainingModule() {
  const [completedSections, setCompletedSections] = useState<Set<number>>(new Set());
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const markComplete = (idx: number) => {
    setCompletedSections(prev => new Set(Array.from(prev).concat(idx)));
  };

  const scrollToSection = (idx: number) => {
    sectionRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const progress = Math.round((completedSections.size / 7) * 100);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "oklch(0.12 0.02 260)" }}>
      {/* Header */}
      <header className="border-b border-[oklch(0.25_0.03_260)] bg-[oklch(0.16_0.02_260)]/80  sticky top-0 z-50">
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
            <span className="text-sm font-semibold text-[oklch(0.85_0.005_260)] hidden sm:inline">Module 1 — Insulation Installation</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[oklch(0.55_0.01_260)]">
              <MapPin className="w-3 h-3" />
              <span>MB · SK · AB</span>
            </div>
            <Link href="/quiz">
              <button className="inline-flex items-center gap-1.5 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors">
                <ClipboardList className="w-3 h-3" />
                Take Quiz
              </button>
            </Link>
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-border">
          <div
            className="h-full bg-[oklch(0.62_0.2_240)] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <div className="container py-8 max-w-4xl mx-auto">
        {/* Module intro */}
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.62_0.2_240)] mb-2">Module 01</p>
          <h1 className="text-4xl font-bold text-[oklch(0.85_0.005_260)] mb-3" style={{ fontFamily: "var(--font-display)" }}>
            Insulation Installation
          </h1>
          <p className="text-lg text-[oklch(0.55_0.01_260)] mb-4">Wall Cavities &amp; Attic Spaces</p>
          <p className="text-[oklch(0.85_0.005_260)] leading-relaxed max-w-2xl">
            Welcome to your first training module. Work through each section in order. When you finish a section, click the "Mark as Read" button to track your progress. Watch all the videos — they show you exactly how the job is done.
          </p>

          {/* Progress summary */}
          <div className="mt-6 flex items-center gap-4 p-4 bg-[oklch(0.16_0.02_260)] rounded-lg border border-[oklch(0.25_0.03_260)]">
            <div className="text-3xl font-bold text-[oklch(0.62_0.2_240)]">{completedSections.size}<span className="text-lg text-[oklch(0.55_0.01_260)]">/7</span></div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[oklch(0.85_0.005_260)]">Sections Completed</p>
              <div className="mt-1 h-2 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-[oklch(0.62_0.2_240)] rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>
            {completedSections.size === 7 && (
              <Link href="/test">
                <button className="inline-flex items-center gap-1.5 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors">
                  Take Test <ChevronRight className="w-4 h-4" />
                </button>
              </Link>
            )}
          </div>
        </div>

        {/* Quick nav */}
        <div className="mb-10 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {sectionTitles.map((t, i) => (
            <button
              key={i}
              onClick={() => scrollToSection(i)}
              className={`text-left p-2.5 rounded-lg border text-xs transition-colors ${
                completedSections.has(i)
                  ? "border-primary/40 bg-[oklch(0.62_0.2_240)]/5 text-[oklch(0.62_0.2_240)]"
                  : "border-[oklch(0.25_0.03_260)] bg-[oklch(0.16_0.02_260)] text-[oklch(0.55_0.01_260)] hover:border-primary/30 hover:text-[oklch(0.85_0.005_260)]"
              }`}
            >
              <span className="font-mono font-bold text-[oklch(0.62_0.2_240)]/40 mr-1">0{i + 1}</span>
              {t}
              {completedSections.has(i) && <CheckCircle2 className="w-3 h-3 inline ml-1 text-[oklch(0.62_0.2_240)]" />}
            </button>
          ))}
        </div>

        {/* Sections */}
        <div className="space-y-10">

          {/* Section 1 */}
          <SectionCard
            ref={(el) => { sectionRefs.current[0] = el; }}
            num="01"
            title="What Is Insulation and Why Does It Matter?"
            completed={completedSections.has(0)}
            onComplete={() => markComplete(0)}
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-[oklch(0.85_0.005_260)] leading-relaxed mb-4">
                  Think of insulation like a thick winter coat for a house. In the winter, it keeps the warm air inside. In the summer, it keeps the hot air outside.
                </p>
                <p className="text-[oklch(0.85_0.005_260)] leading-relaxed mb-4">
                  Without good insulation, a house will be cold, drafty, and expensive to heat. In Manitoba, Saskatchewan, and Alberta, the winters are very cold — sometimes reaching -40°C. This makes insulation one of the most important parts of any building or restoration project.
                </p>
                <p className="text-[oklch(0.85_0.005_260)] leading-relaxed">
                  If insulation is missing or installed wrong, it can cause big problems. Cold spots on walls can lead to water drops forming on the inside. This water can grow mold and rot the wood frame of the house. Your job is to make sure the "winter coat" fits perfectly — with no gaps or thin spots.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden border border-[oklch(0.25_0.03_260)]">
                <img src={HERO_IMAGE} alt="Worker installing insulation" className="w-full h-full object-cover" style={{ maxHeight: "260px" }} />
              </div>
            </div>
          </SectionCard>

          {/* Section 2 */}
          <SectionCard
            ref={(el) => { sectionRefs.current[1] = el; }}
            num="02"
            title="Types of Insulation Used in Restoration Work"
            completed={completedSections.has(1)}
            onComplete={() => markComplete(1)}
          >
            <p className="text-[oklch(0.85_0.005_260)] leading-relaxed mb-6">
              There are several types of insulation you will see on the job. Each type has a specific purpose and belongs in a certain place. Using the wrong type in the wrong place is one of the most common mistakes new workers make.
            </p>

            <div className="rounded-lg overflow-hidden border border-[oklch(0.25_0.03_260)] mb-6">
              <img src={TYPES_IMAGE} alt="Different types of insulation" className="w-full object-cover" style={{ maxHeight: "280px" }} />
            </div>

            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground">
                    <th className="text-left p-3 font-semibold rounded-tl-lg">Type</th>
                    <th className="text-left p-3 font-semibold">Common Name</th>
                    <th className="text-left p-3 font-semibold">Where We Use It</th>
                    <th className="text-left p-3 font-semibold rounded-tr-lg">R-Value Range</th>
                  </tr>
                </thead>
                <tbody>
                  {insulationTypes.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-[oklch(0.16_0.02_260)]" : "bg-[oklch(0.12_0.02_260)]"}>
                      <td className="p-3 font-semibold text-[oklch(0.85_0.005_260)]">{row.type}</td>
                      <td className="p-3 text-[oklch(0.55_0.01_260)]">{row.name}</td>
                      <td className="p-3 text-[oklch(0.85_0.005_260)]">{row.use}</td>
                      <td className="p-3 font-mono text-[oklch(0.62_0.2_240)] font-semibold">{row.rval}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-[oklch(0.75_0.18_75/0.08)] border border-[oklch(0.75_0.18_75/0.3)] rounded-lg p-4 mb-6">
              <p className="text-sm font-semibold text-[oklch(0.50_0.18_75)] mb-1">⚠ Important: Safe'n'Sound vs. Comfortbatt</p>
              <p className="text-sm text-[oklch(0.60_0.18_75)]">
                RockWool Safe'n'Sound is for <strong>interior walls only</strong> — between bedrooms, bathrooms, or floors. It blocks sound and slows fire. It is <strong>not</strong> designed to keep the cold out. Always use Comfortbatt or fiberglass batts for exterior walls.
              </p>
            </div>

            <div className="space-y-4">
              <VideoEmbed
                title="Fiberglass Batt Installation"
                subtitle="How to Install Fiberglass Insulation | This Old House"
                videoId="kJZsRM1nE78"
              />
              <VideoEmbed
                title="RockWool Comfortbatt — Exterior Walls"
                subtitle="How to Insulate Walls with Rockwool | Home Repair Tutor"
                videoId="wo-7q2J1mqo"
              />
              <VideoEmbed
                title="RockWool Safe'n'Sound — Interior Walls"
                subtitle="How to install partition wall insulation | ROCKWOOL"
                videoId="nefbJkd0y9k"
              />
            </div>
          </SectionCard>

          {/* Section 3 */}
          <SectionCard
            ref={(el) => { sectionRefs.current[2] = el; }}
            num="03"
            title="Understanding R-Values — The Code Requirement"
            completed={completedSections.has(2)}
            onComplete={() => markComplete(2)}
          >
            <p className="text-[oklch(0.85_0.005_260)] leading-relaxed mb-4">
              Every package of insulation has an "R-value" printed on it. The "R" stands for resistance to heat flow. Think of it like a blanket rating — a higher number means it is a thicker, warmer blanket.
            </p>
            <p className="text-[oklch(0.85_0.005_260)] leading-relaxed mb-6">
              An R-12 blanket is okay for a mild day, but an R-60 blanket is what you need for a freezing prairie blizzard. The National Building Code of Canada sets rules for how much insulation a house must have. In Manitoba, Saskatchewan, and Alberta, the rules are strict because it gets so cold.
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground">
                    <th className="text-left p-3 font-semibold rounded-tl-lg">Part of the House</th>
                    <th className="text-left p-3 font-semibold">Code Requirement</th>
                    <th className="text-left p-3 font-semibold rounded-tr-lg">What We Usually Install</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-[oklch(0.16_0.02_260)]">
                    <td className="p-3 font-semibold text-[oklch(0.85_0.005_260)]">Exterior Wall Cavity (2×6 stud)</td>
                    <td className="p-3 text-[oklch(0.55_0.01_260)]">R-17.5 effective</td>
                    <td className="p-3 font-mono text-[oklch(0.62_0.2_240)] font-semibold">R-20 batt</td>
                  </tr>
                  <tr className="bg-[oklch(0.12_0.02_260)]">
                    <td className="p-3 font-semibold text-[oklch(0.85_0.005_260)]">Exterior Wall Cavity (2×4 stud)</td>
                    <td className="p-3 text-[oklch(0.55_0.01_260)]">R-12 to R-14 effective</td>
                    <td className="p-3 font-mono text-[oklch(0.62_0.2_240)] font-semibold">R-12 or R-14 batt</td>
                  </tr>
                  <tr className="bg-[oklch(0.16_0.02_260)]">
                    <td className="p-3 font-semibold text-[oklch(0.85_0.005_260)]">Attic / Ceiling Below Attic</td>
                    <td className="p-3 text-[oklch(0.55_0.01_260)]">R-50 to R-60 effective</td>
                    <td className="p-3 font-mono text-[oklch(0.62_0.2_240)] font-semibold">R-50 to R-60 (blown-in or layered batts)</td>
                  </tr>
                  <tr className="bg-[oklch(0.12_0.02_260)]">
                    <td className="p-3 font-semibold text-[oklch(0.85_0.005_260)]">Floors Over Unheated Spaces</td>
                    <td className="p-3 text-[oklch(0.55_0.01_260)]">R-28.5 effective</td>
                    <td className="p-3 font-mono text-[oklch(0.62_0.2_240)] font-semibold">R-28 to R-31 batt</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-[oklch(0.16_0.02_260)] border border-[oklch(0.25_0.03_260)] rounded-lg p-4">
              <p className="text-sm text-[oklch(0.55_0.01_260)]">
                <strong className="text-[oklch(0.85_0.005_260)]">Note for workers:</strong> The code talks about "effective" R-values, which accounts for heat loss through the wood studs. For your job, just remember: <strong>R-20 in exterior walls</strong> and <strong>R-50 or higher in attics</strong>. Always check the package label to confirm the R-value before installing.
              </p>
            </div>
          </SectionCard>

          {/* Section 4 */}
          <SectionCard
            ref={(el) => { sectionRefs.current[3] = el; }}
            num="04"
            title="Tools and Safety — What You Need Before You Start"
            completed={completedSections.has(3)}
            onComplete={() => markComplete(3)}
          >
            <p className="text-[oklch(0.85_0.005_260)] leading-relaxed mb-6">
              Working with insulation can be messy and itchy. Fiberglass and mineral wool put tiny dust particles into the air. You must protect your skin, eyes, and lungs before you start any insulation work.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-semibold text-[oklch(0.85_0.005_260)] mb-3 text-lg" style={{ fontFamily: "var(--font-display)" }}>Your Safety Gear (PPE)</h3>
                <div className="space-y-2">
                  {ppeItems.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-[oklch(0.16_0.02_260)] rounded-lg border border-[oklch(0.25_0.03_260)]">
                      <div className="w-2 h-2 rounded-full bg-[oklch(0.62_0.2_240)] mt-2 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[oklch(0.85_0.005_260)]">{item.name}</p>
                        <p className="text-xs text-[oklch(0.55_0.01_260)]">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-[oklch(0.85_0.005_260)] mb-3 text-lg" style={{ fontFamily: "var(--font-display)" }}>Your Tool Kit</h3>
                <div className="space-y-2">
                  {toolItems.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-[oklch(0.16_0.02_260)] rounded-lg border border-[oklch(0.25_0.03_260)]">
                      <div className="w-2 h-2 rounded-full bg-[oklch(0.62_0.2_240)] mt-2 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[oklch(0.85_0.005_260)]">{item.name}</p>
                        <p className="text-xs text-[oklch(0.55_0.01_260)]">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden border border-[oklch(0.25_0.03_260)] mb-6">
              <img src={PPE_IMAGE} alt="PPE and tools for insulation work" className="w-full object-cover" style={{ maxHeight: "280px" }} />
            </div>

            <VideoEmbed
              title="Installing the Vapor Barrier"
              subtitle="How To Install Air/Vapor Barrier On Walls"
              videoId="OWQpsbILOPs"
            />
          </SectionCard>

          {/* Section 5 */}
          <SectionCard
            ref={(el) => { sectionRefs.current[4] = el; }}
            num="05"
            title="How to Install Batt Insulation in a Wall Cavity"
            completed={completedSections.has(4)}
            onComplete={() => markComplete(4)}
          >
            <p className="text-[oklch(0.85_0.005_260)] leading-relaxed mb-6">
              This is the most common job you will do. The goal is to fill the space between the wood studs completely — without squishing the insulation. Follow these steps in order every time.
            </p>

            <div className="space-y-4 mb-6">
              {wallSteps.map((step, i) => (
                <div key={i} className="flex gap-4 p-4 bg-[oklch(0.16_0.02_260)] rounded-lg border border-[oklch(0.25_0.03_260)]">
                  <div className="w-8 h-8 rounded-full bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground flex items-center justify-center text-sm font-bold shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-[oklch(0.85_0.005_260)] mb-1">{step.title}</p>
                    <p className="text-sm text-[oklch(0.55_0.01_260)] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <VideoEmbed
                title="Right vs. Wrong: Installing Batts in Exterior Walls"
                subtitle="See the difference between a correct and incorrect installation"
                videoId="kJZsRM1nE78"
              />
              <VideoEmbed
                title="Installing RockWool Comfortbatt in a Wall Cavity"
                subtitle="EP11: HOW TO INSTALL ROCKWOOL (ROXUL) MINERAL WOOL"
                videoId="wo-7q2J1mqo"
              />
            </div>
          </SectionCard>

          {/* Section 6 */}
          <SectionCard
            ref={(el) => { sectionRefs.current[5] = el; }}
            num="06"
            title="How to Install Insulation in an Attic Space"
            completed={completedSections.has(5)}
            onComplete={() => markComplete(5)}
          >
            <p className="text-[oklch(0.85_0.005_260)] leading-relaxed mb-6">
              Attics are different from walls. Heat rises, so the attic needs the thickest blanket of insulation in the house — R-50 or more. There are also important steps to do before you add insulation.
            </p>

            <div className="rounded-lg overflow-hidden border border-[oklch(0.25_0.03_260)] mb-6">
              <img src={ATTIC_IMAGE} alt="Attic insulation installation" className="w-full object-cover" style={{ maxHeight: "300px" }} />
            </div>

            <div className="space-y-4 mb-6">
              {atticSteps.map((step, i) => (
                <div key={i} className="flex gap-4 p-4 bg-[oklch(0.16_0.02_260)] rounded-lg border border-[oklch(0.25_0.03_260)]">
                  <div className="w-8 h-8 rounded-full bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground flex items-center justify-center text-sm font-bold shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-[oklch(0.85_0.005_260)] mb-1">{step.title}</p>
                    <p className="text-sm text-[oklch(0.55_0.01_260)] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <VideoEmbed
                title="Air Sealing and Insulating an Old Attic"
                subtitle="A Complete Guide To Insulating and Air Sealing Your Old Attic"
                videoId="nefbJkd0y9k"
              />
              <VideoEmbed
                title="How To Add Blown-In Insulation to Your Attic"
                subtitle="Step-by-step blown-in insulation installation"
                videoId="OWQpsbILOPs"
              />
            </div>
          </SectionCard>

          {/* Section 7 */}
          <SectionCard
            ref={(el) => { sectionRefs.current[6] = el; }}
            num="07"
            title="Failure Points — What Goes Wrong and Why It Matters"
            completed={completedSections.has(6)}
            onComplete={() => markComplete(6)}
          >
            <p className="text-[oklch(0.85_0.005_260)] leading-relaxed mb-6">
              Even small mistakes can cause big problems later. Here are the six most common ways insulation jobs fail on the job site, and what happens when they do. Learn these well — they come up on the test.
            </p>

            <div className="space-y-4">
              {failurePoints.map((fp, i) => (
                <div key={i} className="border-l-4 border-red-400 bg-[oklch(0.65_0.2_25/0.08)] rounded-r-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[oklch(0.45_0.2_25)] mb-1">Failure #{i + 1}: {fp.title}</p>
                      <p className="text-sm text-[oklch(0.55_0.2_25)] mb-1"><strong>The Mistake:</strong> {fp.mistake}</p>
                      <p className="text-sm text-[oklch(0.55_0.2_25)]"><strong>The Result:</strong> {fp.result}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

        </div>

        {/* CTA to test */}
        <div className="mt-12 p-8 bg-[oklch(0.62_0.2_240)] rounded-2xl text-center">
          <h2 className="text-2xl font-bold text-[oklch(0.62_0.2_240)]-foreground mb-2" style={{ fontFamily: "var(--font-display)" }}>
            Ready to Take the Test?
          </h2>
          <p className="text-[oklch(0.62_0.2_240)]-foreground/80 mb-6">
            Once you have read all sections and watched the videos, print the test and complete it with a pen. Hand it to your supervisor when done.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/quiz">
              <button className="inline-flex items-center gap-2 bg-[oklch(0.10_0.02_260)] text-[oklch(0.62_0.2_240)] font-semibold px-8 py-3 rounded-lg hover:bg-[oklch(0.10_0.02_260)]/90 transition-colors">
                Take Digital Quiz
                <ChevronRight className="w-4 h-4" />
              </button>
            </Link>
            <Link href="/test">
              <button className="inline-flex items-center gap-2 bg-[oklch(0.10_0.02_260)]/10 text-[oklch(0.98_0_0)] border border-white/30 font-medium px-6 py-3 rounded-lg hover:bg-[oklch(0.10_0.02_260)]/20 transition-colors">
                Printable Test
              </button>
            </Link>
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

// Section Card Component
import React from "react";

interface SectionCardProps {
  num: string;
  title: string;
  completed: boolean;
  onComplete: () => void;
  children: React.ReactNode;
}

const SectionCard = React.forwardRef<HTMLDivElement, SectionCardProps>(
  ({ num, title, completed, onComplete, children }, ref) => {
    const [collapsed, setCollapsed] = useState(false);

    return (
      <div ref={ref} className="rounded-lg border border-[oklch(0.25_0.03_260)] overflow-hidden scroll-mt-20">
        <div
          className={`flex items-center justify-between p-5 cursor-pointer transition-colors ${
            completed ? "bg-[oklch(0.62_0.2_240)]/5 border-b border-primary/20" : "bg-[oklch(0.16_0.02_260)] border-b border-[oklch(0.25_0.03_260)]"
          }`}
          onClick={() => setCollapsed(!collapsed)}
        >
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold font-mono text-[oklch(0.62_0.2_240)]/20 leading-none">{num}</span>
            <div>
              <h2 className="text-lg font-semibold text-[oklch(0.85_0.005_260)]" style={{ fontFamily: "var(--font-display)" }}>
                {title}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {completed && (
              <span className="hidden sm:flex items-center gap-1 text-xs font-semibold text-[oklch(0.62_0.2_240)] bg-[oklch(0.62_0.2_240)]/10 px-2 py-1 rounded-full">
                <CheckCircle2 className="w-3 h-3" /> Read
              </span>
            )}
            {collapsed ? <ChevronDown className="w-4 h-4 text-[oklch(0.55_0.01_260)]" /> : <ChevronUp className="w-4 h-4 text-[oklch(0.55_0.01_260)]" />}
          </div>
        </div>

        {!collapsed && (
          <div className="p-6">
            {children}
            <div className="mt-6 pt-4 border-t border-[oklch(0.25_0.03_260)] flex justify-end">
              {completed ? (
                <span className="flex items-center gap-2 text-sm font-semibold text-[oklch(0.62_0.2_240)]">
                  <CheckCircle2 className="w-4 h-4" /> Section Marked as Read
                </span>
              ) : (
                <button
                  onClick={onComplete}
                  className="inline-flex items-center gap-2 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground text-sm font-semibold px-5 py-2 rounded-lg hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Mark as Read
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

// Video Embed Component
function VideoEmbed({ title, subtitle, videoId }: { title: string; subtitle: string; videoId: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="rounded-lg border border-[oklch(0.25_0.03_260)] overflow-hidden">
      <div className="bg-[oklch(0.20_0.02_260)] px-4 py-3 flex items-center gap-3">
        <PlayCircle className="w-4 h-4 text-green-400 shrink-0" />
        <div>
          <p className="text-[oklch(0.98_0_0)] text-sm font-semibold">{title}</p>
          <p className="text-slate-400 text-xs">{subtitle}</p>
        </div>
      </div>
      <div className="relative" style={{ paddingBottom: "56.25%", height: 0 }}>
        {playing ? (
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 w-full h-full bg-[oklch(0.14_0.02_260)] flex items-center justify-center group"
            style={{
              backgroundImage: `url(https://img.youtube.com/vi/${videoId}/hqdefault.jpg)`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
              <svg className="w-6 h-6 text-[oklch(0.98_0_0)] ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}

// Data
const sectionTitles = [
  "What Is Insulation?",
  "Types of Insulation",
  "R-Values & Code",
  "Tools & Safety",
  "Wall Cavity Install",
  "Attic Install",
  "Failure Points",
];

const insulationTypes = [
  { type: "Fiberglass Batt", name: "Pink insulation, glass wool", use: "Exterior wall cavities, attic floors, floors over unheated spaces", rval: "R-11 to R-38" },
  { type: "RockWool Comfortbatt", name: "Mineral wool, stone wool", use: "Exterior wall cavities, attic floors — fire and water resistant", rval: "R-14 to R-23" },
  { type: "RockWool Safe'n'Sound", name: "Safe'n'Sound, SNS", use: "INTERIOR walls only — between rooms, bathrooms, floors. For sound and fire, NOT cold.", rval: "R-15 (not primary purpose)" },
  { type: "Blown-In", name: "Loose fill, cellulose, blown fiberglass", use: "Attic floors, hard-to-reach areas, retrofit walls", rval: "R-3.2 to R-3.8 per inch" },
  { type: "Rigid Foam Board", name: "Foam board, XPS, EPS", use: "Basement concrete walls, exterior sheathing, under slabs", rval: "R-3.8 to R-6.5 per inch" },
];

const ppeItems = [
  { name: "Dust Mask or N95 Respirator", desc: "You must wear this to keep dust and fibers out of your lungs." },
  { name: "Safety Glasses", desc: "To keep dust and fibers out of your eyes." },
  { name: "Leather or Thick Work Gloves", desc: "To protect your hands from the itchy fibers." },
  { name: "Long Sleeves and Pants", desc: "To stop the fibers from making your skin itch." },
];

const toolItems = [
  { name: "Utility Knife with Extra Blades", desc: "A dull blade will tear the insulation instead of cutting it cleanly." },
  { name: "Tape Measure", desc: "To measure the spaces between the wood studs." },
  { name: "Straightedge or 2×4 Scrap", desc: "To press down on the insulation while you cut a straight line." },
  { name: "Staple Gun", desc: "For attaching the plastic vapor barrier to the wood studs." },
  { name: "Red Tuck Tape", desc: "For sealing all the seams of the vapor barrier." },
  { name: "Acoustical Sealant (Black Mastic)", desc: "A sticky black glue used to seal the edges of the vapor barrier to the wall." },
];

const wallSteps = [
  { title: "Measure the Space", desc: "Measure the height and width of the wall cavity — the empty space between the wood boards. Write it down." },
  { title: "Cut the Batt to Size", desc: "Lay the insulation batt flat on the floor. Place your straightedge across it where you need to cut. Press down hard to squash the insulation flat, then slice along the edge with your sharp utility knife." },
  { title: "Fit the Batt into the Wall", desc: "Push the batt into the wall cavity. It should fit snugly from top to bottom and side to side. Do not squish or pack it in hard — if you compress a 6-inch batt into a 4-inch space, it loses its R-value." },
  { title: "Tuck the Edges", desc: "Make sure the edges of the batt touch the wood studs perfectly on all sides. There should be no gaps where you can see the outside wall." },
  { title: "Work Around Pipes and Wires", desc: "If there is an electrical wire running through the wall, split the batt in half like a hot dog bun. Put half behind the wire and half in front. Never just stuff the insulation behind the wire." },
  { title: "Install the Vapor Barrier", desc: "Cover the entire wall with a thick plastic sheet (vapor barrier). It goes on the inside of the house (the warm side). Staple it to the wood studs. Seal all edges with black acoustical sealant and tape all seams with red Tuck Tape." },
];

const atticSteps = [
  { title: "Air Seal First — Before Any Insulation", desc: "Use spray foam to seal any holes in the ceiling below. Seal around light fixtures, wires, and pipes that come up from the house. This step is critical — skipping it wastes all the insulation you add." },
  { title: "Install Baffles at the Roof Edges", desc: "The roof needs to breathe. Install plastic chutes (baffles) along the bottom edge of the roof at every rafter bay. This stops insulation from blocking the fresh air that flows from the soffit vents." },
  { title: "Keep Away from Heat Sources", desc: "Some old pot lights and chimneys get very hot. You cannot let insulation touch them. Build a small box or leave a gap around these hot items before adding insulation." },
  { title: "Add the Insulation", desc: "For batts: lay them flat across the attic floor. If adding a second layer, run it in the opposite direction (like a plus sign). For blown-in: hold the hose steady and fill evenly until you reach the correct depth for R-50 or higher." },
];

const failurePoints = [
  {
    title: "Squished (Compressed) Insulation",
    mistake: "Stuffing too much insulation into a small space, or packing it hard.",
    result: "Insulation works by trapping tiny pockets of air. If you squish it, you squeeze the air out. A squished R-20 batt might only act like an R-10 batt. The room will be cold and the job will fail inspection.",
  },
  {
    title: "Gaps and Voids",
    mistake: "Cutting the batt too short, or leaving empty spaces around wires, pipes, or framing.",
    result: "Cold air shoots straight through the empty gap. This creates a cold spot on the wall, which turns into wet condensation and then mold.",
  },
  {
    title: "Missing or Ripped Vapor Barrier",
    mistake: "Forgetting to tape a seam, or not using the black sealant glue at the edges.",
    result: "Warm, humid air from the house gets into the wall cavity. It hits the cold outside wall, turns to water, and rots the wood frame of the house.",
  },
  {
    title: "Blocked Attic Vents",
    mistake: "Blowing insulation all the way to the edge of the roof without installing baffles first.",
    result: "The roof cannot breathe. Moisture gets trapped in the attic, soaking the insulation and rotting the roof boards. It also causes massive ice dams on the roof in winter.",
  },
  {
    title: "Insulation Touching Hot Lights or Chimneys",
    mistake: "Pushing insulation tight against an old, non-rated pot light or chimney.",
    result: "The light bulb gets incredibly hot, the heat cannot escape, and the insulation or the wood frame can catch on fire.",
  },
  {
    title: "Using Safe'n'Sound on an Exterior Wall",
    mistake: "Putting RockWool Safe'n'Sound in an outside wall to keep the cold out.",
    result: "Safe'n'Sound is for blocking noise between rooms, not for blocking winter cold. The house will not meet code, and the job will fail the city inspection.",
  },
];
