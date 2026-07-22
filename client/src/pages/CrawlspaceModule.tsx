import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "What Is a Crawlspace?",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">A crawlspace is the shallow, unfinished space between the ground and the first floor of a house. It is called a crawlspace because it is usually only tall enough to crawl through — typically 18 inches to 4 feet high. Crawlspaces are common in older homes and in areas where a full basement is not practical or cost-effective.</p>
        <p className="text-foreground leading-relaxed">In Manitoba, Saskatchewan, and Alberta, crawlspaces must be carefully managed because of the cold climate. Without proper moisture control, insulation, and ventilation, a crawlspace becomes a source of mold, rot, pest infestation, and heat loss that affects the entire house above it.</p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-1">Why Crawlspaces Matter in Restoration</p>
          <p className="text-sm text-blue-700">Water damage, mold, and structural rot often start in the crawlspace and spread upward. When you are called to a restoration job, always check the crawlspace first — it tells you a lot about what has been happening to the house.</p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Vapour Barrier Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">The vapour barrier is the most important element in a crawlspace. It is a sheet of 6-mil (or heavier) polyethylene plastic that covers the ground and sometimes the walls to stop moisture from the soil from entering the space. Without it, ground moisture evaporates upward, condenses on cold surfaces, and causes mold and rot.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">What to Do</th></tr></thead>
            <tbody>
              {[["1. Clear the ground","Remove all debris, sharp rocks, and organic material from the crawlspace floor"],["2. Overlap seams","Overlap all poly sheets by at least 12 inches — more is better"],["3. Seal seams","Tape all overlaps with poly tape or seal with acoustical sealant"],["4. Run up walls","Bring the poly up the foundation walls at least 6 inches and fasten it"],["5. Seal penetrations","Seal around all pipes, posts, and columns that pass through the barrier"],["6. Protect from damage","Do not walk directly on the barrier — use boards or crawl carefully"]].map(([s,w],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{s}</td><td className="px-4 py-3 text-muted-foreground">{w}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Code Requirement — MB, SK, AB</p>
          <p className="text-sm text-amber-700">The National Building Code requires a minimum 0.15 mm (6-mil) polyethylene vapour barrier on the ground of all crawlspaces. Many jurisdictions require it to extend up the walls as well. Always check local requirements.</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Insulation in Crawlspaces",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">There are two main strategies for insulating a crawlspace: insulating the floor above (between the floor joists) or insulating the walls of the crawlspace itself. In cold Canadian climates, insulating the walls is often preferred because it brings the crawlspace into the conditioned envelope of the house, keeping pipes from freezing and reducing heat loss.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Floor Joist Insulation</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Batts installed between floor joists</li>
              <li>• Vapour barrier faces up (warm side)</li>
              <li>• Requires ventilated crawlspace</li>
              <li>• Pipes in crawlspace may freeze</li>
              <li>• R-20 minimum in most prairie zones</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Wall Insulation (Conditioned)</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Rigid foam or batts on foundation walls</li>
              <li>• Crawlspace becomes semi-conditioned</li>
              <li>• Pipes protected from freezing</li>
              <li>• Requires air sealing at rim joist</li>
              <li>• R-10 to R-20 on walls depending on zone</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Ventilation Requirements",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Crawlspace ventilation strategy depends on whether the space is conditioned (sealed) or vented. A vented crawlspace relies on outside air moving through the space to carry moisture away. A sealed (conditioned) crawlspace uses no vents and instead controls moisture with a complete vapour barrier and sometimes a dehumidifier.</p>
        <p className="text-foreground leading-relaxed">In cold prairie climates, a sealed crawlspace often performs better because outside air in winter is dry but in summer can be humid — bringing moisture into the space when vented. The NBC allows both approaches but requires specific air sealing and insulation levels for sealed crawlspaces.</p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Vented Crawlspace Rule of Thumb</p>
          <p className="text-sm text-amber-700">If using a vented crawlspace, the NBC requires 1 square foot of net free vent area for every 500 square feet of crawlspace floor area. Vents must be distributed to allow cross-ventilation. Never block crawlspace vents in winter — this traps moisture.</p>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Moisture Problems and Mold",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Moisture in a crawlspace comes from three sources: ground moisture (stopped by vapour barrier), outside air (managed by ventilation or sealing), and plumbing leaks. When moisture levels stay high, mold grows on wood framing, floor joists rot, and insulation loses its effectiveness.</p>
        <div className="space-y-3">
          {[{t:"Signs of Moisture Problems",items:["White powdery deposits on concrete (efflorescence)","Rust stains on metal connectors","Soft or spongy floor joists","Visible mold on wood surfaces","Musty smell in the house above","Condensation on pipes"]},{t:"What to Do",items:["Document with photos before touching anything","Test for mold before disturbing it","Ensure the vapour barrier is intact and sealed","Check that vents are not blocked","Look for plumbing leaks","Report findings to supervisor before proceeding"]}].map((section,i)=>(
            <div key={i} className={`${i===0?"bg-red-50 border-red-200":"bg-green-50 border-green-200"} border rounded-xl p-4`}>
              <p className={`font-semibold mb-2 ${i===0?"text-red-800":"text-green-800"}`}>{section.t}</p>
              <ul className={`text-sm space-y-1 ${i===0?"text-red-700":"text-green-700"}`}>
                {section.items.map((item,j)=>(<li key={j}>• {item}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Access Hatches and Pest Barriers",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Every crawlspace must have an access hatch that allows inspection and maintenance. The NBC requires a minimum opening of 550 mm x 900 mm (about 22 x 35 inches) for crawlspace access. The hatch must be insulated to the same level as the crawlspace walls or floor, and it must seal tightly to prevent air and moisture infiltration.</p>
        <p className="text-foreground leading-relaxed">Pest barriers prevent rodents and insects from entering the crawlspace. The vapour barrier itself provides some protection, but gaps around pipes, vents, and the foundation perimeter must be sealed with metal mesh or foam. Rodents can chew through foam, so metal mesh is preferred at any opening larger than 6 mm (1/4 inch).</p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">PPE Reminder</p>
          <p className="text-sm text-amber-700">Always wear an N95 respirator, gloves, and eye protection when working in a crawlspace. Crawlspaces may contain mold spores, rodent droppings (hantavirus risk), insulation fibres, and other hazards. Never enter a crawlspace alone.</p>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: "Failure Points — What Goes Wrong",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Crawlspace failures are almost always caused by moisture that was not properly managed. Here are the most common problems you will encounter.</p>
        <div className="space-y-3">
          {[{t:"Torn or Missing Vapour Barrier",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Even small tears allow significant moisture to enter. Always inspect the full barrier and repair any damage with poly tape before closing up the space."},
          {t:"Seams Not Overlapped or Taped",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Unsealed seams are as bad as no barrier at all. Moisture rises through every gap. Overlap minimum 12 inches and tape all seams."},
          {t:"Insulation Touching the Ground",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Batt insulation that sags and touches the ground absorbs moisture and loses all R-value. It also becomes a habitat for pests and mold."},
          {t:"Blocked or Covered Vents",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"In vented crawlspaces, blocked vents trap moisture. Never store items against crawlspace vents or cover them with insulation."},
          {t:"No Rim Joist Insulation",c:"bg-blue-50 border-blue-200",tc:"text-blue-800",dc:"text-blue-700",d:"The rim joist (the board at the top of the foundation wall where the floor framing sits) is a major source of heat loss and cold air infiltration. It must be insulated and air sealed."}].map((item,i)=>(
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
  { title: "Vapor Barrier — This Old House", videoId: "_D5_ESYvydk", desc: "Tom Silva and a homeowner install a vapor barrier in a crawl space and discuss moisture prevention." },
  { title: "How To Install Vapor Barrier", videoId: "7cz4y1U7bi0", desc: "Step-by-step guide to installing vapor barrier in a basement or crawl space." },
  { title: "How To Install Air and Vapor Barrier On Walls", videoId: "YBGxxdghZ4c", desc: "Installing vapor barrier on walls to control moisture and air movement." },
  { title: "Install Crawl Space Vapor Barrier DIY", videoId: "HH8OEC2Azgo", desc: "Complete DIY installation of crawl space vapor barrier using 10-mil poly and seam tape." },
  { title: "Basic Vapor Retarder Installation", videoId: "elEH6dDcm4o", desc: "Best practices for installing 6-mil poly vapor retarder in residential construction." }
];

export default function CrawlspaceModule() {
  return (
    <ModuleTemplate
      moduleId="m03"
      moduleNumber="03"
      moduleTitle="Crawlspace Systems"
      moduleSubtitle="Moisture Barrier, Insulation & Ventilation"
      moduleDescription="Learn how to properly manage a crawlspace in Canadian residential construction. This module covers vapour barrier installation, insulation strategies, ventilation requirements, moisture problems, pest barriers, and the most common failure points that lead to mold and structural damage."
      heroColor="bg-zinc-700"
      prevLink={{ href: "/module/m02", label: "Basement & Slab Work" }}
      nextLink={{ href: "/module/m04", label: "Basic Residential Framing" }}
      sections={sections}
      videos={videos}
    />
  );
}
