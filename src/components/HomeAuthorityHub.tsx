import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { allBlogArticles, coreAeoFaqs } from "@/data/blog";
import { AUTHOR } from "@/lib/seo";
import AeoFaqSection from "@/components/AeoFaqSection";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

export default function HomeAuthorityHub() {
  return (
    <>
      {/* Dedicated Crawlable Services & Business Growth Hub */}
      <section
        id="services-hub"
        className="studio-canvas-alt border-b border-white/10 py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollFoldBlock>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
                  Full-Stack Digital Growth · Nepal
                </p>
                <h2 className="display-type mt-2 text-[clamp(2.6rem,11.5vw,5.2rem)]">
                  SERVICES &amp; BUSINESS GROWTH
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-200">
                  Explore dedicated service pages covering SEO, GEO/AEO, digital marketing, graphic
                  design, video production, WordPress development, paid advertising, and business
                  growth consulting across {AUTHOR.serviceAreas.slice(1, 7).join(", ")} &amp; all of
                  Nepal.
                </p>
              </div>
              <Link
                to="/services"
                className="pdf-pill inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider sm:text-[13px]"
              >
                All 10 Services
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {servicesData.map((service) => (
                <Link
                  key={service.slug}
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  className="card-lift group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-[#f4e3a3]/50"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-[#f4e3a3]">
                      {service.number}
                    </span>
                    <h3 className="mt-1.5 font-heading text-base font-bold text-white group-hover:text-[#f4e3a3]">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-300">
                      {service.heroTagline}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-semibold text-zinc-200 group-hover:text-[#f4e3a3]">
                    View page
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </ScrollFoldBlock>

          {/* Dedicated Business Growth Consulting Spotlight */}
          <ScrollFoldBlock className="mt-8">
            <div className="rounded-2xl border border-[#f4e3a3]/25 bg-white/[0.04] p-6 sm:p-8">
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#f4e3a3] sm:text-sm">
                    Beyond Marketing Tactics
                  </p>
                  <h3 className="mt-1.5 font-heading text-xl font-bold text-white sm:text-2xl">
                    Business Growth Consulting for Nepali Startups &amp; SMEs
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-zinc-200">
                    Opportunity research, market &amp; competitor analysis, brand positioning,
                    marketing budget planning, sales funnel design, and digital transformation—built
                    around real Nepalese buyer behavior.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                  <Link
                    to="/services/$slug"
                    params={{ slug: "business-growth-consulting" }}
                    className="btn-press inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#f4e3a3] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#141518] hover:bg-white sm:text-[13px]"
                  >
                    Explore Consulting
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/about"
                    className="pdf-pill inline-flex min-h-[46px] items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider sm:text-[13px]"
                  >
                    About Ashim
                  </Link>
                </div>
              </div>
            </div>
          </ScrollFoldBlock>
        </div>
      </section>

      {/* Latest Knowledge Center Guides */}
      <section className="studio-canvas border-b border-white/10 py-14 sm:py-20">
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
                Knowledge Center · SEO, GEO &amp; Growth
              </p>
              <h2 className="display-type mt-2 text-[clamp(2.5rem,11vw,4.8rem)]">
                INSIGHTS &amp; PLAYBOOKS
              </h2>
            </div>
            <Link
              to="/blog"
              className="pdf-pill inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider sm:text-[13px]"
            >
              All Guides &amp; 90-Day Plan
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {allBlogArticles.slice(0, 3).map((post) => (
              <article
                key={post.slug}
                className="card-lift flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-[#f4e3a3]/50"
              >
                <div>
                  <p className="font-mono text-xs font-semibold uppercase text-[#f4e3a3]">
                    {post.category}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-white">
                    <Link
                      to="/blog/$slug"
                      params={{ slug: post.slug }}
                      className="hover:text-[#f4e3a3]"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-zinc-300">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#f4e3a3] hover:underline sm:text-sm"
                >
                  Read Guide
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </ScrollFoldBlock>
      </section>

      {/* 11 Core AEO Question-Answer Blocks */}
      <AeoFaqSection
        id="aeo-faq"
        eyebrow="Answer Engine Optimization · Nepal Digital Marketing FAQ"
        heading="DIRECT ANSWERS"
        intro="Concise, verifiable answers to the most common questions about Ashim Shrestha, SEO, GEO, digital marketing costs, and business growth in Nepal."
        items={coreAeoFaqs}
      />
    </>
  );
}
