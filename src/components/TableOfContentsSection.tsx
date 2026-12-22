import ResponsiveImage from "@/components/ResponsiveImage";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

const tocItems = [
  { label: "INTRODUCTION", href: "#introduction" },
  { label: "ABOUT ME", href: "#about" },
  { label: "EDUCATION", href: "#education" },
  { label: "PERSONAL SKILLS", href: "#skills" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECT PORTFOLIO", href: "#portfolio" },
  { label: "FIRST PROJECT", href: "#first-project" },
  { label: "SECOND PROJECT", href: "#second-project" },
  { label: "THIRD PROJECT", href: "#third-project" },
  { label: "TRUSTED BRANDS", href: "#brands" },
  { label: "CONTENT CALENDAR", href: "#content-calendar" },
  { label: "ADS REPORT", href: "#ads-report" },
  { label: "VIDEO SHOWCASE", href: "#video-showcase" },
  { label: "CONTACT", href: "#contact" },
  { label: "THANK YOU", href: "#thank-you" },
];

export default function TableOfContentsSection() {
  return (
    <section
      id="contents"
      className="studio-canvas-alt relative overflow-hidden border-b border-white/10 pt-14 sm:pt-20 lg:pt-24"
    >
      <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          {/* Left: Giant Heading + Touch-Friendly Pill Navigation Grid */}
          <div className="pb-14 sm:pb-20 lg:col-span-8 lg:pb-24">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
              01 / Navigate Portfolio
            </p>
            <h2 className="display-type mt-2 text-[clamp(2.8rem,12.5vw,6.2rem)]">
              TABLE OF CONTENTS
            </h2>

            <nav
              aria-label="Portfolio sections"
              className="mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-3.5"
            >
              {tocItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="pdf-pill flex min-h-[46px] items-center justify-center px-3.5 py-2.5 text-center text-xs font-bold uppercase tracking-[0.1em] sm:px-4 sm:py-3 sm:text-[13px] sm:tracking-[0.12em]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Grayscale Sunglasses Cutout anchored flush bottom */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <ResponsiveImage
              basePath="/media/pdf/portraits/toc-sunglasses"
              widths={[480, 768]}
              sizes="340px"
              width={472}
              height={1199}
              alt="Ashim Shrestha editorial portrait in sunglasses"
              className="block max-h-[540px] w-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
            />
          </div>
        </div>
      </ScrollFoldBlock>
    </section>
  );
}
