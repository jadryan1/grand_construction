"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { config } from "@/config/client";

const links = [
  { href: "/",         label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about",    label: "About" },
  { href: "/contact",  label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsOpen(false);
    document.body.style.overflow = "";
  }, [pathname]);

  const solid = !isHome || scrolled;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-[80px] flex items-center px-6 md:px-12"
      style={{
        background: solid ? "var(--bg)" : "transparent",
        borderBottom: solid ? "1px solid var(--border)" : "none",
        transition: "background 0.3s ease, border-color 0.3s ease",
      }}
    >
      <div className="flex items-center w-full max-w-7xl mx-auto">

        {/* ── Logo ── */}
        <Link href="/" className="shrink-0 flex items-center gap-2">
          <div className="relative w-36 h-12">
            <Image 
              src="/images/bushka/Logo1.webp" 
              alt="Bushka Remodeling Logo" 
              fill 
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className="font-oswald text-[0.85rem] tracking-[0.15em] uppercase transition-colors duration-150 shrink-0"
                style={{
                  // Inverse nav item color logic based on if we are overlaid on hero or solid bg
                  color: isActive ? "var(--accent)" : (solid ? "var(--text)" : "var(--bg)"),
                  borderBottom: isActive ? "2px solid var(--accent)" : "2px solid transparent",
                  paddingBottom: "3px",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* ── Desktop CTAs ── */}
        <div className="hidden md:flex flex-col items-end gap-1.5 shrink-0 ml-8">
          <a
            href={`tel:${config.phoneRaw}`}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full font-sans font-semibold text-[0.7rem] tracking-widest uppercase transition-colors"
            style={{ 
              background: solid ? "var(--surface2)" : "rgba(255,255,255,0.2)", 
              color: solid ? "var(--text)" : "var(--bg)",
              border: `1px solid ${solid ? 'var(--border)' : 'rgba(255,255,255,0.3)'}`, 
              whiteSpace: "nowrap" 
            }}
          >
            <Phone className="w-3 h-3 shrink-0" />
            {config.phone}
          </a>
          <Link
            href="/contact"
            className="flex items-center justify-center px-4 py-1.5 rounded-full text-white font-sans font-bold text-[0.7rem] tracking-widest uppercase transition-opacity hover:opacity-90"
            style={{ background: "var(--accent)", whiteSpace: "nowrap" }}
          >
            Free Estimate
          </Link>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          className="md:hidden ml-auto active:scale-95 transition-transform"
          onClick={() => { setIsOpen(true); document.body.style.overflow = "hidden"; }}
          aria-label="Open menu"
          style={{ color: solid ? "var(--text)" : "var(--bg)" }}
        >
          <Menu className="w-7 h-7" />
        </button>
      </div>

      {/* ── Mobile overlay ── */}
      <div
        className="md:hidden fixed inset-0 z-[9998]"
        style={{
          background: "rgba(0,0,0,0.65)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
        onClick={() => { setIsOpen(false); document.body.style.overflow = ""; }}
      />

      {/* ── Mobile drawer ── */}
      <div
        className="md:hidden fixed top-0 right-0 z-[9999] flex flex-col"
        style={{
          width: "75vw",
          height: "100dvh",
          background: "var(--bg)",
          borderLeft: "1px solid var(--border)",
          padding: "28px 24px",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
          overflowY: "auto",
        }}
      >
        {/* Top row */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/" onClick={() => { setIsOpen(false); document.body.style.overflow = ""; }}>
            <div className="relative w-32 h-10">
              <Image 
                src="/images/bushka/Logo1.webp" 
                alt="Bushka Remodeling Logo" 
                fill 
                className="object-contain object-left"
              />
            </div>
          </Link>
          <button
            onClick={() => { setIsOpen(false); document.body.style.overflow = ""; }}
            style={{ background: "none", border: "none", color: "var(--text)", cursor: "pointer" }}
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div style={{ borderTop: "1px solid var(--border)", marginBottom: "20px" }} />

        <nav className="flex flex-col">
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => { setIsOpen(false); document.body.style.overflow = ""; }}
                className="font-oswald block py-4 text-[1.6rem] tracking-[0.12em] uppercase"
                style={{
                  color: isActive ? "var(--accent)" : "var(--text)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div style={{ flex: 1 }} />

        <div className="flex flex-col gap-3 mt-8">
          <a
            href={`tel:${config.phoneRaw}`}
            onClick={() => { setIsOpen(false); document.body.style.overflow = ""; }}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-sans font-bold text-sm tracking-widest uppercase"
            style={{ background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)" }}
          >
            <Phone className="w-4 h-4" />
            {config.phone}
          </a>
          <Link
            href="/contact"
            onClick={() => { setIsOpen(false); document.body.style.overflow = ""; }}
            className="flex items-center justify-center w-full py-4 rounded-xl font-sans font-bold text-white text-sm tracking-widest uppercase"
            style={{ background: "var(--accent)" }}
          >
            Free Estimate →
          </Link>
        </div>
      </div>
    </header>
  );
}
