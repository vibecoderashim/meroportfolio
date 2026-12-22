import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Globe, Mail, Phone, Send, Copy, CheckCircle2, MapPin } from "lucide-react";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import AeoFaqSection from "@/components/AeoFaqSection";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";
import {
  AUTHOR,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildWebPageSchema,
} from "@/lib/seo";
import { servicesData } from "@/data/services";
import { trackConversion } from "@/lib/analytics";

const pageTitle = "Contact & Consultation | Hire Ashim Shrestha in Nepal";
const pageDescription =
  "Contact Ashim Shrestha for Digital Marketing, SEO, GEO/AEO, Graphic Design, Video Production, WordPress Development, or Business Growth Consulting in Nepal via WhatsApp, email, or phone.";

const contactFaqs = [
  {
    question: "How quickly does Ashim Shrestha respond to project inquiries?",
    answer:
      "WhatsApp inquiries (+977 9815904119) and emails (ashimshresthamail@gmail.com) typically receive a reply within the same business day.",
  },
  {
    question: "Do you work with clients outside Damak and Jhapa?",
    answer:
      "Yes—I work seamlessly with clients across Kathmandu, Biratnagar, Itahari, Birtamod, Pokhara, Butwal, and international remote businesses.",
  },
];

export const Route = createFileRoute("/contact")({
  head: () =>
    buildPageHead({
      title: pageTitle,
      description: pageDescription,
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: servicesData[0].name,
    message: "",
  });

  const handleCopy = () => {
    navigator.clipboard.writeText("+9779815904119");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    trackConversion("contact_form_submit", { service: form.service });

    const waText = [
      "*Consultation Request — www.ashimshrestha.info.np*",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "N/A"}`,
      `Service: ${form.service}`,
      `Details: ${form.message}`,
    ].join("\n");

    window.open(
      `https://wa.me/${AUTHOR.whatsappNumber}?text=${encodeURIComponent(waText)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  };

  return (
    <PageShell
      breadcrumbs={[
        { name: "Home", to: "/" },
        { name: "Contact & Consultation" },
      ]}
    >
      <JsonLd
        graph={[
          buildWebPageSchema({
            path: "/contact",
            title: pageTitle,
            description: pageDescription,
            type: "ContactPage",
          }),
          buildFaqSchema(contactFaqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact & Consultation", path: "/contact" },
          ]),
        ]}
      />

      <section className="studio-canvas border-b border-white/10 py-12 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3]">
            Direct Consultation · Nepal &amp; Remote
          </p>
          <h1 className="display-type mt-2 text-[clamp(3rem,14vw,6.2rem)]">
            CONTACT &amp; CONSULTATION
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            Tell me about your website, SEO, social media, paid ads, or business growth objectives
            and I&apos;ll help map out a clear, realistic execution plan.
          </p>

          <ScrollFoldBlock className="mt-10">
            <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Direct Channels */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-5">
                <a
                  href={`mailto:${AUTHOR.email}`}
                  onClick={() => trackConversion("email_click", { source: "contact_page" })}
                  className="group flex items-center gap-3.5"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white group-hover:border-[#f4e3a3] group-hover:text-[#f4e3a3]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase text-zinc-400">
                      Email
                    </span>
                    <span className="block break-all font-heading text-base font-medium text-white group-hover:text-[#f4e3a3]">
                      {AUTHOR.email}
                    </span>
                  </div>
                </a>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] uppercase text-zinc-400">
                        Phone / WhatsApp
                      </span>
                      <div className="font-heading text-base font-medium text-white">
                        <a
                          href={`tel:${AUTHOR.phonePrimary}`}
                          onClick={() => trackConversion("phone_click", { source: "contact_page" })}
                          className="hover:text-[#f4e3a3]"
                        >
                          9815904119
                        </a>
                        <span className="mx-1.5 text-zinc-500">/</span>
                        <a
                          href={`tel:${AUTHOR.phoneSecondary}`}
                          onClick={() => trackConversion("phone_click", { source: "contact_page" })}
                          className="hover:text-[#f4e3a3]"
                        >
                          9824923352
                        </a>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-white/20 px-3 py-1 font-mono text-[11px] text-zinc-300 hover:border-[#f4e3a3] hover:text-[#f4e3a3]"
                  >
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    {copiedPhone ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-zinc-400">
                      Base &amp; Service Markets
                    </span>
                    <p className="text-sm font-medium text-white">Damak, Jhapa, Nepal</p>
                    <p className="text-xs text-zinc-400">
                      Kathmandu · Biratnagar · Itahari · Birtamod · Pokhara · Butwal
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white">
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-zinc-400">
                      Official Website
                    </span>
                    <p className="text-sm font-medium text-white">www.ashimshrestha.info.np</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4 text-xs">
                  <a
                    href={AUTHOR.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#f4e3a3]"
                  >
                    <FacebookIcon className="h-4 w-4 text-[#1877F2]" />
                    fb/ashimshrestha.np
                  </a>
                  <a
                    href={AUTHOR.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#f4e3a3]"
                  >
                    <InstagramIcon className="h-4 w-4 text-pink-400" />
                    ashimshrestha.np
                  </a>
                  <a
                    href={AUTHOR.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#f4e3a3]"
                  >
                    <LinkedinIcon className="h-4 w-4 text-sky-400" />
                    in/ashimshrestha.np
                  </a>
                </div>
              </div>
            </div>

            {/* Structured Project Inquiry Form */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" aria-hidden="true" />
                  <h2 className="mt-4 font-heading text-2xl font-bold text-white">
                    Inquiry Ready on WhatsApp
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
                    Your consultation details were formatted and opened in WhatsApp for direct
                    follow-up.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        service: servicesData[0].name,
                        message: "",
                      });
                    }}
                    className="pdf-pill mt-6 min-h-[44px] px-6 py-2.5 text-xs font-bold uppercase tracking-wider"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-heading text-xl font-bold text-white">
                    Request a Project Consultation
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="block font-mono text-[11px] uppercase text-zinc-400"
                      >
                        Full Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-1.5 h-12 w-full rounded-xl border border-white/15 bg-black/30 px-3.5 text-base text-white placeholder:text-zinc-500 focus:border-[#f4e3a3] focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-phone"
                        className="block font-mono text-[11px] uppercase text-zinc-400"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+977 98XXXXXXXX"
                        className="mt-1.5 h-12 w-full rounded-xl border border-white/15 bg-black/30 px-3.5 text-base text-white placeholder:text-zinc-500 focus:border-[#f4e3a3] focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="c-email"
                        className="block font-mono text-[11px] uppercase text-zinc-400"
                      >
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="mt-1.5 h-12 w-full rounded-xl border border-white/15 bg-black/30 px-3.5 text-base text-white placeholder:text-zinc-500 focus:border-[#f4e3a3] focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-service"
                        className="block font-mono text-[11px] uppercase text-zinc-400"
                      >
                        Service Needed
                      </label>
                      <select
                        id="c-service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="mt-1.5 h-12 w-full rounded-xl border border-white/15 bg-[#141518] px-3.5 text-base text-white focus:border-[#f4e3a3] focus:outline-none sm:text-sm"
                      >
                        {servicesData.map((s) => (
                          <option key={s.slug} value={s.name}>
                            {s.shortTitle}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="c-message"
                      className="block font-mono text-[11px] uppercase text-zinc-400"
                    >
                      Project Goals &amp; Timeline *
                    </label>
                    <textarea
                      id="c-message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your business, website URL (if any), and growth goals..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-white/15 bg-black/30 p-3.5 text-base text-white placeholder:text-zinc-500 focus:border-[#f4e3a3] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="submit"
                      className="btn-press inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#f4e3a3] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#141518] hover:bg-white sm:text-sm"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Consultation Request
                    </button>
                    <a
                      href={`https://wa.me/${AUTHOR.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackConversion("whatsapp_click", { source: "contact_form" })}
                      className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500/10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 sm:text-sm"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Direct WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
            </div>
          </ScrollFoldBlock>
        </div>
      </section>

      <AeoFaqSection eyebrow="Consultation FAQ" heading="BEFORE WE TALK" items={contactFaqs} />
    </PageShell>
  );
}
