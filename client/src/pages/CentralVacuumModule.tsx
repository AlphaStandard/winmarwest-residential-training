import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "How a Central Vacuum System Works",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">A central vacuum system has a power unit (motor and collection canister) installed in a utility area — usually the basement, garage, or mechanical room. PVC pipe runs through the walls to inlet valves in each room. The user plugs a hose into the inlet valve, which activates the power unit and creates suction throughout the pipe network.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">System Components</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Power unit</strong> — motor, filter, and collection canister; mounted on wall</li>
              <li>• <strong>PVC tubing</strong> — 2-inch diameter; runs through walls, floors, and ceilings</li>
              <li>• <strong>Inlet valves</strong> — wall-mounted ports where the hose plugs in</li>
              <li>• <strong>Exhaust</strong> — vents outside the home (filtered exhaust is preferred)</li>
              <li>• <strong>Low-voltage wiring</strong> — runs alongside the PVC to signal the power unit</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Advantages Over Portable Vacuums</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• More powerful suction than portable units</li>
              <li>• Exhausts outside — no recirculation of dust and allergens</li>
              <li>• Quieter — the motor is in a remote location</li>
              <li>• Convenient — no carrying a heavy unit between rooms</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Pipe Routing and Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Central vacuum pipe is typically installed during the framing stage when walls are open. In restoration work, it is often installed after drywall by fishing pipe through walls — similar to running electrical wire. The pipe runs from the power unit to each inlet valve location.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Plan the pipe route — minimize bends; each 90-degree elbow reduces suction"],
                ["2","Mark inlet valve locations — typically one per 600 sq ft; 30-foot hose reaches most of the room"],
                ["3","Cut inlet valve holes in the drywall — use the template provided with the inlet valve"],
                ["4","Fish pipe through walls — use a fish tape or drill through top and bottom plates"],
                ["5","Connect pipe sections with PVC cement — clean, prime, and cement each joint"],
                ["6","Run low-voltage wire alongside the pipe — connects inlet valves to the power unit"],
                ["7","Mount the power unit on the wall in the utility area — must be accessible for emptying"],
                ["8","Connect all pipe runs to the power unit inlet"],
                ["9","Test each inlet valve — plug in the hose and confirm suction and auto-start"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Inlet Valve Installation",
    content: (
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Inlet Valve Placement</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Standard height: 12 inches from the floor (same as electrical outlets)</li>
              <li>• Place near a doorway so the hose can reach both rooms</li>
              <li>• Avoid placing in corners — the hose must reach the full room</li>
              <li>• Kitchen: place near the toe kick area for a hide-a-hose option</li>
              <li>• Garage: one inlet valve is standard</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Connecting the Inlet Valve</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Slide the inlet valve bracket into the wall cutout</li>
              <li>• Connect the PVC pipe to the back of the inlet valve with PVC cement</li>
              <li>• Connect the low-voltage wires to the inlet valve terminals</li>
              <li>• Snap the inlet valve cover plate onto the bracket</li>
              <li>• Test by plugging in the hose — the power unit should start automatically</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Failure Points — What Goes Wrong",
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          {[
            {t:"Too Many 90-Degree Elbows",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Each 90-degree elbow in the pipe run reduces suction. Use sweep elbows (gradual curves) instead of sharp 90-degree elbows wherever possible. More than 4–5 sharp elbows in a run will noticeably reduce performance."},
            {t:"Pipe Joints Not Cemented",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"PVC joints that are not cemented will leak air, reducing suction throughout the system. Every joint must be cleaned, primed, and cemented. A loose joint inside a wall is very difficult to find and fix after drywall is installed."},
            {t:"Low-Voltage Wire Not Connected",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"If the low-voltage wire is not connected to an inlet valve, the power unit will not start when the hose is plugged in at that valve. The user must manually turn on the power unit — inconvenient and often missed during testing."},
            {t:"Power Unit Not Accessible",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"The power unit canister must be emptied regularly. If it is mounted in a location that is difficult to access (behind a furnace, in a crawlspace), the homeowner will not maintain it and the system will lose suction as the canister fills."},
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
  { title: "Install a Central Vacuum System", videoId: "t9LkM9sSfoc", desc: "Ron Hazelton's guide to installing a central vacuum system in a home." },
  { title: "How To Install Your Central Vacuum System", videoId: "cw062hYX4zU", desc: "Seven-step guide to central vacuum installation in new construction or existing homes." },
  { title: "Modern Central Vacuum Cleaner Installation", videoId: "Rguo1DIhLqU", desc: "How to install a central vacuum in new construction — the ideal time for installation." },
  { title: "Central Vacuum System in New Construction", videoId: "XLT7QMEyMew", desc: "Complete installation guide for central vacuum in a new construction home." },
  { title: "Central Vacuum Retrofit Installation", videoId: "D9af5QOQYxw", desc: "How to retrofit a central vacuum system into an existing finished home." }
];

export default function CentralVacuumModule() {
  return (
    <ModuleTemplate
      moduleId="m24"
      moduleNumber="24"
      moduleTitle="Central Vacuum Systems"
      moduleSubtitle="Power Unit, Pipe Routing & Inlet Valves"
      moduleDescription="Learn how to install central vacuum systems in residential restoration. This module covers system components, pipe routing, inlet valve installation, low-voltage wiring, and the most common central vacuum installation mistakes."
      heroColor="bg-gray-700"
      prevLink={{ href: "/module/m23", label: "HVAC General Knowledge" }}
      nextLink={{ href: "/module/m25", label: "Siding" }}
      sections={sections}
      videos={videos}
    />
  );
}
