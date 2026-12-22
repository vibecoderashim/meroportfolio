import { createFileRoute, Link } from "@tanstack/react-router";
import { Quote, ArrowUpRight } from "lucide-react";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import ConsultationCta from "@/components/ConsultationCta";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import { buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";
import { testimonialsData } from "@/data/caseStudies";

const pageTitle = "Client Testimonials & Reviews in Nepal | Ashim Shrestha";
const pageDescription =
  "Read authentic feedback from institutional leaders, directors, and founders in Nepal who collaborated with Ashim Shrestha on websites, branding, SEO, and digital growth.";

export const Route = createFileRoute("/testimonials")({
  head: () =>
    buildPageHead({
      title: pageTitle,
      description: pageDescription,
      path: "/testimonials",
    }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "Client Testimonials" },
      ]}
    >
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: "/testimonials",
            title: pageTitle,
            description: pageDescription,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Client Testimonials", path: "/testimonials" },
          ]),
        ]}
      />

      <section className="studio-canvas border-b border-white/10 py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3]">
            Authentic Client Feedback
          </p>
          <h1 className="display-type mt-2 text-[clamp(2.9rem,13vw,6rem)]">CLIENT TESTIMONIALS</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            Direct perspectives from college principals, corporate directors, and startup founders
            across Nepal who partnered with Ashim Shrestha on websites, branding, and digital
            marketing.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {testimonialsData.map((t) => (
              <ScrollFoldBlock key={t.id} className="h-full">
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                      <div>
                        <p className="font-heading text-base font-bold text-white">{t.project}</p>
                        <p className="font-mono text-xs text-zinc-300">{t.relationship}</p>
                      </div>
                      <Quote className="h-6 w-6 shrink-0 text-[#f4e3a3]" aria-hidden="true" />
                    </div>

                    <blockquote className="mt-5 text-base leading-relaxed text-zinc-100 sm:text-lg">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-heading text-lg font-bold text-white">{t.name}</p>
                    <p className="text-sm font-medium text-[#f4e3a3]">
                      {t.designation} · <span className="text-zinc-200">{t.company}</span>
                    </p>
                  </figcaption>
                </figure>
              </ScrollFoldBlock>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/case-studies"
              className="pdf-pill inline-flex min-h-[42px] items-center gap-1.5 px-5 py-2 text-xs font-bold uppercase tracking-wider"
            >
              View Case Studies
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-zinc-200 hover:border-[#f4e3a3] hover:text-[#f4e3a3]"
            >
              Inspect Visual Portfolio
            </Link>
          </div>
        </div>
      </section>

      <ConsultationCta serviceName="Testimonials Page" />
    </PageShell>
  );
}
