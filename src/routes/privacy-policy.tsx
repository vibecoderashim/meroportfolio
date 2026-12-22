import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import { AUTHOR, buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";

const pageTitle = "Privacy Policy | Ashim Shrestha";
const pageDescription =
  "Privacy Policy for www.ashimshrestha.info.np explaining how contact inquiries, WhatsApp messages, and website analytics data are handled transparently.";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    buildPageHead({
      title: pageTitle,
      description: pageDescription,
      path: "/privacy-policy",
    }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "Privacy Policy" },
      ]}
    >
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: "/privacy-policy",
            title: pageTitle,
            description: pageDescription,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        ]}
      />

      <article className="studio-canvas border-b border-white/10 py-12 sm:py-18">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-base leading-relaxed text-zinc-200 sm:px-6 sm:text-lg lg:px-8">
          <h1 className="display-type text-[clamp(2.8rem,12vw,4.8rem)]">PRIVACY POLICY</h1>
          <p className="font-mono text-xs text-zinc-300">Last updated: December 22, 2026</p>

          <ScrollFoldBlock>
            <section>
              <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                1. Information You Provide
              </h2>
              <p className="mt-2">
                When you submit a consultation inquiry or click to connect via WhatsApp or email on{" "}
                <strong className="text-white">www.ashimshrestha.info.np</strong>, you voluntarily
                provide details such as your name, email address, phone number, and project
                description. This information is used solely to respond to your inquiry and discuss
                potential services.
              </p>
            </section>
          </ScrollFoldBlock>

          <ScrollFoldBlock>
            <section>
              <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                2. Analytics &amp; Cookies
              </h2>
              <p className="mt-2">
                Where Google Analytics 4 (GA4) or Google Search Console telemetry is active,
                aggregate traffic data (such as page views, device categories, and conversion button
                clicks) is used strictly to improve website speed, content relevance, and user
                experience. We do not sell or rent personal contact details to third parties.
              </p>
            </section>
          </ScrollFoldBlock>

          <ScrollFoldBlock>
            <section>
              <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                3. External Links &amp; Video Embeds
              </h2>
              <p className="mt-2">
                External links (such as WhatsApp, Facebook, Instagram, LinkedIn, and YouTube videos
                loaded on click) are governed by the respective third-party platforms&apos; privacy
                policies.
              </p>
            </section>
          </ScrollFoldBlock>

          <ScrollFoldBlock>
            <section>
              <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                4. Contact Regarding Privacy
              </h2>
              <p className="mt-2">
                For any privacy or data removal request, email{" "}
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
