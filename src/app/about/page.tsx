import type { Metadata } from "next";
import { config } from "@/config/client";
import Image from "next/image";
import Link from "next/link";
import { Star, Phone, ArrowRight, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: `About Us | ${config.businessName}`,
  description: `Learn about ${config.businessName}. Licensed NJ contractor serving Bergen and Hudson County.`,
};

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">

      {/* ── PAGE HERO ── */}
      <section
        className="relative flex items-end px-6 py-20"
        style={{ minHeight: "clamp(280px, 40vh, 420px)", background: "var(--surface)" }}
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={config.about.image}
            alt="Bushka Remodeling"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.68)" }} />
        </div>
        <div className="relative z-10 container mx-auto max-w-7xl">
          <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>About Us</p>
          <h1 className="font-oswald text-5xl md:text-7xl text-white uppercase tracking-wide font-bold">
            {config.businessName}
          </h1>
          <p className="font-sans text-lg mt-4 max-w-2xl" style={{ color: "rgba(255,255,255,0.8)" }}>
            High-End Custom Remodeling. Owner on every job.
          </p>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="py-24 px-6" style={{ background: "var(--bg)" }}>
        <div className="container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Our Story</p>
            <h2 className="font-oswald text-4xl md:text-5xl text-[color:var(--text)] uppercase tracking-wide font-bold mb-8">
              {config.about.headline}
            </h2>
            <div className="flex flex-col gap-5 font-sans text-base leading-relaxed mb-8" style={{ color: "var(--muted)" }}>
              {config.about.story.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-lg font-sans text-sm font-bold" style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--muted)" }}>
              <ShieldCheck className="w-5 h-5 shrink-0" style={{ color: "var(--accent)" }} />
              Fully Licensed and Insured NJ Contractor
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
            <Image
              src={config.about.image}
              alt="Remodeling at work"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section className="py-24 px-6" style={{ background: "var(--surface)" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-14">
            <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>What Sets Us Apart</p>
            <h2 className="font-oswald text-4xl md:text-5xl text-[color:var(--text)] uppercase tracking-wide">How We Work</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.about.pillars.map((pillar, i) => (
              <div key={i} className="p-8 rounded-xl" style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderTop: "3px solid var(--accent)" }}>
                <span className="font-oswald text-5xl font-bold block mb-4" style={{ color: "var(--accent)" }}>{pillar.number}</span>
                <h3 className="font-oswald text-xl text-[color:var(--text)] uppercase tracking-wide font-bold mb-3">{pillar.title}</h3>
                <p className="font-sans text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 px-6" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {config.stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-2">
                <span className="font-oswald text-5xl font-bold" style={{ color: "var(--accent)" }}>{stat.value}</span>
                <span className="font-sans text-xs tracking-widest uppercase font-bold" style={{ color: "var(--muted)" }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 px-6" style={{ background: "var(--surface)" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-14">
            <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Reviews</p>
            <h2 className="font-oswald text-4xl md:text-5xl text-[color:var(--text)] uppercase tracking-wide">What Homeowners Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.testimonials.slice(0, 3).map((t, i) => (
              <div key={i} className="flex flex-col gap-5 p-8 rounded-xl" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
                <div className="flex gap-1">
                  {[...Array(t.stars)].map((_, j) => <Star key={j} className="w-4 h-4" style={{ fill: "var(--accent)", color: "var(--accent)" }} />)}
                </div>
                <p className="font-sans text-sm leading-relaxed italic" style={{ color: "var(--text)" }}>&ldquo;{t.text}&rdquo;</p>
                <div className="mt-auto pt-5" style={{ borderTop: "1px solid var(--border)" }}>
                  <p className="font-sans font-bold text-sm text-[color:var(--text)]">{t.author}</p>
                  <p className="font-sans text-xs tracking-wide" style={{ color: "var(--muted)" }}>{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 text-center" style={{ background: "var(--accent)" }}>
        <h2 className="font-oswald text-4xl md:text-5xl text-white uppercase tracking-wide font-bold mb-4">
          Get Your Free Estimate
        </h2>
        <p className="font-sans text-base mb-8" style={{ color: "rgba(255,255,255,0.8)" }}>
          No obligation. No pressure. Written estimate before we start.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`tel:${config.phoneRaw}`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-sans font-bold text-white text-base border-2 border-white/60 hover:border-white transition-colors"
          >
            <Phone className="w-5 h-5" />
            {config.phone}
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-sans font-bold text-base bg-white transition-opacity hover:opacity-90"
            style={{ color: "var(--accent)" }}
          >
            Contact Form <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
