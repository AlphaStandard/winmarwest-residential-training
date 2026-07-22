import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Deck Materials",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Material</th><th className="text-left px-4 py-3">Description</th><th className="text-left px-4 py-3">Pros / Cons</th></tr></thead>
            <tbody>
              {[
                ["Pressure-treated wood","Lumber treated with preservatives to resist rot and insects","Pro: Affordable, strong, widely available. Con: Requires regular sealing; can warp and crack"],
                ["Cedar / redwood","Naturally rot-resistant wood","Pro: Beautiful, naturally durable. Con: More expensive than PT wood; still requires maintenance"],
                ["Composite decking","Wood fibre and plastic blend (Trex, TimberTech, etc.)","Pro: Low maintenance, long lifespan, many colours. Con: Higher upfront cost; can get hot in sun"],
                ["Aluminum decking","Extruded aluminum panels","Pro: Extremely durable, no rot, no maintenance. Con: Expensive; can be slippery when wet"],
                ["PVC decking","100% plastic panels","Pro: Waterproof, no rot, no splinters. Con: Can look artificial; expands significantly with heat"],
              ].map(([m,d,p],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{m}</td><td className="px-4 py-3 text-muted-foreground">{d}</td><td className="px-4 py-3 text-muted-foreground">{p}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Deck Structure and Footings",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">A deck is a structural element attached to the house. It must be built to support the loads placed on it — people, furniture, snow, and the weight of the deck itself. In MB, SK, and AB, deck footings must extend below the frost line (typically 4 feet deep) to prevent frost heave from lifting the deck.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Component</th><th className="text-left px-4 py-3">Description</th></tr></thead>
            <tbody>
              {[
                ["Footing","Concrete pad or tube below frost line — supports the post; prevents frost heave"],
                ["Post","Vertical lumber (typically 4x4 or 6x6) from footing to beam"],
                ["Beam","Horizontal member spanning between posts — supports the joists"],
                ["Joist","Horizontal framing member spanning between the ledger and beam — decking boards attach to joists"],
                ["Ledger board","Board bolted to the house wall — one end of the joists attach here"],
                ["Decking boards","The surface boards — installed perpendicular to the joists"],
                ["Rim joist","The outer joist that closes the frame — fascia boards attach here"],
              ].map(([c,d],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{c}</td><td className="px-4 py-3 text-muted-foreground">{d}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Fencing Types and Installation",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Type</th><th className="text-left px-4 py-3">Common Use</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Wood privacy fence","Residential privacy","Posts set in concrete below frost line; boards attached to rails; requires staining/sealing"],
                ["Chain link fence","Security, pet containment","Posts set in concrete; tension wire; durable; low maintenance"],
                ["Aluminum fence","Decorative; pool enclosures","Lightweight; no rust; pre-assembled panels; posts in concrete"],
                ["Composite fence","Residential privacy","Low maintenance; similar install to wood; higher cost"],
                ["Metal (steel) fence","Security; commercial","Very strong; posts in concrete; welded or bolted panels"],
              ].map(([t,c,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{c}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="font-semibold text-amber-800 mb-1">Fence Posts in Prairie Climates</p>
          <p className="text-sm text-amber-700">Fence posts must be set in concrete below the frost line (minimum 4 feet in MB, SK, AB). Posts set too shallow will be pushed up by frost heave every spring, eventually leaning and failing. The concrete should be sloped away from the post at the top to shed water.</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Concrete Steps, Patios, and Retaining Walls",
    content: (
      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Concrete Steps</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Must be formed and poured on a compacted gravel base</li>
              <li>• Riser height: 7 inches maximum</li>
              <li>• Tread depth: 11 inches minimum</li>
              <li>• Must slope slightly forward (1/8 inch per foot) to shed water</li>
              <li>• Rebar reinforcement required for steps over 3 risers</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Patio Slabs</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Minimum 4-inch concrete on 4-inch compacted gravel base</li>
              <li>• Must slope away from the house — minimum 1/8 inch per foot</li>
              <li>• Control joints cut every 8–10 feet to direct cracking</li>
              <li>• Paver patios: sand or polymeric sand base; no concrete required</li>
            </ul>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="font-semibold text-foreground mb-2">Retaining Walls</p>
          <p className="text-sm text-muted-foreground">Retaining walls hold back soil. They must be engineered for walls over 4 feet high — a permit is required. Common materials include interlocking concrete block (Allan Block, Unilock), natural stone, and pressure-treated timber. All retaining walls require drainage behind them — a gravel backfill and drainage pipe at the base to relieve hydrostatic pressure.</p>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Sundecks and Sun Porches",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Sundecks are elevated decks, often on the second floor of a house. Sun porches are enclosed or semi-enclosed outdoor living spaces. Both require permits and inspections in MB, SK, and AB. The key difference from a standard deck is that sundecks must be waterproof — water must not be able to penetrate to the space below.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Sundeck Waterproofing Systems</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>Vinyl membrane</strong> — most common in prairie provinces; heat-welded seams</li>
              <li>• <strong>Rubber membrane (EPDM)</strong> — glued; good for complex shapes</li>
              <li>• <strong>Tile over waterproof membrane</strong> — premium; requires proper slope to drains</li>
            </ul>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="font-semibold text-amber-800 mb-2">Slope is Critical</p>
            <p className="text-sm text-amber-700">A sundeck must slope toward a drain or the outer edge — minimum 1/8 inch per foot. Water that pools on a sundeck will eventually find a way through the membrane. Proper slope is the most important factor in sundeck longevity.</p>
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
            {t:"Ledger Board Not Properly Flashed",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"The ledger board is bolted to the house wall. Without proper flashing, water gets behind the ledger and into the wall, causing rot to the rim joist and wall framing. This is one of the most common and costly deck failures. Ledger flashing is required by code."},
            {t:"Footings Above Frost Line",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Deck footings that do not extend below the frost line will be pushed up by frost heave every spring. Over time, the deck becomes uneven, pulls away from the house, and can become unsafe. In MB, SK, and AB, footings must be at least 4 feet deep."},
            {t:"No Drainage Behind Retaining Wall",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"A retaining wall without drainage behind it will eventually fail. Water pressure (hydrostatic pressure) builds up in the soil behind the wall and pushes it over. All retaining walls must have gravel backfill and a drainage pipe at the base."},
            {t:"Patio Sloping Toward the House",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"A patio that slopes toward the house directs rainwater and snowmelt against the foundation wall. This is a common cause of basement water infiltration. All patios must slope away from the house — minimum 1/8 inch per foot."},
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
  { title: "How To Build A Deck — DIY Home Improvement", videoId: "PkvKO8GchyE", desc: "Complete deck building guide using Lowe's Deck Designer — from footings to decking." },
  { title: "Building A Simple Deck In 1 Day", videoId: "U2ZJX-xJoB0", desc: "Building a ground-level floating deck from start to finish in a single day." },
  { title: "How to Build an 8x10 Deck for Beginners", videoId: "xMGgQAYOiM0", desc: "Beginner-friendly deck building with drawings and lumber list." },
  { title: "Deck Building 101: Complete Beginner's Guide", videoId: "C_yhPYii_8I", desc: "Comprehensive beginner's guide to deck building covering all major steps." }
];

export default function DecksModule() {
  return (
    <ModuleTemplate
      moduleId="m28"
      moduleNumber="28"
      moduleTitle="Decks, Fencing & Outdoor Structures"
      moduleSubtitle="Wood, Composite, Concrete Steps, Retaining Walls & Sundecks"
      moduleDescription="Learn about outdoor structures in residential restoration. This module covers deck materials and structure, fencing types and installation, concrete steps and patios, retaining walls, sundecks, and the most critical failure points for prairie climates."
      heroColor="bg-lime-700"
      prevLink={{ href: "/module/m27", label: "Gutters, Soffit & Fascia" }}
      nextLink={undefined}
      sections={sections}
      videos={videos}
    />
  );
}
