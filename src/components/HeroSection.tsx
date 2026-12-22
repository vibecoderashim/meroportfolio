import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="studio-canvas relative overflow-hidden border-b border-white/10 pt-8 sm:pt-12 lg:pt-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Name + Availability */}
        <div className="flex flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-center">
          <p className="font-heading text-lg font-extrabold uppercase tracking-[0.14em] text-zinc-100 sm:text-2xl lg:text-3xl">
            ASHIM SHRESTHA
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-zinc-200">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
            Digital Marketer · SEO · Graphic Design · WordPress
          </span>
        </div>

        {/* Magazine Cover Composition: Giant PORTFOLIO behind Ashim's Cutout */}
        <div className="relative mt-5 flex flex-col items-center sm:mt-4 lg:mt-2">
          <h1
            aria-label="Ashim Shrestha Portfolio — Full Stack Digital Marketer, Graphic Designer, and WordPress Developer"
            className="display-type pointer-events-none select-none text-center text-[clamp(3.75rem,21vw,13.5rem)] leading-[0.82] tracking-[-0.02em] text-[#f2f2f2]"
          >
            PORTFOLIO
          </h1>

          {/* Foreground Cutout Portrait overlapping PORTFOLIO (LCP Element) */}
          <div className="relative z-10 -mt-[12vw] w-[72vw] max-w-[300px] sm:-mt-[12vw] sm:max-w-[370px] lg:-mt-[11.5rem] lg:w-[410px] lg:max-w-[410px]">
            <ResponsiveImage
              basePath="/media/pdf/portraits/hero-suit"
              widths={[480, 768]}
              sizes="(min-width: 1024px) 410px, 72vw"
              width={768}
              height={1453}
              priority
              alt="Ashim Shrestha holding a laptop in navy suit — Portfolio cover portrait"
              className="mx-auto block h-auto w-full object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)]"
            />
          </div>

          {/* Bio & Actions Block (stacks cleanly on mobile, bottom-right on desktop) */}
          <div className="z-20 mt-6 w-full pb-10 text-center sm:max-w-lg lg:absolute lg:right-0 lg:bottom-10 lg:mt-0 lg:max-w-sm lg:pb-0 lg:text-left">
            <p className="text-base leading-relaxed text-zinc-200">
              Ashim Shrestha is a Digital Marketing Expert, SEO Specialist, Graphic Designer,
              WordPress Developer &amp; Business Growth Consultant in Nepal—helping brands grow
              visibility, leads, and measurable revenue.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
              <a
                href="#contents"
                className="pdf-pill inline-flex min-h-[46px] items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider sm:text-sm"
              >
                Explore Index
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="btn-press inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#f4e3a3] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#141518] hover:bg-white sm:text-sm"
              >
                Hire Me
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Mobile/Tablet Stats Row */}
            <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 lg:hidden">
              <div>
                <dd className="font-display text-3xl text-[#f4e3a3]">50+</dd>
                <dt className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                  Companies
                </dt>
              </div>
              <div>
                <dd className="font-display text-3xl text-white">5+ YRS</dd>
                <dt className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                  Experience
                </dt>
              </div>
              <div>
                <dd className="font-display text-3xl text-white">20+</dd>
                <dt className="font-mono text-xs uppercase tracking-wider text-zinc-300">Brands</dt>
              </div>
            </dl>
          </div>

          {/* Desktop Bottom-Left Stats Row */}
          <dl className="hidden gap-7 border-t border-white/10 pt-4 lg:absolute lg:left-0 lg:bottom-10 lg:flex">
            <div>
              <dd className="font-display text-3xl text-[#f4e3a3]">50+</dd>
              <dt className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                Companies
              </dt>
            </div>
            <div>
              <dd className="font-display text-3xl text-white">5+ YRS</dd>
              <dt className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                Experience
              </dt>
            </div>
            <div>
              <dd className="font-display text-3xl text-white">20+</dd>
              <dt className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                Featured Brands
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
