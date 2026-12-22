import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Search,
  TrendingUp,
  Zap,
  Layout,
  Code2,
  BarChart3,
  Palette,
} from "lucide-react";
import Modal from "@/components/Modal";

type Service = {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  tag: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  tagStyle: string;
  deliverables: string[];
  featured?: boolean;
};

const featureServices: Service[] = [
  {
    id: "seo",
    num: "01",
    title: "Technical & Local SEO",
    subtitle: "Search Engine Optimization & Visibility",
    tag: "Most Requested",
    featured: true,
    icon: Search,
    iconBg: "bg-blue-500/20 text-blue-300 border border-blue-400/30",
    tagStyle: "bg-[#f97316] text-white",
    desc: "Technical SEO, Core Web Vitals tuning, structured schema markup, local Google Business ranking, and keyword architecture that compounds organic leads month after month.",
    deliverables: [
      "Technical SEO & Core Web Vitals Optimization",
      "On-Page SEO & Structured Schema Markup",
      "Local SEO & Google Business Profile Ranking",
      "In-Depth Keyword Research & Intent Mapping",
      "Search Visibility & Topical Content Strategy",
    ],
  },
  {
    id: "google-ads",
    num: "02",
    title: "Google Ads & PPC",
    subtitle: "High-Intent Traffic & Qualified Leads",
    tag: "Paid Search",
    icon: TrendingUp,
    iconBg: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    tagStyle: "bg-emerald-50 text-emerald-700",
    desc: "Search, Shopping, and Performance Max campaigns engineered to capture buyers at peak search intent with clean conversion tracking.",
    deliverables: [
      "Google Search Ads & Shopping Campaigns",
      "Performance Max (PMax) Campaign Setup",
      "Keyword Bidding & Negative Keyword Mining",
      "Conversion Tracking & GA4 Integration",
      "Weekly ROAS Reporting & Scaling",
    ],
  },
  {
    id: "meta-ads",
    num: "03",
    title: "Meta Ads (FB & IG)",
    subtitle: "Audience Targeting & Full-Funnel Conversions",
    tag: "Paid Social",
    icon: Zap,
    iconBg: "bg-violet-50 text-violet-700 border border-violet-200",
    tagStyle: "bg-violet-50 text-violet-700",
    desc: "Facebook and Instagram ad funnels powered by server-side CAPI tracking, reel creative testing, and retargeting sequences.",
    deliverables: [
      "Targeted Audience Mining & Custom Audiences",
      "High-Converting Video Reel & Carousel Ad Creatives",
      "Full-Funnel Lead Generation & Retargeting",
      "Server-Side Conversion API (CAPI) Integration",
      "A/B Creative Testing & Scale Management",
    ],
  },
  {
    id: "wordpress-dev",
    num: "04",
    title: "WordPress & WooCommerce",
    subtitle: "Fast, Responsive & SEO-Ready CMS Builds",
    tag: "CMS & Store",
    icon: Layout,
    iconBg: "bg-sky-50 text-sky-700 border border-sky-200",
    tagStyle: "bg-sky-50 text-sky-700",
    desc: "Lightweight custom WordPress websites and WooCommerce stores engineered for sub-1.5s load times and effortless team editing.",
    deliverables: [
      "Bespoke WordPress & WooCommerce Development",
      "Lightweight Theme Customization & Elementor Pro",
      "SEO-Friendly URL Architecture & Clean Schema",
      "Speed Optimization (Sub-1.5s Load Time)",
      "Security Hardening & Automated Backup Systems",
    ],
  },
  {
    id: "web-dev",
    num: "05",
    title: "Full-Stack Web Dev",
    subtitle: "Modern Custom React & SSR Solutions",
    tag: "Engineering",
    icon: Code2,
    iconBg: "bg-blue-50 text-[#2563eb] border border-blue-200",
    tagStyle: "bg-blue-50 text-[#2563eb]",
    desc: "Custom React, Next.js, and SSR web applications combining sub-second speed, crisp interfaces, and built-in SEO foundations.",
    deliverables: [
      "Custom React, Next.js & Full-Stack Development",
      "Mobile-First Responsive Layouts & UX Architecture",
      "High-Converting Landing Pages & Funnels",
      "API Integration & Dynamic Database Systems",
      "Clean Maintainable Code & Long-Term Scalability",
    ],
  },
  {
    id: "analytics-opt",
    num: "06",
    title: "Analytics & CRO",
    subtitle: "Data-Driven Attribution & Conversion Tracking",
    tag: "Analytics",
    icon: BarChart3,
    iconBg: "bg-amber-50 text-amber-700 border border-amber-200",
    tagStyle: "bg-amber-50 text-amber-800",
    desc: "GA4, Google Tag Manager, and Looker Studio dashboards showing exactly which channels, ads, and pages drive sales.",
    deliverables: [
      "Google Analytics 4 (GA4) & Tag Manager Setup",
      "Conversion Funnel Tracking & User Behavior Audits",
      "ROAS & Cost Per Acquisition (CPA) Dashboards",
      "Conversion Rate Optimization (CRO)",
      "Data-Backed Growth Recommendations",
    ],
  },
  {
    id: "branding-design",
    num: "07",
    title: "Brand Identity & Design",
    subtitle: "Visual Systems, Logos & Ad Creatives",
    tag: "Brand Design",
    icon: Palette,
    iconBg: "bg-orange-50 text-[#ea580c] border border-orange-200",
    tagStyle: "bg-orange-50 text-[#ea580c]",
    desc: "Cohesive brand guidelines, logos, social media graphics, and high-CTR ad creatives that make your business instantly recognizable.",
    deliverables: [
      "Primary Logo Design & Brand Guidelines",
      "Color Palettes, Typography & Visual Systems",
      "Social Media Graphics & Ad Creatives",
      "Marketing Collaterals & Packaging Design",
      "Consistent Professional Brand Identity",
    ],
  },
];

