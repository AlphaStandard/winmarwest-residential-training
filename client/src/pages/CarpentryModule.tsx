import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Trim and Millwork — Types and Purpose",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Trim and millwork are the finishing touches that make a room look complete. They cover gaps between surfaces, protect edges, and add visual detail. In restoration work, matching existing trim profiles is important — always bring a sample piece to the lumber yard to find the closest match.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Trim Type</th><th className="text-left px-4 py-3">Location</th><th className="text-left px-4 py-3">Purpose</th></tr></thead>
            <tbody>
              {[
                ["Baseboard","Bottom of walls","Covers gap between wall and floor; protects wall base"],
                ["Door casing","Around door frames","Covers gap between door frame and drywall"],
                ["Window casing / apron","Around windows","Covers gap between window frame and drywall"],
                ["Crown moulding","Where wall meets ceiling","Decorative; covers corner gap"],
                ["Quarter round / shoe moulding","At base of baseboard","Covers gap between baseboard and floor"],
                ["Chair rail","Mid-wall, horizontal","Decorative; protects wall from chair backs"],
              ].map(([t,l,p],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{l}</td><td className="px-4 py-3 text-muted-foreground">{p}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Cutting and Installing Trim",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Trim is cut with a miter saw. Inside corners are coped (one piece is cut square, the other is coped to fit over it), and outside corners are mitered at 45 degrees. Coped joints are preferred over mitered inside corners because they do not open up as the wood expands and contracts.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Inside Corners — Coped Joint</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• First piece: cut square, run into the corner</li>
              <li>• Second piece: cut a 45-degree miter, then use a coping saw to cut along the profile</li>
              <li>• The coped piece fits over the face of the first piece</li>
              <li>• Coped joints stay tight even as the wood moves</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Outside Corners — Mitered Joint</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Both pieces cut at 45 degrees — they meet at the corner</li>
              <li>• Glue the miter joint and nail through both pieces</li>
              <li>• Fill the nail holes with wood filler before painting</li>
              <li>• Outside corners are more visible — take extra care to get the angle right</li>
            </ul>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Nail Placement</p>
          <p className="text-sm text-amber-700">Nail trim into studs or the door/window frame — not just into drywall. Use a stud finder to locate studs. Nails into drywall alone will pull out over time. Use a finish nailer for clean, small holes that are easy to fill.</p>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Interior Door Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Interior doors come as pre-hung units (door already mounted in the frame) or as slabs (door only). Pre-hung units are the standard in restoration work — they include the frame, hinges, and door stop, and are much easier to install than fitting a slab into an existing frame.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Remove the old door and frame — cut any paint seal first to avoid tearing the drywall"],
                ["2","Check the rough opening — it should be 2 inches wider and 2 inches taller than the door size"],
                ["3","Set the pre-hung unit in the opening — check that it is plumb (vertical) and level (horizontal)"],
                ["4","Shim behind the hinge side first — use pairs of shims to fill the gap evenly"],
                ["5","Nail through the frame and shims into the trimmer stud — do not nail through the door stop"],
                ["6","Check the door swings freely and the reveal (gap around the door) is even — typically 1/8 inch"],
                ["7","Shim and nail the latch side — check the door latches properly"],
                ["8","Score the shims flush with the frame using a utility knife — snap off the excess"],
                ["9","Install door casing on both sides to cover the gap between the frame and drywall"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Exterior Door Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Exterior doors must be weathertight, properly flashed, and insulated around the frame. A poorly installed exterior door will leak air and water, causing energy loss and moisture damage. In prairie climates, this is especially critical due to extreme temperature swings.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Key Differences from Interior Doors</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Apply flashing tape to the rough opening sill before setting the door</li>
              <li>• Apply a continuous bead of exterior caulk around the outside of the frame</li>
              <li>• Insulate the gap between the frame and the rough opening with low-expansion foam</li>
              <li>• Install exterior casing (brickmould) and caulk all edges</li>
              <li>• Check weatherstripping is intact and seals fully when door is closed</li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-800 mb-2">Critical: Sill Flashing</p>
            <p className="text-sm text-red-700">The sill (bottom of the door opening) is the most common entry point for water. Flashing tape must be applied to the sill and lapped up the sides of the rough opening before the door is set. Missing sill flashing leads to rot in the floor framing within a few years.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Window Types and Installation",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Window Type</th><th className="text-left px-4 py-3">How It Opens</th><th className="text-left px-4 py-3">Common Use</th></tr></thead>
            <tbody>
              {[
                ["Double-hung","Both sashes slide up and down","Most common in residential"],
                ["Casement","Cranks open on a hinge — like a door","Bedrooms, kitchens; good seal when closed"],
                ["Sliding","Slides horizontally","Basements, wide openings"],
                ["Awning","Hinges at top, opens outward","Basements; can be left open in rain"],
                ["Fixed / Picture","Does not open","Large views; combined with operable windows"],
                ["Bay / Bow","Projects outward from the wall","Living rooms; adds floor space"],
              ].map(([t,h,u],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{h}</td><td className="px-4 py-3 text-muted-foreground">{u}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="font-semibold text-foreground mb-2">Window Installation Key Points</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Flash the sill before setting the window — same as exterior doors</li>
            <li>• Level and plumb the window — shim as needed</li>
            <li>• Use low-expansion foam to insulate the gap — high-expansion foam can bow the frame</li>
            <li>• Caulk all exterior edges with exterior-grade caulk</li>
            <li>• Install interior casing to cover the gap between the window frame and drywall</li>
          </ul>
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
            {t:"Mitered Inside Corners",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Mitered inside corners open up as the wood expands and contracts with humidity changes. Coped joints stay tight. Always cope inside corners on baseboard and crown moulding."},
            {t:"Door Not Plumb",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"A door that is not plumb will swing open or closed on its own (a 'self-opening' or 'self-closing' door). Always check plumb on the hinge side before nailing."},
            {t:"Missing Sill Flashing on Exterior Doors and Windows",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Missing sill flashing is the leading cause of rot in floor framing below exterior doors and windows. It is a 5-minute step that prevents thousands of dollars in future damage."},
            {t:"High-Expansion Foam Around Windows",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Using high-expansion foam to insulate around windows can bow the window frame inward, making the window difficult to open and breaking the seal. Always use low-expansion (window and door) foam."},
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
  { title: "How to Trim a Door in 10 Minutes", videoId: "_ZoKDvHEiUY", desc: "Fast and clean door trim installation technique." },
  { title: "Modern Baseboard and Door Trim — Removal and Installation", videoId: "iOa1hLIuIgw", desc: "Everything you need to know for baseboard and door trim removal and installation." },
  { title: "How to Install Trim: Windows, Doors and Baseboard", videoId: "r5TCrbDQGGo", desc: "Installing base trim, window trim, and door trim in a workshop renovation." },
  { title: "How to Install a Pre-Hung Interior Door for Beginners", videoId: "lJ0e_pW6TAI", desc: "Complete pre-hung interior door installation for beginners." },
  { title: "Easy Pre-Hung Door Installation", videoId: "xUe6INwAbZg", desc: "Quick and easy pre-hung door installation — under 15 minutes per door." }
];

export default function CarpentryModule() {
  return (
    <ModuleTemplate
      moduleId="m18"
      moduleNumber="18"
      moduleTitle="Basic Carpentry"
      moduleSubtitle="Trim, Interior & Exterior Doors, Windows"
      moduleDescription="Learn the carpentry skills used in residential restoration. This module covers trim types and installation, coped and mitered joints, interior and exterior door installation, window types and installation, and the most common carpentry mistakes."
      heroColor="bg-orange-800"
      prevLink={{ href: "/module/m17", label: "Flooring Installation" }}
      nextLink={{ href: "/module/m19", label: "Ceramic Tile" }}
      sections={sections}
      videos={videos}
    />
  );
}
