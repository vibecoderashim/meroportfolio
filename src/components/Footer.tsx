import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { AUTHOR } from "@/lib/seo";
import { servicesData } from "@/data/services";
import { trackConversion } from "@/lib/analytics";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer id="thank-you" className="studio-canvas border-t border-white/10 pt-16 pb-10 text-zinc-200 sm:pt-20">
      <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Thank You Editorial Banner */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display-type text-[clamp(3rem,14vw,7.5rem)] leading-[0.86] text-[#f2f2f2]">
            THANK YOU
          </h2>
          <p className="mt-4 font-heading text-base font-semibold tracking-wide text-[#f4e3a3] sm:text-lg">
            Ashim Shrestha — Digital Marketing, SEO, Design, WordPress &amp; Business Growth
            Consultant in Nepal
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Serving businesses across Damak, Jhapa, Biratnagar, Itahari, Birtamod, Kathmandu,
            Pokhara, Butwal, and remote global teams.
          </p>
        </div>

        {/* Structured Crawlable Internal Link Directory */}
        <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#f4e3a3] sm:text-sm">
              Authority Pages
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-200">
              <li>
                <Link to="/" className="hover:text-white hover:underline">
                  Home — Ashim Shrestha
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:underline">
                  About Ashim Shrestha
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white hover:underline">
                  Portfolio &amp; Projects
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-white hover:underline">
                  Case Studies &amp; Results
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-white hover:underline">
                  Client Testimonials
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white hover:underline">
                  Blog &amp; Knowledge Center
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline">
                  Contact &amp; Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#f4e3a3] sm:text-sm">
              Marketing &amp; Search
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-200">
              {servicesData.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: service.slug }}
                    className="hover:text-white hover:underline"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#f4e3a3] sm:text-sm">
              Web, Ads &amp; Growth
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-200">
              {servicesData.slice(5).map((service) => (
                <li key={service.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: service.slug }}
                    className="hover:text-white hover:underline"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#f4e3a3] sm:text-sm">
              Direct Contact &amp; Trust
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-200">
              <li>
                <a
                  href={`mailto:${AUTHOR.email}`}
                  onClick={() => trackConversion("email_click", { source: "footer" })}
                  className="break-all hover:text-white hover:underline"
                >
                  {AUTHOR.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${AUTHOR.phonePrimary}`}
                  onClick={() => trackConversion("phone_click", { source: "footer" })}
                  className="hover:text-white hover:underline"
                >
                  +977 9815904119
                </a>
                <span className="mx-1.5 text-zinc-600">/</span>
                <a
                  href={`tel:${AUTHOR.phoneSecondary}`}
                  onClick={() => trackConversion("phone_click", { source: "footer" })}
                  className="hover:text-white hover:underline"
                >
                  9824923352
                </a>
              </li>
              <li className="text-zinc-400">Damak, Jhapa, Nepal</li>
              <li className="flex flex-wrap gap-3 pt-1">
                <a
                  href={AUTHOR.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f4e3a3] hover:underline"
                >
                  Facebook
                </a>
                <a
                  href={AUTHOR.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f4e3a3] hover:underline"
                >
                  Instagram
                </a>
                <a
                  href={AUTHOR.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f4e3a3] hover:underline"
                >
                  LinkedIn
                </a>
              </li>
              <li className="flex flex-wrap gap-3 pt-2 text-xs text-zinc-300">
                <Link to="/privacy-policy" className="hover:text-white hover:underline">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-white hover:underline">
                  Terms
                </Link>
                <a href="/sitemap.xml" className="hover:text-white hover:underline">
                  Sitemap
                </a>
                <a href="/llms.txt" className="hover:text-white hover:underline">
                  llms.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Utility Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-zinc-300 sm:flex-row">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {AUTHOR.name} · www.ashimshrestha.info.np
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#f4e3a3] hover:bg-[#f4e3a3] hover:text-[#141518]"
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </ScrollFoldBlock>
    </footer>
  );
}
