import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import AeoFaqSection from "@/components/AeoFaqSection";
import ConsultationCta from "@/components/ConsultationCta";
import AuthorBioCard from "@/components/AuthorBioCard";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import { WhatsAppIcon } from "@/components/SocialIcons";
import {
  AUTHOR,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
  buildWebPageSchema,
} from "@/lib/seo";
import { getServiceBySlug, servicesData } from "@/data/services";
import { caseStudiesData } from "@/data/caseStudies";
import { allBlogArticles } from "@/data/blog";
import { trackConversion } from "@/lib/analytics";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getServiceBySlug(params.slug);
    if (!service) {
      throw notFound();
    }
    return service;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    return buildPageHead({
      title: loaderData.seoTitle,
      description: loaderData.metaDescription,
      path: `/services/${loaderData.slug}`,
    });
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const service = Route.useLoaderData();

  const relatedServices = servicesData.filter((s) => service.relatedServices.includes(s.slug));
  const relatedStudies = caseStudiesData.filter((c) => service.relatedCaseStudies.includes(c.id));
  const relatedPosts = allBlogArticles.filter((a) => service.relatedArticles.includes(a.slug));

  const waHref = `https://wa.me/${AUTHOR.whatsappNumber}?text=${encodeURIComponent(
    service.whatsappPrefill,
  )}`;

  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "Services", to: "/services" },
        { name: service.shortTitle },
      ]}
    >
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: `/services/${service.slug}`,
            title: service.seoTitle,
            description: service.metaDescription,
          }),
          buildServiceSchema({
            slug: service.slug,
            name: service.name,
            description: service.metaDescription,
            serviceType: service.cluster,
          }),
          buildFaqSchema(service.faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.shortTitle, path: `/services/${service.slug}` },
          ]),
        ]}
      />

      {/* Service Hero */}
      <section className="studio-canvas border-b border-white/10 py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3]">
              Service {service.number} · {service.cluster}
            </p>
            <h1 className="display-type mt-2 text-[clamp(2.7rem,12vw,5.4rem)]">{service.name}</h1>
            <p className="mt-4 font-heading text-lg font-semibold text-white sm:text-xl">
              {service.heroTagline}
            </p>

            {/* Concise Direct Answer / Definition Box (AEO + GEO) */}
            <div className="mt-6 rounded-2xl border border-[#f4e3a3]/25 bg-white/[0.04] p-5 sm:p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#f4e3a3]">Overview</p>
              <p className="mt-2 text-base leading-relaxed text-zinc-100 sm:text-[17px]">
                {service.directDefinition}
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversion("service_inquiry_click", {
                    service: service.slug,
                    channel: "whatsapp",
                  })
                }
                className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#f4e3a3] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#141518] hover:bg-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Inquire via WhatsApp
              </a>
              <Link
                to="/contact"
                onClick={() =>
                  trackConversion("service_inquiry_click", {
                    service: service.slug,
                    channel: "contact_page",
                  })
                }
                className="pdf-pill inline-flex min-h-[48px] items-center justify-center gap-1.5 px-6 py-3 text-xs font-bold uppercase tracking-wider"
              >
                Request Consultation
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Nepal Market Context + Deliverables + Who It's For */}
      <section className="studio-canvas-alt border-b border-white/10 py-14 sm:py-20">
        <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                  Why This Matters for Businesses in Nepal
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-200 sm:text-[17px]">
                  {service.nepalMarketContext}
                </p>
                <p className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-xs text-zinc-300">
                  <MapPin className="h-3.5 w-3.5 text-[#f4e3a3]" aria-hidden="true" />
                  Serving: {AUTHOR.serviceAreas.join(" · ")}
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                  Key Deliverables
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-base text-zinc-100"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#f4e3a3]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h2 className="font-heading text-xl font-bold text-white">Who This Is Built For</h2>
                <ul className="mt-4 space-y-3">
                  {service.whoItIsFor.map((audience) => (
                    <li key={audience} className="flex items-start gap-2.5 text-base text-zinc-200">
                      <span
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#f4e3a3]"
                        aria-hidden="true"
                      />
                      <span>{audience}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h2 className="font-heading text-xl font-bold text-white">Execution Process</h2>
                <ol className="mt-4 space-y-4">
                  {service.process.map((step) => (
                    <li key={step.step} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-bold text-[#f4e3a3]">
                        {step.step}
                      </span>
                      <div>
                        <h3 className="font-heading text-base font-bold text-white">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </ScrollFoldBlock>
      </section>

      {/* Related Case Studies, Articles & Contextual Service Links */}
      <section className="studio-canvas border-b border-white/10 py-14 sm:py-20">
        <ScrollFoldBlock className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
          {relatedStudies.length > 0 && (
            <div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Relevant Client Work &amp; Case Studies
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {relatedStudies.map((study) => (
                  <article
                    key={study.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <p className="font-mono text-xs uppercase text-[#f4e3a3]">{study.category}</p>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-white">
                      {study.client}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-300">
                      {study.summary}
                    </p>
                    <Link
                      to="/case-studies"
                      className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#f4e3a3] hover:underline sm:text-sm"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}

          {relatedPosts.length > 0 && (
            <div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Related Knowledge Guides
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="card-lift group rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-[#f4e3a3]/50"
                  >
                    <p className="font-mono text-xs uppercase text-[#f4e3a3]">{post.category}</p>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-white group-hover:text-[#f4e3a3]">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-zinc-300">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedServices.length > 0 && (
            <div>
              <h2 className="font-heading text-xl font-bold text-white">Complementary Services</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    to="/services/$slug"
                    params={{ slug: rel.slug }}
                    className="pdf-pill inline-flex min-h-[42px] items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider sm:text-[13px]"
                  >
                    {rel.shortTitle}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <AuthorBioCard />
        </ScrollFoldBlock>
      </section>

      <AeoFaqSection
        eyebrow={`${service.shortTitle} · Direct Answers`}
        heading="SERVICE FAQ"
        items={service.faqs}
      />

      <ConsultationCta
        serviceName={service.name}
        whatsappMessage={service.whatsappPrefill}
        title={`NEED ${service.shortTitle.toUpperCase()} IN NEPAL?`}
      />
    </PageShell>
  );
}
