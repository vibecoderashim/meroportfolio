import { useState } from "react";
import { Maximize2 } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import Modal from "@/components/Modal";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

type LightboxItem = {
  title: string;
  basePath: string;
  widths: number[];
  width: number;
  height: number;
};

function LaptopFrame({
  item,
  onZoom,
}: {
  item: LightboxItem;
  onZoom: (item: LightboxItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onZoom(item)}
      aria-label={`Inspect ${item.title} full screen`}
      className="card-lift group block w-full text-left"
    >
      <div className="px-2 sm:px-3">
        <div className="relative overflow-hidden rounded-t-xl border-[5px] border-zinc-800 bg-zinc-900 shadow-2xl sm:border-[6px]">
          <div className="flex items-center justify-between bg-zinc-900 px-3 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-300 group-hover:text-[#f4e3a3]">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              Tap to zoom
            </span>
          </div>
          <div className="aspect-[16/10] w-full overflow-hidden bg-white">
            <ResponsiveImage
              basePath={item.basePath}
              widths={item.widths}
              sizes="(min-width: 1024px) 520px, 95vw"
              width={item.width}
              height={item.height}
              alt={item.title}
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
      {/* Laptop Aluminum Base — stays flush inside container width (zero horizontal overflow) */}
      <div className="h-2.5 w-full rounded-b-xl bg-gradient-to-b from-zinc-200 to-zinc-400 shadow-lg sm:h-3">
        <div className="mx-auto h-1.5 w-14 rounded-b-md bg-zinc-500/60 sm:w-16" />
      </div>
    </button>
  );
}

