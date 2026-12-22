import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import ResponsiveImage from "@/components/ResponsiveImage";
import ConsultationCta from "@/components/ConsultationCta";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import { buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";
import { caseStudiesData } from "@/data/caseStudies";
import { servicesData } from "@/data/services";

const pageTitle = "Case Studies & Client Work in Nepal | Ashim Shrestha";
const pageDescription =
  "First-hand digital marketing, Meta Ads, content strategy, WordPress website, and SEO case studies in Nepal including Ramro – Heavenly Bites, Hello Sunflower Oil, Happy Pharma, Awai Nepal, and Mr. HVAC.";

export const Route = createFileRoute("/case-studies")({
  head: () =>
    buildPageHead({
      title: pageTitle,
      description: pageDescription,
      path: "/case-studies",
    }),
  component: CaseStudiesPage,
});

function CaseStudiesPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "Case Studies & Results" },
      ]}
    >
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: "/case-studies",
            title: pageTitle,
            description: pageDescription,
            type: "CollectionPage",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Case Studies & Results", path: "/case-studies" },
          ]),
        ]}
      />

      <section className="studio-canvas border-b border-white/10 py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3]">
            First-Hand Execution &amp; Proof
          </p>
          <h1 className="display-type mt-2 text-[clamp(2.9rem,13vw,6rem)]">
            CASE STUDIES &amp; RESULTS
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            Authentic breakdowns of challenges, strategies, and deliverables executed across FMCG,
            pharmaceuticals, consumer electronics, commercial HVAC engineering, and higher education
            in Nepal.
          </p>

          <div className="mt-10 space-y-8">
            {caseStudiesData.map((study, idx) => {
              const linkedServices = servicesData.filter((s) =>
                study.relatedServiceSlugs.includes(s.slug),
              );
              return (
                <ScrollFoldBlock key={study.id}>
                  <article
                    id={study.id}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-8"
                  >
                    <div className="grid items-start gap-8 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <div className="overflow-hidden rounded-2xl border border-white/15 bg-white p-2">
                          <ResponsiveImage
                            basePath={study.imageBase}
                            widths={study.imageWidths}
                            sizes="(min-width: 1024px) 420px, 95vw"
                            width={study.imageWidth}
                            height={study.imageHeight}
                            alt={study.title}
                            className="h-auto w-full rounded-xl object-contain"
                          />
                        </div>

                        <dl className="mt-4 grid grid-cols-2 gap-2.5">
                          {study.verifiableHighlights.map((m) => (
                            <div
                              key={m.label}
                              className="rounded-xl border border-white/10 bg-black/25 p-3"
                            >
                              <dt className="font-mono text-xs uppercase text-zinc-300">
                                {m.label}
                              </dt>
                              <dd className="mt-0.5 font-heading text-base font-bold text-[#f4e3a3]">
                                {m.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="space-y-5 lg:col-span-7">
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-[#f4e3a3]">
                            0{idx + 1} · {study.category} · {study.location}
                          </p>
                          <h2 className="mt-1.5 font-heading text-2xl font-bold text-white sm:text-3xl">
                            {study.title}
                          </h2>
                          <p className="mt-2 text-sm font-medium text-zinc-300">
                            Client: {study.client} · Industry: {study.industry}
                          </p>
                        </div>

                        <div>
                          <h3 className="font-mono text-xs uppercase tracking-wider text-[#f4e3a3]">
                            Business Challenge
                          </h3>
                          <p className="mt-1.5 text-base leading-relaxed text-zinc-200">
                            {study.challenge}
                          </p>
                        </div>

                        <div>
                          <h3 className="font-mono text-xs uppercase tracking-wider text-[#f4e3a3]">
                            Strategy &amp; Execution
                          </h3>
                          <ul className="mt-2 space-y-2.5">
                            {study.strategy.map((step) => (
                              <li
                                key={step}
                                className="flex items-start gap-2.5 text-base text-zinc-100"
                              >
                                <CheckCircle2
                                  className="mt-1 h-4 w-4 shrink-0 text-[#f4e3a3]"
                                  aria-hidden="true"
                                />
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                          <span className="font-mono text-xs uppercase text-zinc-300">
                            Services Used:
                          </span>
                          {linkedServices.map((s) => (
                            <Link
                              key={s.slug}
                              to="/services/$slug"
                              params={{ slug: s.slug }}
                              className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-zinc-100 hover:border-[#f4e3a3] hover:text-[#f4e3a3]"
                            >
                              {s.shortTitle}
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </ScrollFoldBlock>
              );
            })}
          </div>
        </div>
      </section>

      <ConsultationCta serviceName="Case Studies Page" />
    </PageShell>
  );
}
