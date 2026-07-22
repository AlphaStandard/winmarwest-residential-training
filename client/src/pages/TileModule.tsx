import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "Tile Types and Where They Are Used",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Tile Type</th><th className="text-left px-4 py-3">Common Use</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Ceramic","Walls, backsplash, light-traffic floors","Affordable; not as hard as porcelain; can chip"],
                ["Porcelain","Floors, wet areas, high-traffic","Harder and denser than ceramic; more water-resistant"],
                ["Natural stone (marble, slate)","Floors, feature walls","Beautiful but requires sealing; heavy; expensive"],
                ["Mosaic","Backsplash, shower accents","Small tiles on mesh backing; flexible for curves"],
                ["Large format (24x24 and up)","Modern floors and walls","Requires very flat substrate; fewer grout lines"],
              ].map(([t,u,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{u}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Substrate Requirements — Wet Areas",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Tile is only as good as what it is installed on. In wet areas (showers, tub surrounds, bathroom floors), the substrate must be waterproof or moisture-resistant. Regular drywall will absorb water through the grout lines and fail within 1–2 years.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Location</th><th className="text-left px-4 py-3">Required Substrate</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["Shower walls","Cement board (Durock) or waterproof membrane","Regular drywall will fail — even moisture-resistant drywall is not sufficient in showers"],
                ["Tub surround","Cement board or waterproof membrane","Same as shower — must be waterproof behind tile"],
                ["Bathroom floor","Cement board over subfloor","Prevents flex that cracks tile and grout"],
                ["Kitchen backsplash","Regular drywall is acceptable","Not a wet area — splash only; tile protects the wall"],
                ["Exterior / wet areas","Waterproof membrane (RedGard, Schluter Kerdi)","Applied over cement board for maximum protection"],
              ].map(([l,r,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{l}</td><td className="px-4 py-3 text-muted-foreground">{r}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Tile Layout and Planning",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Good tile work starts with good planning. The layout determines where the tiles fall — and where the cut tiles end up. The goal is to have the most visible areas covered with full tiles, and to have cut tiles of equal size on opposite walls.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Layout Rules</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Find the centre of the room or wall — start your layout from there</li>
              <li>• Dry-lay tiles without adhesive first to check the layout</li>
              <li>• Avoid narrow cut tiles (less than half a tile) at visible edges</li>
              <li>• Adjust the starting point to avoid tiny cuts</li>
              <li>• On floors: centre the layout on the most visible doorway</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Cutting Tile</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Straight cuts: use a tile wet saw or snap cutter</li>
              <li>• Curved cuts (around pipes): use a tile nipper or angle grinder</li>
              <li>• Notched cuts: use a wet saw with multiple passes</li>
              <li>• Always wear safety glasses when cutting tile</li>
              <li>• Smooth cut edges with a tile stone or diamond pad</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Setting Tile — Thin-Set and Grout",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Mix thin-set mortar to a peanut butter consistency — not too wet, not too dry"],
                ["2","Apply thin-set to the substrate with a notched trowel — comb in one direction"],
                ["3","Back-butter large tiles (apply thin-set to the back of the tile as well)"],
                ["4","Press the tile firmly into the thin-set with a slight twisting motion"],
                ["5","Use tile spacers to maintain consistent grout joint width"],
                ["6","Check level and alignment frequently — adjust before the thin-set sets"],
                ["7","Let thin-set cure for 24 hours minimum before grouting"],
                ["8","Apply grout with a rubber float — work diagonally across the joints"],
                ["9","Clean excess grout with a damp sponge before it hazes — work in circles"],
                ["10","Polish the tile surface with a dry cloth after the grout haze dries"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Walk-In Shower and Tub Surround",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Shower and tub surrounds are the highest-risk tile installations for water damage. Every step must be done correctly — one missed caulk joint or inadequate substrate can lead to mold, rot, and structural damage behind the tile within a year or two.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Shower Construction Sequence</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>1. Install cement board over studs</li>
              <li>2. Apply waterproof membrane (RedGard or Schluter Kerdi)</li>
              <li>3. Install shower pan or pre-sloped mortar bed</li>
              <li>4. Tile the floor first, then the walls</li>
              <li>5. Caulk all inside corners and floor-wall junctions — never grout these joints</li>
              <li>6. Seal grout after curing (48 hours)</li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="font-semibold text-red-800 mb-2">Caulk — Never Grout — Inside Corners</p>
            <p className="text-sm text-red-700">Inside corners in showers and tub surrounds must be caulked with silicone — never grouted. Grout cracks at corners because the two walls move independently. Cracked grout in a shower corner allows water behind the tile, causing mold and rot.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "Tile Base and Transition",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Tile base (also called tile cove base) is a curved tile piece that runs along the bottom of tiled walls where they meet the floor. It provides a finished, waterproof transition between the floor tile and the wall. It is common in commercial spaces and wet areas.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Tile Base Installation</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Install floor tile first — tile base sits on top of the floor tile</li>
              <li>• Apply thin-set to the wall and back-butter the tile base piece</li>
              <li>• Press firmly — the cove curves against the floor tile</li>
              <li>• Grout the joints between base pieces</li>
              <li>• Caulk the joint between the tile base and the floor tile</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Transition Strips</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Where tile meets a different flooring type, use a metal transition strip</li>
              <li>• T-bar transition: tile and flooring at the same height</li>
              <li>• Reducer: tile higher than adjacent flooring</li>
              <li>• Schluter strip: protects the exposed tile edge</li>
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
            {t:"Regular Drywall Behind Shower Tile",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"This is the most common and most expensive tile failure. Regular drywall — even moisture-resistant green board — absorbs water through grout lines in showers. The wall rots from behind, and the tile falls off within 1–3 years. Always use cement board and a waterproof membrane in showers."},
            {t:"Grouting Inside Corners in Showers",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"Grout cracks at inside corners because the two walls move independently. Always caulk inside corners with silicone — never grout them. Cracked grout at shower corners is the second most common cause of water damage behind tile."},
            {t:"Not Back-Buttering Large Tiles",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"Large tiles (12x12 and up) must have thin-set applied to both the substrate AND the back of the tile. Without back-buttering, voids form under the tile that allow it to crack when walked on or when temperature changes."},
            {t:"Thin Grout Joints on Uneven Tile",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"Using very thin grout joints (1/16 inch) on tiles that are not perfectly flat causes lippage — adjacent tiles at different heights. Use appropriate spacers for the tile type and check level constantly."},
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
  { title: "Installing TILE FLOOR for the FIRST TIME", videoId: "h6AABdEfpwI", desc: "First-time tile floor installation with tips and tricks from start to finish." },
  { title: "How to Install Bathroom Floor Tile for Beginners", videoId: "TRFK9DzvOSc", desc: "Large format porcelain floor tile installation with cutting and grouting tips." },
  { title: "Installing Bathroom Tile — This Old House", videoId: "nQ8TKmwawIE", desc: "Professional bathroom tile installation techniques from This Old House." },
  { title: "How to Tile and Grout a Bathroom Floor", videoId: "yQmM9dpPtX8", desc: "Complete beginner's guide to tiling and grouting a bathroom floor." }
];

export default function TileModule() {
  return (
    <ModuleTemplate
      moduleId="m19"
      moduleNumber="19"
      moduleTitle="Ceramic Tile"
      moduleSubtitle="Floor, Backsplash, Tub Surround & Walk-In Shower"
      moduleDescription="Learn how to install ceramic and porcelain tile in residential restoration. This module covers tile types, wet area substrate requirements, layout planning, thin-set and grout application, shower construction, and the most critical tile installation failure points."
      heroColor="bg-cyan-700"
      prevLink={{ href: "/module/m18", label: "Basic Carpentry" }}
      nextLink={{ href: "/module/m20", label: "Cabinets & Vanities" }}
      sections={sections}
      videos={videos}
    />
  );
}