function DesktopFrame({
  item,
  onZoom,
}: {
  item: LightboxItem;
  onZoom: (item: LightboxItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onZoom(item)}
      aria-label={`Inspect ${item.title} full screen`}
      className="card-lift group block w-full text-left"
    >
      <div className="relative overflow-hidden rounded-t-xl border-[6px] border-zinc-950 bg-zinc-950 shadow-2xl sm:rounded-t-2xl sm:border-[8px]">
        <div className="aspect-[16/10] w-full overflow-hidden bg-white">
          <ResponsiveImage
            basePath={item.basePath}
            widths={item.widths}
            sizes="(min-width: 1024px) 520px, 95vw"
            width={item.width}
            height={item.height}
            alt={item.title}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
        <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-black/80 px-3 py-1 font-mono text-xs font-semibold text-white group-hover:bg-[#f4e3a3] group-hover:text-[#141518]">
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          Zoom
        </span>
      </div>
      <div className="flex h-5 items-center justify-center rounded-b-xl bg-zinc-200 sm:h-6 sm:rounded-b-2xl">
        <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
      </div>
      <div className="mx-auto h-5 w-12 bg-gradient-to-b from-zinc-400 to-zinc-300 sm:h-7 sm:w-16" />
      <div className="mx-auto h-1.5 w-24 rounded-full bg-zinc-300 shadow-md sm:h-2 sm:w-32" />
    </button>
  );
}

export default function ProjectsShowcaseSection() {
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  return (
    <>
      {/* PDF PAGE 8: PROJECT PORTFOLIO INTRO */}
      <section
        id="portfolio"
        className="studio-canvas-alt relative overflow-hidden border-b border-white/10 pt-14 sm:pt-20 lg:pt-24"
      >
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="pb-4 sm:pb-12 lg:col-span-6 lg:pb-24">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
                07 / Selected Projects
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-200 sm:mt-5 sm:text-lg">
                My Project Portfolio includes a wide range of completed projects across Digital
                Marketing, Graphics Designing, WordPress Development, and SEO—delivering tailored
                solutions aligned with client goals and measurable business objectives.
              </p>
              <h2 className="display-type mt-6 text-[clamp(3.2rem,15vw,7.5rem)] sm:mt-8">
                PROJECT
                <br />
                PORTFOLIO
              </h2>
            </div>

            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <ResponsiveImage
                basePath="/media/pdf/portraits/portfolio-suit"
                widths={[480, 768]}
                sizes="(min-width: 1024px) 380px, 70vw"
                width={768}
                height={1453}
                alt="Ashim Shrestha monochrome studio portrait in suit"
                className="block max-h-[340px] w-auto object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)] sm:max-h-[440px] lg:max-h-[500px]"
              />
            </div>
          </div>
        </ScrollFoldBlock>
      </section>

      {/* PDF PAGE 9: FIRST PROJECT — HAPPY PHARMA */}
      <section
        id="first-project"
        className="studio-canvas border-b border-white/10 py-14 sm:py-20 lg:py-24"
      >
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#f4e3a3] sm:text-sm">
                PHARMACEUTICAL COMPANY
              </p>
              <h2 className="display-type mt-2 text-[clamp(3.2rem,15vw,6.8rem)]">
                HAPPY
                <br />
                PHARMA
              </h2>

              <div className="mt-6 sm:mt-8">
                <LaptopFrame
                  item={{
                    title: "Happy Pharma — Homepage & Partner Brands",
                    basePath: "/media/pdf/projects/happy-pharma-2",
                    widths: [480, 742],
                    width: 742,
                    height: 467,
                  }}
                  onZoom={setLightbox}
                />
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8 lg:col-span-7">
              <LaptopFrame
                item={{
                  title: "Happy Pharma — Product Showcase & Detail Layout",
                  basePath: "/media/pdf/projects/happy-pharma-1",
                  widths: [480, 854],
                  width: 854,
                  height: 632,
                }}
                onZoom={setLightbox}
              />

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <h3 className="font-heading text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl">
                  FIRST PROJECT
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-zinc-200 sm:mt-3 sm:text-[17px]">
                  I developed a professional, responsive, and user-friendly website for Happy
                  Pharma, a growing pharmaceutical company. The goal of the project was to create an
                  online presence that showcases the company&apos;s range of pharmaceutical
                  products, services, and commitment to quality—serving as a trusted hub for
                  potential customers and partners.
                </p>
              </div>
            </div>
          </article>
        </ScrollFoldBlock>
      </section>

      {/* PDF PAGE 10: SECOND PROJECT — AWAI NEPAL */}
      <section
        id="second-project"
        className="studio-canvas-alt border-b border-white/10 py-14 sm:py-20 lg:py-24"
      >
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* On mobile: Title appears FIRST before screenshots */}
            <div className="order-1 space-y-6 sm:space-y-8 lg:order-2 lg:col-span-6">
              <div className="lg:text-right">
                <h2 className="display-type text-[clamp(3.2rem,15vw,6.8rem)]">AWAI NEPAL</h2>
                <p className="mt-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#f4e3a3] sm:text-sm">
                  ELECTRONICS MANUFACTURING COMPANY
                </p>
              </div>

              <div className="lg:pl-8">
                <DesktopFrame
                  item={{
                    title: "Awai Nepal — About & Brand Story Page",
                    basePath: "/media/pdf/projects/awai-nepal-2",
                    widths: [480, 599],
                    width: 599,
                    height: 418,
                  }}
                  onZoom={setLightbox}
                />
              </div>
            </div>

            <div className="order-2 space-y-6 sm:space-y-8 lg:order-1 lg:col-span-6">
              <DesktopFrame
                item={{
                  title: "Awai Nepal — E-Commerce Electronics Storefront",
                  basePath: "/media/pdf/projects/awai-nepal-1",
                  widths: [480, 835],
                  width: 835,
                  height: 626,
                }}
                onZoom={setLightbox}
              />

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <h3 className="font-heading text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl">
                  SECOND PROJECT
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-zinc-200 sm:mt-3 sm:text-[17px]">
                  I developed a dynamic, engaging, and functional website for Awai Nepal, a leading
                  electronics brand offering air conditioners, freezers, washing machines, and
                  televisions. The platform highlights Awai Nepal&apos;s complete catalog and lets
                  customers browse products and send direct inquiries seamlessly.
                </p>
              </div>
            </div>
          </article>
        </ScrollFoldBlock>
      </section>

      {/* PDF PAGE 11: THIRD PROJECT — MR. HVAC */}
      <section
        id="third-project"
        className="studio-canvas border-b border-white/10 py-14 sm:py-20 lg:py-24"
      >
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* On mobile: Title appears FIRST before screenshots */}
            <div className="order-1 space-y-6 sm:space-y-8 lg:order-2 lg:col-span-6">
              <div>
                <h2 className="display-type text-[clamp(3.2rem,15vw,6.8rem)]">MR.HVAC</h2>
                <p className="mt-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#f4e3a3] sm:text-sm">
                  HVAC &amp; MEP COMPANIES AT KATHMANDU
                </p>
                <p className="mt-1.5 text-sm text-zinc-300">
                  Industry: Heating, Ventilation, and Air Conditioning (HVAC)
                </p>
              </div>

              <div className="lg:pl-8">
                <DesktopFrame
                  item={{
                    title: "Mr. HVAC — Value Proposition & Commercial Portfolio",
                    basePath: "/media/pdf/projects/mr-hvac-2",
                    widths: [480, 746],
                    width: 746,
                    height: 396,
                  }}
                  onZoom={setLightbox}
                />
              </div>
            </div>

            <div className="order-2 space-y-6 sm:space-y-8 lg:order-1 lg:col-span-6">
              <DesktopFrame
                item={{
                  title: "Mr. HVAC & MEP Engineering — Corporate Hero & Services",
                  basePath: "/media/pdf/projects/mr-hvac-1",
                  widths: [480, 798],
                  width: 798,
                  height: 470,
                }}
                onZoom={setLightbox}
              />

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <h3 className="font-heading text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl">
                  THIRD PROJECT
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-zinc-200 sm:mt-3 sm:text-[17px]">
                  I developed a user-friendly and informative corporate website for Mr. HVAC, a
                  professional HVAC &amp; MEP service provider offering installation, maintenance,
                  and engineering solutions for residential and commercial clients—enabling fast
                  service discovery, quote requests, and online appointment booking.
                </p>
              </div>
            </div>
          </article>
        </ScrollFoldBlock>
      </section>

      {/* Lightbox Modal */}
      <Modal
        open={!!lightbox}
        onClose={() => setLightbox(null)}
        title={lightbox?.title}
        maxWidthClass="max-w-4xl"
      >
        {lightbox && (
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#f4e3a3]">
              Website Preview
            </p>
            <h3 className="mt-1 font-heading text-base font-bold text-white sm:text-lg">
              {lightbox.title}
            </h3>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-white">
              <ResponsiveImage
                basePath={lightbox.basePath}
                widths={lightbox.widths}
                sizes="(min-width: 1024px) 840px, 95vw"
                width={lightbox.width}
                height={lightbox.height}
                alt={lightbox.title}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
