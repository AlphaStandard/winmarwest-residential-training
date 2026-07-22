import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "What Is a Suspended Ceiling?",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">A suspended ceiling (also called a drop ceiling or T-bar ceiling) is a secondary ceiling hung below the main structural ceiling. It is common in basements, offices, and commercial spaces. It hides pipes, ducts, and wiring while providing easy access to them. Panels can be lifted out for maintenance without damaging the ceiling.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Components of a Suspended Ceiling</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Main tees (runners)</strong> — the long primary grid members</li>
              <li>• <strong>Cross tees</strong> — shorter pieces that connect between main tees</li>
              <li>• <strong>Wall angle (L-channel)</strong> — runs along the wall perimeter</li>
              <li>• <strong>Hanger wire</strong> — suspends the main tees from the structure above</li>
              <li>• <strong>Ceiling panels</strong> — 2x2 or 2x4 tiles that drop into the grid</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Standard Panel Sizes</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>2x2 feet</strong> — most common; lighter; more flexible layout</li>
              <li>• <strong>2x4 feet</strong> — faster to install; fewer grid pieces; common in commercial</li>
              <li>• <strong>Minimum ceiling height</strong> — 7 feet 6 inches after drop (residential code)</li>
              <li>• <strong>Drop amount</strong> — typically 3 to 6 inches below the structure</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Layout and Planning",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Good layout planning ensures the border tiles (cut tiles at the walls) are equal on opposite sides and are at least half a tile wide. Nothing looks worse than a 2-inch sliver of tile at one wall and a full tile at the opposite wall.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Measure the room length and width"],
                ["2","Divide each dimension by the tile size — the remainder is the border tile size"],
                ["3","If the border tile is less than half a tile, shift the layout by half a tile to make the border larger"],
                ["4","Snap chalk lines on the wall at the planned grid spacing to guide wall angle installation"],
                ["5","Determine the finished ceiling height — mark this on all walls with a level chalk line"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Installation Sequence",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Install wall angle (L-channel) around the perimeter at the finished ceiling height — level and screw into studs every 16 inches"],
                ["2","Install hanger wire — screw eye hooks into the joists above; hang 12-gauge wire every 4 feet along main tee lines"],
                ["3","Install main tees — hook into the wall angle; hang from the wires; level each tee with a string line"],
                ["4","Install cross tees — click into the main tees at 2-foot or 4-foot intervals"],
                ["5","Check the grid is square — measure diagonals; adjust as needed"],
                ["6","Cut border tiles — score with a utility knife and straight edge; snap cleanly"],
                ["7","Drop panels into the grid — full tiles first, then border tiles"],
                ["8","Install light fixtures, vents, and access panels as required"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Suspended Lighting Installation",
    content: (
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">2x2 and 2x4 Lay-In Fluorescent / LED Fixtures</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Fixtures drop into the grid the same as ceiling panels</li>
              <li>• Must be supported by safety wires attached to the structure above — not just the grid</li>
              <li>• Electrical box must be accessible — do not bury it above a panel</li>
              <li>• Connect to a junction box above the grid with flexible conduit or armoured cable</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Recessed (Pot Light) Panels</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Recessed panels have a hole cut for a pot light fixture</li>
              <li>• Use IC-rated fixtures if insulation is above the ceiling</li>
              <li>• The pot light housing must be anchored to the structure — not just the grid</li>
              <li>• Ensure the fixture is rated for the ceiling panel type</li>
            </ul>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Safety Wire Requirement</p>
          <p className="text-sm text-amber-700">All light fixtures in a suspended ceiling must have independent safety wires attached to the structure above — in addition to resting in the grid. If the grid is damaged or a wire breaks, the safety wire prevents the fixture from falling. This is a code requirement.</p>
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
            {t:"Grid Not Level",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"A grid that is not level causes panels to sit at angles, creating visible gaps and an unprofessional appearance. Always use a laser level or water level to set the wall angle, and check each main tee with a string line."},
            {t:"Border Tiles Less Than Half a Tile",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Narrow border tiles look unprofessional and are difficult to cut cleanly. Always plan the layout so border tiles are at least half a tile wide on all sides. Adjust the starting point if needed."},
            {t:"Fixtures Not Safety-Wired",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Light fixtures that are not safety-wired to the structure can fall if the grid is disturbed. This is a safety hazard and a code violation. Always install safety wires on every fixture."},
            {t:"Hanger Wires Too Far Apart",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Hanger wires spaced more than 4 feet apart allow the main tees to sag, especially when panels get wet or heavy fixtures are installed. Maximum spacing is 4 feet along the main tee."},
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
  { title: "How to Install Ceiling Grid", videoId: "FPs41Ip7jm4", desc: "Step-by-step process for installing an acoustical T-bar ceiling grid." },
  { title: "How To Install A Drop Ceiling — DIY For Beginners", videoId: "vHMLlIjOQoM", desc: "Complete drop ceiling installation guide for beginners." },
  { title: "Drop Ceiling — Ultimate 1hr T-BAR Lesson", videoId: "clAYb-ZehaE", desc: "Everything about laying out a T-bar ceiling grid — core principles and techniques." },
  { title: "How To Install A Suspended or Drop Ceiling", videoId: "PAvDlRbTHoI", desc: "Proper installation of a suspended ceiling system from layout to tile placement." }
];

export default function SuspendedCeilingModule() {
  return (
    <ModuleTemplate
      moduleId="m22"
      moduleNumber="22"
      moduleTitle="Suspended Ceilings"
      moduleSubtitle="T-Bar Grid, Lighting & Recessed Panels"
      moduleDescription="Learn how to install suspended (drop) ceilings in residential and commercial restoration. This module covers grid components, layout planning, installation sequence, suspended lighting, and the most common suspended ceiling installation mistakes."
      heroColor="bg-slate-600"
      prevLink={{ href: "/module/m21", label: "Plumbing Fixtures" }}
      nextLink={{ href: "/module/m23", label: "HVAC General Knowledge" }}
      sections={sections}
      videos={videos}
    />
  );
}
