import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "What Is Rough-In Plumbing?",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Rough-in plumbing is the first stage of plumbing work — it involves installing all the pipes, drains, and supply lines inside the walls and floors before the drywall goes up. The rough-in stage sets the location of every future fixture: sinks, toilets, showers, and bathtubs. Getting the rough-in right is critical because fixing mistakes after the walls are closed is very expensive.</p>
        <p className="text-foreground leading-relaxed">In restoration work, you will often be assisting a licensed plumber during rough-in, or you may be responsible for understanding what is in the walls before you close them up. This module gives you the foundational knowledge to work safely and intelligently around plumbing systems.</p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Important — Licensing</p>
          <p className="text-sm text-amber-700">In Manitoba, Saskatchewan, and Alberta, plumbing work must be performed by or under the direct supervision of a licensed journeyman plumber. You can assist and learn, but you cannot perform plumbing work independently without a licence. Always work with a licensed plumber on plumbing tasks.</p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "The Two Plumbing Systems: Supply and Drain",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Every residential plumbing system has two separate systems that work together: the supply system (which brings clean water in under pressure) and the drain-waste-vent (DWV) system (which removes used water and sewage by gravity).</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="font-semibold text-blue-800 mb-2">Supply System</p>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Pressurized — water is pushed through pipes</li>
              <li>• Cold water: blue or black pipe</li>
              <li>• Hot water: red pipe (from water heater)</li>
              <li>• Common materials: copper, PEX, CPVC</li>
              <li>• Requires shut-off valves at each fixture</li>
              <li>• Pipes can run in any direction</li>
            </ul>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
            <p className="font-semibold text-orange-800 mb-2">Drain-Waste-Vent (DWV)</p>
            <ul className="text-sm text-orange-700 space-y-1">
              <li>• Gravity-fed — must slope downhill</li>
              <li>• Minimum 1/4 inch drop per foot of run</li>
              <li>• Common materials: ABS (black), PVC (white)</li>
              <li>• Requires a trap at every fixture</li>
              <li>• Requires a vent to prevent siphoning</li>
              <li>• Larger pipes than supply lines</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Pipe Materials",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Material</th><th className="text-left px-4 py-3">Use</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Copper","Supply lines — hot and cold","Durable, long-lasting, expensive; soldered or press-fit connections"],
                ["PEX (Cross-linked polyethylene)","Supply lines — hot and cold","Flexible, freeze-resistant, easy to install; crimp or clamp connections"],
                ["ABS (Acrylonitrile Butadiene Styrene)","Drain, waste, and vent — black","Common in older Canadian homes; glued connections"],
                ["PVC (Polyvinyl Chloride)","Drain, waste, and vent — white","Common in newer construction; glued connections; not for hot water supply"],
                ["CPVC","Supply lines — hot and cold","Rigid plastic; handles higher temperatures than PVC; glued connections"],
                ["Galvanized steel","Old supply lines — grey/rusty","Found in older homes; corrodes over time; replace when found"],
              ].map(([m,u,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{m}</td><td className="px-4 py-3 text-muted-foreground">{u}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Rough-In Dimensions — Common Fixtures",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Every fixture has standard rough-in dimensions — the location where the supply lines and drain must be placed in the wall or floor. These dimensions must be precise because they determine where the fixture will sit and whether it will fit properly.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Fixture</th><th className="text-left px-4 py-3">Drain Location</th><th className="text-left px-4 py-3">Supply Lines</th></tr></thead>
            <tbody>
              {[
                ["Toilet","12\" from finished wall to centre of drain (most common)","Supply: 6\" left of centre, 8\" above floor"],
                ["Bathroom sink","Drain: 16-20\" above floor, centred","Hot left, cold right — 4\" apart, 18-20\" above floor"],
                ["Kitchen sink","Drain: 16-20\" above floor, centred under sink","Hot left, cold right — 8\" apart, 18-20\" above floor"],
                ["Shower","Drain: centred in shower base","Valve: 48\" above floor, centred; showerhead: 78-80\" above floor"],
                ["Bathtub","Drain: per tub spec — typically 14-15\" from end wall","Valve: 28\" above floor; spout: 4\" above tub deck"],
                ["Washing machine","Standpipe: 30-36\" above floor","Hot left, cold right — 6\" apart, 42\" above floor"],
              ].map(([f,d,s],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{f}</td><td className="px-4 py-3 text-muted-foreground">{d}</td><td className="px-4 py-3 text-muted-foreground">{s}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Always Check the Fixture Spec Sheet</p>
          <p className="text-sm text-amber-700">Rough-in dimensions can vary by manufacturer. Always check the installation spec sheet that comes with the specific fixture being installed before setting the rough-in location.</p>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Shut-Off Valves and Isolation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Every fixture must have a shut-off valve (also called an isolation valve or stop valve) on both the hot and cold supply lines. This allows the fixture to be serviced or replaced without shutting off water to the entire house. In restoration work, you will often find missing or corroded shut-off valves that need to be replaced.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Types of Shut-Off Valves</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Angle stop</strong> — most common under sinks and toilets; 90-degree turn from wall to fixture</li>
              <li>• <strong>Straight stop</strong> — used when pipe comes from the floor</li>
              <li>• <strong>Ball valve</strong> — quarter-turn, most reliable; used on main lines</li>
              <li>• <strong>Gate valve</strong> — older style; prone to failure; replace when found</li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-800 mb-2">In Restoration — Always Check</p>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• Locate the main shut-off before starting any plumbing work</li>
              <li>• Test all shut-off valves — corroded valves may not close fully</li>
              <li>• Replace any valve that does not close completely</li>
              <li>• Never assume a valve works until you test it</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Venting and Traps",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Every drain must have a trap — a U-shaped section of pipe that holds water and creates a seal to prevent sewer gases from entering the building. The most common trap is the P-trap, which is the curved pipe you see under every sink. Traps must be accessible for cleaning and must not be buried in walls or floors.</p>
        <p className="text-foreground leading-relaxed">Every trap must also be vented. The vent pipe connects the drain system to the outside air (usually through the roof) and prevents the water in the trap from being siphoned out when water drains nearby. Without a vent, you will hear gurgling drains and smell sewer gas.</p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Key Rule</p>
          <p className="text-sm text-amber-700">Every fixture must have a trap. Every trap must have a vent. No exceptions. A drain without a vent or a missing trap is a code violation and a health hazard from sewer gas (which contains hydrogen sulfide and methane).</p>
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
            {t:"Wrong Rough-In Dimensions",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Rough-in dimensions that are off by even an inch can mean the fixture does not fit or the drain does not align. Always measure twice and confirm against the fixture spec sheet before cutting."},
            {t:"Drain Without Proper Slope",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Drain pipes that do not have the minimum 1/4 inch per foot slope will not drain properly. Water will sit in the pipe, causing clogs, odours, and eventual backups."},
            {t:"Missing Trap",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"A drain without a trap allows sewer gas directly into the building. This is a health hazard and a code violation. Every fixture must have a trap."},
            {t:"Missing Vent",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Without a vent, the trap will be siphoned out when water drains nearby, allowing sewer gas in. Signs include gurgling drains and sewer smell in the building."},
            {t:"Corroded or Stuck Shut-Off Valves",c:"bg-blue-50 border-blue-200",tc:"text-blue-800",dc:"text-blue-700",d:"Old shut-off valves that have not been used in years often seize or do not close fully. Always test and replace any valve that does not work before closing up the walls."},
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
  { title: "Plumbing a Bathroom Explained in 4 Minutes", videoId: "lxhUIkZrnFw", desc: "Quick overview of bathroom rough-in plumbing — toilet flange, trap arm, and drain lines." },
  { title: "How To Plumb a Bathroom with Diagrams", videoId: "bbqZ12QhoY4", desc: "Comprehensive bathroom plumbing tutorial with free plumbing diagrams." },
  { title: "Installing Drain Waste and Vent Lines", videoId: "x2a8b8BHdqI", desc: "Step-by-step guide to DWV line installation including fittings, venting, and pipe sizing." },
  { title: "Rough DWV Plumbing 101", videoId: "fMjl0aGW_hM", desc: "Basic steps for DWV rough plumbing in a residential building." },
  { title: "The Basics of Venting in Plumbing", videoId: "YWZOrZLnC9M", desc: "How plumbing vents work and why they are critical for proper drainage." }
];

export default function RoughPlumbingModule() {
  return (
    <ModuleTemplate
      moduleId="m07"
      moduleNumber="07"
      moduleTitle="Rough-In Plumbing"
      moduleSubtitle="Supply Lines, Drain Systems & Fixture Rough-Ins"
      moduleDescription="Learn the fundamentals of residential rough-in plumbing. This module covers supply and drain systems, pipe materials, rough-in dimensions for common fixtures, shut-off valves, traps and venting, and the most common plumbing mistakes in restoration work."
      heroColor="bg-blue-800"
      prevLink={{ href: "/module/m06", label: "Structural Identification" }}
      nextLink={{ href: "/module/m08", label: "Rough-In Electrical" }}
      sections={sections}
      videos={videos}
    />
  );
}
