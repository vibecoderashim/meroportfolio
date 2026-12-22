import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import ConsultationCta from "@/components/ConsultationCta";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import { buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";
import { servicesData } from "@/data/services";

const pageTitle =
  "Digital Marketing, SEO, Design, WordPress & Business Growth Services in Nepal | Ashim Shrestha";
const pageDescription =
  "Explore 10 specialized digital growth services in Nepal by Ashim Shrestha: Digital Marketing, Technical SEO, GEO/AEO, Graphic Design, Video Production, WordPress, Meta & Google Ads, and Business Growth Consulting.";

export const Route = createFileRoute("/services/")({
  head: () =>
    buildPageHead({
      title: pageTitle,
      description: pageDescription,
      path: "/services",
    }),
  component: ServicesHubPage,
});

function ServicesHubPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "Services" },
      ]}
    >
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: "/services",
            title: pageTitle,
            description: pageDescription,
            type: "CollectionPage",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />

      <section className="studio-canvas border-b border-white/10 py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3]">
            Full-Stack Digital Growth Practice · Nepal
          </p>
          <h1 className="display-type mt-2 text-[clamp(2.9rem,13vw,6rem)]">
            SERVICES &amp; CAPABILITIES
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            Every service is built to work together—connecting search engine visibility, AI search
            readiness (GEO/AEO), visual brand identity, video storytelling, fast WordPress websites,
            and paid acquisition into one measurable lead and sales engine for businesses across
            Nepal.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {servicesData.map((service) => (
              <ScrollFoldBlock key={service.slug} className="h-full">
                <article className="card-lift flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-[#f4e3a3]/50">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#f4e3a3]">
                        {service.number} · {service.cluster}
                      </span>
                      <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-xs uppercase text-zinc-300">
                        Nepal &amp; Remote
                      </span>
                    </div>
                    <h2 className="mt-2.5 font-heading text-xl font-bold text-white sm:text-2xl">
                      <Link
                        to="/services/$slug"
                        params={{ slug: service.slug }}
                        className="hover:text-[#f4e3a3]"
                      >
                        {service.name}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-base leading-relaxed text-zinc-200">
                      {service.directDefinition}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {service.deliverables.slice(0, 3).map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm text-zinc-200">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#f4e3a3]"
                            aria-hidden="true"
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <Link
                      to="/services/$slug"
                      params={{ slug: service.slug }}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#f4e3a3] hover:underline sm:text-sm"
                    >
                      Explore Service Details
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </ScrollFoldBlock>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta serviceName="Services Hub" />
    </PageShell>
  );
}
