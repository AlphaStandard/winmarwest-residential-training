import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "What Is Basement and Slab Work?",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Basement and slab work covers everything that happens at the lowest level of a building — from pouring a new concrete floor to jacking up a house that has settled unevenly. In restoration work, you will often be called in after water damage, foundation failure, or structural settling has affected the basement or slab. Understanding what was done originally — and what went wrong — helps you fix it correctly.</p>
        <p className="text-foreground leading-relaxed">In Manitoba, Saskatchewan, and Alberta, the freeze-thaw cycle is one of the biggest causes of basement problems. Soil expands when it freezes and contracts when it thaws. Over many years, this movement can shift foundations, crack slabs, and cause uneven floors. Knowing how to identify and address these issues is a core skill in residential restoration.</p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-1">Why This Matters in Restoration</p>
          <p className="text-sm text-blue-700">Many restoration projects start with a flooded or damaged basement. Before any finishing work can begin, the structure must be sound, level, and dry. Skipping this step leads to callbacks and failed work.</p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Jacking and Levelling a House",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">When a house settles unevenly, floors become sloped, doors stick, and cracks appear in walls and ceilings. Jacking and levelling is the process of lifting the structure back to level using hydraulic jacks and then supporting it permanently with new posts, beams, or piers.</p>
        <p className="text-foreground leading-relaxed">This work is almost always done by a structural specialist or engineer. As a restoration worker, you need to understand the process so you can work safely around it and recognize when it is needed.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">What Happens</th></tr></thead>
            <tbody>
              {[["1. Assess", "Engineer or specialist identifies which areas have settled and by how much"],["2. Excavate or access", "Access is created to reach the foundation or posts that need lifting"],["3. Jack slowly", "Hydraulic jacks are placed and the structure is lifted very slowly — never more than 1/8 inch per day to avoid cracking"],["4. Install support", "New posts, beams, or helical piers are installed to hold the structure at the correct height"],["5. Backfill and finish", "Any excavation is filled and compacted, then interior work can proceed"]].map(([s,w],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{s}</td><td className="px-4 py-3 text-muted-foreground">{w}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="font-semibold text-red-800 mb-1">Safety Warning</p>
          <p className="text-sm text-red-700">Never jack a structure without engineering direction. Lifting too fast or in the wrong location can cause catastrophic structural failure. This work requires a structural engineer&apos;s assessment and often a permit.</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Replacing or Adding a Cement Basement",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Sometimes a house has no basement — just a crawlspace or slab — and the homeowner wants a full basement added. Other times, an existing basement needs to be completely rebuilt because of severe damage. This is called underpinning or basement lowering.</p>
        <p className="text-foreground leading-relaxed">The process involves excavating soil from under the existing foundation in sections, pouring new concrete footings and walls in those sections, and then repeating until the entire perimeter is done. This is highly specialized work that requires engineering drawings and permits in all three provinces.</p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">What You Will See on Site</p>
          <p className="text-sm text-amber-700">As a restoration worker, you may be involved in the finishing stages after the concrete work is done — installing drainage, waterproofing, insulation, and framing. Always confirm the concrete has fully cured (minimum 28 days) before applying waterproofing or framing against it.</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Backfilling and Compaction",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">After any excavation around a foundation, the soil must be put back correctly. This is called backfilling. If it is done wrong, the soil settles over time and pulls away from the foundation, creating gaps where water can pool and eventually enter the basement.</p>
        <p className="text-foreground leading-relaxed">Proper backfill uses granular material (gravel or crushed stone) close to the foundation wall, then native soil on top. The soil must be compacted in layers — typically 6 to 8 inch lifts — using a plate compactor or jumping jack compactor. Each layer is compacted before the next is added.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="font-semibold text-green-800 mb-2">Correct Backfill</p>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Granular fill next to foundation</li>
              <li>• Compacted in 6-8 inch layers</li>
              <li>• Slopes away from house</li>
              <li>• No large rocks or frozen soil</li>
              <li>• Weeping tile not blocked</li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-800 mb-2">Common Mistakes</p>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• Dumping all soil at once — no compaction</li>
              <li>• Using frozen or clay-heavy soil</li>
              <li>• Backfilling before waterproofing is done</li>
              <li>• Covering weeping tile with fine soil</li>
              <li>• Not sloping away from foundation</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Basement Waterproofing Methods",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Waterproofing a basement means creating a barrier that stops water from entering through the walls or floor. There are two main approaches: exterior waterproofing (done from outside during excavation) and interior waterproofing (done from inside the basement). Exterior is always preferred because it stops water before it reaches the wall.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Method</th><th className="text-left px-4 py-3">Applied Where</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[["Spray-applied membrane","Exterior wall","Rubber-asphalt compound sprayed on — most common new construction"],["Sheet membrane","Exterior wall","Pre-formed rubber sheets adhered to wall — very durable"],["Dimple mat (Delta board)","Over exterior membrane","Creates drainage plane so water runs down to weeping tile"],["Crystalline waterproofing","Interior or exterior","Chemical reaction fills pores in concrete permanently"],["Interior drain system","Interior floor perimeter","Catches water that enters and routes to sump — last resort"],["Hydraulic cement","Interior cracks","Plugs active leaks — temporary fix only, not a long-term solution"]].map(([m,a,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{m}</td><td className="px-4 py-3 text-muted-foreground">{a}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Concrete Slab Floors — Pouring and Curing",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">A concrete slab floor is poured directly on a prepared gravel base inside the foundation. In basements, the slab is typically 3.5 to 4 inches thick. Before pouring, a vapour barrier (6-mil poly) is placed on the gravel to stop ground moisture from coming up through the slab.</p>
        <p className="text-foreground leading-relaxed">Concrete must cure properly to reach full strength. The NBC requires a minimum compressive strength of 20 MPa for basement slabs exposed to freeze-thaw conditions. Curing takes a minimum of 28 days for full strength, though the slab can be walked on after about 24 to 48 hours.</p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Key Rule for Restoration Workers</p>
          <p className="text-sm text-amber-700">Never apply floor coverings, glue, or coatings to a new concrete slab until it has fully cured and moisture-tested below acceptable levels. Moisture trapped under flooring causes adhesive failure, mold, and flooring failure. Use a calcium chloride moisture test or a concrete moisture meter before proceeding.</p>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: "Window Wells and Drainage",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Window wells allow natural light into below-grade basement windows while holding back the surrounding soil. They must be installed correctly or they become a direct path for water into the basement.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="font-semibold text-green-800 mb-2">Correct Installation</p>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Well extends 4 inches above grade</li>
              <li>• Minimum 6 inches of gravel at bottom</li>
              <li>• Gravel connects to weeping tile or drains freely</li>
              <li>• Well anchored to foundation wall</li>
              <li>• Cover installed to keep rain out</li>
              <li>• Sealed at wall with waterproof caulk</li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-800 mb-2">Failure Points</p>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• No gravel — water pools and leaks in</li>
              <li>• Well sits below grade — soil falls in</li>
              <li>• No cover — fills with rain and debris</li>
              <li>• Not anchored — shifts away from wall</li>
              <li>• Gravel clogged with dirt over time</li>
              <li>• Gap between well and foundation wall</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    title: "Failure Points — What Goes Wrong",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Basement and slab problems are among the most expensive repairs in residential construction. Here are the most common failure points you will encounter in restoration work.</p>
        <div className="space-y-3">
          {[{t:"Improper Compaction",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Soil that is not properly compacted settles over years, pulling away from the foundation and creating voids where water collects. Always compact in layers."},
          {t:"Waterproofing Applied to Wet or Dirty Surface",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Waterproofing membranes will not bond to wet, dirty, or dusty concrete. The surface must be clean, dry, and free of form oil before any membrane is applied."},
          {t:"Slab Poured Without Vapour Barrier",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Ground moisture will wick up through concrete indefinitely if there is no vapour barrier below the slab. This causes efflorescence, mold under flooring, and adhesive failure."},
          {t:"Backfill Done Before Concrete Cures",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Backfilling against a new foundation wall before the concrete has adequate strength can cause the wall to bow or crack. Wait for the engineer&apos;s approval before backfilling."},
          {t:"No Drainage at Window Wells",c:"bg-blue-50 border-blue-200",tc:"text-blue-800",dc:"text-blue-700",d:"Window wells without gravel drainage fill with water during rain events and route that water directly into the basement through the window frame or foundation wall."}].map((item,i)=>(
            <div key={i} className={`${item.c} border rounded-xl p-4`}>
              <p className={`font-semibold ${item.tc} mb-1`}>{item.t}</p>
              <p className={`text-sm ${item.dc}`}>{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

const videos: ModuleVideo[] = [
  { title: "How to Jack Up A House and Build a Foundation", videoId: "3SOGdXi0_zQ", desc: "Complete process of lifting an existing house and building a new foundation underneath it." },
  { title: "Jacking Up A House To Level", videoId: "V7zHPk84dQ8", desc: "How to use hydraulic jacks to level a house that has settled unevenly." },
  { title: "Foundation Leveling From Start to Finish", videoId: "MtlUR0_isDQ", desc: "Full process of leveling a concrete slab foundation, from assessment to completion." },
  { title: "Complete Foundation Waterproofing", videoId: "oRXnzf7Q8yc", desc: "Step-by-step waterproofing guide including drainage, membrane, and backfill." },
  { title: "Exterior Foundation Waterproofing", videoId: "14CL2hDMFF4", desc: "Exterior waterproofing methods to prevent water from entering a basement." },
  { title: "Drain Tile and Foundation Drainage", videoId: "DxQGEOQFRnE", desc: "How drain tile systems work and why they are critical for basement protection." }
];

export default function BasementModule() {
  return (
    <ModuleTemplate
      moduleId="m02"
      moduleNumber="02"
      moduleTitle="Basement & Slab Work"
      moduleSubtitle="Jacking, Levelling, Backfill & Compaction"
      moduleDescription="Learn how basement and slab work is done in Canadian residential construction. This module covers jacking and levelling, adding or replacing a cement basement, backfilling and compaction, waterproofing, window wells, and what goes wrong when these steps are skipped."
      heroColor="bg-slate-700"
      prevLink={{ href: "/module/m01", label: "Foundation Knowledge" }}
      nextLink={{ href: "/module/m03", label: "Crawlspace Systems" }}
      sections={sections}
      videos={videos}
    />
  );
}
