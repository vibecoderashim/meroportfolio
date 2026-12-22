import ResponsiveImage from "@/components/ResponsiveImage";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

type BrandItem = {
  name: string;
  base: string;
  w: number;
  h: number;
  tileClass?: string;
};

const brands: BrandItem[] = [
  { name: "Swadeshi Sabun", base: "/media/pdf/brands/swadeshi-sabun", w: 240, h: 300 },
  { name: "Hyundai Electronics", base: "/media/pdf/brands/hyundai-electronics", w: 240, h: 240 },
  { name: "GP Packaging", base: "/media/pdf/brands/gp-packaging", w: 240, h: 240 },
  { name: "Ramro", base: "/media/pdf/brands/ramro", w: 240, h: 240 },
  { name: "Hitex Carpet", base: "/media/pdf/brands/hitex-carpet", w: 200, h: 200 },
  { name: "Hello Sunflower Oil", base: "/media/pdf/brands/hello-sunflower-oil", w: 240, h: 240 },
  { name: "ABC Power Solution", base: "/media/pdf/brands/abc-power-solution", w: 240, h: 240 },
  { name: "Applied College Biratnagar", base: "/media/pdf/brands/applied-college", w: 240, h: 187 },
  { name: "Shikha Real Estate", base: "/media/pdf/brands/shikha-real-estate", w: 240, h: 240 },
  {
    name: "Awai Nepal",
    base: "/media/pdf/brands/awai-nepal",
    w: 240,
    h: 240,
    tileClass: "rounded-full bg-white",
  },
  {
    name: "Birat Campus",
    base: "/media/pdf/brands/birat-campus",
    w: 225,
    h: 224,
    tileClass: "bg-[#232b6d] p-0",
  },
  {
    name: "Happy Pharma",
    base: "/media/pdf/brands/happy-pharma",
    w: 240,
    h: 165,
    tileClass: "bg-emerald-50 p-0",
  },
  {
    name: "Kantipur Institute & Consultancy",
    base: "/media/pdf/brands/kantipur-institute",
    w: 240,
    h: 240,
    tileClass: "bg-[#2f3b8c] p-0",
  },
  {
    name: "COLAM — College of Law & Management",
    base: "/media/pdf/brands/colam",
    w: 240,
    h: 240,
    tileClass: "bg-slate-800 p-0",
  },
  { name: "Mr. HVAC Engineering", base: "/media/pdf/brands/mr-hvac", w: 240, h: 247 },
  {
    name: "College of Law & Management",
    base: "/media/pdf/brands/college-law-management",
    w: 240,
    h: 221,
  },
  {
    name: "Eastern College of Engineering",
    base: "/media/pdf/brands/eastern-college-engineering",
    w: 240,
    h: 240,
  },
  { name: "Hakin Logistics LLC", base: "/media/pdf/brands/hakin-logistics", w: 240, h: 240 },
  {
    name: "SmartTax",
    base: "/media/pdf/brands/smarttax",
    w: 240,
    h: 135,
    tileClass: "bg-[#042419]",
  },
  {
    name: "Purbanchal University",
    base: "/media/pdf/brands/purbanchal-university",
    w: 240,
    h: 240,
    tileClass: "bg-transparent border-white/10",
  },
];

export default function BrandsSection() {
  return (
    <section id="brands" className="studio-canvas-alt border-b border-white/10 py-14 sm:py-20 lg:py-24">
      <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
            08 / 20+ Featured Collaborations
          </p>
          <h2 className="display-type mt-2 text-[clamp(2.5rem,11.5vw,5.8rem)]">
            BRANDS THAT TRUSTED MY STRATEGY
          </h2>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
          {brands.map((brand) => (
            <li
              key={brand.name}
              className="card-lift group flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 hover:border-[#f4e3a3]/50 sm:p-3"
            >
              <div
                className={`flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl p-2.5 sm:p-3 ${
                  brand.tileClass || "bg-white"
                }`}
              >
                <ResponsiveImage
                  basePath={brand.base}
                  widths={[240]}
                  sizes="(min-width: 1024px) 180px, (min-width: 640px) 28vw, 44vw"
                  width={brand.w}
                  height={brand.h}
                  alt={brand.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <span className="mt-2.5 w-full truncate text-center text-xs font-semibold text-zinc-200 group-hover:text-white sm:text-sm">
                {brand.name}
              </span>
            </li>
          ))}
        </ul>
      </ScrollFoldBlock>
    </section>
  );
}
