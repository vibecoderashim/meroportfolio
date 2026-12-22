import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AUTHOR } from "@/lib/seo";
import { trackConversion } from "@/lib/analytics";
import ScrollProgressBar from "@/components/ScrollProgressBar";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-[background-color,border-color] duration-200 ${scrolled
        ? "border-white/10 bg-[#141518]/95 backdrop-blur-md"
        : "border-white/5 bg-[#141518]/85 backdrop-blur-xs"
        }`}
    >
      <ScrollProgressBar />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex min-w-0 items-center">
          <span className="truncate font-display text-xl tracking-wider text-white transition-colors group-hover:text-[#f4e3a3] sm:text-2xl">
            ASHIM SHRESTHA<span className="text-[#f4e3a3]">.</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeProps={{ className: "bg-white/10 text-[#f4e3a3]" }}
              className="rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-200 transition-colors hover:bg-white/10 hover:text-white xl:text-[13px]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            onClick={() => trackConversion("consultation_cta_click", { source: "navbar" })}
            className="btn-press hidden items-center gap-1.5 rounded-full bg-[#f4e3a3] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#141518] hover:bg-white sm:inline-flex xl:text-[13px]"
          >
            Consult
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#f4e3a3] hover:text-[#f4e3a3] lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 top-16 z-30 bg-black/70 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-[#141518] px-4 pb-6 pt-4 shadow-2xl lg:hidden">
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  activeProps={{ className: "border-[#f4e3a3] text-[#f4e3a3]" }}
                  className="flex min-h-[44px] items-center justify-center rounded-full border border-white/20 px-3 py-2 text-center text-xs font-semibold uppercase tracking-wider text-zinc-200 hover:border-[#f4e3a3] hover:text-[#f4e3a3]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 grid gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
              <Link
                to="/contact"
                onClick={() => {
                  setMobileOpen(false);
                  trackConversion("consultation_cta_click", { source: "mobile_menu" });
                }}
                className="btn-press inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#f4e3a3] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#141518]"
              >
                Request Consultation
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={`https://wa.me/${AUTHOR.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setMobileOpen(false);
                  trackConversion("whatsapp_click", { source: "mobile_menu" });
                }}
                className="btn-press inline-flex min-h-[46px] items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-emerald-300"
              >
                WhatsApp: +977 9815904119
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
