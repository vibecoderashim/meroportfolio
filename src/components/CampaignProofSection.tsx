import { useState } from "react";
import { Maximize2, TrendingUp, Eye, Users } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import Modal from "@/components/Modal";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

type CampaignAsset = {
  title: string;
  basePath: string;
  widths: number[];
  width: number;
  height: number;
};

const adMetrics = [
  { label: "Top Reach", value: "665,379", icon: TrendingUp },
  { label: "Video Views", value: "363,630", icon: Eye },
  { label: "Followers", value: "30K+", icon: Users },
];

export default function CampaignProofSection() {
  const [zoomAsset, setZoomAsset] = useState<CampaignAsset | null>(null);

  return (
    <>
      {/* PDF PAGE 14: CONTENT CALENDAR OF THE MONTH */}
      <section
        id="content-calendar"
        className="studio-canvas border-b border-white/10 py-14 sm:py-20 lg:py-24"
      >
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
                09 / Monthly Social Creative System
              </p>
              <h2 className="display-type mt-2 text-[clamp(2.8rem,12.5vw,5.8rem)]">
                CONTENT CALENDAR
                <br />
                OF THE MONTH
              </h2>

              <div className="mt-6 sm:mt-8">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-zinc-300 sm:text-sm">
                  BRAND NAME
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-white sm:text-4xl">
                  Hello Sunflower Oil
                </p>
                <p className="mt-3 max-w-md text-base leading-relaxed text-zinc-200">
                  Full-month cultural, festive, regional (Himalayas, Hills &amp; Terai), and
                  recipe-focused visual content calendar engineered for high Nepali household recall
                  and daily engagement.
                </p>
              </div>

              <div className="mt-8 hidden lg:block" aria-hidden="true">
                <svg viewBox="0 0 360 110" width={300} height={92} fill="none">
                  <path
                    d="M 16 18 C 95 96, 225 96, 336 46"
                    stroke="#f4e3a3"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 296 24 L 342 44 L 314 86"
                    stroke="#f4e3a3"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() =>
                  setZoomAsset({
                    title: "Hello Sunflower Oil — Monthly Content Calendar (9 Creatives)",
                    basePath: "/media/pdf/campaigns/hello-calendar",
                    widths: [520],
                    width: 520,
                    height: 631,
                  })
                }
                aria-label="Zoom Hello Sunflower Oil monthly content calendar"
                className="card-lift group relative block w-full overflow-hidden rounded-2xl border border-white/15 bg-white p-1.5 shadow-2xl sm:p-2"
              >
                <ResponsiveImage
                  basePath="/media/pdf/campaigns/hello-calendar"
                  widths={[520]}
                  sizes="(min-width: 1024px) 520px, 95vw"
                  width={520}
                  height={631}
                  alt="Hello Sunflower Oil 9-post monthly social media content calendar designed by Ashim Shrestha"
                  className="h-auto w-full rounded-xl object-contain"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1.5 font-mono text-[11px] font-semibold text-white group-hover:bg-[#f4e3a3] group-hover:text-[#141518] sm:right-4 sm:bottom-4 sm:px-3.5 sm:text-xs">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Tap to Inspect
                </span>
              </button>
            </div>
          </div>
        </ScrollFoldBlock>
      </section>

      {/* PDF PAGE 15: ADS REPORT — RAMRO HEAVENLY BITES */}
      <section
        id="ads-report"
        className="studio-canvas-alt border-b border-white/10 py-14 sm:py-20 lg:py-24"
      >
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
                10 / Verified Meta Ads Performance
              </p>
              <h2 className="display-type mt-2 text-[clamp(3rem,14vw,6.2rem)]">ADS REPORT</h2>

              <div className="mt-4 sm:mt-5">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-zinc-300 sm:text-sm">
                  BRAND NAME
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl">
                  Ramro – Heavenly Bites
                </p>
              </div>

              <dl className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-2.5">
                {adMetrics.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-center sm:p-3"
                  >
                    <Icon className="mx-auto h-4 w-4 text-[#f4e3a3]" aria-hidden="true" />
                    <dd className="mt-1 font-heading text-base font-bold text-white sm:mt-1.5 sm:text-xl">
                      {value}
                    </dd>
                    <dt className="mt-0.5 text-xs text-zinc-300">{label}</dt>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={() =>
                  setZoomAsset({
                    title: "Ramro – Heavenly Bites — Official Facebook Page (30K+ Followers)",
                    basePath: "/media/pdf/campaigns/ramro-fb-page",
                    widths: [640, 1000],
                    width: 1000,
                    height: 572,
                  })
                }
                aria-label="Inspect Ramro Heavenly Bites Facebook page screenshot"
                className="card-lift group relative mt-5 block w-full overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 sm:mt-6"
              >
                <ResponsiveImage
                  basePath="/media/pdf/campaigns/ramro-fb-page"
                  widths={[640, 1000]}
                  sizes="(min-width: 1024px) 440px, 95vw"
                  width={1000}
                  height={572}
                  alt="Ramro Heavenly Bites Facebook Page with 30K followers"
                  className="h-auto w-full object-cover"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/80 px-3 py-1 font-mono text-[11px] font-semibold text-white group-hover:bg-[#f4e3a3] group-hover:text-[#141518]">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  Zoom
                </span>
              </button>
            </div>

            <div className="space-y-5 sm:space-y-6 lg:col-span-7">
              <button
                type="button"
                onClick={() =>
                  setZoomAsset({
                    title: "Ramro – Heavenly Bites — Meta Ads Reach & Video Views Report",
                    basePath: "/media/pdf/campaigns/ramro-ads-table",
                    widths: [640, 1200],
                    width: 1120,
                    height: 700,
                  })
                }
                aria-label="Inspect Meta Ads Reach and Video Views table"
                className="card-lift group relative block w-full overflow-hidden rounded-2xl border border-white/15 bg-white"
              >
                <ResponsiveImage
                  basePath="/media/pdf/campaigns/ramro-ads-table"
                  widths={[640, 1200]}
                  sizes="(min-width: 1024px) 620px, 95vw"
                  width={1120}
                  height={700}
                  alt="Meta Ads campaign performance table showing 665,379 reach and 363,630 video views"
                  className="h-auto w-full object-contain"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/80 px-3 py-1 font-mono text-[11px] font-semibold text-white group-hover:bg-[#f4e3a3] group-hover:text-[#141518]">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  Inspect Report
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setZoomAsset({
                    title: "Ramro – Heavenly Bites — Meta Ads Manager Carousel Preview",
                    basePath: "/media/pdf/campaigns/ramro-ads-manager",
                    widths: [640, 1120],
                    width: 1120,
                    height: 625,
                  })
                }
                aria-label="Inspect Meta Ads Manager carousel preview"
                className="card-lift group relative block w-full overflow-hidden rounded-2xl border border-white/15 bg-white"
              >
                <ResponsiveImage
                  basePath="/media/pdf/campaigns/ramro-ads-manager"
                  widths={[640, 1120]}
                  sizes="(min-width: 1024px) 620px, 95vw"
                  width={1120}
                  height={625}
                  alt="Meta Ads Manager carousel ad preview for Ramro Peanut Butter Cookies"
                  className="h-auto w-full object-contain"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/80 px-3 py-1 font-mono text-[11px] font-semibold text-white group-hover:bg-[#f4e3a3] group-hover:text-[#141518]">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  Inspect Ad Set
                </span>
              </button>
            </div>
          </div>
        </ScrollFoldBlock>
      </section>

      <Modal
        open={!!zoomAsset}
        onClose={() => setZoomAsset(null)}
        title={zoomAsset?.title}
        maxWidthClass="max-w-4xl"
      >
        {zoomAsset && (
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#f4e3a3]">
              Campaign Proof
            </p>
            <h3 className="mt-1 font-heading text-base font-bold text-white sm:text-lg">
              {zoomAsset.title}
            </h3>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-white">
              <ResponsiveImage
                basePath={zoomAsset.basePath}
                widths={zoomAsset.widths}
                sizes="(min-width: 1024px) 840px, 95vw"
                width={zoomAsset.width}
                height={zoomAsset.height}
                alt={zoomAsset.title}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
