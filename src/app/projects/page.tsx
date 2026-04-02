import type { Metadata } from "next";
import { config } from "@/config/client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: `Our Projects | ${config.businessName}`,
  description: `View recent construction, roofing, masonry, and repair projects by ${config.businessName} in NJ.`,
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden min-h-[calc(100svh-80px)]">
      
      {/* ── HEADER ── */}
      <section className="py-16 px-6" style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
        <div className="container mx-auto max-w-7xl text-center">
          <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Our Work</p>
          <h1 className="font-oswald text-4xl md:text-6xl text-[color:var(--text)] uppercase tracking-wide font-bold mb-4">
            Recent Projects
          </h1>
          <p className="font-sans text-lg max-w-2xl mx-auto" style={{ color: "var(--muted)" }}>
            A look at some of our completed work across Bergen and Hudson counties.
          </p>
        </div>
      </section>

      {/* ── GALLERY GRID ── */}
      <section className="py-16 px-6" style={{ background: "var(--surface)" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {config.projects.map((project, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden aspect-square" style={{ border: "1px solid var(--border)" }}>
                <Image
                  src={project.src}
                  alt={project.caption}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="font-sans text-[10px] uppercase font-bold tracking-widest mb-1" style={{ color: "var(--accent)" }}>
                    {project.service}
                  </span>
                  <p className="font-sans text-sm font-bold text-white leading-snug">
                    {project.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 text-center" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
        <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Ready for your own transformation?</p>
        <h2 className="font-oswald text-3xl md:text-5xl text-[color:var(--text)] uppercase tracking-wide font-bold mb-8">
          Let&apos;s Build Something Great
        </h2>
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-lg font-sans font-bold text-white text-base tracking-wide transition-opacity hover:opacity-90"
          style={{ background: "var(--accent)" }}
        >
          Get a Free Estimate <ArrowRight className="w-5 h-5" />
        </Link>
      </section>

    </div>
  );
}
