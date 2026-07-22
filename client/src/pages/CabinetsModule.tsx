import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Cabinet Types and Construction",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Type</th><th className="text-left px-4 py-3">Location</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Base cabinets","Floor level","Standard height 34.5 inches; supports countertop"],
                ["Upper (wall) cabinets","Mounted on wall above counter","Standard height 30 or 36 inches; bottom at 54 inches from floor"],
                ["Tall / pantry cabinets","Floor to ceiling","Refrigerator surround, pantry, broom closet"],
                ["Bathroom vanity","Floor level","Shorter than kitchen base (31–35 inches); includes sink cutout"],
                ["Medicine cabinet","Recessed or surface-mounted on wall","Above vanity; may require cutting into wall cavity"],
              ].map(([t,l,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{l}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Installing Kitchen Cabinets",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Kitchen cabinet installation requires careful planning and precise levelling. Cabinets that are not level and plumb will cause doors and drawers to not close properly, and countertops will not sit flat.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Find the highest point of the floor — this determines the height of the base cabinets"],
                ["2","Snap a level chalk line on the wall at the top of the base cabinets (34.5 inches from the high point)"],
                ["3","Snap a second line for the bottom of the upper cabinets (54 inches from the floor)"],
                ["4","Locate and mark all studs — cabinets must be screwed into studs"],
                ["5","Install upper cabinets first — easier to work without base cabinets in the way"],
                ["6","Start in a corner — use a ledger board to support upper cabinets while screwing"],
                ["7","Screw through the cabinet back rail into studs — minimum 2 screws per stud, 2.5-inch screws"],
                ["8","Clamp adjacent cabinets together and screw through the face frames before mounting"],
                ["9","Install base cabinets — shim to the level line; screw into studs"],
                ["10","Install filler strips, end panels, and crown moulding to complete the look"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Countertop Types and Installation",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Type</th><th className="text-left px-4 py-3">Install Method</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Laminate (Formica)","Screw from below through cabinet","Most affordable; pre-made or custom; requires careful cutting"],
                ["Quartz / engineered stone","Set in silicone; screw from below","Heavy; requires two people; professional templating recommended"],
                ["Granite","Set in silicone; screw from below","Natural stone; heavy; requires sealing"],
                ["Butcher block","Screw from below; oil finish","Warm look; requires regular oiling; avoid standing water"],
                ["Vanity top (cultured marble)","Set in silicone; screw from below","Pre-made with integrated sink; common in bathrooms"],
              ].map(([t,m,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{m}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Countertop Overhang</p>
          <p className="text-sm text-amber-700">Standard countertop overhang is 1.5 inches beyond the face of the base cabinet. At a breakfast bar or island, the overhang can be 12 inches or more — anything over 6 inches requires corbel supports underneath.</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Bathroom Vanity Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Bathroom vanity installation follows the same principles as kitchen cabinets but in a smaller, more confined space. The plumbing rough-in must align with the vanity's drain and supply locations.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Vanity Installation Steps</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Check that the floor is level — shim if needed</li>
              <li>• Cut holes in the vanity back for plumbing supply lines</li>
              <li>• Set the vanity in position — level and plumb</li>
              <li>• Screw through the back rail into the wall stud</li>
              <li>• Set the vanity top in a bead of silicone</li>
              <li>• Connect the drain and supply lines</li>
              <li>• Caulk the joint between the vanity top and the wall</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Bathroom Accessories</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Towel bars and toilet paper holders: anchor into studs or use wall anchors</li>
              <li>• Mirror: hang on wall anchors or French cleat</li>
              <li>• Medicine cabinet (recessed): cut opening between studs; frame the opening</li>
              <li>• All accessories must be level — use a level, not your eye</li>
            </ul>
          </div>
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
            {t:"Cabinets Not Screwed Into Studs",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Upper cabinets loaded with dishes can weigh hundreds of pounds. Screws into drywall alone will pull out. Every cabinet must be fastened to at least two studs with 2.5-inch screws through the back rail."},
            {t:"Not Levelling Base Cabinets",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Base cabinets that are not level cause countertops to slope, doors to swing open or closed on their own, and drawers to stick. Always shim to the level line — never assume the floor is level."},
            {t:"Countertop Not Supported at Seams",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Countertop seams that are not supported by a cabinet below will crack over time. Seams must land over a cabinet wall or a dedicated support block."},
            {t:"No Silicone at Vanity Top",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"A vanity top set without silicone will allow water to seep between the top and the cabinet, causing the cabinet to swell and rot. Always set vanity tops and countertops in a full bead of silicone."},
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
  { title: "How To Install PERFECT KITCHEN CABINETS", videoId: "btR9CWYB1TM", desc: "Step-by-step kitchen cabinet installation — plumb, level, and square." },
  { title: "How To Install Kitchen Cabinets: The Ultimate DIY Guide", videoId: "XthRuvmIHTY", desc: "Complete kitchen cabinet installation from wall cabinets to base cabinets." },
  { title: "How To Install Kitchen Wall Cabinets — EASY DIY", videoId: "bXlPp9AVIzY", desc: "Easy step-by-step wall cabinet installation for beginners." },
  { title: "How to Install Base Cabinets — The Home Depot", videoId: "ZzwNdvwS2kw", desc: "Base cabinet installation guide from The Home Depot with This Old House." },
  { title: "How To Install a Bathroom Vanity and Sink", videoId: "hMzYWx6-QBg", desc: "Step-by-step bathroom vanity and sink installation for beginners." }
];

export default function CabinetsModule() {
  return (
    <ModuleTemplate
      moduleId="m20"
      moduleNumber="20"
      moduleTitle="Cabinets & Vanities"
      moduleSubtitle="Kitchen Cabinets, Bathroom Vanity & Countertops"
      moduleDescription="Learn how to install kitchen cabinets, bathroom vanities, and countertops in residential restoration. This module covers cabinet types, levelling and fastening, countertop materials, vanity installation, and the most common cabinet installation mistakes."
      heroColor="bg-stone-700"
      prevLink={{ href: "/module/m19", label: "Ceramic Tile" }}
      nextLink={{ href: "/module/m21", label: "Plumbing Fixtures" }}
      sections={sections}
      videos={videos}
    />
  );
}
