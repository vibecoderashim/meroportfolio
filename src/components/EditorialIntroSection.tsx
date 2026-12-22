import ResponsiveImage from "@/components/ResponsiveImage";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

export default function EditorialIntroSection() {
  return (
    <>
      {/* PDF PAGE 3: INTRODUCTION */}
      <section
        id="introduction"
        className="studio-canvas relative overflow-hidden border-b border-white/10 pt-14 sm:pt-20 lg:pt-24"
      >
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Cutout Portrait */}
            <div className="order-2 flex justify-center lg:order-1 lg:col-span-5 lg:justify-start">
              <ResponsiveImage
                basePath="/media/pdf/portraits/laptop-editorial"
                widths={[480, 768]}
                sizes="(min-width: 1024px) 420px, 75vw"
                width={768}
                height={809}
                alt="Ashim Shrestha working on laptop — Introduction portrait"
                className="relative z-10 max-h-[290px] w-auto object-contain object-bottom sm:max-h-[380px] lg:max-h-[430px]"
              />
            </div>

            {/* Right Two-Paragraph Editorial Copy */}
            <div className="order-1 space-y-4 pb-2 lg:order-2 lg:col-span-7 lg:space-y-5 lg:pb-12">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
                02 / Introduction
              </p>
              <p className="text-base leading-relaxed text-zinc-100 sm:text-lg">
                I&apos;m <strong className="text-white">Ashim Shrestha</strong> — a passionate
                Digital Marketer, Graphics Designer, and WordPress Developer with over 5 years of
                hands-on experience in helping businesses grow through creative and digital
                solutions. I specialize in building strong online presences, crafting engaging
                visual content, and developing responsive websites that drive results.
              </p>
              <p className="text-base leading-relaxed text-zinc-200 sm:text-lg">
                Whether it&apos;s through strategic digital marketing, innovative graphic design, or
                fully customized WordPress websites, my goal is to empower brands, local businesses,
                and startups to reach their audience effectively and stand out in the digital space.
                With a deep understanding of both design and technology, I create solutions that are
                not only visually appealing but also performance-driven.
              </p>
            </div>
          </div>

          {/* Monumental Bottom Display Word overlapping portrait edge */}
          <h2 className="display-type relative z-20 -mt-3 pb-4 text-center text-[clamp(2.9rem,15.2vw,11.2rem)] leading-[0.82] text-[#f2f2f2] sm:-mt-8 lg:-mt-16">
            INTRODUCTION
          </h2>
        </ScrollFoldBlock>
      </section>

      {/* PDF PAGE 4: ASHIM SHRESTHA — ABOUT ME */}
      <section
        id="about"
        className="studio-canvas-alt relative overflow-hidden border-b border-white/10 pt-14 sm:pt-20 lg:pt-24"
      >
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Heading + About Copy */}
            <div className="pb-6 sm:pb-12 lg:col-span-7 lg:pb-24">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
                03 / About Me
              </p>
              <h2 className="display-type mt-2 text-[clamp(2.9rem,13vw,6.8rem)]">ASHIM SHRESTHA</h2>

              <h3 className="mt-6 font-heading text-2xl font-bold text-white sm:mt-8 sm:text-3xl">
                About Me
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-200 sm:mt-4 sm:text-lg">
                I&apos;m Ashim Shrestha, a versatile Digital Marketer, Graphics Designer, and
                WordPress Developer with 5+ years of experience in delivering creative and digital
                solutions that help businesses grow. My expertise lies in crafting visually
                compelling designs, building responsive WordPress websites, and executing
                result-driven marketing strategies.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-7">
                {[
                  "Digital Marketing Strategy",
                  "Meta & Google Ads",
                  "WordPress & Elementor",
                  "Technical SEO",
                  "Brand Visual Identity",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/25 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Cutout Portrait overlapping bottom right */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <ResponsiveImage
                basePath="/media/pdf/portraits/about-arms"
                widths={[480, 768]}
                sizes="(min-width: 1024px) 440px, 75vw"
                width={768}
                height={987}
                alt="Ashim Shrestha portrait with crossed arms"
                className="block max-h-[340px] w-auto object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)] sm:max-h-[440px] lg:max-h-[520px]"
              />
            </div>
          </div>
        </ScrollFoldBlock>
      </section>
    </>
  );
}
