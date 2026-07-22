import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Why Texture Is Applied",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Texture is applied to drywall surfaces to hide minor imperfections, add visual interest, and match existing finishes in restoration work. In restoration, matching the existing texture is one of the most important skills — a patch that does not match the surrounding texture is immediately obvious to the homeowner.</p>
        <p className="text-foreground leading-relaxed">The three most common textures in Canadian residential restoration work are popcorn (acoustic), Spanish (orange peel), and knockdown. Each requires different tools and techniques, and each has a specific removal process when the existing texture needs to come off before re-application.</p>
      </div>
    ),
  },
  {
    id: 2,
    title: "Popcorn (Acoustic) Texture",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Popcorn texture (also called acoustic texture or cottage cheese texture) is a bumpy, rough texture applied to ceilings. It was extremely common in Canadian homes built from the 1950s through the 1990s. It was originally used because it hides ceiling imperfections and provides some sound absorption.</p>
        <div className="bg-red-50 border border-red-200 rounded-xl p-5">
          <p className="font-bold text-red-800 mb-2">Asbestos Warning — Mandatory Read</p>
          <p className="text-sm text-red-700 mb-2">Popcorn texture applied before 1980 may contain asbestos. In Manitoba, Saskatchewan, and Alberta, you must assume any popcorn texture in a home built before 1985 contains asbestos until a certified lab test proves otherwise. Do not disturb, scrape, or remove popcorn texture without testing first. Asbestos removal requires a licensed abatement contractor.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Applying Popcorn Texture</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Use a hopper gun or spray texture can for small areas</li>
              <li>• Mix texture compound to a thick, lumpy consistency</li>
              <li>• Apply in a sweeping motion — overlap passes slightly</li>
              <li>• Do not over-apply — build up in layers if needed</li>
              <li>• Let dry fully before painting</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Removing Popcorn Texture (Post-Test)</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Wet the texture with a garden sprayer — let soak 15 minutes</li>
              <li>• Scrape with a wide drywall knife at a low angle</li>
              <li>• Work in small sections — do not let it dry out</li>
              <li>• Skim coat the ceiling after removal to smooth surface</li>
              <li>• Prime before painting</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Spanish (Orange Peel) Texture",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Spanish texture (also called orange peel) is a fine, bumpy texture that looks like the skin of an orange. It is applied with a spray hopper or aerosol can and is common on both walls and ceilings in homes built from the 1980s onward. It is less pronounced than popcorn and easier to match.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Applying Orange Peel</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Use a spray hopper with a small tip or aerosol can</li>
              <li>• Thin joint compound to a watery consistency</li>
              <li>• Hold gun 18–24 inches from surface</li>
              <li>• Apply in quick, even passes</li>
              <li>• Practice on cardboard first to match the existing texture</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Matching Existing Texture</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Compare the size of the bumps — adjust air pressure and compound thickness</li>
              <li>• More air pressure = finer texture</li>
              <li>• Less air pressure = coarser texture</li>
              <li>• Thicker compound = larger bumps</li>
              <li>• Always test on a piece of drywall scrap first</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Knockdown Texture",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Knockdown texture is applied by spraying or splattering joint compound onto the surface, then lightly dragging a wide knife over the peaks to flatten (knock down) the tops. The result is a random, mottled pattern of flat islands separated by low valleys. It is common on both walls and ceilings.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Apply thinned joint compound with a hopper gun or roller in random splatters"],
                ["2","Let the compound set for 5–15 minutes until it loses its sheen but is still slightly soft"],
                ["3","Drag a wide (18–24 inch) drywall knife lightly over the surface — do not press hard"],
                ["4","The knife flattens the peaks, leaving a random pattern of flat islands"],
                ["5","Let dry fully, then prime and paint"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Timing Is Critical</p>
          <p className="text-sm text-amber-700">If you knock down too soon, the compound smears and fills the valleys. If you wait too long, the compound is too hard and the knife tears it. The window is typically 5–15 minutes depending on temperature and humidity. Practice on scrap drywall first.</p>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Skim Coating Over Existing Texture",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">When a homeowner wants to remove existing texture and get a smooth wall, or when texture is damaged and cannot be matched, the solution is to skim coat — apply a thin layer of joint compound over the entire surface to create a new, smooth base. This is a Level 5 finish technique.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Skim Coat Process</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Prime the existing texture first — this seals it and prevents the skim coat from drying too fast</li>
              <li>• Apply a thin coat of lightweight compound with a wide knife</li>
              <li>• Work in sections — keep a wet edge</li>
              <li>• Let dry, sand lightly, apply second coat</li>
              <li>• Two coats are usually sufficient for most textures</li>
            </ul>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="font-semibold text-amber-800 mb-2">When to Skim vs. Remove</p>
            <ul className="text-sm text-amber-700 space-y-1">
              <li>• Skim over texture when: texture is intact, no asbestos concern, homeowner wants smooth walls</li>
              <li>• Remove texture when: texture is damaged, falling, or contains asbestos (after abatement)</li>
              <li>• Skim coating is faster and less messy than removal</li>
            </ul>
          </div>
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
            {t:"Not Testing for Asbestos Before Removing Popcorn",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"This is the most serious mistake in texture work. Disturbing asbestos-containing popcorn texture releases fibres that cause mesothelioma and lung cancer. Always test before touching any popcorn texture in a home built before 1985."},
            {t:"Not Matching the Existing Texture",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"A patch with the wrong texture size or pattern is immediately visible. Always practice on scrap drywall and compare to the existing texture before applying to the wall."},
            {t:"Knocking Down Too Late",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Waiting too long before knocking down knockdown texture results in a surface that tears rather than flattens. The compound must still be slightly soft when the knife passes over it."},
            {t:"Not Priming Before Texture",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Applying texture over unprimed drywall causes the compound to dry too fast and not bond properly. Always prime new drywall before applying texture."},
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
  { title: "How to do Spanish Lace or Knockdown Texture", videoId: "iBQFtT9-wUQ", desc: "How to spray Spanish lace or knockdown texture on a ceiling — two-part process." },
  { title: "How to Get Rid of Popcorn Ceilings Safely", videoId: "rBl3G9jCWTI", desc: "Safe removal of popcorn ceiling texture including testing for asbestos." },
  { title: "How to Spray Drywall Knockdown Texture", videoId: "I4RAEb2opoI", desc: "DIY knockdown texture application on drywall walls and ceilings." }
];

export default function TextureModule() {
  return (
    <ModuleTemplate
      moduleId="m14"
      moduleNumber="14"
      moduleTitle="Drywall Texture"
      moduleSubtitle="Popcorn, Spanish, Knockdown & Skim Coat"
      moduleDescription="Learn how to apply and match the three most common drywall textures used in Canadian residential restoration. This module covers popcorn, orange peel, and knockdown texture application, skim coating over existing texture, asbestos awareness, and texture matching techniques."
      heroColor="bg-stone-600"
      prevLink={{ href: "/module/m13", label: "Drywall Finishing" }}
      nextLink={{ href: "/module/m15", label: "Primer & Painting" }}
      sections={sections}
      videos={videos}
    />
  );
}
