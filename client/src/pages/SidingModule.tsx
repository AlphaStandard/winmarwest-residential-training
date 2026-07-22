import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Types of Siding",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Type</th><th className="text-left px-4 py-3">Description</th><th className="text-left px-4 py-3">Common Use</th></tr></thead>
            <tbody>
              {[
                ["Vinyl siding","Hollow plastic panels; lightweight; low maintenance; wide colour range","Most common residential siding in MB, SK, AB"],
                ["Metal siding (steel/aluminum)","Durable; fire resistant; can dent; good for harsh climates","Residential and commercial; popular in prairie provinces"],
                ["Stucco","Cement-based coating applied in layers over wire mesh or foam board","Common on older homes; good insulation value; can crack"],
                ["Cork siding","Natural cork panels; excellent insulation; sustainable","Specialty residential; growing in popularity"],
                ["Composite / fibre cement","James Hardie type; cement and wood fibre; very durable; paintable","High-end residential; excellent durability"],
                ["Decorative panels (Canexel, etc.)","Engineered wood or fibre panels with wood grain texture","Accent areas; gables; modern residential"],
              ].map(([t,d,c],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{d}</td><td className="px-4 py-3 text-muted-foreground">{c}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Vinyl Siding Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Vinyl siding expands and contracts with temperature changes — this is the most important thing to understand about installing it. Every fastener must be placed in the center of the nailing slot, not at the ends. This allows the panel to slide freely as it expands and contracts. A panel nailed too tightly will buckle in summer heat.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Install house wrap (weather barrier) over the sheathing — tape all seams"],
                ["2","Install starter strip at the bottom of the wall — level is critical; this sets the angle of every panel above"],
                ["3","Install J-channel around all windows, doors, and corners before installing field panels"],
                ["4","Install corner posts (inside and outside corners)"],
                ["5","Start the first panel at the bottom — lock into the starter strip"],
                ["6","Nail through the center of each nailing slot — leave 1/16 inch gap between nail head and panel"],
                ["7","Overlap panel ends by 1 inch — stagger joints so they do not line up vertically"],
                ["8","Cut panels with tin snips or a utility knife — score and snap for straight cuts"],
                ["9","Trim into J-channel at windows, doors, and top of wall"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Flashing and Weather Barrier",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Flashing is metal or membrane material installed at joints where water could enter — around windows, doors, at the base of walls, and where siding meets a roof. Proper flashing is the difference between a wall that stays dry for decades and one that rots in a few years.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Critical Flashing Locations</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Above every window and door (head flashing)</li>
              <li>• At the base of the wall above the foundation</li>
              <li>• Where a roof meets a wall (step flashing)</li>
              <li>• Around any penetration (pipes, electrical, vents)</li>
            </ul>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="font-semibold text-amber-800 mb-2">Water Always Flows Down</p>
            <p className="text-sm text-amber-700">Flashing must always be installed so upper layers overlap lower layers — like shingles. Water running down the wall must always be directed over the flashing, never under it. If flashing is installed backwards (upper piece under lower piece), water will be directed into the wall.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Stucco Application Basics",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Layer</th><th className="text-left px-4 py-3">Description</th><th className="text-left px-4 py-3">Thickness</th></tr></thead>
            <tbody>
              {[
                ["Scratch coat","First layer applied over metal lath; scratched to create a bonding surface","3/8 inch"],
                ["Brown coat","Second layer; levelled and floated smooth","3/8 inch"],
                ["Finish coat","Final layer; can be textured or smooth; coloured or painted","1/8 inch"],
              ].map(([l,d,t],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{l}</td><td className="px-4 py-3 text-muted-foreground">{d}</td><td className="px-4 py-3 text-muted-foreground">{t}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-1">Stucco in Prairie Climates</p>
          <p className="text-sm text-blue-700">Stucco is prone to cracking in prairie climates due to extreme temperature swings. Cracks must be sealed promptly — water entering a crack will freeze, expand, and make the crack larger. Control joints (expansion joints) are installed to direct cracking to predictable locations.</p>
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
            {t:"Vinyl Siding Nailed Too Tight",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Vinyl siding nailed through the ends of the nailing slots (instead of the center) cannot expand and contract. In summer heat, the panels buckle and bow. In winter cold, they can crack. Always nail in the center of the slot with a 1/16-inch gap."},
            {t:"Missing or Incorrect Flashing",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Missing flashing at windows, doors, and wall-roof intersections allows water to enter the wall cavity. This causes rot, mold, and structural damage that can be very expensive to repair. Flashing is one of the most important parts of any siding installation."},
            {t:"No House Wrap",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"House wrap (weather barrier) behind the siding is a second line of defence against water. Siding is not waterproof — it is a rain screen. Without house wrap, any water that gets behind the siding goes directly into the wall. House wrap is required by code."},
            {t:"Starter Strip Not Level",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"The starter strip sets the angle of every panel above it. If the starter strip is not perfectly level, every panel will be slightly off, and the error compounds as you go up the wall. Always check the starter strip with a level before installing any panels."},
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
  { title: "How To Install Vinyl Siding", videoId: "l1MwrqImWXs", desc: "Beginner's guide to vinyl siding — outside corners, J-channel, and panel installation." },
  { title: "How to Install Vinyl Siding from A to Z", videoId: "SS1x9ZaouQs", desc: "Complete vinyl siding installation including doors, windows, and weatherproofing." },
  { title: "How To Install Vinyl Siding — No Experience Necessary", videoId: "VDbpR1DflZM", desc: "Vinyl siding installation for complete beginners — every step explained." },
  { title: "Vinyl Siding Basics — Starting, Corners, J Channel and Soffits", videoId: "2AwcBNZcvgc", desc: "Starting your siding, trimming doors and windows, and installing corners." }
];

export default function SidingModule() {
  return (
    <ModuleTemplate
      moduleId="m25"
      moduleNumber="25"
      moduleTitle="Siding"
      moduleSubtitle="Vinyl, Metal, Stucco, Cork & Composite"
      moduleDescription="Learn how to install residential siding in restoration work. This module covers siding types, vinyl siding installation, flashing and weather barriers, stucco basics, and the most common siding installation failures."
      heroColor="bg-stone-600"
      prevLink={{ href: "/module/m24", label: "Central Vacuum Systems" }}
      nextLink={{ href: "/module/m26", label: "Roofing" }}
      sections={sections}
      videos={videos}
    />
  );
}
