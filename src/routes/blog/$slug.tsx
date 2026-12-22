import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import AuthorBioCard from "@/components/AuthorBioCard";
import AeoFaqSection from "@/components/AeoFaqSection";
import ConsultationCta from "@/components/ConsultationCta";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
} from "@/lib/seo";
import { allBlogArticles, getArticleBySlug } from "@/data/blog";
import { servicesData } from "@/data/services";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = getArticleBySlug(params.slug);
    if (!article) {
      throw notFound();
    }
    return article;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    return buildPageHead({
      title: loaderData.seoTitle,
      description: loaderData.metaDescription,
      path: `/blog/${loaderData.slug}`,
      type: "article",
      publishedTime: loaderData.publishedDate,
      modifiedTime: loaderData.updatedDate,
    });
  },
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const article = Route.useLoaderData();

  const relatedServices = servicesData.filter((s) => article.relatedServiceSlugs.includes(s.slug));
  const relatedArticles = allBlogArticles.filter((a) =>
    article.relatedArticleSlugs.includes(a.slug),
  );

  const schemaGraph: Array<Record<string, unknown>> = [
    buildArticleSchema({
      slug: article.slug,
      title: article.title,
      description: article.metaDescription,
      publishedDate: article.publishedDate,
      updatedDate: article.updatedDate,
      category: article.category,
      keywords: [article.primaryKeyword, ...article.semanticKeywords],
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: article.title, path: `/blog/${article.slug}` },
    ]),
  ];

  if (article.faqs.length > 0) {
    schemaGraph.push(buildFaqSchema(article.faqs));
  }

  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "Blog", to: "/blog" },
        { name: article.title },
      ]}
    >
      <JsonLd graph={schemaGraph} />

      <article className="studio-canvas border-b border-white/10 py-10 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
            <span className="rounded-full bg-[#f4e3a3]/15 px-3 py-1 font-semibold uppercase text-[#f4e3a3]">
              {article.category}
            </span>
            <span>Intent: {article.searchIntent}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readTime}
            </span>
            <time dateTime={article.publishedDate}>Published {article.publishedDate}</time>
            <time dateTime={article.updatedDate}>Updated {article.updatedDate}</time>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            {article.title}
          </h1>

          {/* Direct AEO Answer Box */}
          <div className="mt-6 rounded-2xl border border-[#f4e3a3]/30 bg-white/[0.04] p-5 sm:p-6">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#f4e3a3]">
              Direct Answer
            </p>
            <p className="mt-2 text-base leading-relaxed text-zinc-100 sm:text-lg">
              {article.directAnswer}
            </p>
          </div>

          {/* Article Body Sections */}
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <ScrollFoldBlock key={section.heading}>
                <section>
                  <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-3.5 space-y-4 text-base leading-relaxed text-zinc-200 sm:text-lg sm:leading-8">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 text-base leading-relaxed text-zinc-100"
                        >
                          <span
                            className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f4e3a3]"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </ScrollFoldBlock>
            ))}
          </div>

          {/* Related Services Internal Links */}
          {relatedServices.length > 0 && (
            <ScrollFoldBlock className="mt-12">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#f4e3a3] sm:text-sm">
                  Related Services by Ashim Shrestha
                </h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {relatedServices.map((s) => (
                    <Link
                      key={s.slug}
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className="pdf-pill inline-flex min-h-[42px] items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider sm:text-[13px]"
                    >
                      {s.shortTitle}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </ScrollFoldBlock>
          )}

          {/* Author E-E-A-T Card */}
          <div className="mt-10">
            <AuthorBioCard />
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <ScrollFoldBlock className="mt-12 border-t border-white/10 pt-8">
              <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                Continue Reading
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    to="/blog/$slug"
                    params={{ slug: rel.slug }}
                    className="card-lift group rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-[#f4e3a3]/50"
                  >
                    <p className="font-mono text-xs uppercase text-[#f4e3a3]">{rel.category}</p>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-white group-hover:text-[#f4e3a3]">
                      {rel.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </ScrollFoldBlock>
          )}

          <div className="mt-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 font-mono text-sm text-zinc-300 hover:text-[#f4e3a3]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Blog &amp; Knowledge Center
            </Link>
          </div>
        </div>
      </article>

      {article.faqs.length > 0 && (
        <AeoFaqSection
          eyebrow="Article FAQ"
          heading="KEY QUESTIONS ANSWERED"
          items={article.faqs}
        />
      )}

      <ConsultationCta serviceName={`Blog: ${article.slug}`} />
    </PageShell>
  );
}
