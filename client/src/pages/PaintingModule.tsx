import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Primer — Why It Matters",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Primer is the foundation of a good paint job. It seals the surface, improves paint adhesion, and ensures the topcoat goes on evenly. Skipping primer is one of the most common mistakes in restoration painting — it always shows up later as uneven sheen, poor coverage, or peeling paint.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Primer Type</th><th className="text-left px-4 py-3">Use</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["PVA drywall primer","New drywall and joint compound","Seals the paper and compound so paint goes on uniformly"],
                ["Latex primer","Previously painted walls in good condition","Fast drying; easy cleanup; good adhesion"],
                ["Oil-based primer","Stains, smoke, water damage, knots in wood","Blocks stains that latex primer cannot — shellac-based is even stronger"],
                ["Shellac-based primer (BIN)","Severe smoke, pet odours, water stains, mold stains","Strongest stain blocker; dries in 45 minutes; cleanup with denatured alcohol"],
                ["Bonding primer","Glossy surfaces, tile, glass, metal","Adheres to surfaces that regular primer cannot grip"],
              ].map(([t,u,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{u}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Lead Paint — Testing and Safety",
    content: (
      <div className="space-y-4">
        <div className="bg-red-50 border-2 border-red-400 rounded-xl p-5">
          <p className="font-bold text-red-800 text-lg mb-2">Lead Paint Warning</p>
          <p className="text-sm text-red-700 mb-3">Homes built before 1978 may have lead-based paint. Lead paint that is in good condition is not immediately dangerous, but sanding, scraping, or disturbing it creates lead dust that is extremely hazardous — especially to children and pregnant women. Lead poisoning causes permanent neurological damage.</p>
          <ul className="text-sm text-red-700 space-y-1">
            <li>• Test before sanding or scraping any paint in homes built before 1978</li>
            <li>• Use a lead test swab kit (available at hardware stores) or hire a certified inspector</li>
            <li>• If lead is found, wear an N100 respirator, Tyvek suit, and gloves</li>
            <li>• Wet sanding reduces dust — never dry sand lead paint</li>
            <li>• Dispose of lead dust and debris as hazardous waste</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Paint Types and Sheens",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Sheen</th><th className="text-left px-4 py-3">Best Use</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Flat / Matte","Ceilings, low-traffic walls","Hides imperfections best; not washable"],
                ["Eggshell","Living rooms, bedrooms","Slight sheen; slightly washable; most common for walls"],
                ["Satin","Kitchens, bathrooms, high-traffic areas","More washable; shows imperfections more than eggshell"],
                ["Semi-gloss","Trim, doors, cabinets, bathrooms","Very washable; durable; shows all surface imperfections"],
                ["Gloss","Doors, trim, furniture","Highest sheen; most durable; requires Level 5 finish on drywall"],
              ].map(([s,b,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{s}</td><td className="px-4 py-3 text-muted-foreground">{b}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Cut-In Technique",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Cutting in is the process of painting a precise line along edges — where the wall meets the ceiling, corners, trim, and around windows and doors — using a brush before rolling the main field of the wall. A clean cut-in line is the mark of a professional painter.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Cut-In Technique</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Use a 2.5-inch angled sash brush</li>
              <li>• Load the brush — tap off excess (do not wipe)</li>
              <li>• Start 1/2 inch from the edge, then drag toward the edge</li>
              <li>• Use the tip of the brush to feather the line</li>
              <li>• Keep a wet edge — do not let the cut-in dry before rolling</li>
              <li>• Roll the wall while the cut-in is still wet to blend the edges</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Common Cut-In Mistakes</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Too much paint on the brush — causes drips and runs</li>
              <li>• Cutting in the whole room then rolling — dried edge shows as a line</li>
              <li>• Pressing too hard — leaves brush marks</li>
              <li>• Not using a quality brush — cheap brushes leave streaks</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Painting Millwork, Doors, and Trim",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Millwork (baseboards, door casings, window trim, crown moulding) is typically painted with semi-gloss or gloss paint for durability and washability. The order of painting matters — always paint in this sequence to avoid getting wall paint on trim or trim paint on walls.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Order</th><th className="text-left px-4 py-3">What to Paint</th><th className="text-left px-4 py-3">Why</th></tr></thead>
            <tbody>
              {[
                ["1st","Ceiling","Drips fall on walls and trim — painted last"],
                ["2nd","Walls","Cut in at ceiling and trim; roll the field"],
                ["3rd","Trim and millwork","Cut in at wall; brush trim carefully"],
                ["4th","Doors","Last — most handled surface; paint fresh"],
              ].map(([o,w,r],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{o}</td><td className="px-4 py-3 font-semibold">{w}</td><td className="px-4 py-3 text-muted-foreground">{r}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Exterior Painting — Siding, Fences, and Trim",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Exterior painting requires paint specifically formulated for outdoor use — it must withstand UV, moisture, temperature swings, and in prairie climates, extreme cold. Never use interior paint outdoors.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Exterior Prep — Critical</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Pressure wash the surface — remove dirt, mold, and loose paint</li>
              <li>• Scrape and sand all peeling paint</li>
              <li>• Caulk all gaps around trim, windows, and doors</li>
              <li>• Prime all bare wood and repaired areas</li>
              <li>• Do not paint in temperatures below 10°C or above 30°C</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Application</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Spray for large siding areas — back-brush to work paint into the surface</li>
              <li>• Brush and roll for trim and smaller areas</li>
              <li>• Two coats required over primer</li>
              <li>• Paint from top to bottom — drips fall on unpainted surface</li>
              <li>• Avoid painting in direct sun — paint dries too fast and does not bond</li>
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
        <div className="space-y-3">
          {[
            {t:"Skipping Primer on New Drywall",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Paint applied directly to new drywall without primer causes flashing — the compound absorbs paint differently than the paper, creating dull spots that are visible even after multiple coats."},
            {t:"Not Testing for Lead Paint",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Sanding or scraping lead paint without protection creates toxic dust. Always test before sanding any paint in homes built before 1978."},
            {t:"Dried Cut-In Edge",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Cutting in the entire room and letting it dry before rolling leaves a visible line where the brush and roller edges meet. Always roll while the cut-in is still wet."},
            {t:"Painting in Wrong Temperature",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Painting exterior surfaces below 10°C causes the paint to not cure properly — it will peel within one season. Check the temperature and forecast before starting any exterior painting."},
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
  { title: "How To Prep And Prime New Drywall", videoId: "MyyH4EySCkk", desc: "Step-by-step drywall dust removal and PVA primer application before painting." },
  { title: "Painting New Construction Interior Walls — PVA Primer", videoId: "gb5lzNfcYXU", desc: "Why PVA primer is critical on new drywall and how to apply it correctly." },
  { title: "PRIMING AND PAINTING WALLS — New Construction", videoId: "B1PdlUVaHf4", desc: "Complete priming and painting process for new drywall in a construction setting." },
  { title: "How I Like To PRIME FRESH DRYWALL", videoId: "jBuGwU-j5tI", desc: "Tips for a perfect coat of primer over fresh drywall before finish painting." },
  { title: "How to Prime a Wall for Painting — The Correct Way", videoId: "35E2zxFPcI8", desc: "Proper priming techniques to get the best finished paint result." }
];

export default function PaintingModule() {
  return (
    <ModuleTemplate
      moduleId="m15"
      moduleNumber="15"
      moduleTitle="Primer & Painting"
      moduleSubtitle="New Drywall, Old Paint, Lead Testing & Exterior"
      moduleDescription="Learn professional painting techniques for residential restoration. This module covers primer selection, lead paint testing, paint sheens, cut-in technique, painting millwork and doors, exterior painting, and the most common painting mistakes."
      heroColor="bg-indigo-700"
      prevLink={{ href: "/module/m14", label: "Drywall Texture" }}
      nextLink={{ href: "/module/m16", label: "Floor Sheathing & Underlay" }}
      sections={sections}
      videos={videos}
    />
  );
}
