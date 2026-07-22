import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Why Structural Identification Matters",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">One of the most important skills in restoration work is knowing which walls and beams are structural — meaning they carry the weight of the building — and which ones are not. Removing a load-bearing wall or beam without proper support can cause floors to sag, walls to crack, and in serious cases, the structure to collapse.</p>
        <p className="text-foreground leading-relaxed">In restoration, you will often be asked to remove damaged walls, ceilings, and floors. Before any demolition, you must identify what is structural and put temporary supports in place. This module gives you the knowledge to recognize structural elements and understand when to stop and call your supervisor or an engineer.</p>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="font-semibold text-red-800 mb-1">Golden Rule</p>
          <p className="text-sm text-red-700">When in doubt — do not remove it. It is always better to ask and be wrong than to remove a structural member and cause serious damage or injury. There is no shame in stopping and calling your supervisor.</p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "How to Identify a Load-Bearing Wall",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">A load-bearing wall carries the weight of the structure above it and transfers that load down to the foundation. Non-load-bearing (partition) walls only divide space and carry their own weight. Here are the key indicators to look for.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-800 mb-2">Likely Load-Bearing</p>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• Runs perpendicular to floor joists</li>
              <li>• Located near the centre of the house</li>
              <li>• Has a wall, post, or column directly below it in the basement</li>
              <li>• Has a beam or post directly above it in the attic</li>
              <li>• Exterior walls (almost always load-bearing)</li>
              <li>• Wall sits on top of a beam in the floor</li>
            </ul>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="font-semibold text-green-800 mb-2">Likely Non-Load-Bearing</p>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Runs parallel to floor joists</li>
              <li>• Nothing above or below it in the structure</li>
              <li>• Interior wall that only divides rooms</li>
              <li>• Sits on a concrete slab with no beam below</li>
              <li>• Has no wall or post below it in the basement</li>
            </ul>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Important</p>
          <p className="text-sm text-amber-700">These are indicators, not guarantees. The only way to be certain is to trace the load path through the entire structure or have an engineer assess it. Always confirm with your supervisor before removing any wall.</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Identifying Structural Beams",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Structural beams are horizontal members that span between posts, columns, or walls and carry the load of the floor or roof above. They are typically larger than regular framing lumber and are often visible in basements, garages, and open-concept spaces.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Beam Type</th><th className="text-left px-4 py-3">Appearance</th><th className="text-left px-4 py-3">Where Found</th></tr></thead>
            <tbody>
              {[
                ["Built-up lumber beam","Multiple 2x members nailed together (e.g., 3-ply 2x10)","Basement, main floor — spans between foundation walls or posts"],
                ["LVL (Laminated Veneer Lumber)","Smooth, engineered wood — looks like plywood layers","Headers, long spans — stronger than solid lumber"],
                ["Steel I-beam (W-beam)","Steel H or I shape — often painted grey or red","Basements, garages, commercial — spans long distances"],
                ["Glulam beam","Laminated wood layers, often curved or straight","Exposed beams in open-concept spaces, garages"],
                ["PSL (Parallel Strand Lumber)","Strands of wood glued together — dense, dark appearance","Posts and columns, long-span beams"],
              ].map(([t,a,w],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{a}</td><td className="px-4 py-3 text-muted-foreground">{w}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Erecting Temporary Supporting Walls",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Before removing a load-bearing wall or beam, you must erect temporary supporting walls (also called shoring walls or temp walls) to carry the load while the permanent structure is removed and replaced. Temporary walls must be strong enough to carry the full load and must be properly positioned to transfer that load to the floor below.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1. Plan the shoring","Determine where the load is coming from and where it needs to go. Temp walls must be placed close to (but not on) the wall being removed."],
                ["2. Protect the floor","Place plywood on the floor under the temp wall to spread the load and protect flooring."],
                ["3. Build the temp wall","Frame a wall with 2x4 or 2x6 studs at 16\" OC — top and bottom plates, studs every 16 inches."],
                ["4. Install snugly","The temp wall must be tight to the ceiling. Use shims if needed to ensure full contact — a loose temp wall carries no load."],
                ["5. Brace the temp wall","Diagonal bracing prevents the temp wall from tipping. Brace it to the floor or an adjacent wall."],
                ["6. Work safely","Never remove the structural member until the temp wall is fully in place and confirmed to be carrying the load."],
                ["7. Remove temp wall last","Leave the temp wall in place until the new permanent beam or header is fully installed and bearing on its supports."],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Reading the Load Path",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">The load path is the route that gravity takes through a building — from the roof, down through the floors, walls, and beams, to the foundation. Understanding the load path helps you identify which elements are structural and which are not.</p>
        <p className="text-foreground leading-relaxed">Think of it like a chain: the roof load goes into the trusses, the trusses bear on the exterior walls, the exterior walls transfer the load to the foundation. If there is a beam in the basement, it is carrying something above it. Follow the chain from top to bottom to understand what is structural.</p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-2">Load Path Checklist</p>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>1. Start at the roof — what is the roof bearing on?</li>
            <li>2. Follow the load down through each floor level</li>
            <li>3. Identify all beams and what they are bearing on</li>
            <li>4. Trace down to the foundation — where does the load end up?</li>
            <li>5. Any wall or beam in that chain is structural</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "When to Call an Engineer",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Some structural decisions require a professional engineer (P.Eng.) to assess and design. Engineers calculate the exact loads and specify the correct beam size, post size, and connection details. In restoration work, you should always involve an engineer in the following situations.</p>
        <div className="space-y-3">
          {[
            {t:"Any load-bearing wall removal",d:"If you are removing a wall that you believe is load-bearing, an engineer must specify the replacement beam size and bearing requirements."},
            {t:"Damaged structural members",d:"Fire, water, or insect damage to beams, posts, or joists must be assessed by an engineer before repair or replacement."},
            {t:"Adding new openings in load-bearing walls",d:"New doors or windows in load-bearing walls require engineered headers sized for the specific load and span."},
            {t:"Foundation concerns",d:"Any cracks, movement, or settling in the foundation must be assessed by an engineer before any work proceeds."},
            {t:"Jacking or levelling a structure",d:"Any operation that involves lifting or moving the structure requires engineering oversight."},
          ].map((item,i)=>(
            <div key={i} className="bg-card border border-border rounded-xl p-4">
              <p className="font-semibold text-foreground mb-1">{item.t}</p>
              <p className="text-sm text-muted-foreground">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: "Failure Points — What Goes Wrong",
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          {[
            {t:"Removing a Wall Without Checking",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"The most dangerous mistake in restoration. Always identify whether a wall is load-bearing before touching it. The consequences of removing a structural wall without support can be catastrophic."},
            {t:"Temp Wall Not Tight to Ceiling",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"A temp wall that is loose or not fully in contact with the ceiling carries no load. Use shims to ensure full contact before removing any structural member."},
            {t:"Temp Wall Placed Too Far Away",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Temp walls must be close to the wall being removed — typically within 24 inches. Placing them too far away causes the floor joists to deflect and can damage finishes above."},
            {t:"Not Protecting the Floor Under Temp Wall",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"The concentrated load of a temp wall can damage flooring and the subfloor. Always place plywood under the temp wall to spread the load."},
          ].map((item,i)=>(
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
  { title: "How to Identify and Remove a Load Bearing Wall", videoId: "y6YVBy-1hjQ", desc: "This Old House expert explains load-bearing walls, how to identify them, and safe removal." },
  { title: "Remove a Load Bearing Wall and Install a Beam", videoId: "48mJz3N8wis", desc: "Complete process of removing a load-bearing wall and installing an LVL beam with temporary shoring." },
  { title: "How to Identify a Load Bearing Wall", videoId: "keDjhCqQu5o", desc: "Clear explanation of how to determine if a wall is load-bearing or non-load-bearing." },
  { title: "Fastest Ways to Tell If a Wall Is Load Bearing", videoId: "AUuJt_bqb_g", desc: "Quick visual methods for identifying load-bearing walls before any demolition." },
  { title: "How To Remove A Load Bearing Wall", videoId: "V5KTQX2-34I", desc: "Step-by-step removal of a load-bearing wall with proper shoring and beam installation." }
];

export default function StructuralModule() {
  return (
    <ModuleTemplate
      moduleId="m06"
      moduleNumber="06"
      moduleTitle="Structural Identification"
      moduleSubtitle="Load-Bearing Walls, Beams & Temporary Support"
      moduleDescription="Learn how to identify structural elements in residential buildings, understand load paths, and safely erect temporary supporting walls before demolition. This module covers load-bearing wall identification, structural beam types, temporary shoring, and when to call an engineer."
      heroColor="bg-stone-700"
      prevLink={{ href: "/module/m05", label: "Steel Stud Framing" }}
      nextLink={{ href: "/module/m07", label: "Rough-In Plumbing" }}
      sections={sections}
      videos={videos}
    />
  );
}
