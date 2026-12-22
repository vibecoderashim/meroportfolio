import ResponsiveImage from "@/components/ResponsiveImage";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

const personalSkills = [
  {
    pill: "DIGITAL MARKETING",
    copy: "As a digital marketer, I have a strong grasp of how to connect businesses with their target audiences online. I use tools like Facebook Ads Manager, Google Ads, and email marketing platforms to craft campaigns that boost visibility and generate leads.",
  },
  {
    pill: "WORDPRESS DEVELOPMENT",
    copy: "As a WordPress developer, I build responsive, user-friendly websites tailored to specific business needs. I work with themes, page builders (like Elementor), and custom plugins to create functional and visually appealing websites.",
  },
  {
    pill: "GRAPHICS DESIGNING",
    copy: "With a keen eye for design and detail, I create compelling visuals that elevate brand identity. I am skilled in using tools like Adobe Photoshop, Illustrator, and Canva to design logos, social media creatives, banners, and promotional materials. My design approach is always user-focused, blending creativity with purpose to make lasting impressions.",
  },
];

export default function SkillsExperienceSection() {
  return (
    <>
      {/* PDF PAGE 6: PERSONAL SKILLS */}
      <section
        id="skills"
        className="studio-canvas-alt relative overflow-hidden border-b border-white/10 pt-14 sm:pt-20 lg:pt-24"
      >
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
            05 / Core Capabilities
          </p>

          {/* 3-Column Editorial Skill Blocks matching Page 6 layout */}
          <div className="mt-6 grid gap-7 sm:mt-8 lg:grid-cols-12 lg:gap-8">
            <div className="space-y-6 sm:space-y-8 lg:col-span-4">
              {personalSkills.slice(0, 2).map((skill) => (
                <article key={skill.pill}>
                  <span className="inline-block rounded-full border-2 border-white/85 px-4 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.12em] text-white sm:px-5 sm:text-sm">
                    {skill.pill}
                  </span>
                  <p className="mt-3 text-base leading-relaxed text-zinc-200">{skill.copy}</p>
                </article>
              ))}
            </div>

            {/* Center Desk Cutout Photo */}
            <div className="order-3 flex items-end justify-center lg:order-2 lg:col-span-4">
              <ResponsiveImage
                basePath="/media/pdf/portraits/skills-desk"
                widths={[480, 768]}
                sizes="(min-width: 1024px) 380px, 90vw"
                width={768}
                height={478}
                alt="Ashim Shrestha working at his dual-monitor desk setup"
                className="relative z-10 w-full max-w-sm object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.65)] lg:max-w-md"
              />
            </div>

            {/* Right Column: Graphics Designing */}
            <div className="order-2 lg:order-3 lg:col-span-4">
              <article>
                <span className="inline-block rounded-full border-2 border-white/85 px-4 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.12em] text-white sm:px-5 sm:text-sm">
                  {personalSkills[2].pill}
                </span>
                <p className="mt-3 text-base leading-relaxed text-zinc-200">
                  {personalSkills[2].copy}
                </p>
              </article>

              <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.04] p-4 sm:mt-8 sm:p-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4e3a3]">
                  Daily Stack
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                  Meta Ads Manager · Google Ads · GA4 · Semrush · WordPress · Elementor Pro · React
                  · Figma · Photoshop · Illustrator · Canva Pro
                </p>
              </div>
            </div>
          </div>

          {/* Monumental Bottom Display Typography */}
          <h2 className="display-type relative z-20 mt-2 pb-4 text-center text-[clamp(2.7rem,13.8vw,9.6rem)] leading-[0.84] text-[#f2f2f2] sm:-mt-4 lg:-mt-10">
            PERSONAL SKILLS
          </h2>
        </ScrollFoldBlock>
      </section>

      {/* PDF PAGE 7: WORK EXPERIENCE */}
      <section
        id="experience"
        className="studio-canvas relative overflow-hidden border-b border-white/10 pt-14 sm:pt-20 lg:pt-24"
      >
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Heading + Intro + Cutout Portrait */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
                06 / Career Track
              </p>
              <h2 className="display-type mt-2 text-[clamp(2.8rem,13vw,6.2rem)]">
                WORK EXPERIENCE
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-200 sm:mt-5 sm:text-lg">
                I&apos;ve had the opportunity to work remotely with{" "}
                <strong className="text-white">50+ companies globally</strong>, across diverse
                industries including education, retail, healthcare, and technology. My roles have
                ranged from Digital Marketing and WordPress Development to Graphic Designing and
                SEO.
              </p>

              <div className="mt-6 hidden justify-center lg:mt-8 lg:flex lg:justify-start">
                <ResponsiveImage
                  basePath="/media/pdf/portraits/laptop-editorial"
                  widths={[480, 768]}
                  sizes="400px"
                  width={768}
                  height={809}
                  alt="Ashim Shrestha — Work Experience portrait holding laptop"
                  className="block max-h-[390px] w-auto object-contain object-bottom"
                />
              </div>
            </div>

            {/* Right: Featured Role from Page 7 + Supporting Roles */}
            <div className="space-y-5 pb-14 sm:space-y-6 sm:pb-20 lg:col-span-6 lg:pb-24">
              <article className="rounded-2xl border border-[#f4e3a3]/30 bg-white/[0.04] p-5 sm:p-8">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#f4e3a3]">
                  Featured Institutional Role
                </p>
                <h3 className="mt-2 font-heading text-2xl font-extrabold uppercase tracking-tight text-white">
                  Digital Marketer
                </h3>
                <p className="font-heading text-base font-bold uppercase tracking-wide text-zinc-200">
                  Eastern College of Engineering
                </p>
                <p className="mt-3.5 text-base leading-relaxed text-zinc-200 sm:mt-4">
                  I have hands-on experience as a Digital Marketer at Eastern College of
                  Engineering, where I managed social media campaigns, ran targeted ads, and boosted
                  student engagement through online platforms. I specialize in social media
                  strategy, ad management (Facebook &amp; Google), content creation, and audience
                  targeting—focusing on generating real results through data-driven strategies and
                  continuous optimization.
                </p>
              </article>

              <div className="grid gap-4 sm:grid-cols-2">
                <article className="rounded-2xl border border-white/15 bg-white/[0.03] p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4e3a3]">
                    2022 – Present
                  </p>
                  <h4 className="mt-1.5 font-heading text-lg font-bold text-white">
                    Founder &amp; Digital Strategist
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                    Delivering full-stack WordPress &amp; web builds, Meta/Google PPC scaling, and
                    brand identity systems for 50+ businesses.
                  </p>
                </article>
                <article className="rounded-2xl border border-white/15 bg-white/[0.03] p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#f4e3a3]">
                    2018 – 2022
                  </p>
                  <h4 className="mt-1.5 font-heading text-lg font-bold text-white">
                    WordPress &amp; Creative Designer
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                    Built 35+ responsive WordPress/WooCommerce sites and monthly social creative
                    calendars for FMCG, education, and HVAC brands.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </ScrollFoldBlock>
      </section>
    </>
  );
}
