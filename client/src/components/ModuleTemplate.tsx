/**
 * The Alpha Standard — Project Manager Residential Reconstruction Training Program
 * Design: The Alpha Standard — dark navy, electric blue, Oswald/Inter/JetBrains Mono
 * Used by all modules (m01–m28) for consistent layout
 */
import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, CheckCircle2, AlertTriangle, BookOpen, Play, ClipboardList, Trophy, ChevronRight, MapPin } from "lucide-react";

const ALPHA_LOGO = "https://storage.manus.space/manus-storage/AlphaLogo2White_d17f4976.jpg";
const COPYRIGHT = "© Copyright Kyle Jacques, 2025. All rights reserved.";

export interface ModuleSection {
  id: number;
  title: string;
  content: React.ReactNode;
}

export interface ModuleVideo {
  title: string;
  videoId: string;
  desc: string;
}

export interface ModuleTemplateProps {
  moduleId: string;
  moduleNumber: string;
  moduleTitle: string;
  moduleSubtitle: string;
  moduleDescription: string;
  heroColor?: string;
  prevLink?: { href: string; label: string } | null;
  nextLink?: { href: string; label: string } | null;
  sections: ModuleSection[];
  videos: ModuleVideo[];
}

const S = {
  bg: "oklch(0.12 0.02 260)",
  card: "oklch(0.16 0.02 260)",
  cardHover: "oklch(0.19 0.02 260)",
  header: "oklch(0.10 0.02 260)",
  border: "oklch(0.25 0.03 260)",
  borderSubtle: "oklch(0.20 0.02 260)",
  blue: "oklch(0.62 0.2 240)",
  blueBright: "oklch(0.72 0.22 230)",
  chrome: "oklch(0.85 0.005 260)",
  muted: "oklch(0.55 0.01 260)",
  mutedDim: "oklch(0.40 0.01 260)",
  success: "oklch(0.65 0.18 155)",
  warning: "oklch(0.75 0.18 75)",
  danger: "oklch(0.65 0.2 25)",
};

