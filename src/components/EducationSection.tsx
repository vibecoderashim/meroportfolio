import ResponsiveImage from "@/components/ResponsiveImage";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

const educationItems = [
  {
    degree: "Bachelor in Information Technology (BIT)",
    institution: "Purbanchal University, Nepal",
    description:
      "Pursuing a Bachelor's degree in Information Technology under Purbanchal University. The program has equipped me with a strong foundation in programming, data structures, database systems, algorithms, and web technologies—strengthening problem-solving skills applied daily across web development, graphic design, and digital marketing.",
  },
  {
    degree: "Computer Sub-Engineering",
    institution: "Himalayan Higher Secondary School",
    description:
      "Successfully completed a specialized technical program in Computer Sub-Engineering, laying the groundwork for skills in hardware, networking, basic programming, and system management. This early technical foundation has been instrumental in shaping my journey in the digital and development space.",
  },
];

export default function EducationSection() {
  return (
    <section
      id="education"
      className="studio-canvas relative overflow-hidden border-b border-white/10 pt-14 sm:pt-20 lg:pt-24"
    >
      <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Education Degrees */}
          <div className="pb-4 sm:pb-12 lg:col-span-6 lg:pb-20">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
              04 / Academic Foundation
            </p>
            <h2 className="display-type mt-2 text-[clamp(3rem,14vw,5rem)] lg:hidden">EDUCATION</h2>

            <div className="mt-6 space-y-8 sm:mt-8 sm:space-y-10">
              {educationItems.map((item, idx) => (
                <article
                  key={item.degree}
                  className={idx > 0 ? "border-t border-white/10 pt-7 sm:pt-8" : ""}
                >
                  <h3 className="font-heading text-2xl font-bold leading-snug text-white sm:text-3xl">
                    {item.degree}
                  </h3>
                  <p className="mt-1 font-heading text-base font-semibold text-[#f4e3a3] sm:text-lg">
                    {item.institution}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-zinc-200">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Middle: White-shirt sunglasses cutout */}
          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <ResponsiveImage
              basePath="/media/pdf/portraits/education-white"
              widths={[480, 768]}
              sizes="(min-width: 1024px) 360px, 70vw"
              width={427}
              height={610}
              alt="Ashim Shrestha — Education editorial cutout portrait"
              className="block max-h-[320px] w-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] sm:max-h-[420px] lg:max-h-[470px]"
            />
          </div>

          {/* Far Right: Iconic Vertical Rotated EDUCATION Display Word */}
          <div className="hidden lg:col-span-2 lg:flex lg:items-center lg:justify-end lg:pb-12">
            <h2
              aria-hidden="true"
              className="display-type vertical-display select-none text-[8.5rem] leading-none text-[#f2f2f2]"
            >
              EDUCATION
            </h2>
          </div>
        </div>
      </ScrollFoldBlock>
    </section>
  );
}
