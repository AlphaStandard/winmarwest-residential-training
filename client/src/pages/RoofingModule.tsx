import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Roofing Types",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Type</th><th className="text-left px-4 py-3">Description</th><th className="text-left px-4 py-3">Common Use</th></tr></thead>
            <tbody>
              {[
                ["Asphalt shingles","3-tab or architectural (laminated); most common; 20–50 year lifespan","Standard residential roofing across Canada"],
                ["Metal roofing (steel panels)","Corrugated or ribbed panels; very durable; 40–70 years","Residential and agricultural; growing in popularity"],
                ["Aluminum roofing","Lightweight; corrosion resistant; good for coastal areas","Specialty residential"],
                ["Rubber (EPDM)","Synthetic rubber membrane; excellent for flat and low-slope roofs","Flat roofs, low-slope additions, commercial"],
                ["Standing seam metal","Concealed fasteners; very clean look; premium product","High-end residential; commercial"],
                ["Low-slope membrane (TPO, modified bitumen)","Rolled membrane systems for roofs under 3:12 pitch","Flat roofs, low-slope sections"],
              ].map(([t,d,c],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{d}</td><td className="px-4 py-3 text-muted-foreground">{c}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Asphalt Shingle Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Asphalt shingles are the most common roofing material in prairie Canada. Understanding the correct installation sequence is critical — a single mistake in the underlayment or flashing can allow water to enter and cause significant damage that may not be discovered for years.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Install drip edge along the eaves (bottom edge) — over the roof deck, under the underlayment"],
                ["2","Install underlayment (felt paper or synthetic) — start at the bottom, overlap each row by 6 inches"],
                ["3","Install drip edge along the rakes (sides) — over the underlayment"],
                ["4","Install ice and water shield in the first 2 metres from the eave (required in MB, SK, AB)"],
                ["5","Install valley flashing in roof valleys"],
                ["6","Install step flashing where the roof meets a wall"],
                ["7","Start shingles at the bottom — first course overhangs the drip edge by 1/2 inch"],
                ["8","Nail each shingle with 4–6 nails in the nailing zone — not too high, not too low"],
                ["9","Stagger joints — no two joints should line up vertically"],
                ["10","Install ridge cap shingles along the peak"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Roof Ventilation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Proper roof ventilation is critical in prairie climates. Without ventilation, heat and moisture build up in the attic, causing ice dams in winter, premature shingle failure, and mold growth. The goal is balanced airflow — equal intake at the soffits and exhaust at the ridge.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Vent Type</th><th className="text-left px-4 py-3">Location</th><th className="text-left px-4 py-3">Function</th></tr></thead>
            <tbody>
              {[
                ["Soffit vents","Underside of the eave overhang","Intake — draws cool outside air into the attic"],
                ["Ridge vent","Along the peak of the roof","Exhaust — allows hot air to escape from the top"],
                ["Turtle vent (box vent)","On the roof surface near the ridge","Exhaust — passive; used when ridge vent is not possible"],
                ["Turbine vent","On the roof surface","Exhaust — spins in the wind to draw air out; more effective than turtle vent"],
                ["Power vent (electric)","On the roof surface","Exhaust — electrically powered fan; most effective; thermostat controlled"],
              ].map(([v,l,f],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{v}</td><td className="px-4 py-3 text-muted-foreground">{l}</td><td className="px-4 py-3 text-muted-foreground">{f}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Ice Dams — A Prairie Problem</p>
          <p className="text-sm text-amber-700">Ice dams form when heat escaping from the attic melts snow on the roof. The meltwater runs down and refreezes at the cold eave overhang, forming a dam. Water backs up under the shingles and leaks into the house. Proper attic insulation and ventilation prevents ice dams.</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Solar Panels — Detach and Reset",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">In restoration work, you may encounter homes with solar panels that need to be removed before roofing work and reinstalled after. This is called a detach-and-reset (D&R). The actual electrical disconnection and reconnection must be done by a licensed electrician or solar installer. Your role is to understand the process and coordinate with the right trades.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">D&R Process Overview</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>1. Licensed electrician/solar installer disconnects the electrical</li>
              <li>2. Panels are unbolted from the mounting rails</li>
              <li>3. Mounting rails are removed from the roof</li>
              <li>4. Roofing work is completed</li>
              <li>5. Mounting rails are re-installed and re-flashed</li>
              <li>6. Panels are re-mounted</li>
              <li>7. Licensed electrician reconnects the electrical</li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-800 mb-2">Never Touch the Electrical Connections</p>
            <p className="text-sm text-red-700">Solar panels generate electricity whenever they are exposed to light — even on cloudy days. The DC voltage from solar panels can be lethal. Never touch, cut, or disconnect any solar panel wiring. Always wait for a licensed electrician to disconnect the system before any work begins.</p>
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
            {t:"Missing Ice and Water Shield",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Ice and water shield is required in the first 2 metres from the eave in MB, SK, and AB. Without it, ice dams can force water under the shingles and into the house. This is a code requirement — not optional."},
            {t:"Incorrect Nail Placement",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Nails placed too high (above the nailing zone) do not hold the shingle down properly — wind can lift the shingle. Nails placed too low (through the exposed tab) puncture the shingle and create a water entry point. Always nail in the nailing zone marked on the shingle."},
            {t:"No Step Flashing at Wall-Roof Intersections",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Where a roof meets a wall (like a dormer or addition), step flashing must be installed — one piece of flashing per shingle course, woven between the shingles and the wall. Without step flashing, water runs behind the siding and into the wall."},
            {t:"Blocked Soffit Vents",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Insulation pushed against the soffit vents blocks the intake air flow. Without intake air, the ridge vent cannot exhaust — the ventilation system stops working. Always install baffles (ventilation channels) to keep the path from soffit to ridge clear."},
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
  { title: "How to Install Roof Shingles", videoId: "4z0_QHE7a4w", desc: "Step-by-step shingle installation — tar paper, drip edge, starter strip, shingles, and ridge cap." },
  { title: "Installing Asphalt Shingles the Right Way", videoId: "cf5fz-bkhMc", desc: "Proper asphalt shingle installation techniques for a long-lasting roof." },
  { title: "How to Install Shingles — Shingle Roof Install Guide", videoId: "d2yMg__T7Cw", desc: "Proper asphalt shingle installation from a professional roofing guide." },
  { title: "How To Install 3 Tab Shingles — Beginners Guide", videoId: "E-tYxgNA_bg", desc: "Step-by-step 3-tab shingle installation for beginners." },
  { title: "How to Install a Standing Seam Metal Roof", videoId: "pmIF5kAnDMk", desc: "Complete standing seam metal roof installation from start to finish." }
];

export default function RoofingModule() {
  return (
    <ModuleTemplate
      moduleId="m26"
      moduleNumber="26"
      moduleTitle="Roofing"
      moduleSubtitle="Shingles, Metal, Rubber, Low Slope & Ventilation"
      moduleDescription="Learn about residential roofing systems used in restoration work. This module covers roofing types, asphalt shingle installation, roof ventilation, solar panel detach-and-reset basics, and the most critical roofing failure points for prairie climates."
      heroColor="bg-neutral-700"
      prevLink={{ href: "/module/m25", label: "Siding" }}
      nextLink={{ href: "/module/m27", label: "Gutters, Soffit & Fascia" }}
      sections={sections}
      videos={videos}
    />
  );
}
