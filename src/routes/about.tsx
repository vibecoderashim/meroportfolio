import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import ResponsiveImage from "@/components/ResponsiveImage";
import ConsultationCta from "@/components/ConsultationCta";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import {
  AUTHOR,
  buildBreadcrumbSchema,
  buildPageHead,
  buildWebPageSchema,
} from "@/lib/seo";
import { servicesData } from "@/data/services";
import { caseStudiesData } from "@/data/caseStudies";

const pageTitle =
  "About Ashim Shrestha | Digital Marketer, SEO Specialist & Business Growth Consultant in Nepal";
const pageDescription =
  "Authoritative biography of Ashim Shrestha — Digital Marketing Expert, SEO/GEO Specialist, Graphic Designer, WordPress Developer, and Business Growth Consultant based in Damak, Jhapa, Nepal.";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: pageTitle,
      description: pageDescription,
      path: "/about",
      type: "profile",
    }),
  component: AboutPage,
});

const industries = [
  "FMCG & Edible Oils",
  "Bakery & Packaged Food",
  "Pharmaceuticals & Healthcare",
  "Consumer Electronics & Retail",
  "Commercial HVAC & MEP Engineering",
  "Higher Education & Colleges",
  "Real Estate & Logistics",
  "Tax & Professional Services",
];

function AboutPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "About Ashim Shrestha" },
      ]}
    >
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: "/about",
            title: pageTitle,
            description: pageDescription,
            type: "ProfilePage",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Ashim Shrestha", path: "/about" },
          ]),
        ]}
      />

      {/* Hero Bio */}
      <section className="studio-canvas border-b border-white/10 py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3]">
                Authoritative Entity Profile
              </p>
              <h1 className="display-type mt-2 text-[clamp(3rem,13vw,6.2rem)]">
                ABOUT ASHIM SHRESTHA
              </h1>
              <p className="mt-4 font-heading text-lg font-semibold text-white sm:text-xl">
                {AUTHOR.brandPositioning}
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-200 sm:text-[17px]">
                Ashim Shrestha is a multidisciplinary digital growth professional based in{" "}
                <strong className="text-white">Damak, Jhapa, Nepal</strong>, combining hands-on
                experience in digital marketing, technical SEO, Generative Engine Optimization
                (GEO), graphic design, video creation, WordPress development, and business growth
                consulting.
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-200 sm:text-[17px]">
                Over the past 5+ years, Ashim has collaborated remotely and on-site with{" "}
                <strong className="text-white">50+ companies and institutions</strong> across
                Kathmandu, Biratnagar, Damak, Itahari, Pokhara, and remote international
                markets—helping brands strengthen online visibility, launch fast websites, execute
                measurable Meta &amp; Google Ads campaigns, and convert attention into leads.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-zinc-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono">
                  <MapPin className="h-3.5 w-3.5 text-[#f4e3a3]" aria-hidden="true" />
                  Damak, Jhapa, Nepal
                </span>
                <a
                  href={AUTHOR.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[#f4e3a3] hover:underline"
                >
                  in/ashimshrestha.np
                </a>
                <a
                  href={AUTHOR.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-zinc-300 hover:text-white hover:underline"
                >
                  fb/ashimshrestha.np
                </a>
                <a
                  href={AUTHOR.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-zinc-300 hover:text-white hover:underline"
                >
                  @ashimshrestha.np
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <ResponsiveImage
                basePath="/media/pdf/portraits/about-arms"
                widths={[480, 768]}
                sizes="(min-width: 1024px) 420px, 75vw"
                width={768}
                height={987}
                priority
                alt="Ashim Shrestha — Digital Marketing & Business Growth Consultant in Nepal"
                className="max-h-[380px] w-auto object-contain sm:max-h-[460px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Career Background & Academic Credentials */}
      <section className="studio-canvas-alt border-b border-white/10 py-14 sm:py-20">
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="display-type text-[clamp(2.2rem,9vw,3.6rem)]">CAREER BACKGROUND</h2>
              <div className="mt-6 space-y-5">
                <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="font-mono text-xs text-[#f4e3a3]">Remote &amp; Nepal Practice</p>
                  <h3 className="mt-1 font-heading text-xl font-bold text-white">
                    Digital Marketing, WordPress &amp; Business Growth Consultant
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-zinc-200">
                    Partnered with 50+ businesses across Nepal and remote markets on WordPress web
                    development, SEO, Meta &amp; Google Ads management, monthly social creative
                    calendars, commercial video production, and digital sales funnels.
                  </p>
                </article>
                <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="font-mono text-xs text-[#f4e3a3]">Institutional Experience</p>
                  <h3 className="mt-1 font-heading text-xl font-bold text-white">
                    Digital Marketer — Eastern College of Engineering
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-zinc-200">
                    Managed social media strategy, targeted Facebook &amp; Google ad campaigns,
                    visual content creation, and student engagement programs across Eastern Nepal.
                  </p>
                </article>
              </div>
            </div>

            <div>
              <h2 className="display-type text-[clamp(2.2rem,9vw,3.6rem)]">EDUCATION &amp; SECTORS</h2>
              <div className="mt-6 space-y-5">
                <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <h3 className="font-heading text-xl font-bold text-white">
                    Bachelor in Information Technology (BIT)
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#f4e3a3]">
                    Purbanchal University, Nepal
                  </p>
                  <p className="mt-2.5 text-base leading-relaxed text-zinc-200">
                    Technical foundation in programming, data structures, databases, algorithms, and
                    web technologies directly supporting technical SEO and web architecture.
                  </p>
                </article>
                <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <h3 className="font-heading text-xl font-bold text-white">
                    Computer Sub-Engineering
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#f4e3a3]">
                    Himalayan Higher Secondary School, Damak
                  </p>
                  <p className="mt-2.5 text-base leading-relaxed text-zinc-200">
                    Foundational training in computer hardware, networking, programming logic, and
                    systems management.
                  </p>
                </article>
              </div>

              <div className="mt-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#f4e3a3] sm:text-sm">
                  Client Industries Served
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {industries.map((ind) => (
                    <li
                      key={ind}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-100 sm:text-sm"
                    >
                      {ind}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollFoldBlock>
      </section>

      {/* Core Services & Verifiable Work Links */}
      <section className="studio-canvas border-b border-white/10 py-14 sm:py-20">
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
                Multidisciplinary Capabilities
              </p>
              <h2 className="display-type mt-2 text-[clamp(2.2rem,9vw,4rem)]">
                SERVICES PROVIDED BY ASHIM SHRESTHA
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#f4e3a3] hover:underline sm:text-sm"
            >
              View all 10 service pages
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="card-lift group rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-[#f4e3a3]/50"
              >
                <p className="font-mono text-xs text-[#f4e3a3]">{s.number}</p>
                <h3 className="mt-1.5 font-heading text-lg font-bold text-white group-hover:text-[#f4e3a3]">
                  {s.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-300">
                  {s.heroTagline}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-heading text-xl font-bold text-white">
              Verifiable Portfolio &amp; First-Hand Case Studies
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {caseStudiesData.slice(0, 6).map((cs) => (
                <li key={cs.id} className="flex items-start gap-2.5 text-base text-zinc-200">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[#f4e3a3]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-white">{cs.client}:</strong> {cs.category}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/case-studies"
                className="pdf-pill inline-flex min-h-[44px] items-center gap-1.5 px-5 py-2 text-xs font-bold uppercase tracking-wider sm:text-[13px]"
              >
                Explore Case Studies
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-zinc-200 hover:border-[#f4e3a3] hover:text-[#f4e3a3] sm:text-[13px]"
              >
                View Visual Portfolio
              </Link>
            </div>
          </div>
        </ScrollFoldBlock>
      </section>

      <ConsultationCta serviceName="About Page" />
    </PageShell>
  );
}
