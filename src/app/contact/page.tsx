import type { Metadata } from "next";
import { config } from "@/config/client";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { EstimateForm } from "@/components/forms/EstimateForm";

export const metadata: Metadata = {
  title: `Contact Us | Free Estimate | ${config.businessName}`,
  description: `Contact ${config.businessName} for a free written estimate on your remodeling or renovation project in ${config.location}.`,
};

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden min-h-[calc(100svh-80px)]">
      
      {/* ── PAGE HEADER ── */}
      <section className="py-16 px-6" style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
        <div className="container mx-auto max-w-7xl text-center">
          <p className="font-sans text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>Reach Out</p>
          <h1 className="font-oswald text-4xl md:text-6xl text-[color:var(--text)] uppercase tracking-wide font-bold mb-4">
            Contact & Estimates
          </h1>
          <p className="font-sans text-lg max-w-2xl mx-auto" style={{ color: "var(--muted)" }}>
            We typically respond the same day. No sales pressure, just honest assessments and written estimates.
          </p>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="py-16 px-6" style={{ background: "var(--surface)" }}>
        <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Contact Info */}
          <div className="flex flex-col gap-10">
            <div>
              <h2 className="font-oswald text-2xl text-[color:var(--text)] uppercase tracking-wide mb-6">Direct Contact</h2>
              <ul className="flex flex-col gap-6">
                <li>
                  <a href={`tel:${config.phoneRaw}`} className="flex items-start gap-4 group">
                    <div className="p-3 rounded-lg transition-colors group-hover:bg-opacity-80" style={{ background: "var(--accent)" }}>
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-sans text-xs tracking-widest uppercase font-bold" style={{ color: "var(--muted)" }}>Call Us</p>
                      <p className="font-oswald text-2xl text-[color:var(--text)] tracking-wide">{config.phone}</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${config.email}`} className="flex items-start gap-4 group">
                    <div className="p-3 rounded-lg" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
                      <Mail className="w-6 h-6" style={{ color: "var(--accent)" }} />
                    </div>
                    <div>
                      <p className="font-sans text-xs tracking-widest uppercase font-bold" style={{ color: "var(--muted)" }}>Email Us</p>
                      <p className="font-sans text-base text-[color:var(--text)]">{config.email}</p>
                    </div>
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-3 rounded-lg" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
                    <MapPin className="w-6 h-6" style={{ color: "var(--accent)" }} />
                  </div>
                  <div>
                    <p className="font-sans text-xs tracking-widest uppercase font-bold" style={{ color: "var(--muted)" }}>Office & Service Area</p>
                    <p className="font-sans text-base text-[color:var(--text)] mb-1">{config.address}</p>
                    <p className="font-sans text-sm" style={{ color: "var(--muted)" }}>Serving Bergen, Hudson, Essex & Passaic Counties.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl" style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-5 h-5" style={{ color: "var(--accent)" }} />
                <h3 className="font-oswald text-xl text-[color:var(--text)] uppercase tracking-wide">Business Hours</h3>
              </div>
              <ul className="flex flex-col gap-3 font-sans text-sm" style={{ color: "var(--muted)" }}>
                {config.hours.map((h, i) => (
                  <li key={i} className="flex justify-between items-center pb-2 last:pb-0 last:border-0" style={{ borderBottom: i < config.hours.length - 1 ? "1px solid var(--border)" : "none" }}>
                    <span>{h.day}</span>
                    <span className={h.closed ? "font-bold" : ""} style={{ color: h.closed ? "var(--accent)" : "inherit" }}>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Form */}
          <div className="p-8 rounded-xl" style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderTop: "3px solid var(--accent)" }}>
            <h2 className="font-oswald text-2xl text-[color:var(--text)] uppercase tracking-wide mb-2">Request an Estimate</h2>
            <p className="font-sans text-sm mb-6" style={{ color: "var(--muted)" }}>Fill out the form below and we&apos;ll get back to you within 24 hours to schedule a visit.</p>
            <EstimateForm />
          </div>

        </div>
      </section>

    </div>
  );
}
