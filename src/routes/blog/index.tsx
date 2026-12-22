import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock } from "lucide-react";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import ConsultationCta from "@/components/ConsultationCta";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import { buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";
import { allBlogArticles, BLOG_CATEGORIES, ninetyDayEditorialPlan } from "@/data/blog";

const pageTitle =
  "Blog & Knowledge Center | Digital Marketing, SEO, GEO & Business Growth in Nepal — Ashim Shrestha";
const pageDescription =
  "Original tutorials, Nepal market insights, SEO/GEO guides, Meta vs Google Ads comparisons, WordPress speed checklists, and SME business growth playbooks by Ashim Shrestha.";

export const Route = createFileRoute("/blog/")({
  head: () =>
    buildPageHead({
      title: pageTitle,
      description: pageDescription,
      path: "/blog",
    }),
  component: BlogHubPage,
});

function BlogHubPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered =
    selectedCategory === "All"
      ? allBlogArticles
      : allBlogArticles.filter((a) => a.category === selectedCategory);

  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "Blog & Knowledge Center" },
      ]}
    >
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: "/blog",
            title: pageTitle,
            description: pageDescription,
            type: "CollectionPage",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog & Knowledge Center", path: "/blog" },
          ]),
        ]}
      />

      <section className="studio-canvas border-b border-white/10 py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3]">
            Topical Authority · Nepal Market Guides
          </p>
          <h1 className="display-type mt-2 text-[clamp(2.9rem,13vw,6rem)]">
            BLOG &amp; KNOWLEDGE CENTER
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            Practical, first-hand guides on SEO, Generative Engine Optimization (GEO), Meta &amp;
            Google Ads, WordPress speed, brand identity, and business growth tailored for Nepalese
            entrepreneurs, SMEs, and marketing teams.
          </p>

          {/* Category Filter Chips */}
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {BLOG_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "bg-[#f4e3a3] text-[#141518]"
                      : "border border-white/15 bg-white/5 text-zinc-200 hover:border-[#f4e3a3] hover:text-[#f4e3a3]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Articles Grid */}
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <ScrollFoldBlock key={article.slug} className="h-full">
                <article className="card-lift flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-[#f4e3a3]/50">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold uppercase text-[#f4e3a3]">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-zinc-300">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.readTime}
                      </span>
                    </div>

                    <h2 className="mt-3 font-heading text-xl font-bold leading-snug text-white">
                      <Link
                        to="/blog/$slug"
                        params={{ slug: article.slug }}
                        className="hover:text-[#f4e3a3]"
                      >
                        {article.title}
                      </Link>
                    </h2>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs sm:text-sm">
                    <time dateTime={article.updatedDate} className="font-mono text-zinc-300">
                      Updated {article.updatedDate}
                    </time>
                    <Link
                      to="/blog/$slug"
                      params={{ slug: article.slug }}
                      className="inline-flex items-center gap-1 font-mono font-bold text-[#f4e3a3] hover:underline"
                    >
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </ScrollFoldBlock>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
              <p className="text-sm text-zinc-300">
                New articles in <strong className="text-white">{selectedCategory}</strong> are
                scheduled in the 90-day roadmap below.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="pdf-pill mt-4 px-5 py-2 text-xs font-bold uppercase tracking-wider"
              >
                Show All Guides
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 90-Day Editorial Strategy Roadmap */}
      <section className="studio-canvas-alt border-b border-white/10 py-14 sm:py-20">
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
            Content Architecture
          </p>
          <h2 className="display-type mt-2 text-[clamp(2.3rem,10vw,4.2rem)]">
            90-DAY EDITORIAL ROADMAP
          </h2>
          <p className="mt-3 max-w-2xl text-base text-zinc-200">
            Every article is mapped to a distinct search intent and linked back to relevant service
            pages and case studies to build sustainable topical authority.
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {ninetyDayEditorialPlan.map((phase) => (
              <div
                key={phase.phase}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <p className="font-mono text-xs font-bold uppercase text-[#f4e3a3] sm:text-sm">
                  {phase.phase}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{phase.focus}</p>
                <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                  {phase.topics.map((t) => (
                    <li key={t.slug} className="text-sm sm:text-base">
                      <Link
                        to="/blog/$slug"
                        params={{ slug: t.slug }}
                        className="font-medium text-zinc-100 hover:text-[#f4e3a3] hover:underline"
                      >
                        {t.title}
                      </Link>
                      <span className="ml-2 font-mono text-xs uppercase text-zinc-400">
                        [{t.intent}]
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollFoldBlock>
      </section>

      <ConsultationCta serviceName="Blog Hub" />
    </PageShell>
  );
}
