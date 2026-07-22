import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Flooring Types Overview",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Residential restoration work involves many types of flooring. Knowing the differences — how each type is installed, what it needs underneath, and where it can and cannot be used — is essential for doing the job right the first time.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Flooring Type</th><th className="text-left px-4 py-3">Install Method</th><th className="text-left px-4 py-3">Can Use in Wet Areas?</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["LVP (Luxury Vinyl Plank)","Floating (click-lock)","Yes — 100% waterproof","Most common in restoration; very durable"],
                ["Laminate","Floating (click-lock)","No — not waterproof","Looks like wood; swells when wet"],
                ["Engineered Hardwood","Floating or glue-down","Limited — not in wet areas","Real wood veneer; more stable than solid hardwood"],
                ["Solid Hardwood","Nail or staple down","No — expands/contracts with moisture","Requires acclimatization; sand and refinish"],
                ["Vinyl Sheet","Glue-down or loose-lay","Yes — waterproof","One-piece; good for bathrooms and kitchens"],
                ["Carpet","Stretch over tack strip","No","Requires underpad; tack strip at perimeter"],
                ["Carpet Tile","Glue-down or peel-and-stick","No","Commercial and basement use; easy to replace sections"],
              ].map(([t,m,w,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{m}</td><td className="px-4 py-3 text-muted-foreground">{w}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Installing LVP (Luxury Vinyl Plank)",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">LVP is the most common flooring type in restoration work. It is waterproof, durable, and installs quickly with a click-lock floating system — no glue or nails required. The key to a good LVP install is a flat, clean subfloor and proper expansion gaps.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Confirm subfloor is flat within 3/16 inch over 10 feet — fix any high or low spots"],
                ["2","Acclimate the LVP in the room for 24–48 hours before installing"],
                ["3","Install foam underlay if not pre-attached to the planks"],
                ["4","Start along the longest straight wall — leave a 1/4-inch expansion gap at all walls"],
                ["5","Click the first row together end-to-end; use a pull bar and tapping block — never hit the plank directly"],
                ["6","Stagger end joints by at least 6 inches between rows"],
                ["7","Use spacers to maintain the expansion gap at all walls throughout installation"],
                ["8","Cut planks with a utility knife and snap, or use a miter saw"],
                ["9","Install transition strips at doorways and where flooring meets different materials"],
                ["10","Install base moulding or quarter-round to cover the expansion gap at walls"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Carpet Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Carpet installation involves tack strip, underpad, and stretching the carpet tight. A properly installed carpet should have no wrinkles, bumps, or loose areas — these develop over time if the carpet was not stretched enough during installation.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Tack Strip</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Install tack strip around the entire perimeter — 3/8 inch from the wall</li>
              <li>• Tacks point toward the wall at a 45-degree angle</li>
              <li>• Do not install tack strip in doorways — use a transition strip instead</li>
              <li>• Use concrete nails for concrete floors</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Underpad</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Install underpad inside the tack strip — do not overlap the strip</li>
              <li>• Staple every 6 inches or use glue on concrete</li>
              <li>• Butt seams tightly — tape with duct tape</li>
              <li>• Thicker underpad = softer feel but less stable for heavy furniture</li>
            </ul>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="font-semibold text-foreground mb-2">Stretching and Tucking</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Use a power stretcher to stretch the carpet — a knee kicker alone is not sufficient for large rooms</li>
            <li>• Stretch from the centre outward to all walls</li>
            <li>• Hook the carpet onto the tack strip by pressing it down firmly</li>
            <li>• Tuck the edge between the tack strip and the wall using a stair tool or wide putty knife</li>
            <li>• Cut excess carpet with a carpet knife along the wall</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Carpet Cove and Rubber/Vinyl Base",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Carpet cove base is a flexible carpet strip that runs up the wall at the base, used in commercial settings and basements. Rubber or vinyl base (also called wall base) is a flexible strip installed at the base of walls in commercial and utility spaces — it protects the wall from damage and covers the gap between the floor and wall.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Vinyl/Rubber Base Installation</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Apply base adhesive to the back of the base strip</li>
              <li>• Press firmly to the wall — use a J-roller to ensure full contact</li>
              <li>• Inside corners: cut at 45 degrees or use a heat gun to bend</li>
              <li>• Outside corners: use pre-made corner pieces or miter cut</li>
              <li>• Butt seams tightly — do not overlap</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Carpet Cove Base</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Used where carpet meets the wall in commercial or basement settings</li>
              <li>• Glued to the wall with carpet adhesive</li>
              <li>• Bottom edge sits on the floor — no tack strip needed</li>
              <li>• Provides a finished, seamless look at the wall-floor junction</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Vinyl Sheet Flooring",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Vinyl sheet flooring is a single continuous piece of waterproof vinyl that covers the entire floor without seams. It is common in bathrooms, kitchens, and laundry rooms. The key challenge is cutting it accurately to fit the room and around obstacles.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Installation Steps</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Make a paper template of the room first for complex shapes</li>
              <li>• Unroll the vinyl and let it acclimate for 24 hours</li>
              <li>• Cut to rough size — leave 3 inches extra on all sides</li>
              <li>• Position in the room and trim to fit using a utility knife</li>
              <li>• Glue the perimeter and seams — or loose-lay in small rooms</li>
            </ul>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="font-semibold text-amber-800 mb-2">Asbestos Warning</p>
            <p className="text-sm text-amber-700">Vinyl sheet flooring and floor tiles installed before 1985 may contain asbestos. Do not sand, scrape, or cut old vinyl flooring without testing first. Gluing new flooring over old asbestos-containing vinyl is an acceptable method that avoids disturbing it.</p>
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
            {t:"No Expansion Gap on Floating Floors",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"LVP and laminate expand and contract with temperature. Without a 1/4-inch expansion gap at all walls, the floor will buckle and lift in warm weather. Base moulding covers the gap — it is not optional."},
            {t:"Carpet Not Stretched Enough",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Carpet that was not stretched with a power stretcher will develop ripples and waves within 1–2 years. A knee kicker alone is not sufficient for rooms larger than a closet."},
            {t:"Laminate in Wet Areas",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Laminate flooring is not waterproof. Installing it in bathrooms, laundry rooms, or near dishwashers will result in swelling, delamination, and mold within months. Always use LVP or tile in wet areas."},
            {t:"Not Staggering End Joints",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"End joints that line up between rows create a weak H-pattern that is structurally poor and visually obvious. Stagger all end joints by at least 6 inches."},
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
  { title: "How to Install Vinyl Plank Flooring as a Beginner", videoId: "6KEthELQfro", desc: "Beginner-friendly vinyl plank flooring installation from start to finish." },
  { title: "Installing Laminate Flooring for BEGINNERS", videoId: "2iM76oLzKqY", desc: "Complete DIY guide to laminate flooring installation including tools and techniques." },
  { title: "How to Install Laminate Flooring for Beginners", videoId: "lP7B9B7WX1E", desc: "Step-by-step laminate flooring installation for first-timers." },
  { title: "How to Install Carpet Tack Strip", videoId: "RxjaY0MY6HA", desc: "Installing carpet tack strips on a wood subfloor — the foundation for carpet installation." },
  { title: "How to Install Carpet Pad and Tack Strip", videoId: "8_X3M7rtQZ8", desc: "Complete carpet pad and tack strip installation guide." }
];

export default function FlooringModule() {
  return (
    <ModuleTemplate
      moduleId="m17"
      moduleNumber="17"
      moduleTitle="Flooring Installation"
      moduleSubtitle="LVP, Carpet, Vinyl Sheet, Hardwood & Base"
      moduleDescription="Learn how to install the most common flooring types in residential restoration. This module covers LVP, carpet, vinyl sheet, hardwood, carpet tile, rubber/vinyl base, and carpet cove — including installation methods, subfloor requirements, and failure points."
      heroColor="bg-teal-700"
      prevLink={{ href: "/module/m16", label: "Floor Sheathing & Underlay" }}
      nextLink={{ href: "/module/m18", label: "Basic Carpentry" }}
      sections={sections}
      videos={videos}
    />
  );
}
