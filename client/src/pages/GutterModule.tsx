import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "The Role of Gutters, Soffit, and Fascia",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Gutters, soffit, and fascia work together as a system to manage water and protect the roof edge and wall from moisture damage. Understanding how they work together helps you install and repair them correctly.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Component</th><th className="text-left px-4 py-3">What It Is</th><th className="text-left px-4 py-3">What It Does</th></tr></thead>
            <tbody>
              {[
                ["Fascia","Horizontal board along the roof edge","Provides a mounting surface for gutters; closes off the rafter tails; protects the roof structure from weather"],
                ["Soffit","Panel under the eave overhang","Closes the underside of the eave; provides ventilation through soffit vents; protects the rafter tails"],
                ["Gutter","Channel along the eave","Collects rainwater and snowmelt from the roof and directs it to the downspout"],
                ["Downspout","Vertical pipe at the end of the gutter","Carries water from the gutter down to the ground and away from the foundation"],
              ].map(([c,w,d],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{c}</td><td className="px-4 py-3 text-muted-foreground">{w}</td><td className="px-4 py-3 text-muted-foreground">{d}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Fascia Board Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Fascia board is installed along the ends of the rafter tails at the roof edge. It must be straight, level, and securely fastened — the gutters hang from it and it takes significant load from ice and snow in prairie climates.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Fascia Materials</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Primed wood</strong> — traditional; must be painted; prone to rot if not maintained</li>
              <li>• <strong>PVC (vinyl) fascia</strong> — no painting required; will not rot; most common in restoration</li>
              <li>• <strong>Aluminum fascia</strong> — durable; pre-finished; common in new construction</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Installation Notes</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Fasten into the rafter tails — not just the sheathing</li>
              <li>• Use stainless or galvanized fasteners — regular screws will rust and stain</li>
              <li>• Keep fascia plumb (vertical) — gutters hang better and look better</li>
              <li>• Caulk all joints and end cuts on wood fascia</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Soffit Installation",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Install F-channel or J-channel along the wall (where soffit meets the house wall)"],
                ["2","Install F-channel or J-channel along the fascia (where soffit meets the fascia board)"],
                ["3","Measure the soffit width — from wall to fascia"],
                ["4","Cut soffit panels to width — score and snap vinyl; use tin snips for aluminum"],
                ["5","Slide panels into the channels — do not nail the panels tight; leave room for expansion"],
                ["6","Install vented soffit panels in the ventilation zone (typically every other panel or as required)"],
                ["7","Install solid soffit panels in non-ventilation areas"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-1">Ventilation Requirement</p>
          <p className="text-sm text-blue-700">Soffit must include vented panels to allow air to enter the attic. The National Building Code requires 1 square foot of net free ventilation area for every 300 square feet of attic floor area (when half is at the soffit and half at the ridge). Never install all solid soffit — this blocks attic ventilation.</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Gutter and Downspout Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Gutters must slope toward the downspout — typically 1/4 inch per 10 feet. Too little slope and water pools and freezes. Too much slope and the gutter looks visibly crooked. Downspouts must discharge water at least 6 feet away from the foundation — closer than this and water can seep into the basement.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Mark the high end of the gutter run — typically the end farthest from the downspout"],
                ["2","Snap a chalk line sloping 1/4 inch per 10 feet toward the downspout location"],
                ["3","Install gutter hangers along the chalk line — maximum 24-inch spacing"],
                ["4","Cut and install the gutter sections — use gutter sealant at all joints"],
                ["5","Install end caps — seal with gutter sealant"],
                ["6","Install the outlet (downspout hole) at the low end of the gutter"],
                ["7","Install the downspout — secure with straps every 6 feet"],
                ["8","Install a downspout extension or splash block to direct water away from the foundation"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Failure Points — What Goes Wrong",
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          {[
            {t:"Downspout Discharging Too Close to Foundation",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"A downspout that discharges water at the foundation directs hundreds of litres of water per storm directly against the basement wall. This is one of the most common causes of basement water infiltration. Downspouts must discharge at least 6 feet from the foundation, sloping away from the house."},
            {t:"Gutters Not Sloped Correctly",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Gutters that are level or slope away from the downspout allow water to pool. In winter, this pooled water freezes and expands, pulling the gutter away from the fascia. Always slope gutters 1/4 inch per 10 feet toward the downspout."},
            {t:"All Solid Soffit — No Ventilation",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Installing all solid soffit panels blocks attic ventilation intake. Without intake air, the ridge vent cannot exhaust. This leads to heat and moisture buildup in the attic, ice dams, mold, and premature shingle failure. Always include vented soffit panels."},
            {t:"Gutter Hangers Too Far Apart",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Gutter hangers spaced more than 24 inches apart allow the gutter to sag between hangers. Sagging gutters hold water and pull away from the fascia under the weight of ice. Maximum hanger spacing is 24 inches — closer in heavy snow areas."},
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
  { title: "Rain Gutter Installation and New Soffit and Fascia", videoId: "IewFfqDxjq4", desc: "Gutter installation alongside new soffit and fascia — real construction project." },
  { title: "How To Install Soffit And Fascia", videoId: "g75EsMti-lE", desc: "Detailed guide to installing soffit and fascia on a residential home." },
  { title: "Soffit, Fascia, and Gutters Installation", videoId: "0PMv_LBDd2c", desc: "Tips for installing soffit and fascia on a garage build." },
  { title: "How to Install Gutters — Ask This Old House", videoId: "Z2eLdeTl35c", desc: "This Old House demonstrates proper gutter installation and bracket mounting." }
];

export default function GutterModule() {
  return (
    <ModuleTemplate
      moduleId="m27"
      moduleNumber="27"
      moduleTitle="Gutters, Soffit & Fascia"
      moduleSubtitle="Downspouts, Fascia Board & Soffit Panel Installation"
      moduleDescription="Learn how to install gutters, soffit, and fascia in residential restoration. This module covers the role of each component, fascia materials and installation, soffit ventilation requirements, gutter slope and downspout routing, and the most common installation failures."
      heroColor="bg-teal-700"
      prevLink={{ href: "/module/m26", label: "Roofing" }}
      nextLink={{ href: "/module/m28", label: "Decks, Fencing & Outdoor Structures" }}
      sections={sections}
      videos={videos}
    />
  );
}
