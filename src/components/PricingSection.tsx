import { Check, ArrowUpRight } from "lucide-react";

const pricingPackages = [
  {
    name: "Static / Starter",
    subtitle: "Ideal for small businesses & personal brands",
    price: "Contact Me",
    period: "Custom Quote",
    features: [
      "5-Page Responsive Web Development",
      "Essential On-Page SEO Setup",
      "Social Media Links & Contact Form",
      "Mobile & Tablet Optimization",
      "7-Day Delivery Timeline",
      "1 Month Free Maintenance",
    ],
    popular: false,
  },
  {
    name: "Growth / Business",
    subtitle: "Most popular for scaling businesses & e-commerce",
    price: "Contact Me",
    period: "Custom Quote",
    features: [
      "Full Custom Website or WooCommerce Store",
      "Meta Ads & Google Ads Setup",
      "Advanced SEO & Schema Markup",
      "GA4 & Conversion Tracking",
      "Logo & Graphic Design Kit",
      "14-Day Fast Delivery",
      "3 Months Priority Support",
    ],
    popular: true,
  },
  {
    name: "Enterprise / Sprint",
    subtitle: "Complete digital growth & tech execution",
    price: "Contact Me",
    period: "Custom Quote",
    features: [
      "Custom MERN / Next.js Web Application",
      "Full-Spectrum Meta & Google Ads Campaigns",
      "Complete Brand Identity & UI/UX System",
      "AI Chatbot & Automation Workflows",
      "Dedicated Project Lead & Strategy Sprints",
      "Unlimited Revisions",
      "6 Months Dedicated Partner Support",
    ],
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="border-b border-slate-200 bg-[#faf9f6] py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#2563eb]">
            08 / Engagement Models
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#0b1120] sm:text-4xl">
            Tailored growth packages.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Transparent scope tailored to your stage—from fast launch sites to full-funnel
            engineering and paid acquisition.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
          {pricingPackages.map((pkg) => {
            if (pkg.popular) {
              return (
                <div
                  key={pkg.name}
                  className="card-lift cinema-surface relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800 p-7 text-white shadow-xl shadow-slate-900/15"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2563eb] via-[#6366f1] to-[#f97316]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <h3 className="font-heading text-xl font-bold text-white">{pkg.name}</h3>
                      <span className="rounded-full bg-[#f97316] px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                        Most Popular
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-300">{pkg.subtitle}</p>

                    <div className="mt-6 flex items-baseline justify-between border-y border-white/10 py-4">
                      <span className="font-heading text-2xl font-bold text-white">
                        {pkg.price}
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-orange-300">
                        {pkg.period}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contact"
                    className="btn-press mt-8 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#2563eb] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-blue-600/30 hover:bg-[#1d4ed8]"
                  >
                    Request Custom Quote
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              );
            }

            return (
              <div
                key={pkg.name}
                className="card-lift flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7"
              >
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#0b1120]">{pkg.name}</h3>
                  <p className="mt-1.5 text-xs text-slate-600">{pkg.subtitle}</p>

                  <div className="mt-6 flex items-baseline justify-between border-y border-slate-100 py-4">
                    <span className="font-heading text-2xl font-bold text-[#0b1120]">
                      {pkg.price}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-600">
                      {pkg.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className="btn-press mt-8 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0b1120] hover:border-[#2563eb] hover:bg-blue-50/60 hover:text-[#2563eb]"
                >
                  Request Quote
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
