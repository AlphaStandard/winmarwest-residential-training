import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Plumbing Basics — Supply and Drain",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Every plumbing fixture has two systems: supply (water coming in) and drain (water going out). Supply lines are under pressure — they push water to the fixture. Drain lines rely on gravity — they must slope downward to carry water away. Understanding both systems helps you install fixtures correctly and troubleshoot problems.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Supply Side</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Hot and cold supply lines (usually 1/2 inch)</li>
              <li>• Shut-off valves under every fixture — always install these</li>
              <li>• Flexible braided supply lines connect shut-off to fixture</li>
              <li>• Always turn off the water before disconnecting supply lines</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Drain Side</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• P-trap under every fixture — holds water to block sewer gas</li>
              <li>• Drain lines must slope 1/4 inch per foot toward the main drain</li>
              <li>• Every fixture needs a vent (usually through the roof)</li>
              <li>• Never cap or remove a P-trap — sewer gas is toxic</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Installing a Sink and Faucet",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Install the faucet and drain assembly on the sink before dropping it into the countertop — much easier to work on a bench"],
                ["2","Apply plumber's putty or silicone under the sink rim (drop-in) or use mounting clips (undermount)"],
                ["3","Set the sink in the countertop cutout — press firmly to seat the putty or silicone"],
                ["4","Tighten the mounting clips from below to secure the sink"],
                ["5","Connect the hot and cold supply lines to the shut-off valves — hand-tight plus 1/4 turn with pliers"],
                ["6","Connect the P-trap to the drain tailpiece and the wall drain stub-out"],
                ["7","Turn on the water slowly — check all connections for leaks"],
                ["8","Run water for 2 minutes and check under the sink again — some leaks only appear under flow"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Installing a Toilet",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Toilets sit on a wax ring that seals the base of the toilet to the floor flange. The wax ring is a one-time-use seal — if the toilet is removed, a new wax ring must be installed before reinstalling the toilet.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Turn off the water at the shut-off valve; flush to empty the tank and bowl"],
                ["2","Disconnect the supply line; remove the old toilet (two bolts at the base)"],
                ["3","Stuff a rag in the floor drain to block sewer gas while working"],
                ["4","Clean the old wax from the floor flange"],
                ["5","Set the new wax ring on the flange (wax side up) or on the toilet horn"],
                ["6","Lower the toilet straight down onto the flange bolts — do not slide it"],
                ["7","Press down firmly and evenly to compress the wax ring — sit on the toilet to seat it"],
                ["8","Install washers and nuts on the flange bolts — tighten evenly, alternating sides"],
                ["9","Do not overtighten — the toilet base is porcelain and will crack"],
                ["10","Connect the supply line; turn on the water; flush several times and check for leaks at the base"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="font-semibold text-red-800 mb-1">Wax Ring Warning</p>
          <p className="text-sm text-red-700">If a toilet rocks or moves after installation, the wax ring seal is broken. A leaking wax ring allows sewer water to seep under the toilet and into the subfloor — causing rot and mold that can go undetected for years. A rocking toilet must be re-set with a new wax ring immediately.</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Installing a Shower and Bathtub",
    content: (
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Bathtub Installation</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Set the tub on a mortar bed or foam support — never on bare subfloor</li>
              <li>• Level the tub before connecting the drain</li>
              <li>• Connect the overflow and drain assembly before setting the tub in the alcove</li>
              <li>• Nail the tub flange to the studs — do not rely on caulk alone</li>
              <li>• Caulk the joint between the tub and the wall tile — never grout this joint</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Shower Pan / Base</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Pre-made acrylic or fibreglass bases: set on mortar bed; connect drain</li>
              <li>• Tile shower pan: requires a sloped mortar bed and waterproof liner</li>
              <li>• The drain must be the lowest point — slope is 1/4 inch per foot</li>
              <li>• Test the drain before tiling — run water and check for leaks</li>
            </ul>
          </div>
        </div>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Shower Door Type</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Hinged (pivot) door","Swings open; requires clearance in front; frameless looks modern"],
                ["Sliding (bypass) door","Two panels slide past each other; no swing clearance needed; common in tub/shower combos"],
                ["Bi-fold door","Folds in half; good for small spaces"],
              ].map(([t,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Bathroom Accessories",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Towel bars, toilet paper holders, mirrors, and medicine cabinets must be anchored securely. Items that are only anchored into drywall will pull out when used. Always anchor into studs or use proper wall anchors rated for the load.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Accessory</th><th className="text-left px-4 py-3">Anchor Method</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Towel bar","Into studs if possible; toggle bolts if not","Towel bars take significant load — must be secure"],
                ["Toilet paper holder","Wall anchor acceptable","Lower load; standard drywall anchor is usually sufficient"],
                ["Mirror","French cleat or mirror clips into studs","Large mirrors are heavy — always into studs"],
                ["Medicine cabinet (surface)","Screw into studs through back","Heavy when loaded — must be in studs"],
                ["Medicine cabinet (recessed)","Cut between studs; frame the opening","Requires cutting drywall; check for wiring first"],
              ].map(([a,m,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{a}</td><td className="px-4 py-3 text-muted-foreground">{m}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Failure Points — What Goes Wrong",
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          {[
            {t:"Rocking Toilet",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"A toilet that rocks has a broken wax ring seal. Sewer water leaks under the toilet with every flush, soaking into the subfloor. This causes rot and mold that can go undetected for years. Re-set immediately with a new wax ring."},
            {t:"Overtightening Toilet Bolts",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"The toilet base is porcelain — overtightening the flange bolts will crack it. Tighten until snug, then 1/4 turn more. If the toilet rocks, shim it level before tightening — do not try to tighten it down."},
            {t:"No Shut-Off Valves",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Every fixture must have its own shut-off valve. Without a shut-off, the entire water supply to the house must be turned off to service one faucet. Always install shut-offs — it is code and common sense."},
            {t:"Not Testing for Leaks After Install",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Always run water for at least 2 minutes after connecting any plumbing fixture and check all connections again. Some leaks only appear under sustained flow. A slow drip under a sink can cause significant cabinet damage over weeks."},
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
  { title: "How to Install Sinks, Faucets and Toilets", videoId: "o98yEP9l7XM", desc: "Simple guide to installing bathroom fixtures — sink, faucet, and toilet." },
  { title: "Installing Plumbing Fixtures", videoId: "sgZIefdsYdg", desc: "Overview of installing common plumbing fixtures in a residential bathroom." },
  { title: "How To Plumb A Bathroom In 20 Minutes", videoId: "Jt0VfS6xw2U", desc: "Beginner's guide to plumbing a sink, toilet, and shower drains and vents." },
  { title: "How To Install A Bathroom Vanity", videoId: "dMai9QEvqi8", desc: "Complete bathroom vanity installation including shutoff valves and P-trap." },
  { title: "How to Install Shower Fixtures", videoId: "-eLqNjnT2MI", desc: "Installing a supply elbow, hose, shower head, and valve trim cover." }
];

export default function PlumbingFixturesModule() {
  return (
    <ModuleTemplate
      moduleId="m21"
      moduleNumber="21"
      moduleTitle="Plumbing Fixtures"
      moduleSubtitle="Sinks, Toilets, Showers, Tubs & Bathroom Accessories"
      moduleDescription="Learn how to install residential plumbing fixtures in restoration work. This module covers supply and drain basics, sink and faucet installation, toilet installation with wax ring, bathtub and shower installation, shower doors, and bathroom accessories."
      heroColor="bg-blue-700"
      prevLink={{ href: "/module/m20", label: "Cabinets & Vanities" }}
      nextLink={{ href: "/module/m22", label: "Suspended Ceilings" }}
      sections={sections}
      videos={videos}
    />
  );
}
