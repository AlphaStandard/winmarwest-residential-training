import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Why Framing Matters",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Framing is the skeleton of a house. Every wall, floor, ceiling, and roof is supported by a framework of wood members. In restoration work, you will often need to remove and replace framing that has been damaged by water, fire, or insects. Understanding how framing works helps you recognize what is structural, what is safe to remove, and how to rebuild it correctly.</p>
        <p className="text-foreground leading-relaxed">In Manitoba, Saskatchewan, and Alberta, residential framing must meet the National Building Code of Canada (NBC) requirements. Most residential framing uses platform framing, where each floor is built as a platform before the next level is framed on top of it.</p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-1">Key Rule</p>
          <p className="text-sm text-blue-700">Before removing any framing member, confirm it is not load-bearing. Removing the wrong piece without proper support can cause the structure above to shift or collapse. When in doubt, ask your supervisor or an engineer.</p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Types of Lumber",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Not all lumber is the same. The type of wood and how it has been treated determines where it can be used safely. Using the wrong lumber in the wrong location is a code violation and can lead to structural failure or pest damage.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Lumber Type</th><th className="text-left px-4 py-3">Where It Is Used</th><th className="text-left px-4 py-3">Why</th></tr></thead>
            <tbody>
              {[
                ["Standard SPF (Spruce-Pine-Fir)","Interior walls, floor joists, ceiling framing","Structural, widely available, cost-effective for dry interior use"],
                ["Pressure-Treated (PT) — Brown/Green","Sill plates, deck framing, any wood touching concrete","Treated with preservatives to resist moisture and insects"],
                ["PT — Ground Contact rated","Posts in soil, bottom of retaining walls","Higher preservative level for direct soil contact"],
                ["Fire-Retardant Treated (FRT)","Attic framing near fire separations, some commercial applications","Slows ignition and flame spread — required in specific code applications"],
                ["Engineered Lumber (LVL, LSL, PSL)","Headers, beams, long-span floor joists","Stronger and more consistent than dimensional lumber for large spans"],
              ].map(([t,w,r],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{w}</td><td className="px-4 py-3 text-muted-foreground">{r}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="font-semibold text-red-800 mb-1">Critical Rule</p>
          <p className="text-sm text-red-700">Never use standard SPF lumber as a sill plate (the bottom plate that sits on concrete). It will absorb moisture, rot, and attract termites. Always use pressure-treated lumber anywhere wood contacts concrete or masonry.</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Studs, Plates, and Wall Framing",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">A standard wall frame consists of a bottom plate (sole plate), vertical studs, and a top plate (often doubled). Studs are the vertical members that carry the load from above and provide a surface to attach drywall, sheathing, and finishes.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Standard Stud Spacing</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>16 inches on centre (OC)</strong> — most common for load-bearing and exterior walls</li>
              <li>• <strong>24 inches OC</strong> — allowed for some non-load-bearing interior walls</li>
              <li>• <strong>12 inches OC</strong> — used for extra strength or heavy tile applications</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Wall Components</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Bottom plate</strong> — horizontal, sits on floor (PT if on concrete)</li>
              <li>• <strong>Top plate</strong> — horizontal, doubled on load-bearing walls</li>
              <li>• <strong>King stud</strong> — full-height stud beside an opening</li>
              <li>• <strong>Jack stud (trimmer)</strong> — shorter stud that supports the header</li>
              <li>• <strong>Header</strong> — beam over a door or window opening</li>
              <li>• <strong>Cripple studs</strong> — short studs above or below openings</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Headers Over Openings",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Every door and window opening in a load-bearing wall needs a header — a horizontal beam that carries the load from above and transfers it to the king studs on each side. Without a proper header, the weight from above will cause the opening to sag, doors and windows will stick, and the structure can fail.</p>
        <p className="text-foreground leading-relaxed">Header size depends on the width of the opening and the load above. The NBC provides span tables that specify the minimum header size for each situation. Common headers are built from two pieces of 2x lumber with a piece of 1/2-inch plywood sandwiched between them to make the header the same thickness as the wall.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Opening Width</th><th className="text-left px-4 py-3">Typical Header (single floor above)</th></tr></thead>
            <tbody>
              {[["Up to 3 ft","2 x 2x6 with 1/2\" plywood spacer"],["3 to 4 ft","2 x 2x8 with 1/2\" plywood spacer"],["4 to 6 ft","2 x 2x10 with 1/2\" plywood spacer"],["6 to 8 ft","2 x 2x12 or engineered lumber — consult span tables"]].map(([o,h],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{o}</td><td className="px-4 py-3 text-muted-foreground">{h}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Floor Joists and Sizing",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Floor joists are the horizontal members that support the floor above. They span between the foundation walls or beams and carry the weight of everything on the floor — furniture, people, and walls. Joist size and spacing are determined by the span (distance between supports) and the load they must carry.</p>
        <p className="text-foreground leading-relaxed">Common joist sizes are 2x8, 2x10, and 2x12, spaced 12, 16, or 24 inches on centre. Engineered I-joists (TJI joists) are now common in new construction because they are stronger, lighter, and more dimensionally stable than solid lumber — they do not warp, crown, or shrink.</p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Restoration Note</p>
          <p className="text-sm text-amber-700">When replacing damaged floor joists, match the size and spacing of the existing joists. If the existing joists are undersized for the span (a common problem in older homes), consult an engineer before replacing them in kind — the floor may need to be upgraded.</p>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Pre-Fabricated Trusses",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Most modern residential roofs use pre-fabricated trusses rather than stick-framed rafters. Trusses are engineered wood assemblies built in a factory and delivered to the job site ready to install. They are faster to install, stronger for their weight, and engineered to specific loads and spans.</p>
        <p className="text-foreground leading-relaxed">Trusses must never be cut, notched, or modified without the truss manufacturer&apos;s approval and an engineer&apos;s sign-off. Even a small cut to a truss chord or web member can cause the entire truss to fail. In restoration work, if a truss has been damaged by fire or water, it must be assessed by an engineer before any repair or replacement.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="font-semibold text-green-800 mb-2">Common Truss Types</p>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• <strong>Fink (W) truss</strong> — most common residential roof truss</li>
              <li>• <strong>Attic truss</strong> — creates usable attic space</li>
              <li>• <strong>Scissor truss</strong> — creates vaulted ceiling effect</li>
              <li>• <strong>Floor truss</strong> — replaces floor joists, allows mechanical runs</li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-800 mb-2">Never Do This</p>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• Cut or notch any truss member</li>
              <li>• Remove a truss web or chord</li>
              <li>• Drill large holes through truss members</li>
              <li>• Hang heavy loads from a single truss</li>
              <li>• Modify a truss without engineering approval</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: "Stairs Basics",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Stairs connect floor levels and must be built to strict code requirements for safety. The key measurements are the rise (vertical height of each step) and the run (horizontal depth of each step). The NBC requires a maximum rise of 200 mm (about 8 inches) and a minimum run of 235 mm (about 9.25 inches) for residential stairs.</p>
        <p className="text-foreground leading-relaxed">Stringers are the diagonal boards that support the stair treads. Most residential stairs use three stringers — two on the outside and one in the middle. In restoration work, damaged stringers must be replaced in kind, and the entire stair assembly must meet current code even if the original did not.</p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Code Requirement — MB, SK, AB</p>
          <p className="text-sm text-amber-700">Handrails are required on all stairs with more than 2 risers. The handrail must be graspable (round or oval profile) and between 865 mm and 965 mm high (34 to 38 inches). Guards (railings) are required on open sides of stairs and landings more than 600 mm above the floor below.</p>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    title: "Failure Points — What Goes Wrong",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Framing errors are serious because they affect the structural integrity of the entire building. Here are the most common mistakes in residential framing.</p>
        <div className="space-y-3">
          {[
            {t:"Wrong Lumber at Sill Plate",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Using standard SPF at the sill plate (wood touching concrete) causes rot and insect damage within a few years. Always use pressure-treated lumber at this location."},
            {t:"Undersized or Missing Header",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"A missing or undersized header over a door or window causes the opening to sag, sticking doors and windows, and can lead to structural failure over time."},
            {t:"Studs Not Plumb",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Walls that are not plumb (perfectly vertical) cause drywall to crack, doors to not close properly, and make finishing work much harder. Always check plumb as you frame."},
            {t:"Cutting or Notching Trusses",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Any modification to a pre-fabricated truss without engineering approval can cause catastrophic failure. This is one of the most dangerous mistakes in residential construction."},
            {t:"Missing Fire Blocking",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Fire blocking (horizontal pieces of lumber in wall cavities) is required by code to slow the spread of fire. It is often missing in older homes and must be added during restoration."},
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
  { title: "All House Framing EXPLAINED in 12 Minutes", videoId: "3fP0LZMEV5w", desc: "Complete overview of residential house framing — studs, plates, headers, joists, and trusses." },
  { title: "Carpentry 101: Basics of Wood Framing", videoId: "y8W7KbJTg7A", desc: "Fundamentals of wall framing from bottom plate to top plate, including all components." },
  { title: "How to Frame a House", videoId: "ChAAmcBhzFE", desc: "Full residential house framing process from foundation to roof." },
  { title: "All About Headers in Wall Framing", videoId: "9mIhElMVpTs", desc: "Understanding headers — materials, sizing, and installation in wall framing." },
  { title: "Basic Floor Framing Layout", videoId: "J-Zf8hfVZMs", desc: "Floor framing layout, point loads, and making plywood fit correctly." }
];

export default function FramingModule() {
  return (
    <ModuleTemplate
      moduleId="m04"
      moduleNumber="04"
      moduleTitle="Basic Residential Framing"
      moduleSubtitle="Lumber Types, Walls, Floors & Roof Structure"
      moduleDescription="Learn the fundamentals of residential wood framing used in Canadian construction. This module covers lumber types, stud walls, headers, floor joists, pre-fabricated trusses, stairs, and the most common framing mistakes that cause structural problems."
      heroColor="bg-amber-800"
      prevLink={{ href: "/module/m03", label: "Crawlspace Systems" }}
      nextLink={{ href: "/module/m05", label: "Steel Stud Framing" }}
      sections={sections}
      videos={videos}
    />
  );
}
