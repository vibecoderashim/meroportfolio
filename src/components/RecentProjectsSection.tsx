import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  Play,
  Video,
} from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

type RecentProject = {
  id: number;
  title: string;
  company: string;
  role: string;
  brief: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  youtubeId: string;
  youtubeStart?: number;
  youtubeUrl: string;
  posterLabel: string;
  logoBase?: string;
};

const defaultProjects: RecentProject[] = [
  {
    id: 1,
    title: "HVAC Services Promotional Video Shoot & Commercial B2B Portal",
    company: "Mr.HVAC & MEP ENGINEERING PVT.LTD",
    role: "Director: Pranav Shrestha",
    brief:
      "Promotional video shoot highlighting commercial VRF/VRV central AC systems, industrial ventilation ductwork, chiller plants, and MEP engineering solutions across Nepal.",
    highlights: [
      "Commercial HVAC & MEP video production",
      "#1 Google search ranking for regional HVAC terms",
      "+180% growth in corporate B2B project inquiries",
    ],
    metrics: [
      { label: "Google Rank", value: "#1 Spot" },
      { label: "B2B Leads", value: "+180%" },
      { label: "Views", value: "25K+" },
    ],
    youtubeId: "hxLtFB-NBC0",
    youtubeStart: 2,
    youtubeUrl: "https://youtu.be/hxLtFB-NBC0?t=2",
    posterLabel: "Watch Mr. HVAC Promotional Video",
    logoBase: "/media/pdf/brands/mr-hvac",
  },
  {
    id: 2,
    title: "Brand Promotional Video & Cinematic Marketing Showcase",
    company: "Amit Impex",
    role: "Director: Amit Agrawal",
    brief:
      "Cinematic promotional video for Amit Impex in Damak showcasing consumer electronics, showroom inventory, and motion-graphic social media storytelling.",
    highlights: [
      "4K showroom cinematography & motion graphics",
      "Optimized for Facebook & Instagram ad campaigns",
      "Boosted local brand awareness across Eastern Nepal",
    ],
    metrics: [
      { label: "Brand Reach", value: "50K+" },
      { label: "Engagement", value: "+300%" },
      { label: "Quality", value: "4K HD" },
    ],
    youtubeId: "_Ho-5AEvvOc",
    youtubeStart: 3,
    youtubeUrl: "https://youtu.be/_Ho-5AEvvOc?t=3",
    posterLabel: "Watch Amit Impex Promotional Video",
  },
  {
    id: 3,
    title: "Electronics Promotion Video & E-Commerce Brand Showcase",
    company: "Awai Nepal",
    role: "Co-Founder: Amit Agrawal",
    brief:
      "Dynamic promotional video campaign highlighting consumer electronics and smart home appliances for Awai Nepal, paired with Meta video performance ads.",
    highlights: [
      "5.2x Return on Ad Spend across Meta Video campaigns",
      "+310% online sales lift across Nepal",
      "Frictionless mobile shopping & WhatsApp CRM flow",
    ],
    metrics: [
      { label: "Ad ROAS", value: "5.2x" },
      { label: "Sales Boost", value: "+310%" },
      { label: "Video Views", value: "85K+" },
    ],
    youtubeId: "2v6B8ueTTww",
    youtubeStart: 1,
    youtubeUrl: "https://www.youtube.com/shorts/2v6B8ueTTww?t=1",
    posterLabel: "Watch Awai Nepal Electronics Promo",
    logoBase: "/media/pdf/brands/awai-nepal",
  },
];

