/**
 * The Alpha Standard — Project Manager Residential Reconstruction Training Program
 * Design: Alpha Standard — dark cockpit, sidebar + hero layout
 * Sidebar: fixed left 280px, all 28 modules listed, Alpha logo top
 * Hero: full-height right panel, alpha-grid overlay, Oswald headings, blue CTA
 */
import { useState } from "react";
import { Link } from "wouter";
import { Home as HomeIcon, ChevronRight, Menu, X, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

// Full Alpha Standard wordmark (phoenix + "THE ALPHA STANDARD" text) on dark bg
const ALPHA_LOGO_WORDMARK = "/manus-storage/AlphaLogoBlack_7434c568.jpg";
// Hero background: blue phoenix rising from residential construction framing
const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663422870127/JWKw6jodTCiNcGmKpK25yj/alpha-hero-phoenix-construction-WJJ9oqRZCkhiaZco3xfazg.webp";

const PROGRAM_TITLE = "PROJECT MANAGER";
const PROGRAM_SUBTITLE = "RESIDENTIAL RECONSTRUCTION";
const PROGRAM_TAGLINE = "TRAINING PROGRAM";
const PROGRAM_DESCRIPTION = "28 modules covering every trade from foundation to roofing. Read the content, watch the videos, and pass the test. No prior construction experience required.";

const COPYRIGHT = "© Copyright Kyle Jacques, 2025. All rights reserved.";

const MODULES = [
  { num: "01", title: "Foundation Knowledge", subtitle: "Types, Drainage & Waterproofing", path: "/module/m01", quiz: "/quiz/m01", test: "/test/m01" },
  { num: "02", title: "Basement & Slab Work", subtitle: "Jacking, Levelling & Compaction", path: "/module/m02", quiz: "/quiz/m02", test: "/test/m02" },
  { num: "03", title: "Crawlspace Systems", subtitle: "Moisture Barrier, Insulation & Ventilation", path: "/module/m03", quiz: "/quiz/m03", test: "/test/m03" },
  { num: "04", title: "Basic Residential Framing", subtitle: "Lumber, Walls, Floors & Roofs", path: "/module/m04", quiz: "/quiz/m04", test: "/test/m04" },
  { num: "05", title: "Steel Stud Framing", subtitle: "Commercial Steel Studs & Fire-Rated Doors", path: "/module/m05", quiz: "/quiz/m05", test: "/test/m05" },
  { num: "06", title: "Structural Identification", subtitle: "Load-Bearing Walls & Temporary Support", path: "/module/m06", quiz: "/quiz/m06", test: "/test/m06" },
  { num: "07", title: "Rough-In Plumbing", subtitle: "Drain, Waste, Vent & Supply Basics", path: "/module/m07", quiz: "/quiz/m07", test: "/test/m07" },
  { num: "08", title: "Rough-In Electrical", subtitle: "Wiring, Panels & Code Basics", path: "/module/m08", quiz: "/quiz/m08", test: "/test/m08" },
  { num: "09", title: "Insulation Installation", subtitle: "Wall Cavities & Attic Spaces", path: "/module/1", quiz: "/quiz", test: "/test" },
  { num: "10", title: "Vapour Barrier", subtitle: "Installation & Code Requirements", path: "/module/m10", quiz: "/quiz/m10", test: "/test/m10" },
  { num: "11", title: "Drywall Installation", subtitle: "Hang Only — Walls & Ceilings", path: "/module/2", quiz: "/quiz/drywall", test: "/test/drywall" },
  { num: "12", title: "Fire-Rated Assemblies", subtitle: "Double Layer, Fire Caulk & Dampers", path: "/module/fire-rated", quiz: "/quiz/fire-rated", test: "/test/fire-rated" },
  { num: "13", title: "Drywall Finishing", subtitle: "Level 3–5, Taping & Sanding", path: "/module/m13", quiz: "/quiz/m13", test: "/test/m13" },
  { num: "14", title: "Drywall Texture", subtitle: "Popcorn, Spanish, Knockdown & Skim Coat", path: "/module/m14", quiz: "/quiz/m14", test: "/test/m14" },
  { num: "15", title: "Primer & Painting", subtitle: "New Drywall, Lead Paint & Exterior", path: "/module/m15", quiz: "/quiz/m15", test: "/test/m15" },
  { num: "16", title: "Floor Sheathing & Underlay", subtitle: "Subfloor Prep & Vinyl Underlay", path: "/module/m16", quiz: "/quiz/m16", test: "/test/m16" },
  { num: "17", title: "Flooring Installation", subtitle: "Laminate, Carpet, Vinyl, Hardwood & Tile", path: "/module/m17", quiz: "/quiz/m17", test: "/test/m17" },
  { num: "18", title: "Basic Carpentry", subtitle: "Trim, Interior & Exterior Doors, Windows", path: "/module/m18", quiz: "/quiz/m18", test: "/test/m18" },
  { num: "19", title: "Ceramic Tile", subtitle: "Floor, Backsplash, Tub Surround & Shower", path: "/module/m19", quiz: "/quiz/m19", test: "/test/m19" },
  { num: "20", title: "Cabinets & Vanities", subtitle: "Kitchen Cabinets, Bathroom Vanity & Countertops", path: "/module/m20", quiz: "/quiz/m20", test: "/test/m20" },
  { num: "21", title: "Plumbing Fixtures", subtitle: "Sinks, Toilets, Showers, Tubs & Accessories", path: "/module/m21", quiz: "/quiz/m21", test: "/test/m21" },
  { num: "22", title: "Suspended Ceilings", subtitle: "T-Bar Grid, Lighting & Recessed Panels", path: "/module/m22", quiz: "/quiz/m22", test: "/test/m22" },
  { num: "23", title: "HVAC General Knowledge", subtitle: "Furnace, A/C, Hot Water & On-Demand", path: "/module/m23", quiz: "/quiz/m23", test: "/test/m23" },
  { num: "24", title: "Central Vacuum Systems", subtitle: "Installation & Routing", path: "/module/m24", quiz: "/quiz/m24", test: "/test/m24" },
  { num: "25", title: "Siding", subtitle: "Vinyl, Metal, Stucco & Composite", path: "/module/m25", quiz: "/quiz/m25", test: "/test/m25" },
  { num: "26", title: "Roofing", subtitle: "Shingles, Metal, Rubber & Ventilation", path: "/module/m26", quiz: "/quiz/m26", test: "/test/m26" },
  { num: "27", title: "Gutters, Soffit & Fascia", subtitle: "Downspouts, Fascia & Soffit Panel", path: "/module/m27", quiz: "/quiz/m27", test: "/test/m27" },
  { num: "28", title: "Decks, Fencing & Outdoor", subtitle: "Wood, Composite, Concrete & Retaining Walls", path: "/module/m28", quiz: "/quiz/m28", test: "/test/m28" },
];

const S = {
  bg: "oklch(0.12 0.02 260)",
  sidebar: "oklch(0.10 0.02 260)",
  card: "oklch(0.16 0.02 260)",
  border: "oklch(0.22 0.02 260)",
  borderSubtle: "oklch(0.18 0.02 260)",
  blue: "oklch(0.62 0.2 240)",
  blueBright: "oklch(0.72 0.22 230)",
  chrome: "oklch(0.85 0.005 260)",
  muted: "oklch(0.55 0.01 260)",
  mutedDim: "oklch(0.35 0.01 260)",
};

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.06, duration: 0.45, ease: "easeOut" as const }
  }),
};

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen" style={{ background: S.bg, fontFamily: "var(--font-sans)" }}>

      {/* ── Sidebar ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
        style={{ width: "280px", background: S.sidebar, borderRight: `1px solid ${S.borderSubtle}` }}
      >
        {/* Sidebar header */}
        <div style={{ padding: "1.25rem 1.25rem 1rem", borderBottom: `1px solid ${S.borderSubtle}` }}>
          <div className="flex items-center gap-2.5">
            <img
              src={ALPHA_LOGO_WORDMARK}
              alt="The Alpha Standard"
              style={{ width: "36px", height: "36px", objectFit: "contain", borderRadius: "4px" }}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", fontWeight: 700, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.05em", lineHeight: 1.1 }}>
                THE ALPHA STANDARD
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: S.blue, textTransform: "uppercase", letterSpacing: "0.08em", marginTop: "2px" }}>
                MASTERY CLASS
              </div>
            </div>
          </div>
        </div>

        {/* Program overview label */}
        <div style={{ padding: "0.875rem 1.25rem 0.5rem" }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: S.mutedDim, textTransform: "uppercase", letterSpacing: "0.12em" }}>
            PROGRAM OVERVIEW
          </p>
        </div>

        {/* Training Home link */}
        <Link href="/">
          <div
            className="flex items-center gap-2.5 cursor-pointer"
            style={{ padding: "0.6rem 1.25rem", background: `oklch(0.62 0.2 240 / 0.12)`, borderLeft: `3px solid ${S.blue}`, marginBottom: "0.25rem" }}
          >
            <HomeIcon size={14} style={{ color: S.blueBright }} />
            <span style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 600, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Training Home
            </span>
            <ChevronRight size={12} style={{ color: S.blue, marginLeft: "auto" }} />
          </div>
        </Link>

        {/* Module list */}
        <nav className="flex-1 overflow-y-auto" style={{ padding: "0.25rem 0 1rem" }}>
          {MODULES.map((mod) => (
            <Link key={mod.num} href={mod.path}>
              <div
                className="flex items-center gap-2.5 cursor-pointer group"
                style={{ padding: "0.5rem 1.25rem", borderLeft: "3px solid transparent", transition: "all 0.15s" }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.background = `oklch(0.62 0.2 240 / 0.06)`;
                  (e.currentTarget as HTMLDivElement).style.borderLeftColor = `oklch(0.62 0.2 240 / 0.4)`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.background = "transparent";
                  (e.currentTarget as HTMLDivElement).style.borderLeftColor = "transparent";
                }}
              >
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: S.blue, minWidth: "28px", flexShrink: 0 }}>
                  {mod.num}
                </span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 500, color: S.muted, textTransform: "uppercase", letterSpacing: "0.03em", lineHeight: 1.3 }}>
                  {mod.title}
                </span>
                <ChevronRight size={10} style={{ color: S.mutedDim, marginLeft: "auto", flexShrink: 0 }} />
              </div>
            </Link>
          ))}
        </nav>

        {/* Sidebar footer */}
        <div style={{ padding: "0.875rem 1.25rem", borderTop: `1px solid ${S.borderSubtle}` }}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: S.mutedDim, letterSpacing: "0.03em", lineHeight: 1.5 }}>
            {MODULES.length} MODULES · MB · SK · AB<br />
            {COPYRIGHT}
          </p>
        </div>
      </aside>

      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" style={{ background: "rgba(0,0,0,0.6)" }} onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col" style={{ marginLeft: "0", paddingLeft: "0" }} >
        <div className="lg:ml-[280px] flex flex-col min-h-screen">

          {/* Mobile header */}
          <header className="lg:hidden flex items-center justify-between px-4 py-3 sticky top-0 z-20" style={{ background: S.sidebar, borderBottom: `1px solid ${S.borderSubtle}` }}>
            <button onClick={() => setSidebarOpen(true)} style={{ color: S.muted, background: "none", border: "none", cursor: "pointer" }}>
              <Menu size={20} />
            </button>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 700, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              THE ALPHA STANDARD
            </span>
            <div style={{ width: 20 }} />
          </header>

          {/* ── Hero section ── */}
          <section className="relative flex-1 flex flex-col justify-center overflow-hidden" style={{ minHeight: "100vh", background: S.bg }}>
            {/* Phoenix + construction background image */}
            <div className="absolute inset-0" style={{
              backgroundImage: `url(${HERO_BG})`,
              backgroundSize: "cover",
              backgroundPosition: "center right",
              backgroundRepeat: "no-repeat",
              opacity: 0.55,
            }} />

            {/* Dark overlay to keep text readable */}
            <div className="absolute inset-0" style={{
              background: "linear-gradient(to right, oklch(0.12 0.02 260 / 0.92) 0%, oklch(0.12 0.02 260 / 0.65) 50%, oklch(0.12 0.02 260 / 0.25) 100%)"
            }} />

            {/* Alpha grid overlay */}
            <div className="absolute inset-0 alpha-grid" />

            {/* Atmospheric glow */}
            <div className="absolute inset-0 pointer-events-none" style={{
              background: "radial-gradient(ellipse 80% 60% at 60% 40%, oklch(0.62 0.2 240 / 0.07) 0%, transparent 70%)"
            }} />

            <div className="relative z-10 max-w-3xl mx-auto px-8 py-16 lg:py-24">

              {/* Alpha logo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0, 0, 0.2, 1] }}
                style={{ marginBottom: "2.5rem" }}
              >
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "transparent",
                  borderRadius: "4px",
                }}>
                  <img
                    src={ALPHA_LOGO_WORDMARK}
                    alt="The Alpha Standard"
                    style={{ height: "72px", width: "auto", objectFit: "contain", filter: "drop-shadow(0 0 20px oklch(0.62 0.2 240 / 0.5))" }}
                    onError={(e) => {
                      const el = e.target as HTMLImageElement;
                      el.style.display = "none";
                      const parent = el.parentElement;
                      if (parent) {
                        parent.innerHTML = '<span style="font-family:var(--font-display);font-size:1.2rem;font-weight:700;color:oklch(0.62 0.2 240);text-transform:uppercase;letter-spacing:0.08em">THE ALPHA STANDARD</span>';
                      }
                    }}
                  />
                </div>
              </motion.div>

              {/* Section marker */}
              <motion.p
                custom={0} initial="hidden" animate="visible" variants={fadeIn}
                className="section-marker"
                style={{ marginBottom: "1rem" }}
              >
                PROJECT MANAGER / RESIDENTIAL RECONSTRUCTION
              </motion.p>

              {/* Main heading */}
              <motion.div custom={1} initial="hidden" animate="visible" variants={fadeIn}>
                <h1 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.02em",
                  lineHeight: 1.05,
                  marginBottom: "0.5rem",
                  color: S.chrome
                }}>
                  {PROGRAM_TITLE}
                </h1>
                <h1 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.02em",
                  lineHeight: 1.05,
                  marginBottom: "0.25rem",
                  color: S.blue
                }}>
                  {PROGRAM_SUBTITLE}
                </h1>
                <h2 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: S.muted,
                  marginBottom: "1.75rem"
                }}>
                  {PROGRAM_TAGLINE}
                </h2>
              </motion.div>

              {/* Description */}
              <motion.p
                custom={2} initial="hidden" animate="visible" variants={fadeIn}
                style={{ fontFamily: "var(--font-sans)", fontSize: "1.05rem", color: S.muted, lineHeight: 1.75, maxWidth: "560px", marginBottom: "2.5rem" }}
              >
                {PROGRAM_DESCRIPTION}
              </motion.p>

              {/* CTA row */}
              <motion.div custom={3} initial="hidden" animate="visible" variants={fadeIn} className="flex items-center gap-6 flex-wrap">
                <Link href="/module/m01">
                  <button style={{
                    display: "flex", alignItems: "center", gap: "0.625rem",
                    fontFamily: "var(--font-display)", fontSize: "0.9rem", fontWeight: 700,
                    textTransform: "uppercase", letterSpacing: "0.06em",
                    background: S.blue, color: "#fff",
                    border: "none", borderRadius: "2px",
                    padding: "0.875rem 1.75rem",
                    boxShadow: "0 0 24px oklch(0.62 0.2 240 / 0.35)",
                    cursor: "pointer", transition: "all 0.15s"
                  }}>
                    START MODULE 1 <ArrowRight size={16} />
                  </button>
                </Link>
                <div className="flex items-center gap-5">
                  {[
                    { value: "28", label: "Modules" },
                    { value: "140+", label: "Videos" },
                    { value: "280", label: "Assessments" },
                  ].map(stat => (
                    <div key={stat.label} className="flex items-center gap-1.5">
                      <span style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: S.blue }}>{stat.value}</span>
                      <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: S.muted }}>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Bottom gradient rule */}
            <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${S.blue}, transparent)` }} />
          </section>

          {/* ── Module grid section ── */}
          <section style={{ background: "oklch(0.11 0.02 260)", padding: "4rem 2rem", borderTop: `1px solid ${S.borderSubtle}` }}>
            <div className="max-w-5xl mx-auto">
              <div style={{ marginBottom: "2.5rem" }}>
                <p className="section-marker" style={{ marginBottom: "0.75rem" }}>TRAINING LIBRARY</p>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.03em" }}>
                  ALL 28 MODULES
                </h2>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
                {MODULES.map((mod, i) => (
                  <motion.div
                    key={mod.num}
                    custom={i % 6}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeIn}
                  >
                    <div
                      className="group h-full"
                      style={{
                        background: S.card,
                        border: `1px solid oklch(0.62 0.2 240 / 0.2)`,
                        borderRadius: "2px",
                        padding: "1.25rem",
                        transition: "all 0.2s",
                        cursor: "pointer"
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = `oklch(0.62 0.2 240 / 0.5)`;
                        (e.currentTarget as HTMLDivElement).style.background = `oklch(0.18 0.025 260)`;
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = `oklch(0.62 0.2 240 / 0.2)`;
                        (e.currentTarget as HTMLDivElement).style.background = S.card;
                      }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <span style={{
                          fontFamily: "var(--font-mono)", fontSize: "0.65rem", fontWeight: 600,
                          background: `oklch(0.62 0.2 240 / 0.15)`,
                          color: S.blueBright,
                          border: `1px solid oklch(0.62 0.2 240 / 0.3)`,
                          borderRadius: "2px", padding: "0.15rem 0.45rem"
                        }}>
                          MODULE {mod.num}
                        </span>
                      </div>
                      <h3 style={{
                        fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 600,
                        color: S.chrome, textTransform: "uppercase", letterSpacing: "0.03em",
                        marginBottom: "0.375rem", lineHeight: 1.3
                      }}>
                        {mod.title}
                      </h3>
                      <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: S.blue, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: "1rem" }}>
                        {mod.subtitle}
                      </p>
                      <div className="flex items-center gap-2">
                        <Link href={mod.path}>
                          <button style={{
                            fontFamily: "var(--font-display)", fontSize: "0.65rem", fontWeight: 700,
                            textTransform: "uppercase", letterSpacing: "0.05em",
                            background: S.blue, color: "#fff",
                            border: "none", borderRadius: "2px",
                            padding: "0.35rem 0.75rem", cursor: "pointer",
                            display: "flex", alignItems: "center", gap: "0.3rem"
                          }}>
                            START <ArrowRight size={10} />
                          </button>
                        </Link>
                        <Link href={mod.quiz}>
                          <button style={{
                            fontFamily: "var(--font-display)", fontSize: "0.65rem", fontWeight: 600,
                            textTransform: "uppercase", letterSpacing: "0.05em",
                            background: "transparent", color: S.muted,
                            border: `1px solid ${S.border}`, borderRadius: "2px",
                            padding: "0.35rem 0.75rem", cursor: "pointer"
                          }}>
                            QUIZ
                          </button>
                        </Link>
                        <Link href={mod.test}>
                          <button style={{
                            fontFamily: "var(--font-display)", fontSize: "0.65rem", fontWeight: 600,
                            textTransform: "uppercase", letterSpacing: "0.05em",
                            background: "transparent", color: S.muted,
                            border: `1px solid ${S.border}`, borderRadius: "2px",
                            padding: "0.35rem 0.75rem", cursor: "pointer"
                          }}>
                            TEST
                          </button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer style={{ background: "oklch(0.09 0.02 260)", borderTop: `1px solid ${S.borderSubtle}`, padding: "1.5rem 2rem" }}>
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <img src={ALPHA_LOGO_WORDMARK} alt="The Alpha Standard" style={{ height: "24px", width: "auto", objectFit: "contain", opacity: 0.5 }}
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                <span style={{ fontFamily: "var(--font-display)", fontSize: "0.7rem", fontWeight: 700, color: S.mutedDim, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  THE ALPHA STANDARD
                </span>
              </div>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: S.mutedDim, letterSpacing: "0.03em", textAlign: "center" }}>
                {COPYRIGHT}
              </p>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: S.mutedDim, letterSpacing: "0.03em" }}>
                MB · SK · AB
              </p>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
}
