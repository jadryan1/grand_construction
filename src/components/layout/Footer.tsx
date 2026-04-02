import Link from "next/link";
import { config } from "@/config/client";
import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/",                  label: "Home" },
  { href: "/services",          label: "Services" },
  { href: "/projects",          label: "Projects" },
  { href: "/about",             label: "About Us" },
  { href: "/contact",           label: "Get a Free Estimate" },
];

export function Footer() {
  return (
    <footer className="mt-auto relative z-10" style={{ background: "#080808", borderTop: "1px solid var(--border)" }}>
      <div className="container mx-auto px-6 max-w-7xl pt-16 pb-8">

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="inline-block w-fit">
              <div className="flex flex-col leading-none">
                <span className="font-oswald text-white text-2xl tracking-[0.1em] uppercase font-bold">Grand NJ</span>
                <span className="font-oswald text-[11px] tracking-[0.3em] uppercase font-medium" style={{ color: "var(--accent)" }}>Construction LLC</span>
              </div>
            </Link>
            <p className="font-sans text-sm leading-relaxed" style={{ color: "var(--muted)", maxWidth: "260px" }}>
              Licensed and insured home contractor serving Bergen, Hudson, Essex, and Passaic County, NJ.
            </p>
            <p className="font-sans text-xs tracking-wide" style={{ color: "rgba(255,255,255,0.3)" }}>
              {config.license}
            </p>
          </div>

          {/* Col 2 — Quick Links */}
          <div className="flex flex-col gap-5">
            <h4 className="font-oswald text-white text-lg tracking-[0.15em] uppercase">Navigation</h4>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="font-sans text-sm transition-colors w-fit"
                  style={{ color: "var(--muted)" }}
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-1 pt-1" style={{ borderTop: "1px solid var(--border)" }}>
                {config.services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block font-sans text-xs py-1 transition-colors"
                    style={{ color: "rgba(255,255,255,0.3)", paddingLeft: "12px" }}
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          {/* Col 3 — Contact */}
          <div className="flex flex-col gap-5">
            <h4 className="font-oswald text-white text-lg tracking-[0.15em] uppercase">Contact</h4>
            <a
              href={`tel:${config.phoneRaw}`}
              className="font-oswald text-3xl font-bold tracking-wide block transition-opacity hover:opacity-80"
              style={{ color: "var(--accent)" }}
            >
              {config.phone}
            </a>
            <ul className="flex flex-col gap-3 font-sans text-sm" style={{ color: "var(--muted)" }}>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
                <span>{config.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
                <span>{config.address}</span>
              </li>
            </ul>
            <div className="flex flex-col gap-2 font-sans text-sm" style={{ color: "var(--muted)" }}>
              {config.hours.map((h, i) => (
                <div key={i} className="flex justify-between items-center" style={{ borderBottom: "1px solid var(--border)", paddingBottom: "6px" }}>
                  <span>{h.day}</span>
                  <span style={{ color: h.closed ? "var(--accent)" : "var(--muted)" }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4 — Service Areas */}
          <div className="flex flex-col gap-5">
            <h4 className="font-oswald text-white text-lg tracking-[0.15em] uppercase">Service Areas</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {config.serviceAreas.map((area, i) => (
                <span key={i} className="font-sans text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Copyright ── */}
        <div
          className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 font-sans text-xs"
          style={{ borderTop: "1px solid var(--border)", color: "rgba(255,255,255,0.3)" }}
        >
          <p>&copy; {new Date().getFullYear()} {config.businessName}. All rights reserved.</p>
          <p>Licensed General Contractor · {config.location}</p>
        </div>
      </div>
    </footer>
  );
}
