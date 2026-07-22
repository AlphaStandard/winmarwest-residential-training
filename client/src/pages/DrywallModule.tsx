/*
  Design: The Alpha Standard — Module 2 Drywall Installation (Hang Only)
  9 content sections, embedded YouTube videos, warning callouts, progress tracking
  Same design language as TrainingModule.tsx (Module 1)
*/
import { useState, useRef } from "react";
import { Link } from "wouter";
import { ChevronRight, ChevronDown, ChevronUp, Home, ClipboardList, MapPin, AlertTriangle, PlayCircle, CheckCircle2 } from "lucide-react";

const WINMAR_LOGO = "https://storage.googleapis.com/manus-webdev-static-assets/insulation-training/WinmarLogo_1__1748e7e9.jpg";

// Unsplash images for section headers
const DRYWALL_HERO = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=80";
const DRYWALL_TYPES = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80";
const DRYWALL_TOOLS = "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=900&q=80";

interface Section {
  id: number;
  title: string;
  icon: string;
  content: React.ReactNode;
}

function VideoEmbed({ videoId, title }: { videoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="rounded-lg overflow-hidden border border-[oklch(0.25_0.03_260)] my-4">
      {!playing ? (
        <button
          onClick={() => setPlaying(true)}
          className="relative w-full group"
          style={{ paddingBottom: "56.25%", display: "block" }}
        >
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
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
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            className="border-0"
          />
        </div>
      )}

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

function WarningBox({ title, children }: { title: string; children: React.ReactNode }) {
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

const sections: Section[] = [
  {
    id: 1,
    title: "What Is Drywall and Why Do We Use It?",
    icon: "📋",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>Drywall — also called gypsum board, wallboard, or sheetrock — is the flat panel we use to build the inside walls and ceilings of a room. It is made of a soft white mineral called gypsum pressed between two layers of paper. It is light, fire-resistant, and easy to cut and fasten.</p>
        <p>In restoration work, we hang drywall after the framing, insulation, and vapor barrier are all done and inspected. Drywall is the last layer before painting. Getting it right means the room looks clean and professional. Getting it wrong means extra work, extra cost, and a result the homeowner will not be happy with.</p>
        <TipBox title="Why drywall first, mud and tape later?">
          This module covers hanging only — getting the sheets on the wall and ceiling with the right screws in the right places. Taping, mudding, and finishing is a separate skill covered in Module 3.
        </TipBox>
        <VideoEmbed videoId="J8goDX_oRUU" title="DIY Drywall — A Beginner's Guide to Sheetrock" />
      </div>
    ),
  },
  {
    id: 2,
    title: "Types, Sizes, and Ratings of Drywall",
    icon: "📐",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>Not all drywall is the same. Choosing the right type and thickness for the job is one of the first decisions you make on site. Using the wrong type is a failure point that will cause problems later — either at inspection or after the homeowner moves back in.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Thickness — Which One to Use</h4>
        <Table
          headers={["Thickness", "Common Name", "Where It Is Used"]}
          rows={[
            ["1/4\"", "Quarter inch", "Curved walls, radius work, laminating over existing drywall — NOT for flat walls"],
            ["3/8\"", "Three-eight", "Rarely used — some curved applications"],
            ["1/2\"", "Half inch", "Standard walls and ceilings in most residential rooms"],
            ["5/8\"", "Five-eight", "Fire-rated assemblies, garages, ceilings with heavy texture, required by code in some locations"],
          ]}
        />

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Types — What the Colour Means</h4>
        <Table
          headers={["Type", "Edge / Colour", "Use Case"]}
          rows={[
            ["Standard / Regular", "White paper, grey back", "Interior walls and ceilings in dry areas"],
            ["Type X (Fire-Rated)", "White paper, heavier core", "Garages, furnace rooms, party walls — required by NBC code"],
            ["Type C (Enhanced Fire)", "White paper, special core", "Higher fire rating than Type X — commercial or high-spec residential"],
            ["Moisture Resistant (Green Board)", "Green paper face", "Bathrooms, laundry rooms — NOT a substitute for cement board behind tile"],
            ["Mold Resistant (Purple Board)", "Purple paper face", "High-humidity areas, restoration work where mold is a concern"],
            ["Lite / Ultralight", "White paper, lighter weight", "Same performance as standard but easier to carry — good for ceilings"],
            ["Safe'n'Sound / Acoustic", "Standard look", "Interior partition walls only — for sound, NOT insulation value"],
            ["1/4\" Flexible", "White paper, thin", "Curved walls and radius features only"],
          ]}
        />

        <WarningBox title="Type X is not optional in garages">
          The National Building Code requires Type X (5/8\") drywall on all walls and ceilings that separate a garage from living space. Using standard 1/2\" here will fail inspection.
        </WarningBox>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Sheet Sizes</h4>
        <p>Standard sheets are <strong>4 feet wide by 8 feet long</strong>. You will also find 4×9, 4×10, 4×12, and even 4×16 sheets. Longer sheets mean fewer seams, which means less taping and finishing work later. On a 9-foot ceiling, a 4×9 sheet eliminates a horizontal seam entirely.</p>

        <VideoEmbed videoId="laF34taUp1A" title="How to Hang Drywall — Beginner's Guide (Types & Sizes)" />
      </div>
    ),
  },
  {
    id: 3,
    title: "Framing Inspection — Check Before You Hang",
    icon: "🔍",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>Before you pick up a single sheet of drywall, walk the room and inspect the framing. This step takes 10 minutes and can save hours of rework. Once drywall is on the wall, fixing framing problems is very expensive.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">What to Look For</h4>
        <p><strong>Missing backing at seams:</strong> Every edge of a drywall sheet must land on a stud or a piece of blocking. If two sheets meet in mid-air with nothing behind them, the seam will crack. Add blocking before you hang.</p>
        <p><strong>Blind corners:</strong> A standard inside corner has two walls meeting at 90 degrees. The problem is that the drywall on the second wall needs something to screw into at the corner — and often the framing only supports the first wall. You need to add a stud or a piece of backing so both sheets have solid support. This is called a <strong>blind corner backer</strong>. Without it, the corner will flex, crack, and look terrible after finishing.</p>
        <p><strong>Bowed or twisted studs:</strong> Run a long straightedge or string line along the wall. Any stud that sticks out more than 1/4" from the plane of the wall will create a hump in your finished drywall. Plane it down, sister a straight stud beside it, or use resilient channel (covered in Section 8).</p>
        <p><strong>Framing at 16" or 24" on centre:</strong> Confirm the stud spacing. Standard is 16" OC (on centre) for walls and 16" OC for ceilings. Some older framing or commercial work uses 24" OC. This affects your screw pattern.</p>
        <p><strong>Blocking for fixtures:</strong> Confirm blocking is in place for anything that will be mounted to the wall — grab bars, heavy mirrors, TV mounts, cabinets. Drywall alone cannot hold these items.</p>

        <WarningBox title="Blind corners are the most missed framing issue">
          On every inside corner, look at both walls. One wall will have a stud right in the corner. The other wall needs backing added so its edge sheet has something to fasten to. If you skip this, the corner will fail.
        </WarningBox>

        <TipBox title="Mark your studs before you hang">
          Use a pencil or chalk line to mark the centre of every stud on the floor and ceiling before the first sheet goes up. This makes it much faster to find studs when driving screws and prevents missed fasteners.
        </TipBox>
      </div>
    ),
  },
  {
    id: 4,
    title: "Ceiling First — Squaring Off and Hanging Order",
    icon: "⬆️",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>The rule in drywall is always <strong>ceiling first, then walls</strong>. The wall sheets will butt up tight against the ceiling sheets and help support them from below. If you do walls first, you have nothing to hold the ceiling sheets while you fasten them.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Direction Across the Framing</h4>
        <p>Always hang drywall sheets <strong>perpendicular to the framing</strong> — meaning the long edge of the sheet runs across the joists or studs, not parallel with them. This creates a stronger wall because each sheet spans multiple framing members. It also reduces the number of vertical seams, which are the hardest to finish invisibly.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Squaring Off the First Sheet</h4>
        <p>The first sheet you hang on a ceiling or wall sets the pattern for every sheet that follows. If it is crooked, every sheet after it will be crooked too. Here is how to square it:</p>
        <p>On the ceiling, snap a chalk line at 48" from one wall (the width of one sheet). Your first row of sheets should land right on that line. Check that the line is parallel to the opposite wall — if the room is out of square, you will need to adjust. It is better to split the difference than to have a large tapered cut at one end.</p>
        <p>On walls, start from a corner. Use a level to make sure your first sheet is plumb (perfectly vertical). Do not trust the corner — corners are rarely perfectly square.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Using a Drywall Lift for Ceilings</h4>
        <p>Hanging ceiling drywall by hand is exhausting and dangerous. A drywall lift (also called a panel lift or deadman) holds the sheet up against the ceiling joists while you drive screws. It is one of the most important tools on a drywall job.</p>

        <VideoEmbed videoId="VkO2Py5_edc" title="How to Install Ceiling Drywall Using a Panel Lift" />
        <VideoEmbed videoId="VQIMaR7hWtM" title="How to Assemble and Use a Drywall Lift" />

        <TipBox title="Stagger your seams">
          Never line up the seams of adjacent rows. Offset each row by at least 4 feet (half a sheet). This makes the wall much stronger and the seams much easier to finish.
        </TipBox>
      </div>
    ),
  },
  {
    id: 5,
    title: "Screw Patterns — Walls vs. Ceilings",
    icon: "🔩",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>Screws hold the drywall to the framing. Too few screws and the sheet will flex and crack. Too many and you waste time. The wrong depth and the screw will either pull through the paper or sit proud of the surface and cause a bump under the mud.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Standard Screw Spacing</h4>
        <Table
          headers={["Location", "Edge Screws", "Field Screws", "Notes"]}
          rows={[
            ["Walls (16\" OC framing)", "8\" apart on edges", "16\" apart in field", "Field = middle of sheet, not at edges"],
            ["Ceilings (16\" OC framing)", "8\" apart on edges", "12\" apart in field", "Closer spacing because gravity works against you"],
            ["Walls (24\" OC framing)", "8\" apart on edges", "12\" apart in field", "Tighter field spacing for wider stud spacing"],
            ["Glued walls", "16\" apart on edges", "No field screws needed", "Adhesive does the work — screws just hold while it sets"],
          ]}
        />

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Setting the Right Screw Depth</h4>
        <p>The screw head must sit just below the surface of the drywall paper — creating a tiny dimple that can be filled with mud. This is called <strong>setting the screw</strong>. A properly set screw:</p>
        <p>✔ Sits just below the paper surface (you can feel the dimple with your finger)</p>
        <p>✔ Does NOT break through the paper (the paper is what holds the screw in)</p>
        <p>✔ Does NOT sit proud of the surface (will create a bump under the mud)</p>

        <WarningBox title="How to spot a screw that will pop">
          A screw driven too deep tears through the paper face of the drywall. Once the paper is broken, the screw has lost most of its holding power. Over time — especially with seasonal wood movement — that screw will push back out through the wall. This is called a <strong>nail pop</strong> (even when it is a screw). Run your hand along the surface after screwing. Any screw you can feel as a bump or a rough spot needs to be fixed: drive a new screw 2 inches away, then drive the bad screw slightly deeper to recess it, and fill both dimples with mud.
        </WarningBox>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Glued Drywall Method</h4>
        <p>On walls (not ceilings), you can apply a bead of <strong>construction adhesive</strong> (PL Premium or equivalent) to each stud before hanging the sheet. This method reduces the number of screws needed, speeds up finishing because there are fewer dimples to fill, and creates a stronger, quieter wall. Apply a 3/8" bead in a serpentine pattern down each stud. Hang the sheet and press firmly, then fasten with screws at the edges only. The adhesive sets overnight.</p>

        <TipBox title="Use a drywall screw gun, not a drill">
          A drywall screw gun has a depth-sensitive clutch that automatically stops driving when the screw reaches the right depth. A regular drill does not — and it is very easy to overdrive screws with a drill. If you must use a drill, set the clutch to a low torque setting and test on a scrap piece first.
        </TipBox>
      </div>
    ),
  },
  {
    id: 6,
    title: "Cutting Drywall — Score and Snap, and the Rotozip",
    icon: "✂️",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>There are two main ways to cut drywall: the score-and-snap method for straight cuts, and a rotary tool (Rotozip) for cutouts around electrical boxes, outlets, and switches.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Score and Snap (Straight Cuts)</h4>
        <p>Use a drywall T-square and a utility knife. Score the paper face deeply along your cut line — one firm pass is enough. Then snap the sheet away from you along the score line. The gypsum core will break cleanly. Finally, cut the paper on the back side to separate the piece. Clean up the edge with a rasp or your knife if needed.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Using a Rotozip for Electrical Boxes</h4>
        <p>A Rotozip (or any rotary cut-out tool with a drywall bit) is the fastest and most accurate way to cut out electrical boxes, outlets, and switches after the sheet is hung. Here is the process:</p>
        <p><strong>Step 1:</strong> Mark the centre of each electrical box on the face of the stud before hanging the sheet. Some crews use a dab of lipstick or chalk on the box edges to transfer the outline to the sheet.</p>
        <p><strong>Step 2:</strong> Hang the sheet over the boxes. The boxes are now hidden behind the drywall.</p>
        <p><strong>Step 3:</strong> Plunge the Rotozip bit into the drywall near the centre of where the box is. Move the bit until it hits the plastic or metal edge of the box.</p>
        <p><strong>Step 4:</strong> Follow the outside edge of the box all the way around. The tool rides along the box edge as a guide — keep the bit pressed against the box edge as you cut.</p>

        <WarningBox title="Rotozip safety — always wear eye protection">
          The Rotozip throws fine drywall dust at high speed. Always wear safety glasses and a dust mask. Keep the tool moving — stopping in one spot can cause the bit to overheat and break. Never plunge through drywall without knowing what is behind it.
        </WarningBox>

        <VideoEmbed videoId="Rrr2J_pBDtk" title="How to Cut Drywall Around Electrical Boxes with a Rotozip" />
        <VideoEmbed videoId="7VpzUYln8g4" title="How to Cut Out Electric Boxes in Drywall" />
      </div>
    ),
  },
  {
    id: 7,
    title: "Carrying Drywall Safely",
    icon: "💪",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>A standard 4×8 sheet of 1/2" drywall weighs about 54 lbs (25 kg). A 4×12 sheet of 5/8" weighs over 100 lbs (45 kg). Carrying drywall incorrectly is one of the most common causes of back injuries on a job site.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Two-Person Carry</h4>
        <p>Always carry full sheets with two people when possible. Stand the sheet on its long edge (vertical). One person at each end. Grip the bottom edge with both hands and lean the sheet slightly toward you. Walk with the sheet vertical — never flat. Keep your back straight and lift with your legs.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">One-Person Carry (Short Distances Only)</h4>
        <p>Stand the sheet on its long edge. Lean it against your body at about a 70-degree angle. Use a drywall carrying handle (a simple hook tool) to grip the bottom edge. Keep the sheet close to your body. This is only practical for short distances — use a panel cart for anything more than a few steps.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Panel Cart</h4>
        <p>For moving multiple sheets or moving sheets long distances, use a panel cart (also called an A-frame cart). Stack sheets on the cart, strap them if needed, and roll them to where they are needed. This is the right tool for loading out a job site.</p>

        <WarningBox title="Never carry drywall flat">
          Carrying a sheet flat (horizontal) puts enormous stress on the sheet and on your back. The sheet can crack in the middle, and the awkward position makes back injury very likely. Always carry sheets on edge, vertical.
        </WarningBox>

        <TipBox title="Lite drywall is worth it on ceilings">
          Ultralight or Lite drywall is the same thickness and performance as standard but weighs about 25% less. On ceilings — where you are lifting sheets overhead — this makes a real difference in fatigue and safety. Use it whenever it is available.
        </TipBox>
      </div>
    ),
  },
  {
    id: 8,
    title: "Uneven Framing — Resilient Channel and Other Options",
    icon: "📏",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>In restoration work, you will often encounter framing that is not perfectly flat. Old houses settle. Studs warp and twist. Sometimes the framing was never straight to begin with. When the framing is too uneven to drywall directly, you have options.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Option 1 — Furring Strips</h4>
        <p>Nail or screw thin strips of wood (1×3 or 1×4 furring) horizontally across the studs. Shim the furring strips to create a flat plane. Then screw the drywall to the furring. This is the simplest fix for minor unevenness.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Option 2 — Resilient Channel (RC-1)</h4>
        <p>Resilient channel is a thin metal channel that is screwed to the studs horizontally. The drywall is then screwed to the channel — NOT to the studs. The channel flexes slightly, which does two things: it creates a flat surface for the drywall even when the studs are uneven, and it isolates the drywall from the framing to reduce sound transmission.</p>
        <p>Resilient channel is the right choice when you need both a flat surface AND better soundproofing — common in restoration work between units or near mechanical rooms.</p>

        <WarningBox title="The critical mistake with resilient channel">
          If any screw accidentally goes through the channel and into the stud behind it, you have created a "short circuit" — the channel is now rigidly connected to the framing and loses all its sound-dampening benefit. Every screw must go into the channel only, not through it into the stud. This is called <strong>short-circuiting the channel</strong> and is a very common and costly mistake.
        </WarningBox>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Option 3 — Hat Channel (Cold-Formed Steel)</h4>
        <p>Hat channel is a Z-shaped or hat-shaped steel channel used in commercial work and some residential applications. It is stronger than resilient channel and better for larger spans. It works the same way — screwed to the framing, drywall screwed to the channel.</p>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Option 4 — Sister a New Stud</h4>
        <p>If only one or two studs are badly bowed, the simplest fix is to nail a straight new stud right beside the bad one. The new stud creates a flat surface and the bad stud is no longer a problem. This is called <strong>sistering</strong>.</p>

        <Table
          headers={["Problem", "Best Fix"]}
          rows={[
            ["1–2 bowed studs", "Sister a straight stud beside each bad one"],
            ["Whole wall slightly uneven", "Furring strips shimmed flat"],
            ["Wall needs to be flat AND quiet", "Resilient channel (RC-1)"],
            ["Commercial or heavy-duty application", "Hat channel"],
          ]}
        />
      </div>
    ),
  },
  {
    id: 9,
    title: "Failure Points — What Is Not Good Enough",
    icon: "⚠️",
    content: (
      <div className="space-y-4 text-sm leading-relaxed text-[oklch(0.85_0.005_260)]">
        <p>In drywall hanging, the standard is simple: the sheet must be flat, tight to the framing, and fully supported at every edge. Anything less is a failure point. Here is what to watch for — and the rule that applies to all of them:</p>

        <div className="bg-[oklch(0.62_0.2_240)]/5 border border-primary/20 rounded-lg p-4 my-4">
          <p className="font-bold text-[oklch(0.62_0.2_240)] text-base">The Golden Rule of Drywall Hanging</p>
          <p className="text-sm text-[oklch(0.85_0.005_260)] mt-1">Replacing a sheet is always faster and cheaper than trying to patch and fill a bad one. If a sheet is damaged, badly cut, or improperly hung — pull it and replace it. Do not try to save it with mud.</p>
        </div>

        <h4 className="font-semibold text-base text-[oklch(0.85_0.005_260)] mt-4">Common Failure Points</h4>

        <WarningBox title="1 — Screws driven too deep (paper torn)">
          A screw that breaks through the paper face has lost its holding power. It will eventually pop. Fix: drive a new screw 2" away from the bad one, then recess the bad screw slightly and fill both with mud.
        </WarningBox>

        <WarningBox title="2 — Sheet edges with no backing">
          Every edge of every sheet must land on a stud or blocking. A floating edge will flex, crack at the seam, and never finish properly. Fix: add blocking before hanging. If already hung, remove the sheet, add blocking, rehang.
        </WarningBox>

        <WarningBox title="3 — Blind corners without backing">
          The most commonly missed framing issue. The second wall at every inside corner needs a backer stud so its edge sheet has something to fasten to. Without it, the corner will crack. Fix: add a backer stud before hanging.
        </WarningBox>

        <WarningBox title="4 — Gaps larger than 1/8 inch between sheets">
          Small gaps at seams are normal and expected. Large gaps (more than 1/8 inch) cannot be filled with mud alone — the mud will crack and fall out. Fix: recut the sheet for a tighter fit, or use a setting-type compound (not all-purpose) to bridge small gaps.
        </WarningBox>

        <WarningBox title="5 — Drywall touching the floor">
          Drywall must be held half an inch off the floor. If it sits on the floor, it will wick moisture from the concrete or subfloor and deteriorate from the bottom up. Use drywall lifters (small plastic wedges) to hold the sheet up while fastening.
        </WarningBox>

        <WarningBox title="6 — Wrong drywall type for the location">
          Standard drywall in a garage (should be Type X), regular board behind a tile shower (should be cement board), or standard board in a high-humidity bathroom (should be moisture-resistant). These are code violations and will fail inspection.
        </WarningBox>

        <WarningBox title="7 — Seams aligned between rows">
          If the seams of two adjacent rows line up vertically, the wall is structurally weak at that line and the seams will crack. Always stagger seams by at least 4 feet between rows.
        </WarningBox>

        <VideoEmbed videoId="J8goDX_oRUU" title="The Basics of Hanging Drywall — Common Mistakes" />
      </div>
    ),
  },
];