const growthSteps = [
  { step: "01", name: "Strategy", dot: "bg-blue-400" },
  { step: "02", name: "Branding", dot: "bg-orange-400" },
  { step: "03", name: "Website", dot: "bg-sky-400" },
  { step: "04", name: "SEO", dot: "bg-emerald-400" },
  { step: "05", name: "Advertising", dot: "bg-violet-400" },
  { step: "06", name: "Analytics", dot: "bg-amber-400" },
  { step: "07", name: "Conversion", dot: "bg-rose-400" },
  { step: "08", name: "Growth", dot: "bg-emerald-400" },
];

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="features" className="border-b border-slate-200 bg-white py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#2563eb]">
              01 / Services &amp; Capabilities
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#0b1120] sm:text-4xl">
              Marketing &amp; engineering built to work together.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Click any service below to inspect exact deliverables. Every discipline feeds directly
            into acquisition, speed, and conversion.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featureServices.map((service) => {
            const Icon = service.icon;
            if (service.featured) {
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="card-lift cinema-surface group flex flex-col justify-between rounded-2xl border border-slate-800 p-7 text-left text-white md:col-span-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${service.iconBg}`}
                        >
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-semibold text-slate-400">
                          {service.num}
                        </span>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${service.tagStyle}`}
                      >
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-2xl font-bold text-white sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300">
                      {service.desc}
                    </p>

                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {service.deliverables.slice(0, 4).map((d) => (
                        <li key={d} className="flex items-center gap-2 text-xs text-slate-200">
                          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-xs text-slate-400">
                      {service.deliverables.length} core deliverables
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange-400 group-hover:text-orange-300">
                      Inspect Scope
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              );
            }

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setSelectedService(service)}
                className="card-lift group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 text-left hover:border-[#2563eb]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${service.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${service.tagStyle}`}
                    >
                      {service.tag}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-400">
                      {service.num}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#0b1120] group-hover:text-[#2563eb] transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.desc}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <span className="text-xs font-medium text-slate-500">
                    {service.deliverables.length} deliverables
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0b1120] group-hover:text-[#2563eb]">
                    Details
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Contrast Integrated 8-Step Growth Ribbon */}
        <div className="cinema-surface mt-10 rounded-2xl border border-slate-800 p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-400">
                Integrated Growth Framework
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-white sm:text-2xl">
                Full Stack Digital Marketing Approach
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
              Every channel connects into one measurable system—from positioning and speed to
              traffic and conversion.
            </p>
          </div>

          <ol className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
            {growthSteps.map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-center transition-colors hover:border-blue-400/40 hover:bg-white/10"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-300">
                  <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} aria-hidden="true" />
                  {item.step}
                </span>
                <span className="mt-1 block text-xs font-semibold text-white">{item.name}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Service Deliverables Modal */}
      <Modal
        open={!!selectedService}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title}
        maxWidthClass="max-w-lg"
      >
        {selectedService && (
          <div>
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-[#2563eb]">
              {selectedService.num} · {selectedService.tag}
            </span>
            <h3 className="mt-2 font-heading text-2xl font-bold text-[#0b1120]">
              {selectedService.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{selectedService.desc}</p>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                Key Deliverables &amp; Outcomes
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-2.5 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <a
                href={`https://wa.me/9779815904119?text=${encodeURIComponent(
                  `Hi Ashim, I'm interested in your ${selectedService.title} service.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2563eb] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
              >
                Start Project on WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
