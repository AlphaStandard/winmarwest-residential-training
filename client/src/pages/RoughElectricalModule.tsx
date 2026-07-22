import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Electrical Safety — Read This First",
    content: (
      <div className="space-y-4">
        <div className="bg-red-50 border-2 border-red-400 rounded-xl p-5">
          <p className="font-bold text-red-800 text-lg mb-2">Electricity Can Kill</p>
          <p className="text-sm text-red-700 mb-3">Electrical work is one of the most dangerous tasks in construction. A single mistake can cause electrocution, fire, or both. In Manitoba, Saskatchewan, and Alberta, electrical work must be performed by or under the direct supervision of a licensed electrician. You cannot perform electrical work independently without a licence.</p>
          <ul className="text-sm text-red-700 space-y-1">
            <li>• Always assume a wire is live until you have tested it and confirmed it is not</li>
            <li>• Always turn off the breaker AND lock it out before working on any circuit</li>
            <li>• Use a non-contact voltage tester to verify power is off before touching any wire</li>
            <li>• Never work alone on electrical tasks</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "How a Residential Electrical System Works",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Power enters a house from the utility company through the service entrance and into the main electrical panel (breaker panel or load centre). From there, individual circuits branch out through the house, each protected by a circuit breaker that trips (shuts off) if the circuit is overloaded or there is a fault.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Key Terms</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Hot wire</strong> — carries current to the device (black or red)</li>
              <li>• <strong>Neutral wire</strong> — returns current to the panel (white)</li>
              <li>• <strong>Ground wire</strong> — safety path for fault current (bare copper or green)</li>
              <li>• <strong>Circuit breaker</strong> — safety device that trips on overload</li>
              <li>• <strong>GFCI</strong> — Ground Fault Circuit Interrupter — required near water</li>
              <li>• <strong>AFCI</strong> — Arc Fault Circuit Interrupter — required in bedrooms</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Common Circuit Sizes</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>15A / 14-gauge</strong> — lighting circuits</li>
              <li>• <strong>20A / 12-gauge</strong> — kitchen, bathroom, garage receptacles</li>
              <li>• <strong>30A / 10-gauge</strong> — electric dryer, A/C</li>
              <li>• <strong>40A / 8-gauge</strong> — electric range/oven</li>
              <li>• <strong>50A / 6-gauge</strong> — large appliances, EV charger</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Wire Types and Colours",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Residential wiring in Canada uses NMD90 cable (also called Romex) — a plastic-sheathed cable containing the hot, neutral, and ground wires together. The sheath colour indicates the wire gauge and circuit size.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Sheath Colour</th><th className="text-left px-4 py-3">Wire Gauge</th><th className="text-left px-4 py-3">Circuit Size</th><th className="text-left px-4 py-3">Common Use</th></tr></thead>
            <tbody>
              {[
                ["White","14-gauge","15 amp","Lighting, general receptacles"],
                ["Yellow","12-gauge","20 amp","Kitchen, bathroom, garage receptacles"],
                ["Orange","10-gauge","30 amp","Dryer, A/C, water heater"],
                ["Black","8-gauge","40 amp","Electric range, large appliances"],
                ["Grey / Bare","Various","Various","Outdoor, underground, conduit wiring"],
              ].map(([c,g,s,u],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{c}</td><td className="px-4 py-3 text-muted-foreground">{g}</td><td className="px-4 py-3 text-muted-foreground">{s}</td><td className="px-4 py-3 text-muted-foreground">{u}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Rough-In: Boxes, Heights, and Spacing",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Rough-in electrical involves installing the electrical boxes (for receptacles, switches, and lights) and running the wire through the framing before the drywall goes up. Box placement must follow code requirements for height and spacing.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Device</th><th className="text-left px-4 py-3">Standard Height</th><th className="text-left px-4 py-3">Code Requirement</th></tr></thead>
            <tbody>
              {[
                ["Receptacle (outlet)","12 to 18 inches above finished floor","Max 1.8m (6 ft) between receptacles along any wall; no point on a wall more than 0.9m (3 ft) from a receptacle"],
                ["Switch","42 to 48 inches above finished floor","Must be accessible; not behind a door"],
                ["Kitchen counter receptacle","18 inches above counter","One receptacle per 0.9m (3 ft) of counter space; GFCI required"],
                ["Bathroom receptacle","At mirror height — typically 48 inches","GFCI required within 1.5m (5 ft) of water source"],
                ["Ceiling light box","Centred in room or per plan","Must be rated for the fixture weight; fan-rated box for ceiling fans"],
              ].map(([d,h,c],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{d}</td><td className="px-4 py-3 text-muted-foreground">{h}</td><td className="px-4 py-3 text-muted-foreground">{c}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Installing Lights, Switches, and Receptacles",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Once the rough-in is complete and drywall is installed, the trim-out stage involves installing the actual devices — receptacles, switches, and light fixtures. This work must be done with the power off and verified with a non-contact tester.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Receptacle Wiring (Standard)</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Black (hot) → brass-coloured screw (right side)</li>
              <li>• White (neutral) → silver-coloured screw (left side)</li>
              <li>• Bare copper (ground) → green screw</li>
              <li>• Tighten all screws firmly — loose connections cause arcing</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Switch Wiring (Single Pole)</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Both hot wires connect to the two brass screws</li>
              <li>• Ground connects to green screw</li>
              <li>• White wire used as a hot must be marked with black tape</li>
              <li>• Switch controls the hot wire only — never the neutral</li>
            </ul>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">240V Appliances (Oven, Dryer)</p>
          <p className="text-sm text-amber-700">240V circuits use two hot wires (black and red), a neutral (white), and a ground. The receptacle is a special 4-prong outlet (NEMA 14-30 for dryer, NEMA 14-50 for range). These circuits must be installed by a licensed electrician and inspected before use.</p>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "GFCI and AFCI Protection",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">GFCI (Ground Fault Circuit Interrupter) receptacles and breakers protect against electric shock near water. They detect tiny differences in current flow and trip in milliseconds — fast enough to prevent electrocution. The NBC requires GFCI protection in bathrooms, kitchens, garages, outdoors, and within 1.5m of any water source.</p>
        <p className="text-foreground leading-relaxed">AFCI (Arc Fault Circuit Interrupter) breakers protect against electrical fires caused by arcing in damaged or worn wiring. The NBC requires AFCI protection on all bedroom circuits and increasingly on all circuits in new construction. In restoration, AFCI breakers must be installed when replacing wiring in bedrooms.</p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="font-semibold text-blue-800 mb-1">Testing GFCI Devices</p>
          <p className="text-sm text-blue-700">Every GFCI receptacle has a TEST and RESET button. Press TEST — the receptacle should lose power. Press RESET — power should return. Test all GFCI devices after installation and monthly during use. A GFCI that does not trip on test must be replaced immediately.</p>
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
            {t:"Working on Live Circuits",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"The most dangerous mistake in electrical work. Always turn off the breaker, lock it out, and verify with a non-contact tester before touching any wire. Never assume a circuit is off."},
            {t:"Wrong Wire Gauge for Circuit",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Using 14-gauge wire on a 20-amp circuit is a fire hazard — the wire will overheat before the breaker trips. Always match wire gauge to circuit size."},
            {t:"Missing GFCI Where Required",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Bathrooms, kitchens, garages, and outdoor areas require GFCI protection. Missing GFCI protection is a code violation and an electrocution risk."},
            {t:"Loose Wire Connections",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Loose connections at devices and junction boxes cause arcing, which generates heat and can start fires inside the wall. All connections must be tight and secure."},
            {t:"Reversed Polarity",c:"bg-blue-50 border-blue-200",tc:"text-blue-800",dc:"text-blue-700",d:"Connecting the hot wire to the neutral screw and vice versa creates a shock hazard even when the device appears to work. Always connect black to brass and white to silver."},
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
  { title: "How To Install Rough In Electricity", videoId: "1D5OqJ5SF_I", desc: "Complete guide to installing rough-in electricity in a new construction house." },
  { title: "How to Rough-In Electrical Wiring in a Basement", videoId: "mv6xXtdT6yA", desc: "Rough-in electrical wiring for a room — switches, lights, outlets, and panel connections." },
  { title: "Bedroom Wiring Rough In — Beginners Guide", videoId: "DlxPQzPduCU", desc: "Step-by-step bedroom electrical rough-in for new construction." },
  { title: "How To Wire A Room For Electricity", videoId: "ccrQBLvQTPQ", desc: "Complete bedroom wiring rough-in walkthrough from start to finish." },
  { title: "Electrical Wiring Basics for Beginners", videoId: "crUtJb_2SAA", desc: "Home wiring basics explained simply for homeowners and beginners." }
];

export default function RoughElectricalModule() {
  return (
    <ModuleTemplate
      moduleId="m08"
      moduleNumber="08"
      moduleTitle="Rough-In Electrical"
      moduleSubtitle="Circuits, Wiring, Devices & Code Requirements"
      moduleDescription="Learn the fundamentals of residential electrical systems. This module covers electrical safety, circuit types, wire gauges, rough-in box placement, device wiring, GFCI and AFCI requirements, and the most dangerous electrical mistakes in restoration work."
      heroColor="bg-yellow-700"
      prevLink={{ href: "/module/m07", label: "Rough-In Plumbing" }}
      nextLink={{ href: "/module/m09", label: "Insulation Installation" }}
      sections={sections}
      videos={videos}
    />
  );
}