export default function DrywallModule() {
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
            <img src={WINMAR_LOGO} alt="WINMAR" className="h-8 w-auto object-contain" />
            <span className="text-sm font-semibold text-[oklch(0.85_0.005_260)] hidden sm:inline">Module 2 — Drywall Installation</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-[oklch(0.55_0.01_260)]">
              <MapPin className="w-3 h-3" />
              <span>MB · SK · AB</span>
            </div>
            <Link href="/quiz/2">
              <button className="inline-flex items-center gap-1.5 bg-[oklch(0.62_0.2_240)] text-[oklch(0.62_0.2_240)]-foreground text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[oklch(0.62_0.2_240)]/90 transition-colors">
                <ClipboardList className="w-3 h-3" />
                Take Quiz
              </button>
            </Link>
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-border">
          <div className="h-full bg-[oklch(0.62_0.2_240)] transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "280px" }}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${DRYWALL_HERO})` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/70 to-transparent" />
        <div className="relative container flex flex-col justify-center py-14" style={{ minHeight: "280px" }}>
          <div className="max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-300 mb-2">Module 02</p>
            <h1 className="text-3xl md:text-4xl font-bold text-[oklch(0.98_0_0)] mb-2" style={{ fontFamily: "var(--font-display)" }}>
              Drywall Installation
            </h1>
            <p className="text-blue-100 text-lg mb-3">Hang Only — Walls & Ceilings</p>
            <p className="text-blue-200 text-sm leading-relaxed">
              Learn how to hang drywall correctly the first time. This module covers everything from choosing the right board to the failure points that will cost you time and money.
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
          <span className={`font-semibold ${progress === 100 ? "text-green-600" : "text-[oklch(0.62_0.2_240)]"}`}>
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
                {/* Section header */}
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

                {/* Section content */}
                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-[oklch(0.25_0.03_260)]">
                    <div className="pt-4">{section.content}</div>
                    <div className="mt-6 flex items-center justify-between border-t border-[oklch(0.25_0.03_260)] pt-4">
                      <button
                        onClick={() => toggleRead(section.id)}
                        className={`inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                          isRead
                            ? "bg-green-100 text-[oklch(0.55_0.18_155)] hover:bg-green-200"
                            : "bg-[oklch(0.62_0.2_240)]/10 text-[oklch(0.62_0.2_240)] hover:bg-[oklch(0.62_0.2_240)]/20"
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
          <div className="bg-[oklch(0.62_0.2_240)] rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-[oklch(0.98_0_0)] mb-2" style={{ fontFamily: "var(--font-display)" }}>
              Ready to Test Your Knowledge?
            </h2>
            <p className="text-blue-100 mb-6 text-sm">
              You have covered all 9 sections of drywall hanging. Take the digital quiz for instant results, or print the test for a pen-and-paper option.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/quiz/2">
                <button className="inline-flex items-center gap-2 bg-[oklch(0.10_0.02_260)] text-[oklch(0.62_0.2_240)] font-semibold px-8 py-3 rounded-lg hover:bg-[oklch(0.10_0.02_260)]/90 transition-colors">
                  Take Digital Quiz
                  <ChevronRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/test/2">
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
