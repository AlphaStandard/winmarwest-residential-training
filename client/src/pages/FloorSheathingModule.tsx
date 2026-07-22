import ModuleTemplate, { ModuleSection, ModuleVideo } from "@/components/ModuleTemplate";

const sections: ModuleSection[] = [
  {
    id: 1,
    title: "What Is Floor Sheathing?",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Floor sheathing is the structural panel layer that sits on top of the floor joists and forms the base of the floor system. It is the first layer of the floor — everything else (underlay, flooring) goes on top of it. In restoration work, floor sheathing is often replaced when it has been damaged by water, rot, or fire.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Type</th><th className="text-left px-4 py-3">Common Size</th><th className="text-left px-4 py-3">Notes</th></tr></thead>
            <tbody>
              {[
                ["OSB (Oriented Strand Board)","4x8 ft, 5/8\" or 3/4\" thick","Most common in modern construction; tongue-and-groove edges; must be glued and screwed"],
                ["Plywood","4x8 ft, 5/8\" or 3/4\" thick","Stronger and more moisture-resistant than OSB; preferred in wet areas"],
                ["Tongue-and-groove (T&G)","4x8 ft","Interlocking edges reduce squeaking and movement; glue the T&G joint"],
              ].map(([t,s,n],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{s}</td><td className="px-4 py-3 text-muted-foreground">{n}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Installing Floor Sheathing",
    content: (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Step</th><th className="text-left px-4 py-3">Action</th></tr></thead>
            <tbody>
              {[
                ["1","Start in a corner — first row runs perpendicular to the joists"],
                ["2","Apply construction adhesive (PL400 or equivalent) to the top of every joist before laying the panel"],
                ["3","Lay the first panel — leave a 1/8-inch gap at all edges for expansion"],
                ["4","Stagger the end joints — offset each row by at least 4 feet so joints do not line up"],
                ["5","Screw every 6 inches along the edges and 8 inches in the field — use 2-inch screws minimum"],
                ["6","Do not use nails alone — screws prevent squeaking; glue prevents movement"],
                ["7","Keep the sheathing dry — cover with poly if rain is expected before the floor covering goes down"],
              ].map(([s,a],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-bold text-primary">{s}</td><td className="px-4 py-3 text-muted-foreground">{a}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Underlay — Types and Uses",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Underlay is the layer between the floor sheathing and the finished flooring. Its purpose depends on the flooring type — it may provide cushioning, sound reduction, moisture protection, or a smooth flat surface.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead><tr className="bg-primary text-primary-foreground"><th className="text-left px-4 py-3">Underlay Type</th><th className="text-left px-4 py-3">Used With</th><th className="text-left px-4 py-3">Purpose</th></tr></thead>
            <tbody>
              {[
                ["Luan / thin plywood (1/4\")","Vinyl sheet, LVP","Smooth flat surface; covers minor subfloor imperfections"],
                ["Foam underlay","Laminate, engineered hardwood","Cushioning and sound reduction; some have built-in moisture barrier"],
                ["Cork underlay","Laminate, hardwood","Premium cushioning and sound reduction; natural product"],
                ["Cement board (Durock)","Ceramic tile","Rigid, moisture-resistant base for tile; prevents cracking"],
                ["Self-levelling compound","Any flooring over uneven concrete","Levels uneven concrete slabs before flooring installation"],
                ["Poly vapour barrier (6-mil)","Hardwood over concrete","Moisture protection between concrete and wood flooring"],
              ].map(([t,u,p],i)=>(<tr key={i} className={i%2===0?"bg-background":"bg-card"}><td className="px-4 py-3 font-semibold">{t}</td><td className="px-4 py-3 text-muted-foreground">{u}</td><td className="px-4 py-3 text-muted-foreground">{p}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Prep for Vinyl Plank (LVP) Installation",
    content: (
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">Luxury Vinyl Plank (LVP) is one of the most common flooring types in restoration work. It is durable, waterproof, and easy to install. However, it requires a very flat and smooth substrate — any bumps or gaps in the subfloor will telegraph through the vinyl and cause it to crack or separate over time.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Flatness Requirement</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• LVP requires the floor to be flat within 3/16 inch over 10 feet</li>
              <li>• Check with a long straightedge or level</li>
              <li>• Fill low spots with floor levelling compound</li>
              <li>• Sand down high spots (on wood subfloor)</li>
              <li>• Grind down high spots (on concrete)</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground mb-2">Luan Underlay for Vinyl</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Install 1/4-inch luan over the subfloor to cover imperfections</li>
              <li>• Stagger joints from the subfloor joints below</li>
              <li>• Staple every 4 inches along edges and 6 inches in the field</li>
              <li>• Fill all staple holes and seams with floor levelling compound</li>
              <li>• Sand smooth before installing vinyl</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Failure Points — What Goes Wrong",
    content: (
      <div className="space-y-4">
        <div className="space-y-3">
          {[
            {t:"Not Gluing the Sheathing to the Joists",c:"bg-red-50 border-red-200",tc:"text-red-800",dc:"text-red-700",d:"Sheathing that is only screwed (not glued) will eventually squeak as it moves against the joists. Construction adhesive on every joist before laying the panel eliminates squeaking permanently."},
            {t:"Not Staggering the End Joints",c:"bg-orange-50 border-orange-200",tc:"text-orange-800",dc:"text-orange-700",d:"End joints that line up across rows create a weak line in the floor that can flex and squeak. Stagger every row by at least 4 feet."},
            {t:"Wet Sheathing",c:"bg-amber-50 border-amber-200",tc:"text-amber-800",dc:"text-amber-700",d:"OSB that gets wet swells at the edges and will not return to its original thickness. Swollen edges create humps in the floor that telegraph through the finished flooring. Keep sheathing dry."},
            {t:"Uneven Subfloor Under LVP",c:"bg-yellow-50 border-yellow-200",tc:"text-yellow-800",dc:"text-yellow-700",d:"LVP installed over an uneven subfloor will crack, separate at the joints, or develop a hollow sound. Always check flatness and correct before installing any floating floor."},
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
  { title: "How to Install a Wood Subfloor", videoId: "yU0kVbyRmLk", desc: "Installing wood subfloor panels in a kitchen — skills applicable to any room." },
  { title: "How to Lay Subflooring — This Old House", videoId: "kV0oNf4Wj_Y", desc: "This Old House demonstrates proper subfloor installation techniques." },
  { title: "How to Install Subfloor — AdvanTech vs Standard OSB", videoId: "ahSvRUnt6IQ", desc: "Comparison of AdvanTech and standard OSB subfloor installation methods." },
  { title: "How To Install A Subfloor", videoId: "O6uCke0Cl_w", desc: "Measuring, cutting, and installing subfloor panels for a long-lasting result." },
  { title: "Subfloor Installation: Get the First Sheet Right", videoId: "zf1NBsfV2Eg", desc: "Why getting the first sheet correctly placed is critical for the entire subfloor." }
];

export default function FloorSheathingModule() {
  return (
    <ModuleTemplate
      moduleId="m16"
      moduleNumber="16"
      moduleTitle="Floor Sheathing & Underlay"
      moduleSubtitle="Subfloor Installation & Prep for Vinyl"
      moduleDescription="Learn how to install and repair floor sheathing and prepare subfloors for finished flooring. This module covers OSB and plywood sheathing, underlay types, vinyl plank prep requirements, and the most common subfloor mistakes."
      heroColor="bg-amber-800"
      prevLink={{ href: "/module/m15", label: "Primer & Painting" }}
      nextLink={{ href: "/module/m17", label: "Flooring Installation" }}
      sections={sections}
      videos={videos}
    />
  );
}
