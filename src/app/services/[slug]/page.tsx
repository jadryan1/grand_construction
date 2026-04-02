import { config } from "@/config/client";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { EstimateForm } from "@/components/forms/EstimateForm";

// Generate static params for all services
export function generateStaticParams() {
  return config.services.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const service = config.services.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.name} | ${config.businessName}`,
    description: service.description,
  };
}

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  const service = config.services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      
      {/* ── HERO ── */}
      <section className="relative flex items-center px-6 py-24 min-h-[40vh]" style={{ background: service.heroImage ? "var(--surface)" : "var(--accent-dark)" }}>
        {service.heroImage && (
          <div className="absolute inset-0 z-0">
            <Image
              src={service.heroImage}
              alt={service.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.8)" }} />
          </div>
        )}
        <div className="relative z-10 container mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full font-sans text-xs font-bold tracking-widest uppercase" style={{ background: "var(--accent-dark)", color: "var(--text)" }}>
            Service Detail
          </div>
          <h1 className="font-oswald text-4xl md:text-6xl text-white uppercase tracking-wide font-bold mb-4">
            {service.name}
          </h1>
          <p className="font-sans text-lg md:text-xl max-w-2xl" style={{ color: "var(--muted)" }}>
            {service.tagline}
          </p>
        </div>
      </section>

      {/* ── CONTENT & SIDEBAR ── */}
      <section className="py-20 px-6" style={{ background: "var(--bg)" }}>
        <div className="container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Main Content */}
          <div className="lg:col-span-2 flex flex-col gap-12">
            
            {/* Overview */}
            <div>
              <h2 className="font-oswald text-2xl text-[color:var(--text)] uppercase tracking-wide mb-4">Overview</h2>
              <p className="font-sans text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
                {service.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h2 className="font-oswald text-2xl text-[color:var(--text)] uppercase tracking-wide mb-6">What We Include</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                    <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: "var(--accent)" }} />
                    <span className="font-sans text-sm" style={{ color: "var(--text)" }}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            {service.faq && service.faq.length > 0 && (
              <div>
                <h2 className="font-oswald text-2xl text-[color:var(--text)] uppercase tracking-wide mb-6">Common Questions</h2>
                <div className="flex flex-col gap-4">
                  {service.faq.map((faq, i) => (
                    <details key={i} className="group rounded-lg overflow-hidden [&_summary::-webkit-details-marker]:hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                      <summary className="font-sans text-base font-bold text-[color:var(--text)] p-5 cursor-pointer flex justify-between items-center outline-none">
                        {faq.q}
                        <ChevronDown className="w-5 h-5 transition-transform duration-300 group-open:rotate-180" style={{ color: "var(--accent)" }} />
                      </summary>
                      <div className="p-5 pt-0 font-sans text-sm leading-relaxed" style={{ color: "var(--muted)", borderTop: "1px solid var(--border)" }}>
                        <p className="mt-4">{faq.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}
            
          </div>

          {/* Sidebar / Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 p-6 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderTop: "3px solid var(--accent)" }}>
              <h3 className="font-oswald text-2xl text-[color:var(--text)] uppercase tracking-wide mb-2">Get an Estimate</h3>
              <p className="font-sans text-sm mb-6" style={{ color: "var(--muted)" }}>
                Interested in our {service.name.toLowerCase()} services? Request a free written estimate today.
              </p>
              <EstimateForm />
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
