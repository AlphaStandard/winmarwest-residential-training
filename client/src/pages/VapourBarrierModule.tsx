import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "What Is a Vapour Barrier and Why Does It Matter?",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">A vapour barrier (also called a vapour retarder) is a sheet of polyethylene plastic installed on the warm side of the insulation in walls, ceilings, and floors. Its job is to stop warm, moist air from inside the house from moving into the wall cavity, where it would cool down, condense into liquid water, and cause mold and rot.</p>
        <p className="text-foreground leading-relaxed">In Manitoba, Saskatchewan, and Alberta — where winters are extremely cold — vapour barriers are critical. The temperature difference between inside and outside is so large that without a barrier, enormous amounts of moisture would move through the walls every winter, causing serious long-term damage.</p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-1">The Rule</p>
          <p className="text-sm text-blue-700">The vapour barrier always goes on the WARM side of the insulation — which is the interior (room) side of the wall in Canadian climate zones. Installing it on the wrong side traps moisture in the wall and causes the very problem it is meant to prevent.</p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Types of Vapour Barrier",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Type</th><th className="text-left px-4 py-3">Material</th><th className="text-left px-4 py-3">Where Used</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Standard poly","6-mil polyethylene — clear or black","Walls, ceilings, crawlspaces","Most common; inexpensive; must be taped at all seams"],
                ["Vapour barrier tape","Poly tape or acoustical sealant","All seams and penetrations","Critical — untaped seams defeat the purpose of the barrier"],
                ["Smart vapour barrier","Variable permeance membrane (e.g., MemBrain)","Walls in mixed climates","Allows drying in summer while blocking moisture in winter — premium option"],
                ["Rigid foam board","Closed-cell foam (XPS or polyiso)","Exterior walls, basement walls","Acts as both insulation and vapour barrier when properly taped"],
              ].map(([t,m,w,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{m}</td><td className="px-4 py-3 text-muted-foreground">{w}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Installation — Walls",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Wall vapour barrier is installed after the insulation is in the stud cavities and before the drywall goes up. It runs from the floor to the ceiling in full sheets where possible, with seams taped or lapped over a stud.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Start at one end of the wall — staple the poly to the top plate, pulling it tight"],
                ["2","Run the sheet down to the floor — staple to the bottom plate and studs"],
                ["3","Overlap sheets by at least 6 inches — always lap over a stud so the seam can be taped to a solid surface"],
                ["4","Tape all seams with poly tape or seal with acoustical sealant"],
                ["5","Seal all penetrations — electrical boxes, pipes, and any other holes must be sealed with acoustical sealant"],
                ["6","Lap the ceiling poly over the wall poly — the ceiling barrier should overlap the wall barrier by at least 6 inches"],
                ["7","Do not leave the barrier exposed — drywall must go up promptly; UV light degrades poly over time"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Sealing Electrical Boxes",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Electrical boxes are one of the biggest sources of air and vapour leakage in a wall. Every outlet, switch, and light box must be sealed to the vapour barrier. There are two accepted methods.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Method 1 — Poly Gasket Boxes</p>
            <p className="text-sm text-muted-foreground">Use electrical boxes with a built-in poly gasket or airtight box. The poly barrier is cut to fit around the box and sealed to the gasket with acoustical sealant. This is the cleanest method.</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Method 2 — Poly Wrap</p>
            <p className="text-sm text-muted-foreground">Cut the poly to fit around the box, then seal the edges of the poly to the box with acoustical sealant (also called acoustic sealant or vapour barrier sealant). Every gap must be sealed — even small ones.</p>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Why This Matters</p>
          <p className="text-sm text-amber-700">A single unsealed electrical box can allow as much moisture into a wall cavity as a 6-inch hole in the vapour barrier. Air sealing at every penetration is just as important as the barrier itself.</p>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Code Requirements — MB, SK, AB",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">The National Building Code of Canada requires a vapour barrier with a permeance of 60 ng/(Pa·s·m²) or less on the warm side of all insulated assemblies in climate zones 6 and 7 — which includes all of Manitoba, Saskatchewan, and Alberta. Standard 6-mil polyethylene easily meets this requirement.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Location</th><th className="text-left px-4 py-3">Requirement</th></tr></thead>
            <tbody>
              {[
                ["Exterior walls","6-mil poly on warm (interior) side of insulation — required"],
                ["Ceiling (below attic)","6-mil poly on warm (interior/lower) side — required; must be continuous"],
                ["Basement walls (insulated)","6-mil poly on warm side — required if insulating basement walls"],
                ["Crawlspace floor","6-mil poly on ground — required (see Crawlspace module)"],
                ["Interior walls","Not required unless separating conditioned from unconditioned space"],
              ].map(([l,r],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{l}</td><td className="px-4 py-3 text-muted-foreground">{r}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Failure Points — What Goes Wrong",
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          {[
            {t:"Barrier on the Wrong Side",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Installing the vapour barrier on the exterior (cold) side of the insulation traps moisture in the wall. This is the most serious vapour barrier mistake and leads to rapid mold and rot."},
            {t:"Unsealed Seams",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Untaped seams allow moisture to bypass the barrier entirely. Every seam must be taped or lapped over a stud and sealed. Staples alone do not create a seal."},
            {t:"Unsealed Penetrations",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Electrical boxes, pipes, and any other penetrations that are not sealed with acoustical sealant are major air and moisture leakage points. Seal every penetration."},
            {t:"Tears and Damage",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Tears in the poly from rough handling must be repaired with poly tape before the drywall goes up. A torn barrier is as bad as no barrier in that area."},
            {t:"Barrier Not Continuous",c:"bg-blue-50 border-blue-200",tc:"text-blue-800",dc:"text-blue-700",d:"The vapour barrier must be a continuous envelope — wall to ceiling to wall. Gaps at the top or bottom of the wall where the poly does not connect to the ceiling or floor barrier are major leakage points."},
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
  { title: "How To Install Air and Vapor Barrier On Walls", videoId: "YBGxxdghZ4c", desc: "Installing vapor barrier on walls to control moisture and air movement in residential construction." },
  { title: "How To Install Vapor Barrier", videoId: "7cz4y1U7bi0", desc: "Step-by-step guide to installing vapor barrier in a basement or crawl space." },
  { title: "Basic Vapor Retarder Installation", videoId: "elEH6dDcm4o", desc: "Best practices for installing 6-mil poly vapor retarder including overlaps and sealing." },
  { title: "Install Crawl Space Vapor Barrier DIY", videoId: "HH8OEC2Azgo", desc: "Complete DIY installation of crawl space vapor barrier using 10-mil poly and seam tape." },
  { title: "Vapor Barrier — This Old House", videoId: "_D5_ESYvydk", desc: "Tom Silva demonstrates vapor barrier installation and moisture prevention techniques." }
];

export default function VapourBarrierModule() {
  return (
    <ModuleTemplate
      moduleId="m10"
      moduleNumber="10"
      moduleTitle="Vapour Barrier Installation"
      moduleSubtitle="Poly Installation, Air Sealing & Code Requirements"
      moduleDescription="Learn how to install vapour barriers correctly in Canadian residential construction. This module covers vapour barrier types, wall and ceiling installation, sealing electrical boxes, code requirements for MB, SK, and AB, and the most common vapour barrier mistakes."
      heroColor="bg-teal-700"
      prevLink={{ href: "/module/m09", label: "Insulation Installation" }}
      nextLink={{ href: "/module/m11", label: "Drywall Installation" }}
      sections={sections}
      videos={videos}
    />
  );
}