export default function RecentProjectsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const currentProject = defaultProjects[currentIndex];

  const handleSelect = (idx: number) => {
    setIsPlayingVideo(false);
    setCurrentIndex(idx);
  };

  const handleNext = () => {
    setIsPlayingVideo(false);
    setCurrentIndex((prev) => (prev + 1) % defaultProjects.length);
  };

  const handlePrev = () => {
    setIsPlayingVideo(false);
    setCurrentIndex((prev) => (prev - 1 + defaultProjects.length) % defaultProjects.length);
  };

  const embedSrc = `https://www.youtube-nocookie.com/embed/${currentProject.youtubeId}?autoplay=1&rel=0&modestbranding=1${
    currentProject.youtubeStart ? `&start=${currentProject.youtubeStart}` : ""
  }`;

  return (
    <section
      id="video-showcase"
      className="studio-canvas border-b border-white/10 py-14 sm:py-20 lg:py-24"
    >
      <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
              11 / Video Productions
            </p>
            <h2 className="display-type mt-2 text-[clamp(2.9rem,13vw,5.5rem)]">VIDEO SHOWCASE</h2>
          </div>

          <div
            role="tablist"
            aria-label="Select video production"
            className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap"
          >
            {defaultProjects.map((proj, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(idx)}
                  className={`min-h-[44px] rounded-full px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors sm:px-4 sm:text-[13px] ${
                    isActive
                      ? "bg-[#f4e3a3] text-[#141518]"
                      : "border border-white/25 text-zinc-200 hover:border-[#f4e3a3] hover:text-[#f4e3a3]"
                  }`}
                >
                  0{idx + 1} · {proj.company.split(" ")[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:mt-10 sm:gap-8 sm:p-8 lg:grid-cols-12">
          {/* Video Frame first on mobile so users see the visual immediately */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-black">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2.5 text-xs sm:px-4">
                <span className="flex min-w-0 items-center gap-2 truncate text-zinc-200">
                  <Video className="h-3.5 w-3.5 shrink-0 text-[#f4e3a3]" aria-hidden="true" />
                  <span className="truncate">{currentProject.company}</span>
                </span>
                {isPlayingVideo && (
                  <button
                    type="button"
                    onClick={() => setIsPlayingVideo(false)}
                    className="shrink-0 font-mono text-[11px] text-zinc-400 hover:text-white"
                  >
                    Close
                  </button>
                )}
              </div>

              <div className="relative aspect-video w-full bg-zinc-950">
                {isPlayingVideo ? (
                  <iframe
                    src={embedSrc}
                    title={`${currentProject.title} — YouTube Video`}
                    width={560}
                    height={315}
                    className="absolute inset-0 h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlayingVideo(true)}
                    aria-label={currentProject.posterLabel}
                    className="group flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[#141518] p-4 text-center sm:gap-3 sm:p-6"
                  >
                    {currentProject.logoBase && (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-2 sm:h-14 sm:w-14">
                        <ResponsiveImage
                          basePath={currentProject.logoBase}
                          widths={[240]}
                          sizes="56px"
                          width={56}
                          height={56}
                          alt={currentProject.company}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                    <span className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#f4e3a3] text-[#141518] transition-transform duration-200 group-hover:scale-110 sm:h-14 sm:w-14">
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-xs font-bold text-white sm:text-sm">
                      {currentProject.posterLabel}
                    </span>
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-white/10 px-3.5 py-2.5 text-xs sm:px-4">
                <span className="font-mono text-[10px] text-zinc-400 sm:text-[11px]">
                  Tap to load video
                </span>
                <a
                  href={currentProject.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#f4e3a3] hover:underline"
                >
                  YouTube
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-wider text-[#f4e3a3]">
              {currentProject.company} · {currentProject.role}
            </p>
            <h3 className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl">
              {currentProject.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-zinc-200">{currentProject.brief}</p>

            <ul className="mt-4 space-y-2.5 sm:mt-5">
              {currentProject.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-zinc-100 sm:text-base">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#f4e3a3]"
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
              <dl className="grid grid-cols-3 gap-3 sm:gap-5">
                {currentProject.metrics.map((m) => (
                  <div key={m.label}>
                    <dd className="font-display text-2xl text-[#f4e3a3] sm:text-3xl">{m.value}</dd>
                    <dt className="font-mono text-xs uppercase text-zinc-300">{m.label}</dt>
                  </div>
                ))}
              </dl>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous video"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#f4e3a3] hover:text-[#f4e3a3]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next video"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#f4e3a3] hover:text-[#f4e3a3]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </ScrollFoldBlock>
    </section>
  );
}
