/*
  Design: The Alpha Standard — Module 3 Fire-Rated Assemblies
  8 content sections, embedded YouTube videos, warning callouts, progress tracking
  Same design language as TrainingModule.tsx and DrywallModule.tsx
*/
import { useState, useRef } from "react";
import { Link } from "wouter";
import { ChevronRight, ChevronDown, ChevronUp, Home, ClipboardList, MapPin, AlertTriangle, PlayCircle, CheckCircle2, Flame } from "lucide-react";

const ALPHA_LOGO = "https://storage.manus.space/manus-storage/AlphaLogo2White_d17f4976.jpg";
const FIRE_HERO = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=80";

function VideoEmbed({ videoId, title }: { videoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="rounded-lg overflow-hidden border border-[oklch(0.25_0.03_260)] my-4">
      {!playing ? (
        <button onClick={() => setPlaying(true)} className="relative w-full group" style={{ paddingBottom: "56.25%", display: "block" }}>
          <img src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`} alt={title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <PlayCircle className="w-8 h-8 text-[oklch(0.98_0_0)] fill-white" />
            </div>
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-[oklch(0.98_0_0)] text-sm font-medium bg-black/60 rounded px-2 py-1 inline-block">{title}</p>
          </div>
        </button>
      ) : (
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
          <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} className="border-0" />
        </div>
      )}

      {/* Alpha Standard Footer */}
      <footer style={{ background: "oklch(0.10 0.02 260)", borderTop: "1px solid oklch(0.20 0.02 260)", padding: "1.25rem 0", marginTop: "auto" }}>
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2">
          <img src={ALPHA_LOGO} alt="The Alpha Standard" style={{ height: "28px", width: "auto", objectFit: "contain", opacity: 0.6 }} />
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "oklch(0.40 0.01 260)", letterSpacing: "0.03em" }}>© Copyright Kyle Jacques, 2025. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function WarningBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[oklch(0.65_0.2_25/0.08)] border-l-4 border-red-500 rounded-r-xl p-4 my-4">
      <div className="flex items-start gap-3">
        <Flame className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-[oklch(0.45_0.2_25)] mb-1">{title}</p>
          <div className="text-sm text-[oklch(0.55_0.2_25)] leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}

function CautionBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[oklch(0.75_0.18_75/0.08)] border-l-4 border-amber-400 rounded-r-xl p-4 my-4">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-[oklch(0.50_0.18_75)] mb-1">{title}</p>
          <div className="text-sm text-[oklch(0.60_0.18_75)] leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}

function TipBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[oklch(0.65_0.18_155/0.08)] border-l-4 border-green-500 rounded-r-xl p-4 my-4">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-[oklch(0.45_0.18_155)] mb-1">{title}</p>
          <div className="text-sm text-[oklch(0.55_0.18_155)] leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground">
            {headers.map((h, i) => (
              <th key={i} className="text-left px-4 py-2.5 font-semibold first:rounded-tl-lg last:rounded-tr-lg">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-[oklch(0.12_0.02_260)]" : "bg-[oklch(0.16_0.02_260)]/30"}>
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-2.5 border-b border-[oklch(0.25_0.03_260)] text-[oklch(0.85_0.005_260)]">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface Section {
  id: number;
  title: string;
  icon: string;
  content: React.ReactNode;
}

const sections: Section[] = [
  {
    id: 1,
    title: "Why Fire-Rated Assemblies Matter",
    icon: "🔥",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>A fire-rated assembly is a wall, floor, or ceiling that has been tested and proven to slow the spread of fire for a set amount of time — usually 30 minutes, 1 hour, or 2 hours. The goal is simple: give people enough time to get out safely, and give firefighters time to do their job.</p>
        <p>In restoration work, we often work in buildings where fire-rated assemblies already exist — between units in a duplex, between a garage and living space, or around a furnace room. When we open those walls and ceilings to do repairs, we are responsible for putting the fire rating back exactly as it was. Failing to do this is not just a code violation — it is a life-safety issue.</p>
        <p>The National Building Code of Canada (NBC) and provincial codes for MB, SK, and AB all require fire-rated assemblies in specific locations. As a restoration worker, you need to know where they are required, what they look like, and how to restore them correctly.</p>
        <WarningBox title="This is not optional">
          Fire-rated assemblies are a life-safety requirement. An improperly restored fire assembly can allow a fire to spread through a building in minutes instead of hours. This puts lives at risk and exposes the company and the homeowner to serious legal liability. When in doubt, ask your supervisor before closing up a wall.
        </WarningBox>
        <VideoEmbed videoId="hWSMZZOJf3g" title="Firestop Through Penetrations — Lesson 2" />
      </div>
    ),
  },
  {
    id: 2,
    title: "Where Fire Ratings Are Required — Canadian Code",
    icon: "📋",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>The National Building Code sets out where fire separations are required. In residential restoration work across MB, SK, and AB, you will most commonly encounter these locations:</p>
        <Table
          headers={["Location", "Required Rating", "Notes"]}
          rows={[
            ["Garage to living space (wall)", "45 min (Type X 5/8\")", "All walls and ceilings separating garage from house"],
            ["Garage to living space (ceiling)", "45 min (Type X 5/8\")", "If living space is above the garage"],
            ["Between dwelling units (duplex/multi-family)", "1 hour", "The party wall between two separate units"],
            ["Furnace/mechanical room walls", "45 min minimum", "Walls enclosing a furnace, boiler, or hot water tank"],
            ["Exit stairwells in multi-family buildings", "1 hour", "Walls around stairways used for egress"],
            ["Floor/ceiling assemblies in multi-family", "1 hour", "Between floors in apartment buildings"],
          ]}
        />
        <TipBox title="When you open a wall, document what you find">
          Before you start demolition on any wall that may be fire-rated, take photos of the existing assembly. Note the drywall type, thickness, number of layers, and any firestop products visible. This documentation helps you restore it correctly and protects the company if questions arise later.
        </TipBox>
        <p>In restoration work, the most common scenario is a garage-to-house wall or a party wall in a duplex. Both require careful attention to the drywall type, the number of layers, and the sealing of any penetrations (pipes, wires, ducts) that pass through the wall.</p>
      </div>
    ),
  },
  {
    id: 3,
    title: "Double Layer Drywall for Fire Rating",
    icon: "📐",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>The most common way to achieve a 1-hour fire rating on a wood-framed wall is to apply <strong>two layers of 5/8 inch Type X drywall</strong> on one or both sides of the wall. The two layers work together — the first layer slows the fire, and by the time it burns through, the second layer is still protecting the framing.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">How to Hang the First Layer</h4>
        <p>The first layer is hung the same way as a standard single-layer installation — perpendicular to the framing, screwed to every stud. However, there is one critical difference: <strong>the first layer seams do NOT need to be taped and mudded.</strong> The first layer is a structural and fire layer, not a finished layer. You do not finish it.</p>
        <p>Instead, you apply a thin coat of <strong>setting-type joint compound</strong> (not all-purpose) over the seams of the first layer before hanging the second. This seals the gap between sheets and improves the fire rating by eliminating the air gap at the seam. Some assemblies call for firestop caulk at the seams instead — always check the assembly specification.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">How to Hang the Second Layer</h4>
        <p>The second layer goes on perpendicular to the first — meaning if the first layer ran horizontally, the second layer runs vertically, and vice versa. This staggering of directions (and seams) is what gives the assembly its strength and fire resistance. The seams of the second layer must not line up with the seams of the first layer.</p>
        <p>The second layer is screwed through both layers into the studs. Use longer screws for the second layer — the screw must penetrate at least 3/4 inch into the stud after passing through both sheets. For two layers of 5/8 inch drywall (total 1.25 inches), you need at least a 2-inch drywall screw.</p>

        <Table
          headers={["Layer", "Direction", "Seam Treatment", "Screw Length"]}
          rows={[
            ["First layer (5/8\" Type X)", "Perpendicular to framing", "Setting compound or firestop caulk over seams — do NOT tape and mud", "Standard 1-5/8\" drywall screw"],
            ["Second layer (5/8\" Type X)", "Perpendicular to first layer (staggered)", "Tape, mud, and finish as normal", "Minimum 2\" drywall screw"],
          ]}
        />

        <CautionBox title="Screw length is critical in double-layer work">
          A screw that does not reach the stud is useless. In double-layer work, always measure your total drywall thickness and add at least 3/4 inch for stud penetration. Using the wrong screw length is a very common mistake that will fail inspection.
        </CautionBox>

        <VideoEmbed videoId="mAQck3bLBHc" title="Double Layer Drywall Installation" />
      </div>
    ),
  },
  {
    id: 4,
    title: "Fire Caulk — Sealing the Assembly",
    icon: "🔴",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>Fire caulk (also called firestop sealant or intumescent caulk) is a special caulking product that does something regular caulk cannot: when it gets hot, it expands and hardens, sealing off the opening it was applied to. This expansion is called <strong>intumescence</strong> — the material swells up to 8 times its original size when exposed to heat, blocking the path of fire and smoke.</p>
        <p>Fire caulk is used to seal any gap, joint, or penetration in a fire-rated assembly. This includes:</p>
        <p>The gap at the top of a wall where it meets the ceiling (the top plate gap). The gap at the bottom of a wall where it meets the floor. Around any pipe, wire, or duct that passes through a fire-rated wall or floor. At the seams between sheets of drywall on the first layer of a double-layer assembly.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">How to Apply Fire Caulk</h4>
        <p><strong>Step 1 — Clean the surface.</strong> The area must be dry and free of dust, oil, and loose debris. Fire caulk will not bond to a dirty surface.</p>
        <p><strong>Step 2 — Cut the tip.</strong> Cut the nozzle at a 45-degree angle. The bead size should match the gap you are filling — typically 3/8 to 1/2 inch for most applications.</p>
        <p><strong>Step 3 — Apply a continuous bead.</strong> Run a steady, continuous bead of caulk into the gap. Do not stop and start — gaps in the caulk line are gaps in the fire rating.</p>
        <p><strong>Step 4 — Tool the bead.</strong> Use a wet finger or a caulking tool to press the caulk firmly into the gap and smooth the surface. This ensures full contact with both sides of the joint.</p>
        <p><strong>Step 5 — Allow to cure.</strong> Most fire caulks require 24 hours to fully cure before the assembly can be covered or painted. Check the product label.</p>

        <WarningBox title="Regular caulk is NOT a substitute for fire caulk">
          Standard silicone or latex caulk will burn away in a fire, leaving the gap open. Only ULC-listed firestop sealant (look for the ULC mark on the tube) is acceptable in a fire-rated assembly. Using the wrong product will fail inspection and void the fire rating.
        </WarningBox>

        <VideoEmbed videoId="N3H-esOTtm4" title="Installing a Firestop Sealant" />
      </div>
    ),
  },
  {
    id: 5,
    title: "Fire Foam — Sealing Large Penetrations",
    icon: "🟠",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>Fire foam (also called fireblock foam or intumescent foam) is a spray foam product specifically rated for use in fire-rated assemblies. It looks and applies like regular expanding foam, but it contains intumescent additives that cause it to char and harden when exposed to heat — blocking the spread of fire and smoke through the opening.</p>
        <p>Fire foam is used for larger openings than fire caulk can fill — typically gaps around bundles of wires, large pipe penetrations, or irregular openings in fire-rated walls and floors.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">When to Use Fire Foam vs. Fire Caulk</h4>
        <Table
          headers={["Situation", "Use This Product"]}
          rows={[
            ["Small gap at top/bottom plate (under 1/2 inch)", "Fire caulk"],
            ["Single pipe or conduit through wall", "Fire caulk or fire collar"],
            ["Bundle of wires or multiple pipes through wall", "Fire foam"],
            ["Large irregular opening (over 2 inches)", "Fire foam + backing material if needed"],
            ["Seam between drywall sheets (first layer)", "Fire caulk"],
          ]}
        />

        <WarningBox title="Regular expanding foam is NOT fire-rated">
          Standard Great Stuff or similar expanding foam is NOT a firestop product. It will burn away in a fire, making the opening larger. Always use a product with a ULC firestop listing. The can will say "Fireblock" or "Firestop" — if it does not say this, do not use it in a fire-rated assembly.
        </WarningBox>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">How to Apply Fire Foam</h4>
        <p>Shake the can well. Insert the straw into the opening and apply foam from the back of the opening forward — fill from the inside out. Do not overfill. Fire foam expands as it cures, so fill the opening to about 50-60% full and allow it to expand. Trim any excess flush with the wall surface after curing (typically 1-2 hours). The cured foam should completely fill the opening with no gaps.</p>

        <VideoEmbed videoId="ol9qnbrrqdw" title="How to Apply Fireblocking Foam" />
      </div>
    ),
  },
  {
    id: 6,
    title: "Fire Collars and Clamps — Pipe Penetrations",
    icon: "⭕",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>A fire collar (also called an intumescent pipe collar or firestop collar) is a metal ring containing intumescent material that is installed around a plastic pipe where it passes through a fire-rated wall or floor. When a fire reaches the collar, the intumescent material expands inward, crushing the plastic pipe shut and sealing the opening before fire can pass through.</p>
        <p>This is necessary because plastic pipe (PVC, ABS, CPVC) will melt and burn in a fire, leaving a hole in the fire-rated assembly. Metal pipe does not require a collar because it does not melt — but the gap around a metal pipe still needs to be sealed with fire caulk or fire foam.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Types of Fire Collars</h4>
        <Table
          headers={["Type", "How It Installs", "Best For"]}
          rows={[
            ["Surface-mounted collar", "Screws to the face of the wall around the pipe", "New construction or accessible walls"],
            ["Retrofit/hinged collar", "Clamps around the pipe from the outside — no need to remove the pipe", "Restoration work where pipe is already installed"],
            ["Sleeve collar", "Installed inside the wall opening before the pipe is inserted", "New construction only"],
          ]}
        />

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">How to Install a Surface-Mounted Fire Collar</h4>
        <p><strong>Step 1:</strong> Confirm the pipe material. Collars are required for plastic pipe (PVC, ABS, CPVC). Metal pipe does not need a collar but does need the gap sealed.</p>
        <p><strong>Step 2:</strong> Select the correct collar size. The collar must match the pipe diameter exactly. Check the product label for the pipe size range it covers.</p>
        <p><strong>Step 3:</strong> Position the collar flush against the wall surface, centred on the pipe. The collar should sit tight against the drywall with no gap.</p>
        <p><strong>Step 4:</strong> Fasten the collar to the wall using the screws provided. Do not over-tighten — the collar must be snug but not crushing the pipe.</p>
        <p><strong>Step 5:</strong> Apply a bead of fire caulk around the collar where it meets the wall surface to seal any remaining gap.</p>

        <CautionBox title="One collar per penetration, on each side">
          If a plastic pipe passes through a fire-rated wall, a collar is required on both sides of the wall — one on each face. A collar on only one side provides incomplete protection.
        </CautionBox>

        <VideoEmbed videoId="oEEwK4sZ6OY" title="How to Install a Firestop Collar" />
        <VideoEmbed videoId="hWSMZZOJf3g" title="How to Firestop a Single Pipe Penetration" />
      </div>
    ),
  },
  {
    id: 7,
    title: "Fire Dampers — Duct Penetrations",
    icon: "🌬️",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>A fire damper is a mechanical device installed inside a duct where it passes through a fire-rated wall or floor. When a fire occurs, a fusible link (a small metal link that melts at a set temperature) releases, and a spring-loaded blade or curtain snaps shut, blocking the duct opening and preventing fire from traveling through the ductwork into other parts of the building.</p>
        <p>Ducts are one of the most dangerous paths for fire spread in a building. Without a fire damper, a fire in one room can travel through the HVAC system and appear in every other room almost instantly. Fire dampers are required by code wherever a duct passes through a fire-rated assembly.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Your Role as a Restoration Worker</h4>
        <p>In most cases, you will not be installing new fire dampers — that is the work of an HVAC contractor. However, you need to know how to identify them, how to avoid damaging them during drywall work, and what to do if you find one that is missing or damaged.</p>
        <p><strong>What to look for:</strong> A fire damper is visible as a metal sleeve or box inside the duct opening where it passes through a wall or floor. You may see the fusible link (a small metal clip or link) inside the duct. The damper should be accessible for inspection — there should be an access panel nearby.</p>
        <p><strong>What to do if you find a missing damper:</strong> Stop work and notify your supervisor immediately. Do not close up the wall until the damper is installed by a qualified HVAC contractor. Document with photos.</p>
        <p><strong>What to do if you damage a damper:</strong> Same as above — stop, notify, document. A damaged fusible link means the damper will not close in a fire. This is a serious safety deficiency.</p>

        <WarningBox title="Never block access to a fire damper">
          Fire dampers must be accessible for inspection and maintenance. Do not install drywall or other materials that block access to a fire damper. An inaccessible damper will fail inspection and is a code violation.
        </WarningBox>

        <TipBox title="Smoke dampers are different from fire dampers">
          A smoke damper closes in response to smoke (triggered by a smoke detector signal), while a fire damper closes in response to heat (triggered by a fusible link). Some locations require combination fire-smoke dampers. If you are unsure which type is present or required, ask your supervisor.
        </TipBox>
      </div>
    ),
  },
  {
    id: 8,
    title: "Failure Points — What Will Get You Failed",
    icon: "⚠️",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>Fire-rated assembly work is inspected more carefully than almost any other part of a restoration job. Inspectors know what to look for, and a failed fire inspection means tearing open walls that have already been finished. Here are the most common failure points:</p>

        <div className="bg-[oklch(0.62_0.2_240)]/5 border border-primary/20 rounded-lg p-4 my-4">
          <p className="font-bold text-[oklch(0.62_0.2_240)] text-base">The Rule for Fire-Rated Work</p>
          <p className="text-sm text-[oklch(0.85_0.005_260)] mt-1">If you are not sure whether something needs a firestop product — caulk, foam, collar, or damper — assume it does and ask your supervisor. It is always faster to do it right the first time than to open a finished wall.</p>
        </div>

        <WarningBox title="1 — Wrong drywall type or thickness">
          Using standard 1/2 inch drywall where 5/8 inch Type X is required. The drywall type is stamped on the back of every sheet — check before you hang. This is the most common and most obvious failure point.
        </WarningBox>

        <WarningBox title="2 — Seams of double layers aligned">
          The seams of the second layer must not line up with the seams of the first layer. Aligned seams create a continuous gap through both layers — a direct path for fire. Always stagger seams and run the second layer perpendicular to the first.
        </WarningBox>

        <WarningBox title="3 — Unsealed penetrations">
          Any pipe, wire, conduit, or duct that passes through a fire-rated wall without proper firestopping is an open path for fire. Every penetration must be sealed with the appropriate product: fire caulk for small gaps, fire foam for large openings, fire collars for plastic pipe, and fire dampers for ducts.
        </WarningBox>

        <WarningBox title="4 — Using regular caulk or foam instead of fire-rated products">
          Standard caulk and expanding foam burn away in a fire, making the opening larger. Only ULC-listed firestop products are acceptable. Check the product label before applying anything in a fire-rated assembly.
        </WarningBox>

        <WarningBox title="5 — Missing collar on plastic pipe">
          Plastic pipe through a fire-rated wall without a fire collar will melt in a fire, leaving a large hole. Collars are required on both sides of the wall for every plastic pipe penetration.
        </WarningBox>

        <WarningBox title="6 — Top and bottom plate gaps not sealed">
          The gap between the top of the drywall and the top plate, and between the bottom of the drywall and the floor, must be sealed with fire caulk. These gaps are often overlooked but are a direct path for fire and smoke to travel between floors or units.
        </WarningBox>

        <WarningBox title="7 — Blocked or inaccessible fire damper">
          Drywall or other material installed over a fire damper access point will fail inspection. Always confirm damper locations before closing up a wall, and maintain the required access opening.
        </WarningBox>

        <VideoEmbed videoId="mAQck3bLBHc" title="LCI Intumescent Firestop Sealant Installation" />
      </div>
    ),
  },
];

export default function FireRatedModule() {
  const [readSections, setReadSections] = useState<Set<number>>(new Set());
  const [expandedSection, setExpandedSection] = useState<number | null>(1);
  const sectionRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const toggleRead = (id: number) => {
    setReadSections(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const progress = Math.round((readSections.size / sections.length) * 100);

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
            <img src={ALPHA_LOGO} alt="The Alpha Standard" className="h-8 w-auto object-contain" />
            <span className="text-sm font-semibold text-[oklch(0.85_0.005_260)] hidden sm:inline">Module 3 — Fire-Rated Assemblies</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[oklch(0.55_0.01_260)]">
              <MapPin className="w-3 h-3" />
              <span>MB · SK · AB</span>
            </div>
            <Link href="/quiz/3">
              <button className="inline-flex items-center gap-1.5 bg-red-700 text-[oklch(0.98_0_0)] text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-red-800 transition-colors">
                <ClipboardList className="w-3 h-3" />
                Take Quiz
              </button>
            </Link>
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-border">
          <div className="h-full bg-red-700 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "280px" }}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${FIRE_HERO})` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/90 via-red-900/70 to-transparent" />
        <div className="relative container flex flex-col justify-center py-14" style={{ minHeight: "280px" }}>
          <div className="max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-300 mb-2">Module 03</p>
            <h1 className="text-3xl md:text-4xl font-bold text-[oklch(0.98_0_0)] mb-2" style={{ fontFamily: "var(--font-display)" }}>
              Fire-Rated Assemblies
            </h1>
            <p className="text-red-100 text-lg mb-3">Double Layer Drywall, Firestop Products & Dampers</p>
            <p className="text-red-200 text-sm leading-relaxed">
              Fire-rated assemblies protect lives. Learn how to identify, restore, and inspect every component of a fire separation — from the drywall to the caulk to the collar on every pipe.
            </p>
          </div>
        </div>
      </section>

      {/* Progress summary */}
      <div className="bg-[oklch(0.16_0.02_260)] border-b border-[oklch(0.25_0.03_260)] py-3">
        <div className="container flex items-center justify-between text-sm">
          <span className="text-[oklch(0.55_0.01_260)]">
            <span className="font-semibold text-[oklch(0.85_0.005_260)]">{readSections.size}</span> of {sections.length} sections marked as read
          </span>
          <span className={`font-semibold ${progress === 100 ? "text-green-600" : "text-[oklch(0.55_0.2_25)]"}`}>
            {progress}% complete
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="container py-8">
        <div className="max-w-3xl mx-auto space-y-4">
          {sections.map((section) => {
            const isExpanded = expandedSection === section.id;
            const isRead = readSections.has(section.id);
            return (
              <div
                key={section.id}
                ref={(el) => { sectionRefs.current[section.id] = el; }}
                className={`rounded-2xl border overflow-hidden transition-all ${isRead ? "border-green-300 bg-[oklch(0.65_0.18_155/0.08)]/30" : "border-[oklch(0.25_0.03_260)] bg-[oklch(0.16_0.02_260)]"}`}
              >
                <button
                  onClick={() => setExpandedSection(isExpanded ? null : section.id)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-accent/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{section.icon}</span>
                    <div>
                      <p className="text-xs text-[oklch(0.55_0.01_260)] font-medium">Section {String(section.id).padStart(2, "0")}</p>
                      <p className="font-semibold text-[oklch(0.85_0.005_260)]">{section.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {isRead && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-[oklch(0.55_0.01_260)]" /> : <ChevronDown className="w-4 h-4 text-[oklch(0.55_0.01_260)]" />}
                  </div>
                </button>
                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-[oklch(0.25_0.03_260)]">
                    <div className="pt-4">{section.content}</div>
                    <div className="mt-6 flex items-center justify-between border-t border-[oklch(0.25_0.03_260)] pt-4">
                      <button
                        onClick={() => toggleRead(section.id)}
                        className={`inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                          isRead ? "bg-green-100 text-[oklch(0.55_0.18_155)] hover:bg-green-200" : "bg-[oklch(0.62_0.2_240)]/10 text-[oklch(0.62_0.2_240)] hover:bg-[oklch(0.62_0.2_240)]/20"
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {isRead ? "Marked as Read ✓" : "Mark as Read"}
                      </button>
                      {section.id < sections.length && (
                        <button
                          onClick={() => setExpandedSection(section.id + 1)}
                          className="inline-flex items-center gap-1 text-sm text-[oklch(0.55_0.01_260)] hover:text-[oklch(0.85_0.005_260)] transition-colors"
                        >
                          Next Section <ChevronRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* End of module CTA */}
        <div className="max-w-3xl mx-auto mt-10">
          <div className="bg-red-700 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-[oklch(0.98_0_0)] mb-2" style={{ fontFamily: "var(--font-display)" }}>
              Ready to Test Your Knowledge?
            </h2>
            <p className="text-red-100 mb-6 text-sm">
              You have covered all 8 sections of fire-rated assemblies. Take the digital quiz for instant results, or print the test for a pen-and-paper option.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/quiz/3">
                <button className="inline-flex items-center gap-2 bg-[oklch(0.10_0.02_260)] text-[oklch(0.55_0.2_25)] font-semibold px-8 py-3 rounded-lg hover:bg-[oklch(0.10_0.02_260)]/90 transition-colors">
                  Take Digital Quiz
                  <ChevronRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/test/3">
                <button className="inline-flex items-center gap-2 bg-[oklch(0.10_0.02_260)]/10 text-[oklch(0.98_0_0)] border border-white/30 font-medium px-6 py-3 rounded-lg hover:bg-[oklch(0.10_0.02_260)]/20 transition-colors">
                  Printable Test
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
