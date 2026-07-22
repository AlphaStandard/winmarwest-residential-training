import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "What Is Drywall Finishing?",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Drywall finishing (also called taping and mudding) is the process of covering the seams, screw holes, and corners of hung drywall with joint compound so the surface looks smooth and flat. It is done in multiple coats — each coat is applied, allowed to dry, and then sanded before the next coat goes on. The goal is a surface that looks like one solid, seamless wall.</p>
        <p className="text-foreground leading-relaxed">In restoration work, drywall finishing is one of the most visible skills. A poorly finished wall is obvious to any homeowner. Taking the time to do it right — with proper coats, proper drying, and proper sanding — is what separates a professional job from an amateur one.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Finish Level</th><th className="text-left px-4 py-3">Description</th><th className="text-left px-4 py-3">Where Used</th></tr></thead>
            <tbody>
              {[
                ["Level 1","Tape embedded, no finish coat","Concealed spaces — attics, above ceilings"],
                ["Level 2","Tape + one coat over tape and fasteners","Garages, storage areas, tile substrate"],
                ["Level 3","Tape + two coats, light sand","Areas to receive heavy texture"],
                ["Level 4","Tape + three coats, sanded smooth","Flat paint, light texture, most restoration work"],
                ["Level 5","Level 4 + skim coat over entire surface","Gloss paint, critical lighting, high-end finish"],
              ].map(([l,d,w],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{l}</td><td className="px-4 py-3 text-muted-foreground">{d}</td><td className="px-4 py-3 text-muted-foreground">{w}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Joint Compound Types",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Type</th><th className="text-left px-4 py-3">Dry Time</th><th className="text-left px-4 py-3">Best Use</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["All-purpose compound","24 hrs per coat","Taping and finishing — general use","Most common; pre-mixed; shrinks as it dries"],
                ["Lightweight compound","Faster than all-purpose","Finish coats and skim coats","Less shrinkage; easier to sand; not for first coat over tape"],
                ["Setting compound (hot mud)","20, 45, 90 min (by product)","First coat over tape; filling large gaps","Chemical set — does not shrink; very hard; harder to sand"],
                ["Topping compound","24 hrs","Final finish coat only","Very smooth; easy to sand; not for taping"],
              ].map(([t,d,b,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{d}</td><td className="px-4 py-3 text-muted-foreground">{b}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Taping — The First Coat",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">The first coat embeds the paper tape into the joint compound over every seam. Paper tape reinforces the seam and prevents cracking. Mesh tape can be used with setting compound but is weaker than paper tape for flat seams.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Apply a thin bed coat of compound over the seam with a 6-inch knife"],
                ["2","Press paper tape into the wet compound — centre it over the seam"],
                ["3","Drag the knife over the tape at a low angle to embed it and squeeze out excess compound"],
                ["4","Apply a thin skim coat over the tape — just enough to fill the tape texture"],
                ["5","Fill all screw holes with compound — one pass, flush with the surface"],
                ["6","Let dry completely (24 hours minimum) before the second coat"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Second and Third Coats — Feathering",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">The second and third coats build up the seam and blend it into the surrounding wall. Each coat is applied wider than the last — this is called feathering. The goal is to gradually taper the compound out so there is no visible ridge where the seam is.</p>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {coat:"First Coat",knife:"6-inch knife",width:"4–6 inches wide",note:"Embed tape, fill screw holes"},
            {coat:"Second Coat",knife:"8 or 10-inch knife",width:"8–10 inches wide",note:"Sand lightly after drying"},
            {coat:"Third Coat",knife:"10 or 12-inch knife",width:"12–14 inches wide",note:"Feather edges very thin; sand smooth"},
          ].map((c,i)=>(
            <div key={i} className="bg-card border border-border rounded-xl p-4">
              <p className="font-semibold text-foreground mb-2">{c.coat}</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Knife: {c.knife}</li>
                <li>Width: {c.width}</li>
                <li>{c.note}</li>
              </ul>
            </div>
          ))}
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">The Key to a Flat Wall</p>
          <p className="text-sm text-amber-700">Each coat must be fully dry before the next coat is applied. Applying wet compound over wet compound causes the surface to crack and bubble. In cold or humid conditions, drying time can be 36–48 hours. Use a heater and ventilation to speed drying.</p>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Corners — Inside and Outside",
    content: (
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Inside Corners</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Apply compound to both sides of the corner</li>
              <li>• Fold paper tape in half lengthwise and press into the corner</li>
              <li>• Use a corner knife or a regular knife to smooth both sides</li>
              <li>• Apply second and third coats — feather out from the corner</li>
              <li>• Inside corners are finished one side at a time — let one side dry before doing the other</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Outside Corners</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Install metal or vinyl corner bead — nail or crimp to the corner</li>
              <li>• Apply compound over the bead — feather out 6–8 inches on each side</li>
              <li>• The bead nose acts as a guide for the knife</li>
              <li>• Two to three coats required — same as flat seams</li>
              <li>• Corner bead protects the corner from impact damage</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Sanding and Spot Checking",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Sanding smooths the dried compound and removes ridges, tool marks, and high spots. Use 120-grit sandpaper for the second coat and 150 or 220-grit for the final coat. Always sand with a sanding pole on walls and ceilings — hand sanding alone leaves uneven results.</p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-2">Spot Checking — The Flashlight Test</p>
          <p className="text-sm text-amber-700">Hold a work light or flashlight at a low angle (raking light) across the wall surface. This reveals every ridge, hollow, and tool mark that is invisible under normal lighting. Fix all imperfections before priming — paint will not hide them, it will make them more visible.</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="font-semibold text-red-800 mb-1">Do Not Sand Through the Paper</p>
          <p className="text-sm text-red-700">Sanding through the drywall paper face creates a fuzzy surface that will show through paint. If you sand through, apply a thin skim coat of compound to seal the paper fibres before priming.</p>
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
            {t:"Applying Wet Over Wet",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Applying a new coat before the previous coat is fully dry causes cracking, bubbling, and shrinkage. Always wait for full drying — the compound must be white (not grey or translucent) before the next coat."},
            {t:"Not Feathering the Edges",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Compound with hard edges will show through paint as ridges. Each coat must be feathered to a thin, invisible edge. Use a wider knife on each successive coat."},
            {t:"Bubbles Under the Tape",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Bubbles occur when the tape is not fully embedded in the first coat. Cut out the bubble, re-embed the tape with fresh compound, and let dry. Bubbles that are painted over will eventually crack and peel."},
            {t:"Skipping Coats",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Trying to do a Level 4 finish in two coats instead of three always shows. The seam will be visible under paint. There are no shortcuts — each coat has a purpose."},
            {t:"Not Priming Before Painting",c:"bg-blue-50 border-blue-200",tc:"text-blue-800",dc:"text-blue-700",d:"Painting directly over joint compound without primer causes flashing — the compound absorbs paint differently than the drywall paper, creating dull spots. Always prime before painting."},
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
  { title: "How To TAPE and MUD Your DRYWALL — Pro Tips", videoId: "W0L81PQ2XnM", desc: "Pro tips for taping and mudding drywall to achieve a flat, professional finish." },
  { title: "Mudding Drywall FAST with a Level 5 Mud Box", videoId: "meNet3FrE40", desc: "How to mud drywall quickly and efficiently using a Level 5 mud box." },
  { title: "How to Create a Level 5 Drywall Finish", videoId: "XrQWhTE4Dls", desc: "Tutorial on achieving a Level 5 drywall finish for high-gloss paint applications." },
  { title: "Drywall Taping and Texturing — Level 5", videoId: "fIKhJtPekQ0", desc: "Complete drywall taping and finishing to Level 5 in a real renovation." },
  { title: "Taping Inside Corners with a Drywall Bazooka", videoId: "DxZTHyBKStg", desc: "How to tape inside corners on new construction using automatic taping tools." }
];

export default function DrywallFinishModule() {
  return (
    <ModuleTemplate
      moduleId="m13"
      moduleNumber="13"
      moduleTitle="Drywall Finishing"
      moduleSubtitle="Tape, Mud, Float & Level 3–5 Finish"
      moduleDescription="Learn how to finish drywall from tape to final coat. This module covers joint compound types, taping seams, feathering coats, inside and outside corners, sanding, spot checking, and the most common finishing mistakes in restoration work."
      heroColor="bg-slate-600"
      prevLink={{ href: "/module/m12", label: "Fire-Rated Assemblies" }}
      nextLink={{ href: "/module/m14", label: "Drywall Texture" }}
      sections={sections}
      videos={videos}
    />
  );
}
