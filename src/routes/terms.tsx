import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import { AUTHOR, buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";

const pageTitle = "Terms & Conditions | Ashim Shrestha";
const pageDescription =
  "Terms and Conditions governing use of www.ashimshrestha.info.np and engagement of digital marketing, SEO, graphic design, WordPress, and consulting services.";

export const Route = createFileRoute("/terms")({
  head: () =>
    buildPageHead({
      title: pageTitle,
      description: pageDescription,
      path: "/terms",
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "Terms & Conditions" },
      ]}
    >
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: "/terms",
            title: pageTitle,
            description: pageDescription,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms & Conditions", path: "/terms" },
          ]),
        ]}
      />

      <article className="studio-canvas border-b border-white/10 py-12 sm:py-18">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-base leading-relaxed text-zinc-200 sm:px-6 sm:text-lg lg:px-8">
          <h1 className="display-type text-[clamp(2.8rem,12vw,4.8rem)]">TERMS &amp; CONDITIONS</h1>
          <p className="font-mono text-xs text-zinc-300">Last updated: December 22, 2026</p>

          <ScrollFoldBlock>
            <section>
              <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                1. Informational Use
              </h2>
              <p className="mt-2">
                All articles, checklists, and portfolio examples published on{" "}
                <strong className="text-white">www.ashimshrestha.info.np</strong> are provided for
                general informational purposes. Individual project scopes, timelines, and fees are
                confirmed in writing before work begins.
              </p>
            </section>
          </ScrollFoldBlock>

          <ScrollFoldBlock>
            <section>
              <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                2. Search &amp; Marketing Outcomes
              </h2>
              <p className="mt-2">
                Search engine rankings (Google, Bing) and AI discovery citations depend on
                third-party algorithms and market competition. While we adhere strictly to ethical
                technical SEO, GEO, and paid advertising best practices, no specific #1 search
                position is guaranteed.
              </p>
            </section>
          </ScrollFoldBlock>

          <ScrollFoldBlock>
            <section>
              <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                3. Intellectual Property
              </h2>
              <p className="mt-2">
                Client logos and project previews displayed in the portfolio remain the property of
                their respective owners and are shown strictly to document completed collaborations.
              </p>
            </section>
          </ScrollFoldBlock>

          <ScrollFoldBlock>
            <section>
              <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">4. Contact</h2>
              <p className="mt-2">
                Questions regarding these terms may be sent to{" "}
                <a href={`mailto:${AUTHOR.email}`} className="text-[#f4e3a3] hover:underline">
                  {AUTHOR.email}
                </a>
                .
              </p>
            </section>
          </ScrollFoldBlock>
        </div>
      </article>
    </PageShell>
  );
}
