import type { Metadata } from "next";
import { config } from "@/config/client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: `Our Services | ${config.businessName}`,
  description: `Professional construction and home repair services in NJ. From roofing and siding to masonry and basement waterproofing. We do it all.`,
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden min-h-screen">
      
      {/* ── HEADER ── */}
      <section className="py-20 px-6 text-center" style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
        <div className="container mx-auto max-w-4xl">
          <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Expertise</p>
          <h1 className="font-oswald text-4xl md:text-6xl text-white uppercase tracking-wide font-bold mb-6">
            Our Services
          </h1>
          <p className="font-sans text-lg" style={{ color: "var(--muted)" }}>
            We specialize in exterior transformations and structural protection. Every job is done right, the first time.
          </p>
        </div>
      </section>

      {/* ── SERVICES ROW GRID ── */}
      <section className="py-24 px-6" style={{ background: "var(--bg)" }}>
        <div className="container mx-auto max-w-7xl flex flex-col gap-16 md:gap-24">
          {config.services.map((service, i) => {
            const isEven = i % 2 === 0;
            return (
              <div key={service.slug} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-16 items-center`}>
                
                {/* Image */}
                <div className="w-full lg:w-1/2">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
                    <Image
                      src={service.heroImage}
                      alt={service.name}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 flex flex-col">
                  <h2 className="font-oswald text-3xl md:text-4xl text-white uppercase tracking-wide font-bold mb-4">
                    {service.name}
                  </h2>
                  <p className="font-sans text-lg mb-6" style={{ color: "var(--muted)" }}>
                    {service.description}
                  </p>
                  
                  <ul className="flex flex-col gap-3 mb-8">
                    {service.features.slice(0, 4).map((feat, j) => (
                      <li key={j} className="flex items-start gap-3 font-sans text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>
                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link 
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 font-sans font-bold text-sm tracking-wide transition-opacity hover:opacity-80 w-fit"
                    style={{ color: "var(--accent)" }}
                  >
                    View Details & FAQ <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 text-center" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}>
        <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Ready to start?</p>
        <h2 className="font-oswald text-3xl md:text-5xl text-white uppercase tracking-wide font-bold mb-8">
          Need a Professional Opinion?
        </h2>
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-lg font-sans font-bold text-white text-base tracking-wide transition-opacity hover:opacity-90"
          style={{ background: "var(--accent)" }}
        >
          Request an Estimate <ArrowRight className="w-5 h-5" />
        </Link>
      </section>

    </div>
  );
}
