import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Forced Air Furnace — How It Works",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">A forced air furnace heats air and distributes it through the house via a duct system. Cold air returns to the furnace through return ducts, gets heated, and is pushed back out through supply ducts. Understanding the basic components helps you identify what you are looking at on a job site and speak intelligently with the homeowner and HVAC contractor.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Component</th><th className="text-left px-4 py-3">What It Does</th></tr></thead>
            <tbody>
              {[
                ["Heat exchanger","Heats the air without mixing combustion gases into the air supply — a cracked heat exchanger is a carbon monoxide hazard"],
                ["Blower motor","Pushes heated air through the duct system"],
                ["Burner","Burns natural gas or propane to create heat"],
                ["Flue / exhaust","Vents combustion gases outside — must never be blocked"],
                ["Filter","Removes dust and particles from the return air — must be changed regularly"],
                ["Thermostat","Controls when the furnace turns on and off"],
                ["High-efficiency (condensing) furnace","Has a second heat exchanger that extracts more heat; vents through PVC pipe instead of metal flue"],
              ].map(([c,d],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{c}</td><td className="px-4 py-3 text-muted-foreground">{d}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Central Air Conditioning — How It Works",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">A central air conditioning system uses the same duct system as the furnace. The A/C unit has two parts: the indoor evaporator coil (mounted on the furnace) and the outdoor condenser unit. Refrigerant circulates between them, absorbing heat from inside the house and releasing it outside.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Key Components</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Evaporator coil</strong> — inside, on top of the furnace; absorbs heat from the air</li>
              <li>• <strong>Condenser unit</strong> — outside; releases heat to the outdoors</li>
              <li>• <strong>Refrigerant lines</strong> — connect the indoor and outdoor units; must not be damaged</li>
              <li>• <strong>Condensate drain</strong> — removes moisture from the air; must be clear</li>
            </ul>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="font-semibold text-amber-800 mb-2">Important: Refrigerant Lines</p>
            <p className="text-sm text-amber-700">Refrigerant lines (the copper pipes connecting indoor and outdoor units) must never be kinked, cut, or damaged. Refrigerant is a controlled substance — only licensed HVAC technicians can handle it. If refrigerant lines are damaged during restoration work, stop and call an HVAC contractor.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Hot Water Tank and On-Demand Water Heater",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Type</th><th className="text-left px-4 py-3">How It Works</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Traditional tank water heater","Heats and stores 40–80 gallons of hot water","Most common; gas or electric; standby heat loss is a disadvantage"],
                ["Tankless (on-demand) water heater","Heats water only when needed — no storage tank","More energy efficient; higher upfront cost; requires larger gas line or electrical service"],
                ["Heat pump water heater","Uses heat pump technology to heat water","Very efficient; requires warm space to operate; common in newer homes"],
              ].map(([t,h,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{h}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="font-semibold text-red-800 mb-1">Temperature and Pressure Relief Valve (T&P Valve)</p>
          <p className="text-sm text-red-700">Every water heater has a T&P valve — a safety device that releases pressure if the tank overheats. The discharge pipe from the T&P valve must run to within 6 inches of the floor or to a drain. Never cap or plug a T&P valve — it is a critical safety device. If it is dripping, the tank may be overpressurized — call a plumber.</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Identifying Systems on a Job Site",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">On a restoration job site, you need to be able to identify HVAC systems, know what to protect, and know what to report to your supervisor or the HVAC contractor. You do not need to repair these systems — but you do need to know what you are looking at.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">What You See</th><th className="text-left px-4 py-3">What It Is</th><th className="text-left px-4 py-3">What To Do</th></tr></thead>
            <tbody>
              {[
                ["Large metal box in basement/utility room","Furnace","Do not block the flue, filter, or air return; report any damage"],
                ["White or grey PVC pipes coming through wall","High-efficiency furnace exhaust/intake","Do not block or damage; these are combustion air and exhaust"],
                ["Copper pipes with insulation (black foam)","Refrigerant lines for A/C","Do not kink, cut, or damage; call HVAC if damaged"],
                ["Metal box on top of furnace","Evaporator coil (A/C)","Do not damage; report water leaks from this unit"],
                ["Large unit outside on a pad","Condenser (A/C) or heat pump","Keep clear of debris; do not damage refrigerant lines"],
                ["Tank in utility room with pipes","Water heater","Do not block T&P valve discharge; report leaks"],
                ["Small wall-mounted unit","Tankless water heater","Report any water or gas leaks"],
              ].map(([w,i,d],idx)=>(<tr key={idx} className={idx%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{w}</td><td className="px-4 py-3 text-muted-foreground">{i}</td><td className="px-4 py-3 text-muted-foreground">{d}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Safety — What You Must Never Do",
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          {[
            {t:"Never Block a Furnace Flue",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"A blocked furnace flue traps combustion gases — including carbon monoxide — inside the home. Carbon monoxide is odourless and colourless and can be fatal within minutes. Never store materials in front of or on top of a furnace flue."},
            {t:"Never Cap or Plug a T&P Valve",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"The temperature and pressure relief valve on a water heater is a critical safety device. A plugged T&P valve can cause the tank to explode if the pressure builds too high. Never plug, cap, or remove this valve."},
            {t:"Never Damage Refrigerant Lines",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Refrigerant is a controlled substance. Damaging refrigerant lines releases refrigerant into the atmosphere (an environmental offence) and disables the A/C system. Only licensed HVAC technicians can handle refrigerant."},
            {t:"Never Assume Gas Is Off",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Before doing any work near gas lines or appliances, confirm the gas is shut off at the meter. If you smell gas at any time — leave the building immediately and call the gas company from outside."},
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
  { title: "HVAC System Basics and Terminology", videoId: "644g-M63NLI", desc: "Introduction to HVAC system types, how they work, and key terminology for new technicians." },
  { title: "How Does A House HVAC System Work", videoId: "J2trypDXPmE", desc: "Explanation of how air conditioning, furnaces, heat pumps, and mini-splits work." },
  { title: "How Furnaces Work In Simple Terms", videoId: "kmZu2lXg91Q", desc: "Simple explanation of how a gas furnace works — fuel, heat exchanger, and airflow." },
  { title: "How to Understand Thermal Heating Systems", videoId: "FlZt3aedGgs", desc: "This Old House explains boilers, baseboard heating, and thermal heating systems." }
];

export default function HVACModule() {
  return (
    <ModuleTemplate
      moduleId="m23"
      moduleNumber="23"
      moduleTitle="HVAC General Knowledge"
      moduleSubtitle="Furnace, A/C, Hot Water Tank & On-Demand Systems"
      moduleDescription="General knowledge of residential HVAC systems for restoration staff. This module covers how furnaces, air conditioning, and water heaters work, how to identify them on a job site, what to protect, and critical safety rules. This is knowledge-only — HVAC repair and installation requires a licensed technician."
      heroColor="bg-zinc-700"
      prevLink={{ href: "/module/m22", label: "Suspended Ceilings" }}
      nextLink={{ href: "/module/m24", label: "Central Vacuum Systems" }}
      sections={sections}
      videos={videos}
    />
  );
}
