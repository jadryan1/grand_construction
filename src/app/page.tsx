import { config } from "@/config/client";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Star, Phone, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">

      {/* ── 1. HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-[100svh] -mt-[80px] pt-[80px] flex flex-col justify-center px-6">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/bushka/kitchenrandom.webp"
            alt="Bushka Built Kitchen"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.52)" }} />
        </div>

        <div className="relative z-10 container mx-auto max-w-7xl py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border font-sans text-xs font-bold tracking-widest uppercase mb-8" style={{ borderColor: "var(--accent)", color: "white", backgroundColor: "var(--accent)" }}>
            Licensed &amp; Insured · {config.location}
          </div>
          <h1 className="font-oswald text-[clamp(2.8rem,8vw,6rem)] text-white uppercase tracking-wide leading-[1.0] mb-6 max-w-4xl font-bold">
            Kitchens. Baths. Remodels.<br />
            <span style={{ color: "rgba(255,255,255,0.7)" }}>Made Perfect.</span>
          </h1>
          <p className="font-sans text-lg md:text-xl mb-10 max-w-2xl font-bold" style={{ color: "rgba(255,255,255,1)" }}>
            High-End Custom Transformations. Dedicated in-house crew.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`tel:${config.phoneRaw}`}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg font-sans font-bold text-white text-base tracking-wide transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              <Phone className="w-5 h-5" />
              Call {config.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg font-sans font-bold text-white text-base tracking-wide border-2 border-white/40 hover:border-white/80 transition-colors"
              style={{ background: "rgba(0,0,0,0.5)" }}
            >
              Get a Free Estimate
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. TRUST BAR ────────────────────────────────────── */}
      <section className="w-full py-5 px-6" style={{ background: "var(--accent)" }}>
        <div className="container mx-auto max-w-7xl overflow-x-auto">
          <div className="flex items-center justify-start md:justify-center gap-8 min-w-max font-sans font-bold text-sm tracking-widest uppercase text-white">
            {config.trust.map((t, i) => (
              <span key={i} className="flex items-center gap-2 shrink-0">
                <CheckCircle2 className="w-4 h-4 opacity-80" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. SERVICES GRID ────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "var(--surface)" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-14">
            <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>What We Do</p>
            <h2 className="font-oswald text-4xl md:text-5xl text-[color:var(--text)] uppercase tracking-wide">
              Our Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.services.filter(s => s.image).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col gap-4 p-6 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
                style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}
              >
                <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-[var(--border)]">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div>
                  <h3 className="font-oswald text-xl text-[color:var(--text)] uppercase tracking-wide font-bold mb-1">{service.name}</h3>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{service.tagline}</p>
                </div>
                <span className="font-sans text-sm font-bold tracking-wide mt-auto flex items-center gap-1" style={{ color: "var(--accent)" }}>
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. STATS BAR ────────────────────────────────────── */}
      <section className="py-16 px-6" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {config.stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-2">
                <span className="font-oswald text-5xl md:text-6xl font-bold" style={{ color: "var(--accent)" }}>{stat.value}</span>
                <span className="font-sans text-xs tracking-widest uppercase font-bold" style={{ color: "var(--muted)" }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. ABOUT PREVIEW ────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "var(--surface)" }}>
        <div className="container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>About Us</p>
            <h2 className="font-oswald text-4xl md:text-5xl text-[color:var(--text)] uppercase tracking-wide mb-6 font-bold">
              {config.about.headline}
            </h2>
            <div className="flex flex-col gap-5 font-sans text-base leading-relaxed mb-8" style={{ color: "var(--muted)" }}>
              {config.about.story.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-sans font-bold text-sm tracking-wide transition-opacity hover:opacity-80"
              style={{ color: "var(--accent)" }}
            >
              Our Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg" style={{ border: "1px solid var(--border)" }}>
            <Image
              src={config.about.image}
              alt="Bushka Construction crew at work"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* ── 6. PROCESS ──────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-14">
            <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>How It Works</p>
            <h2 className="font-oswald text-4xl md:text-5xl text-[color:var(--text)] uppercase tracking-wide">The Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {config.process.map((step, i) => (
              <div key={i} className="relative p-8 rounded-xl shadow-sm" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <span className="font-oswald text-5xl font-bold block mb-4" style={{ color: "var(--accent)", opacity: 0.2 }}>{step.step}</span>
                <h3 className="font-oswald text-xl text-[color:var(--text)] uppercase tracking-wide font-bold mb-3">{step.title}</h3>
                <p className="font-sans text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. PROJECTS STRIP ───────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "var(--surface)" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-sans text-xs font-bold tracking-widest uppercase mb-2" style={{ color: "var(--accent)" }}>Our Work</p>
              <h2 className="font-oswald text-4xl md:text-5xl text-[color:var(--text)] uppercase tracking-wide">Recent Projects</h2>
            </div>
            <Link href="/projects" className="hidden md:flex items-center gap-2 font-sans font-bold text-sm tracking-wide" style={{ color: "var(--accent)" }}>
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {config.projects.slice(0, 4).map((p, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden group border border-[var(--border)]">
                <Image
                  src={p.src}
                  alt={p.caption}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4" style={{ background: "rgba(0,0,0,0.65)" }}>
                  <p className="font-sans text-xs text-white font-bold">{p.caption}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center md:hidden">
            <Link href="/projects" className="inline-flex items-center gap-2 font-sans font-bold text-sm tracking-wide" style={{ color: "var(--accent)" }}>
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 8. TESTIMONIALS ─────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-14">
            <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Reviews</p>
            <h2 className="font-oswald text-4xl md:text-5xl text-[color:var(--text)] uppercase tracking-wide">What Homeowners Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.testimonials.slice(0, 3).map((t, i) => (
              <div key={i} className="flex flex-col gap-5 p-8 rounded-xl shadow-sm" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="flex gap-1">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="w-4 h-4" style={{ fill: "var(--accent)", color: "var(--accent)" }} />
                  ))}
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

      {/* ── 9. CTA BANNER ───────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-oswald text-4xl md:text-6xl text-[color:var(--text)] uppercase tracking-wide font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="font-sans text-base mb-10" style={{ color: "var(--muted)" }}>
            Free estimates, same-day response, owner on every job.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href={`tel:${config.phoneRaw}`}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-lg font-sans font-bold text-white text-base tracking-wide transition-opacity hover:opacity-90 shadow-md"
              style={{ background: "var(--accent)" }}
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-lg font-sans font-bold text-[color:var(--text)] text-base tracking-wide border border-[color:var(--border)] hover:border-[color:var(--accent)] transition-colors shadow-sm"
            >
              Get a Free Estimate
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <a
            href={`tel:${config.phoneRaw}`}
            className="font-oswald text-4xl md:text-5xl font-bold tracking-wide block transition-opacity hover:opacity-80"
            style={{ color: "var(--accent)" }}
          >
            {config.phone}
          </a>
        </div>
      </section>

    </div>
  );
}