export default function ModuleTemplate({
  moduleId, moduleNumber, moduleTitle, moduleSubtitle, moduleDescription,
  prevLink, nextLink, sections, videos
}: ModuleTemplateProps) {
  const [readSections, setReadSections] = useState<Set<number>>(new Set());
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const toggleRead = (id: number) => {
    setReadSections(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const progress = sections.length > 0 ? Math.round((readSections.size / sections.length) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: S.bg, fontFamily: "var(--font-sans)" }}>

      {/* Header */}
      <header className="sticky top-0 z-50 no-print" style={{ background: S.header, borderBottom: `1px solid ${S.border}` }}>
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link href="/">
              <button className="flex items-center gap-1.5" style={{ color: S.muted, fontFamily: "var(--font-display)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", background: "transparent", border: "none", transition: "color 0.15s" }}>
                <ChevronLeft size={14} /> Library
              </button>
            </Link>
            <div style={{ width: "1px", height: "20px", background: S.border }} />
            <img src={ALPHA_LOGO} alt="The Alpha Standard" className="h-8 w-auto object-contain" style={{ borderRadius: "3px" }} />
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5" style={{ background: `oklch(0.62 0.2 240 / 0.1)`, border: `1px solid oklch(0.62 0.2 240 / 0.3)`, borderRadius: "0.25rem", padding: "0.2rem 0.6rem" }}>
              <MapPin size={11} style={{ color: S.blue }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: S.blue, letterSpacing: "0.05em" }}>MB · SK · AB</span>
            </div>
            <Link href={`/quiz/${moduleId}`}>
              <button className="flex items-center gap-1.5" style={{ fontFamily: "var(--font-display)", fontSize: "0.7rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: S.blue, color: "oklch(0.98 0 0)", border: "none", borderRadius: "0.25rem", padding: "0.375rem 0.875rem", transition: "all 0.15s" }}>
                <Trophy size={11} /> Quiz
              </button>
            </Link>
            <Link href={`/test/${moduleId}`}>
              <button className="flex items-center gap-1.5" style={{ fontFamily: "var(--font-display)", fontSize: "0.7rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", background: "transparent", color: S.muted, border: `1px solid ${S.border}`, borderRadius: "0.25rem", padding: "0.375rem 0.875rem", transition: "all 0.15s" }}>
                <ClipboardList size={11} /> Test
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Module Hero */}
      <section className="alpha-grid" style={{ background: "oklch(0.14 0.025 260)", borderBottom: `1px solid ${S.border}`, padding: "2.5rem 0 2rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, ${S.blue}, ${S.blueBright}, transparent)` }} />
        <div className="container">
          <div className="section-marker mb-2" style={{ color: S.blue }}>MODULE {moduleNumber}</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", fontWeight: 700, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1.1, marginBottom: "0.5rem" }}>
            {moduleTitle}
          </h1>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: S.blue, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}>
            {moduleSubtitle}
          </p>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", color: S.muted, lineHeight: 1.7, maxWidth: "600px", marginBottom: "1.5rem" }}>
            {moduleDescription}
          </p>

          {/* Progress */}
          <div className="flex items-center gap-3">
            <div style={{ flex: 1, maxWidth: "240px", height: "4px", background: S.borderSubtle, borderRadius: "2px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${S.blue}, ${S.blueBright})`, borderRadius: "2px", transition: "width 0.3s ease" }} />
            </div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: S.muted }}>
              {readSections.size}/{sections.length} SECTIONS READ
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="flex-1" style={{ padding: "2rem 0" }}>
        <div className="container" style={{ maxWidth: "900px" }}>

          {/* Sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2.5rem" }}>
            {sections.map((section) => {
              const isRead = readSections.has(section.id);
              return (
                <div key={section.id} style={{ background: S.card, border: `1px solid ${isRead ? "oklch(0.62 0.2 240 / 0.3)" : S.border}`, borderRadius: "0.5rem", overflow: "hidden", transition: "border-color 0.2s" }}>
                  <div className="flex items-center justify-between" style={{ padding: "1rem 1.25rem", borderBottom: `1px solid ${S.borderSubtle}`, background: isRead ? "oklch(0.62 0.2 240 / 0.05)" : "transparent" }}>
                    <div className="flex items-center gap-3">
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: S.blue, background: "oklch(0.62 0.2 240 / 0.12)", border: `1px solid oklch(0.62 0.2 240 / 0.3)`, borderRadius: "0.2rem", padding: "0.1rem 0.4rem" }}>
                        §{String(section.id).padStart(2, "0")}
                      </span>
                      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 600, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.02em" }}>
                        {section.title}
                      </h2>
                    </div>
                    <button
                      onClick={() => toggleRead(section.id)}
                      className="flex items-center gap-1.5"
                      style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.05em", color: isRead ? S.success : S.muted, background: isRead ? "oklch(0.65 0.18 155 / 0.1)" : "transparent", border: `1px solid ${isRead ? "oklch(0.65 0.18 155 / 0.4)" : S.border}`, borderRadius: "0.25rem", padding: "0.25rem 0.625rem", transition: "all 0.15s", flexShrink: 0 }}
                    >
                      <CheckCircle2 size={11} />
                      {isRead ? "Read" : "Mark Read"}
                    </button>
                  </div>
                  <div style={{ padding: "1.25rem", color: S.muted, fontSize: "0.9rem", lineHeight: 1.8 }}>
                    {section.content}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Videos */}
          {videos.length > 0 && (
            <div style={{ marginBottom: "2.5rem" }}>
              <div className="flex items-center gap-3 mb-4">
                <div style={{ width: "3px", height: "24px", background: S.blue, borderRadius: "2px" }} />
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 600, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  Training Videos
                </h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
                {videos.map((video) => (
                  <div key={video.videoId} style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: "0.5rem", overflow: "hidden", transition: "border-color 0.2s" }}>
                    {activeVideo === video.videoId ? (
                      <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
                        <iframe
                          src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
                        />
                      </div>
                    ) : (
                      <button
                        onClick={() => setActiveVideo(video.videoId)}
                        className="w-full"
                        style={{ position: "relative", paddingBottom: "56.25%", height: 0, display: "block", background: "oklch(0.10 0.02 260)", cursor: "pointer" }}
                      >
                        <img
                          src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
                          alt={video.title}
                          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.8 }}
                        />
                        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "oklch(0 0 0 / 0.3)" }}>
                          <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: S.blue, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 20px oklch(0.62 0.2 240 / 0.5)` }}>
                            <Play size={20} fill="white" style={{ color: "white", marginLeft: "3px" }} />
                          </div>
                        </div>
                      </button>
                    )}
                    <div style={{ padding: "0.875rem" }}>
                      <p style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 600, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.02em", marginBottom: "0.25rem" }}>{video.title}</p>
                      <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", color: S.mutedDim, lineHeight: 1.5 }}>{video.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center no-print" style={{ borderTop: `1px solid ${S.border}`, paddingTop: "1.5rem", marginBottom: "1rem" }}>
            {prevLink ? (
              <Link href={prevLink.href}>
                <button className="flex items-center gap-2" style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", color: S.muted, background: "transparent", border: `1px solid ${S.border}`, borderRadius: "0.25rem", padding: "0.5rem 1rem", transition: "all 0.15s" }}>
                  <ChevronLeft size={14} /> {prevLink.label}
                </button>
              </Link>
            ) : <div />}
            {nextLink ? (
              <Link href={nextLink.href}>
                <button className="flex items-center gap-2" style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", color: "oklch(0.98 0 0)", background: S.blue, border: "none", borderRadius: "0.25rem", padding: "0.5rem 1rem", transition: "all 0.15s" }}>
                  {nextLink.label} <ChevronRight size={14} />
                </button>
              </Link>
            ) : (
              <Link href={`/quiz/${moduleId}`}>
                <button className="flex items-center gap-2" style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", color: "oklch(0.98 0 0)", background: S.blue, border: "none", borderRadius: "0.25rem", padding: "0.5rem 1rem", transition: "all 0.15s" }}>
                  Take the Quiz <Trophy size={14} />
                </button>
              </Link>
            )}
          </div>

          {/* CTA Cards */}
          <div className="no-print" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "2rem" }}>
            <Link href={`/quiz/${moduleId}`}>
              <div style={{ background: "oklch(0.62 0.2 240 / 0.08)", border: `1px solid oklch(0.62 0.2 240 / 0.3)`, borderRadius: "0.5rem", padding: "1.25rem", cursor: "pointer", transition: "all 0.2s" }}>
                <Trophy size={20} style={{ color: S.blue, marginBottom: "0.5rem" }} />
                <p style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", fontWeight: 600, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.02em", marginBottom: "0.25rem" }}>Digital Quiz</p>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", color: S.muted }}>10 questions — instant feedback — email results to supervisor</p>
              </div>
            </Link>
            <Link href={`/test/${moduleId}`}>
              <div style={{ background: S.card, border: `1px solid ${S.border}`, borderRadius: "0.5rem", padding: "1.25rem", cursor: "pointer", transition: "all 0.2s" }}>
                <BookOpen size={20} style={{ color: S.muted, marginBottom: "0.5rem" }} />
                <p style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", fontWeight: 600, color: S.chrome, textTransform: "uppercase", letterSpacing: "0.02em", marginBottom: "0.25rem" }}>Printable Test</p>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", color: S.muted }}>Pen-and-paper format with instructor answer sheet</p>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ background: "oklch(0.10 0.02 260)", borderTop: `1px solid ${S.borderSubtle}`, padding: "1.25rem 0" }}>
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2">
          <img src={ALPHA_LOGO} alt="The Alpha Standard" className="h-7 w-auto object-contain opacity-60" style={{ borderRadius: "3px" }} />
          <div className="text-center sm:text-right">
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "oklch(0.40 0.01 260)", letterSpacing: "0.03em" }}>{COPYRIGHT}</p>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "oklch(0.30 0.01 260)", marginTop: "0.2rem" }}>THE ALPHA STANDARD · MB · SK · AB</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
