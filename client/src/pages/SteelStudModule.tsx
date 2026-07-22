import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "What Is Steel Stud Framing?",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Steel stud framing uses thin, cold-formed metal members instead of wood to build walls and ceilings. It is the standard framing method in commercial construction and is also used in residential work for basement walls, fire-rated assemblies, and areas where moisture makes wood framing impractical.</p>
        <p className="text-foreground leading-relaxed">In restoration work, you will encounter steel stud framing most often in commercial buildings, multi-family residential, and in fire-rated wall assemblies. Understanding how to work with steel studs is essential for any restoration project that involves commercial or mixed-use buildings.</p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-1">Key Difference from Wood</p>
          <p className="text-sm text-blue-700">Steel studs are non-structural on their own — they carry no vertical load. They are used as a surface to attach drywall and other finishes. Structural loads in steel-framed buildings are carried by the steel structure itself, not the stud walls.</p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Steel Stud Components and Sizes",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Steel stud framing uses two main components: the track (the horizontal top and bottom channel) and the stud (the vertical member that snaps into the track). Both come in standard widths that match common wall thicknesses.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Width</th><th className="text-left px-4 py-3">Common Use</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["1-5/8\" (41mm)","Furring strips, non-structural partitions","Very light — used to fur out walls for insulation or finishes"],
                ["2-1/2\" (64mm)","Interior non-load-bearing partitions","Most common for interior office and commercial partitions"],
                ["3-5/8\" (92mm)","Standard interior walls with insulation","Matches standard 2x4 wood wall thickness"],
                ["6\" (152mm)","Exterior walls, fire-rated assemblies","Allows more insulation; used in fire-rated party walls"],
              ].map(([w,u,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{w}</td><td className="px-4 py-3 text-muted-foreground">{u}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
        <p className="text-foreground leading-relaxed">Gauge refers to the thickness of the metal. Lower gauge = thicker metal = stronger. Common gauges are 25 gauge (lightest, non-structural partitions) and 20 gauge (heavier, fire-rated and structural applications).</p>
      </div>
    ),
  },
  {
    id: 3,
    title: "Layout, Cutting, and Assembly",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Steel stud layout follows the same principles as wood framing — snap chalk lines on the floor and ceiling, then fasten the track. Studs are inserted into the track and fastened with screws or crimped with a crimping tool.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Cutting Steel Studs</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Use aviation snips (tin snips) for light gauge</li>
              <li>• Use a cold saw or chop saw with metal blade for heavier gauge</li>
              <li>• Never use a grinder without a face shield — sparks are a fire hazard</li>
              <li>• Cut edges are sharp — wear gloves at all times</li>
              <li>• Deburr cut edges before handling</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Fastening Methods</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Screws</strong> — #8 or #10 self-drilling screws for stud to track</li>
              <li>• <strong>Crimper (clincher)</strong> — mechanical tool that locks stud to track without screws</li>
              <li>• <strong>Powder-actuated fasteners</strong> — for fastening track to concrete floor or ceiling</li>
              <li>• Never use nails in steel stud framing</li>
            </ul>
          </div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="font-semibold text-red-800 mb-1">Safety — Cut Edges</p>
          <p className="text-sm text-red-700">Cut steel stud edges are razor sharp. Always wear heavy leather gloves when handling cut steel studs. Even a light brush against a cut edge can cause a serious laceration.</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Commercial Fire-Rated Metal Door Frames",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Commercial buildings use hollow metal (HM) door frames — also called pressed steel frames — in fire-rated walls. These frames are designed to maintain the fire rating of the wall assembly and must be installed correctly to perform as rated.</p>
        <p className="text-foreground leading-relaxed">Fire-rated door frames come in different ratings: 20-minute, 45-minute, 60-minute, and 90-minute. The frame rating must match or exceed the wall assembly rating. The frame must be grouted (filled with mortar or grout) in masonry walls, or properly anchored in steel stud walls to maintain the rating.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Frame Type</th><th className="text-left px-4 py-3">Installation Method</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Knock-down (KD) frame","Assembled on site — three pieces: two jambs and a head","Most common in steel stud walls — easier to ship and install"],
                ["Welded frame","Pre-welded one-piece unit","Stronger — used in high-traffic or high-security applications"],
                ["Masonry frame","Set in wet mortar or grouted after masonry is built","Used in concrete block or brick walls"],
              ].map(([f,i,n],j)=>(<tr key={j} className={j%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{f}</td><td className="px-4 py-3 text-muted-foreground">{i}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Installing a Commercial Hollow Metal Door Frame",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Installing a hollow metal door frame in a steel stud wall requires careful preparation to ensure the frame is plumb, square, and properly anchored. A frame that is out of plumb or square will cause the door to swing open or closed on its own, and the latch will not engage properly.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Set the floor anchor clips — fasten the bottom of each jamb to the floor with powder-actuated fasteners or concrete screws"],
                ["2","Plumb the hinge jamb — use a level to ensure it is perfectly plumb in both directions"],
                ["3","Set the head — install the head piece and check that the frame is square (measure diagonals — they must be equal)"],
                ["4","Plumb the strike jamb — check plumb and ensure the frame width is consistent top to bottom"],
                ["5","Anchor to steel studs — fasten the frame to the steel studs through the frame anchors at each anchor location"],
                ["6","Brace the frame — leave temporary bracing in place until the wall is fully framed and drywall is installed"],
                ["7","Check clearances — verify door clearances (1/8\" at top and sides, 3/4\" at bottom) before hanging the door"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Commercial Hollow Metal Doors",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Hollow metal doors are the standard door in commercial construction. They are made from steel sheets formed around a core of honeycomb cardboard, polystyrene foam, or mineral wool (for fire-rated doors). They are much heavier than residential doors and require heavy-duty hinges and hardware.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Door Hardware Components</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Hinges</strong> — typically 3 hinges for standard doors, 4 for heavy or tall doors</li>
              <li>• <strong>Lockset</strong> — cylindrical or mortise lock</li>
              <li>• <strong>Closer</strong> — hydraulic arm that controls closing speed</li>
              <li>• <strong>Panic hardware</strong> — required on exit doors in commercial buildings</li>
              <li>• <strong>Smoke seal</strong> — required on fire-rated doors</li>
            </ul>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="font-semibold text-amber-800 mb-2">Fire Door Rules</p>
            <ul className="text-sm text-amber-700 space-y-1">
              <li>• Fire doors must self-close and latch</li>
              <li>• Never prop a fire door open</li>
              <li>• Never cut down a fire door</li>
              <li>• Hardware must be rated to match the door</li>
              <li>• Gaps around the door must meet ULC requirements</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: "Failure Points — What Goes Wrong",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Steel stud framing and commercial door installation have specific failure points that are different from wood framing. Here are the most common problems.</p>
        <div className="space-y-3">
          {[
            {t:"Frame Not Plumb or Square",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"A door frame that is out of plumb or square will cause the door to swing open or closed on its own. The latch will not engage, and the door will not seal properly — a serious problem on fire-rated doors."},
            {t:"Studs Not Anchored to Track",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Steel studs that are not fastened to the track will rotate and shift, causing drywall to crack and the wall to feel unstable. Every stud must be fastened at both top and bottom."},
            {t:"Wrong Gauge for Application",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Using 25-gauge studs in a fire-rated assembly that requires 20-gauge is a code violation. Always confirm the gauge requirement before ordering materials."},
            {t:"Fire Door Propped Open",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Propping a fire door open defeats its entire purpose. Fire doors must self-close and latch. This is a life-safety violation and a major insurance and liability issue."},
            {t:"Cut Edges Not Deburred",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Sharp cut edges on steel studs cause injuries to workers and can damage wiring and plumbing that runs through the wall. Always deburr cut edges before the wall is closed up."},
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
  { title: "Quick Metal Stud Framing Tutorial", videoId: "6bTfWMWyVgc", desc: "Fast and clear tutorial on metal stud framing for interior partitions." },
  { title: "What You Need To Know About Metal Studs", videoId: "paYQXcDTb0g", desc: "Everything you need to know before working with metal or steel framing." },
  { title: "How to Install Metal Stud Framing and Drywall", videoId: "amK2edm20ss", desc: "Complete installation of metal stud framing with drywall attachment." },
  { title: "How To Build a Metal Stud Wall", videoId: "ABGd6B0v9go", desc: "Building a freestanding metal stud wall from scratch with two examples." },
  { title: "Metal Stud Framing Layout Tips and Tricks", videoId: "qrYqSys2Qck", desc: "Layout tips for free-standing walls and doors in metal stud framing." }
];

export default function SteelStudModule() {
  return (
    <ModuleTemplate
      moduleId="m05"
      moduleNumber="05"
      moduleTitle="Steel Stud Framing"
      moduleSubtitle="Commercial Metal Framing & Fire-Rated Door Installation"
      moduleDescription="Learn how to work with steel stud framing in commercial and residential restoration. This module covers steel stud components, cutting and assembly, commercial fire-rated door frames, hollow metal door installation, and the most common failure points."
      heroColor="bg-gray-700"
      prevLink={{ href: "/module/m04", label: "Basic Residential Framing" }}
      nextLink={{ href: "/module/m06", label: "Structural Identification" }}
      sections={sections}
      videos={videos}
    />
  );
}
