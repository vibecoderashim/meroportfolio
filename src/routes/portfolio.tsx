import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import ProjectsShowcaseSection from "@/components/ProjectsShowcaseSection";
import BrandsSection from "@/components/BrandsSection";
import CampaignProofSection from "@/components/CampaignProofSection";
import RecentProjectsSection from "@/components/RecentProjectsSection";
import ConsultationCta from "@/components/ConsultationCta";
import {
  buildBreadcrumbSchema,
  buildCreativeWorkSchema,
  buildPageHead,
  buildVideoSchema,
  buildWebPageSchema,
  canonicalUrl,
} from "@/lib/seo";
import { videoShowcaseData } from "@/data/caseStudies";

const pageTitle =
  "Portfolio & Projects | Websites, Campaigns, Brand Logos & Videos — Ashim Shrestha Nepal";
const pageDescription =
  "Explore Ashim Shrestha's portfolio of WordPress websites (Happy Pharma, Awai Nepal, Mr. HVAC), 20+ brand collaborations, monthly social media calendars, Meta Ads reports, and promotional videos.";

export const Route = createFileRoute("/portfolio")({
  head: () =>
    buildPageHead({
      title: pageTitle,
      description: pageDescription,
      path: "/portfolio",
    }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "Portfolio & Projects" },
      ]}
    >
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: "/portfolio",
            title: pageTitle,
            description: pageDescription,
            type: "CollectionPage",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio & Projects", path: "/portfolio" },
          ]),
          buildCreativeWorkSchema({
            name: "Happy Pharma Corporate Website",
            description: "Responsive pharmaceutical company website built on WordPress.",
            url: canonicalUrl("/portfolio"),
            image: "/media/pdf/projects/happy-pharma-1-854.webp",
            genre: "Web Development",
          }),
          buildCreativeWorkSchema({
            name: "Awai Nepal Electronics Catalog Website",
            description: "Electronics storefront and brand showcase for Awai Nepal.",
            url: canonicalUrl("/portfolio"),
            image: "/media/pdf/projects/awai-nepal-1-835.webp",
            genre: "E-Commerce & Web Development",
          }),
          buildCreativeWorkSchema({
            name: "Mr. HVAC & MEP Engineering Corporate Portal",
            description: "Commercial HVAC & MEP corporate website for Kathmandu engineering firm.",
            url: canonicalUrl("/portfolio"),
            image: "/media/pdf/projects/mr-hvac-1-798.webp",
            genre: "Corporate Web Development & SEO",
          }),
          ...videoShowcaseData.map((v) =>
            buildVideoSchema({
              name: v.title,
              description: v.description,
              youtubeId: v.youtubeId,
              embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtubeId}`,
              uploadDate: v.uploadDate,
            }),
          ),
        ]}
      />

      <section className="studio-canvas border-b border-white/10 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3]">
            Selected Work · Websites, Campaigns &amp; Video
          </p>
          <h1 className="display-type mt-2 text-[clamp(3rem,13vw,6rem)]">PORTFOLIO &amp; PROJECTS</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            Verifiable websites, monthly creative systems, Meta Ads performance reports, brand
            partnerships, and commercial video productions executed for businesses across Nepal.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/case-studies"
              className="pdf-pill inline-flex min-h-[42px] items-center gap-1.5 px-5 py-2 text-xs font-bold uppercase tracking-wider"
            >
              Read Detailed Case Studies
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-zinc-200 hover:border-[#f4e3a3] hover:text-[#f4e3a3]"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      <ProjectsShowcaseSection />
      <BrandsSection />
      <CampaignProofSection />
      <RecentProjectsSection />
      <ConsultationCta serviceName="Portfolio Page" />
    </PageShell>
  );
}
