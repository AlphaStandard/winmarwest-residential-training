/*
  Design: Prairie Workbook — Module 01: Foundation Knowledge
  WINMAR® Residential Reconstruction Training
  Types, Drainage & Waterproofing
  5th grade reading level, Canadian building code (MB, SK, AB)
*/
import { useState } from "react";
import { Link } from "wouter";
import {
  ChevronLeft, ChevronRight, MapPin, CheckCircle2, AlertTriangle,
  BookOpen, Play, Home, ClipboardList, Trophy
} from "lucide-react";

const WINMAR_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663422870127/JWKw6jodTCiNcGmKpK25yj/winmar-logo_5cb1e720.jpg";

interface Section {
  id: number;
  title: string;
  content: React.ReactNode;
}

const sections: Section[] = [
  {
    id: 1,
    title: "What Is a Foundation and Why Does It Matter?",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">
          A foundation is the part of a building that sits on the ground and holds everything else up. Think of it like the feet of a house — if the feet are weak or damaged, the whole house has a problem. In restoration work, you will often be working in or around foundations that have been damaged by water, shifting soil, or age. Understanding what you are looking at helps you do your job safely and correctly.
        </p>
        <p className="text-foreground leading-relaxed">
          In Manitoba, Saskatchewan, and Alberta, foundations face tough conditions. The ground freezes deep in winter — sometimes 4 to 6 feet down. When soil freezes and thaws, it moves. That movement puts pressure on foundations and can cause cracking, shifting, and water leaks. This is why Canadian foundations are built differently than those in warmer climates.
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-800 mb-1">Key Fact</p>
              <p className="text-sm text-amber-700">The National Building Code of Canada (NBC) requires foundations to extend below the frost line. In MB, SK, and AB, this is typically 4 to 6 feet (1.2 to 1.8 m) below grade depending on location.</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Types of Foundations — Old and New",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">
          There are several types of foundations you will encounter in restoration work. Knowing which type you are dealing with helps you understand what repairs are needed and what to watch for.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="text-left px-4 py-3 font-semibold">Foundation Type</th>
                <th className="text-left px-4 py-3 font-semibold">What It Looks Like</th>
                <th className="text-left px-4 py-3 font-semibold">Common Issues</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Poured Concrete", "Smooth grey walls, no visible joints", "Cracks, honeycombing, water seepage"],
                ["Concrete Block (CMU)", "Rows of hollow grey blocks", "Mortar joint failure, bowing, water through joints"],
                ["Stone / Rubble (Old)", "Irregular stones set in mortar", "Mortar crumbling, water infiltration, settlement"],
                ["Preserved Wood (PWF)", "Pressure-treated lumber walls", "Rot if drainage fails, rare in MB/SK/AB"],
                ["Insulated Concrete Form (ICF)", "Foam blocks filled with concrete", "Newer homes, very strong, check for foam damage"],
              ].map(([type, look, issues], i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-background" : "bg-card"}>
                  <td className="px-4 py-3 font-semibold text-foreground">{type}</td>
                  <td className="px-4 py-3 text-muted-foreground">{look}</td>
                  <td className="px-4 py-3 text-muted-foreground">{issues}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-1">In Restoration Work</p>
          <p className="text-sm text-blue-700">You will most often see poured concrete in newer homes and concrete block or stone in older homes (pre-1970s). ICF is common in homes built after 2000. Each type requires a different approach to waterproofing and repair.</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "How Water Gets In — and Why It Must Be Stopped",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">
          Water is the number one enemy of a foundation. It gets in through cracks, through porous concrete, through failed waterproofing, and through window wells that fill up with water. Once water gets into a basement, it causes mold, rot, damage to finishes, and can weaken the structure over time.
        </p>
        <p className="text-foreground leading-relaxed">
          Water enters a foundation in two main ways. The first is called <strong>hydrostatic pressure</strong> — this is when water in the soil builds up against the outside of the foundation wall and pushes through. The second is <strong>surface water</strong> — rain or snowmelt that pools near the house instead of draining away. Both problems require different solutions.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-800 mb-2">Signs of Water Problems</p>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• White chalky stains on walls (efflorescence)</li>
              <li>• Damp or wet spots on the floor or walls</li>
              <li>• Mold or musty smell</li>
              <li>• Cracks with water staining around them</li>
              <li>• Peeling paint or bubbling drywall</li>
            </ul>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="font-semibold text-green-800 mb-2">What Stops Water</p>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Proper grading (ground slopes away from house)</li>
              <li>• Exterior waterproofing membrane</li>
              <li>• Weeping tile (drainage pipe at footing)</li>
              <li>• Window wells with drainage</li>
              <li>• Sump pump system</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Drainage Systems — Weeping Tile and Grading",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">
          A drainage system is what keeps water away from the foundation. The most important part is called <strong>weeping tile</strong> — despite the name, it is not tile at all. It is a perforated pipe (usually 4 inches in diameter) that runs along the bottom of the foundation wall, buried in gravel. Water drains through the gravel into the pipe and is carried away from the house.
        </p>
        <p className="text-foreground leading-relaxed">
          Old weeping tile (pre-1980s) was made from clay or concrete sections that fit together. These can crack, collapse, or get clogged with roots. New weeping tile is flexible plastic pipe with holes in it, wrapped in a fabric sock to keep dirt out. When you are working on a foundation repair or excavation, always check the condition of the weeping tile.
        </p>
        <p className="text-foreground leading-relaxed">
          <strong>Grading</strong> is the slope of the ground around the house. The NBC requires the ground to slope away from the foundation at least 2 inches per foot for the first 6 feet. If the ground slopes toward the house, water runs straight to the foundation wall. This is one of the most common and easiest-to-fix causes of basement water problems.
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-700"><strong>Watch for this:</strong> Downspouts that discharge right next to the foundation are a major cause of water problems. Downspouts should extend at least 6 feet away from the house, or connect to an underground drain that carries water away.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Waterproofing Methods — Interior and Exterior",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">
          Waterproofing a foundation means creating a barrier that stops water from getting through the wall. There are two approaches: exterior waterproofing and interior waterproofing. Exterior is better because it stops water before it reaches the wall. Interior systems manage water after it gets in.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="text-left px-4 py-3 font-semibold">Method</th>
                <th className="text-left px-4 py-3 font-semibold">Where Applied</th>
                <th className="text-left px-4 py-3 font-semibold">How It Works</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Bituminous Membrane", "Exterior wall surface", "Rubber-asphalt sheet or spray applied to outside of foundation"],
                ["Dimple Mat (Delta Board)", "Exterior, over membrane", "Plastic sheet with bumps creates air gap so water drains down"],
                ["Crystalline Coating", "Interior or exterior", "Chemical reaction fills pores in concrete — stops water through wall"],
                ["Interior Drain System", "Interior floor perimeter", "Catches water that enters, channels it to sump pump"],
                ["Hydraulic Cement", "Interior cracks", "Fast-setting cement plugs active leaks — temporary fix only"],
              ].map(([method, where, how], i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-background" : "bg-card"}>
                  <td className="px-4 py-3 font-semibold text-foreground">{method}</td>
                  <td className="px-4 py-3 text-muted-foreground">{where}</td>
                  <td className="px-4 py-3 text-muted-foreground">{how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Window Wells — Installation and Drainage",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">
          A window well is a curved metal or plastic barrier that goes around a basement window that is below grade (below ground level). It holds back the soil so the window can let in light and air. Without a window well, soil would press directly against the window and water would pool there.
        </p>
        <p className="text-foreground leading-relaxed">
          Window wells must have drainage at the bottom. The standard installation requires at least 6 inches of clear gravel at the bottom of the well so water can drain away. Ideally, the gravel connects to the weeping tile system. If a window well fills with water, it will leak into the basement through the window frame or through the foundation wall.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="font-semibold text-green-800 mb-2">Correct Window Well Install</p>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Well extends 4 inches above grade</li>
              <li>• 6+ inches of gravel at bottom</li>
              <li>• Gravel connects to drainage system</li>
              <li>• Well is anchored to foundation wall</li>
              <li>• Cover installed to keep rain out</li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-800 mb-2">Common Failure Points</p>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• No gravel — water pools and leaks in</li>
              <li>• Well sits below grade — soil falls in</li>
              <li>• No cover — fills with rain and debris</li>
              <li>• Not anchored — shifts away from wall</li>
              <li>• Gravel clogged with dirt over time</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: "Sump Pumps — How They Work and What to Check",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">
          A sump pump is a small electric pump that sits in a pit (called a sump pit) in the lowest point of the basement floor. When water collects in the pit, a float switch turns the pump on and it pushes the water up through a pipe and out of the house — usually to a storm drain, a dry well, or away from the foundation.
        </p>
        <p className="text-foreground leading-relaxed">
          In MB, SK, and AB, sump pumps are extremely common because of spring snowmelt and high water tables in many areas. A properly installed sump system is often the last line of defence against basement flooding. In restoration work, you may be installing new sump pits, replacing pumps, or routing discharge pipes.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="text-left px-4 py-3 font-semibold">Component</th>
                <th className="text-left px-4 py-3 font-semibold">What to Check</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Sump pit", "Minimum 18 inches diameter, covered with a lid to reduce humidity and radon"],
                ["Float switch", "Should move freely — if stuck, pump won't turn on"],
                ["Discharge pipe", "Must slope upward continuously to outside, no low spots where water can freeze"],
                ["Check valve", "Prevents water from flowing back into pit when pump shuts off"],
                ["Backup power", "Battery backup or water-powered backup is strongly recommended — pump is useless in a power outage"],
                ["Discharge location", "Must discharge at least 6 feet from foundation — never into the weeping tile system"],
              ].map(([comp, check], i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-background" : "bg-card"}>
                  <td className="px-4 py-3 font-semibold text-foreground">{comp}</td>
                  <td className="px-4 py-3 text-muted-foreground">{check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    title: "Failure Points — What Goes Wrong and Why It Matters",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">
          Foundation problems are serious. They can be expensive to fix, dangerous to ignore, and can affect the entire structure above. Here are the most common failure points you will encounter in restoration work and what they mean.
        </p>
        <div className="space-y-3">
          {[
            {
              title: "Cracks in the Foundation Wall",
              color: "bg-red-50 border-red-200",
              titleColor: "text-red-800",
              textColor: "text-red-700",
              content: "Vertical cracks are usually caused by settling and may be minor. Horizontal cracks are serious — they mean the wall is being pushed inward by soil pressure and may need structural repair. Diagonal cracks often indicate uneven settling. Never ignore horizontal cracks.",
            },
            {
              title: "Failed Waterproofing",
              color: "bg-orange-50 border-orange-200",
              titleColor: "text-orange-800",
              textColor: "text-orange-700",
              content: "Old tar-based waterproofing (common pre-1980) dries out and cracks over time. Once it fails, water gets through. The only real fix is to excavate the exterior and apply new waterproofing — interior patches are temporary.",
            },
            {
              title: "Clogged or Collapsed Weeping Tile",
              color: "bg-amber-50 border-amber-200",
              titleColor: "text-amber-800",
              textColor: "text-amber-700",
              content: "Old clay tile collapses, gets clogged with roots, or simply fails. When weeping tile stops working, water has nowhere to go except into the basement. A camera inspection of the weeping tile can confirm if it is still functional.",
            },
            {
              title: "Sump Pump Failure",
              color: "bg-yellow-50 border-yellow-200",
              titleColor: "text-yellow-800",
              textColor: "text-yellow-700",
              content: "A sump pump that fails during a heavy rain or spring melt event can result in a flooded basement within hours. Always check that the pump runs, the float moves freely, and there is a backup system.",
            },
            {
              title: "Improper Grading",
              color: "bg-blue-50 border-blue-200",
              titleColor: "text-blue-800",
              textColor: "text-blue-700",
              content: "Ground that slopes toward the house directs every rainstorm and snowmelt directly at the foundation. This is one of the most common and most overlooked causes of water problems. It is also one of the cheapest to fix — add soil and slope it away.",
            },
          ].map((item, i) => (
            <div key={i} className={`${item.color} border rounded-xl p-4`}>
              <p className={`font-semibold ${item.titleColor} mb-1`}>{item.title}</p>
              <p className={`text-sm ${item.textColor}`}>{item.content}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

const videos = [
  { title: "Complete Foundation Waterproofing Step by Step", videoId: "oRXnzf7Q8yc", desc: "Step-by-step guide to waterproofing a residential foundation, including membrane application and drainage." },
  { title: "Drain Tile and Your Basement Explained", videoId: "DxQGEOQFRnE", desc: "How drain tile (weeping tile) works to protect your foundation from water damage." },
  { title: "How To Exterior Foundation Waterproofing", videoId: "14CL2hDMFF4", desc: "How to waterproof a foundation from the outside — the most effective long-term solution." },
  { title: "Waterproofing and Weeping Tile Installation", videoId: "iIlsEYx0ekA", desc: "Real-world installation of weeping tile and waterproofing membrane on a new foundation." },
  { title: "Waterproof and French Drain a Foundation", videoId: "nf9gXvkA0vw", desc: "How to install a French drain and waterproof a leaking foundation from scratch." },
  { title: "Sump Pump Installation Guide", videoId: "V7zHPk84dQ8", desc: "How to install a sump pump and route the discharge line away from the foundation." }
];

export default function FoundationModule() {
  const [readSections, setReadSections] = useState<Set<number>>(new Set());
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const toggleRead = (id: number) => {
    setReadSections(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const progress = Math.round((readSections.size / sections.length) * 100);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-50">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link href="/">
              <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm hidden sm:inline">Module Library</span>
              </button>
            </Link>
            <span className="text-border">|</span>
            <img src={WINMAR_LOGO} alt="WINMAR" className="h-8 w-auto object-contain" />
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>MB · SK · AB</span>
            </div>
            <Link href="/quiz/m01">
              <button className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-primary/90 transition-colors">
                <Trophy className="w-3 h-3" /> Digital Quiz
              </button>
            </Link>
            <Link href="/test/m01">
              <button className="inline-flex items-center gap-1.5 border border-border text-foreground text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-accent transition-colors">
                <ClipboardList className="w-3 h-3" /> Print Test
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-stone-700 text-white py-10 px-4">
        <div className="container max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-300 mb-2">Module 01 — WINMAR® Residential Reconstruction Training</p>
          <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
            Foundation Knowledge
          </h1>
          <p className="text-stone-300 text-lg mb-4">Types, Drainage &amp; Waterproofing</p>
          <p className="text-stone-200 max-w-2xl leading-relaxed mb-6">
            Learn the different types of foundations used in Canadian homes, how water gets in and how to stop it, drainage systems, window wells, and sump pumps. This module covers what you need to know to work safely and effectively around foundations.
          </p>
          {/* Progress bar */}
          <div className="max-w-sm">
            <div className="flex items-center justify-between text-xs text-stone-300 mb-1">
              <span>{readSections.size} of {sections.length} sections read</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 bg-stone-600 rounded-full overflow-hidden">
              <div className="h-full bg-green-400 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </section>

      <div className="container max-w-4xl py-10">
        {/* Reading sections */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Reading Guide</h2>
          </div>
          <div className="space-y-4">
            {sections.map((section) => {
              const isRead = readSections.has(section.id);
              return (
                <div key={section.id} className={`border rounded-2xl overflow-hidden transition-colors ${isRead ? "border-green-300 bg-green-50/30" : "border-border bg-card"}`}>
                  <div className="px-6 py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${isRead ? "bg-green-500 text-white" : "bg-muted text-muted-foreground"}`}>
                        {isRead ? <CheckCircle2 className="w-4 h-4" /> : section.id}
                      </span>
                      <h3 className="font-semibold text-foreground" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>{section.title}</h3>
                    </div>
                    <button
                      onClick={() => toggleRead(section.id)}
                      className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${isRead ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
                    >
                      {isRead ? "✓ Read" : "Mark Read"}
                    </button>
                  </div>
                  <div className="px-6 pb-6">
                    {section.content}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Video section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Play className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Watch &amp; Learn</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {videos.map((v) => (
              <div key={v.videoId} className="bg-card border border-border rounded-2xl overflow-hidden">
                {activeVideo === v.videoId ? (
                  <div className="aspect-video">
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${v.videoId}?autoplay=1`}
                      title={v.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <button className="w-full aspect-video relative bg-slate-900 group" onClick={() => setActiveVideo(v.videoId)}>
                    <img
                      src={`https://img.youtube.com/vi/${v.videoId}/hqdefault.jpg`}
                      alt={v.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                    </div>
                  </button>
                )}
                <div className="p-4">
                  <p className="font-semibold text-foreground text-sm mb-1">{v.title}</p>
                  <p className="text-xs text-muted-foreground">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-stone-700 rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>Ready to Test Your Knowledge?</h2>
          <p className="text-stone-300 mb-6">Complete the reading and videos above, then take the quiz or print the test.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/quiz/m01">
              <button className="inline-flex items-center gap-2 bg-white text-stone-800 font-semibold px-6 py-3 rounded-xl hover:bg-stone-100 transition-colors">
                <Trophy className="w-4 h-4" /> Take Digital Quiz
              </button>
            </Link>
            <Link href="/test/m01">
              <button className="inline-flex items-center gap-2 border border-stone-400 text-white font-medium px-6 py-3 rounded-xl hover:bg-stone-600 transition-colors">
                <ClipboardList className="w-4 h-4" /> Print Test
              </button>
            </Link>
            <Link href="/">
              <button className="inline-flex items-center gap-2 border border-stone-400 text-white font-medium px-6 py-3 rounded-xl hover:bg-stone-600 transition-colors">
                <Home className="w-4 h-4" /> Module Library
              </button>
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          <Link href="/">
            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
              <ChevronLeft className="w-4 h-4" /> Module Library
            </button>
          </Link>
          <Link href="/module/m02">
            <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-semibold">
              Next: Basement &amp; Slab Work <ChevronRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
