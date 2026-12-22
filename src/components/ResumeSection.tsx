import { useState } from "react";
import { CheckCircle2, MapPin } from "lucide-react";

type TabType = "experience" | "skills" | "education" | "certifications";

const experienceData = [
  {
    title: "Founder & Lead Tech Specialist",
    institute: "Digital Agency & Tech Consulting",
    period: "2022 – Present",
    location: "Damak, Nepal / Remote",
    current: true,
    description:
      "Leading custom web development projects, high-ROAS Meta & Google Ads strategies, SEO ranking roadmaps, and full-stack software delivery for 50+ clients.",
  },
  {
    title: "Content Analyzer & Digital Strategist",
    institute: "Media & Digital Content Operations",
    period: "2021 – 2023",
    location: "Remote / Nepal",
    description:
      "Analyzing content performance metrics, audience engagement trends, and sentiment signals to audit media campaigns, refine copy, and maximize ROI.",
  },
  {
    title: "Senior Digital Growth Marketer",
    institute: "E-Commerce & Brand Accelerator",
    period: "2020 – 2022",
    location: "Remote / Hybrid",
    description:
      "Managed $100K+ ad budgets across Meta Ads & Google Search Ads. Optimized conversion funnels, landing pages, and email automation flows achieving 4.5x average ROAS.",
  },
  {
    title: "WordPress & Frontend Engineer",
    institute: "Web Design & Development Firm",
    period: "2018 – 2020",
    location: "Nepal",
    description:
      "Built 35+ custom WordPress themes, WooCommerce stores, custom ACF Pro structures, speed optimizations, and responsive UI systems.",
  },
];

const skillsData = [
  { name: "WordPress & WooCommerce", level: 96, category: "Web Development", bar: "bg-[#2563eb]" },
  { name: "HTML5, CSS3, Tailwind CSS", level: 98, category: "Web Development", bar: "bg-sky-500" },
  { name: "React.js / Next.js / TypeScript", level: 92, category: "Web Development", bar: "bg-indigo-600" },
  { name: "Meta Ads (Facebook & Instagram)", level: 95, category: "Digital Marketing", bar: "bg-[#059669]" },
  { name: "Google Search & Shopping Ads", level: 92, category: "Digital Marketing", bar: "bg-emerald-500" },
  { name: "Technical SEO & Google Analytics 4", level: 90, category: "Growth & Analytics", bar: "bg-amber-500" },
  { name: "Graphic Design & UI/UX (Figma / Adobe)", level: 88, category: "Design", bar: "bg-[#f97316]" },
  { name: "Python & AI Automation / Workflows", level: 85, category: "Automation", bar: "bg-violet-600" },
];

const educationData = [
  {
    title: "Bachelor Degree in Information Technology",
    institute: "Purbanchal School of Science and Technology",
    period: "Bachelor Degree",
    location: "Biratnagar",
    description:
      "Higher degree focusing on Information Technology, software engineering, systems design, and applied computer science.",
  },
  {
    title: "Intermediate in Computer Science",
    institute: "Siddhartha Higher Secondary School",
    period: "Intermediate (+2)",
    location: "Damak, Jhapa District",
    description:
      "Higher secondary specialization in computer science, software logic, mathematics, and computing fundamentals.",
  },
  {
    title: "Computer Sub-Engineering",
    institute: "Himalayan Higher Secondary School",
    period: "Sub-Engineering",
    location: "Damak, Jhapa District",
    description:
      "Technical curriculum covering practical computer hardware, networking, programming logic, and applied systems.",
  },
];

const certificationsData = [
  {
    title: "Google Ads Search & Display Certified",
    institute: "Google Skillshop",
    period: "2023 – 2026",
    badge: "Verified",
    description:
      "Advanced certification in bid strategies, audience targeting, conversion tracking, and Search campaign architecture.",
  },
  {
    title: "Meta Certified Digital Marketing Associate",
    institute: "Meta Blueprint",
    period: "2022 – 2026",
    badge: "Verified",
    description:
      "Mastery in campaign creation, Pixel/CAPI tracking, A/B creative testing, and retargeting funnel architecture.",
  },
  {
    title: "Technical SEO & Schema Markup Specialist",
    institute: "Semrush Academy",
    period: "2023 – 2026",
    badge: "Certified",
    description:
      "Deep expertise in site health audits, Core Web Vitals optimization, crawl diagnostics, and structured data.",
  },
];

const tabs: { id: TabType; label: string }[] = [
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
];

export default function ResumeSection() {
  const [activeTab, setActiveTab] = useState<TabType>("experience");

  return (
    <section id="resume" className="border-b border-slate-200 bg-[#faf9f6] py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#ea580c]">
              06 / Background · 7+ Years
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#0b1120] sm:text-4xl">
              Track record, credentials &amp; skills.
            </h2>
          </div>

          <div role="tablist" aria-label="Resume sections" className="flex flex-wrap gap-1.5">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[#2563eb] text-white shadow-xs shadow-blue-600/25"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-[#2563eb]/40 hover:text-[#2563eb]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10">
          {activeTab === "experience" && (
            <div className="space-y-4">
              {experienceData.map((item) => (
                <div
                  key={item.title}
                  className="card-lift grid gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 sm:grid-cols-12 sm:items-start sm:p-7"
                >
                  <div className="sm:col-span-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                        item.current
                          ? "bg-blue-50 text-[#2563eb]"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {item.period}
                    </span>
                    <p className="mt-2 flex items-center gap-1 text-xs font-medium text-slate-500">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#f97316]" aria-hidden="true" />
                      {item.location}
                    </p>
                  </div>
                  <div className="border-slate-200 sm:col-span-9 sm:border-l sm:pl-6">
                    <h3 className="font-heading text-lg font-bold text-[#0b1120]">{item.title}</h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#2563eb]">{item.institute}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "skills" && (
            <div className="grid gap-4 md:grid-cols-2">
              {skillsData.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        {skill.category}
                      </span>
                      <h3 className="font-heading text-sm font-bold text-[#0b1120]">
                        {skill.name}
                      </h3>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#0b1120] tabular-nums">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${skill.bar}`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "education" && (
            <div className="grid gap-5 md:grid-cols-3">
              {educationData.map((item) => (
                <div
                  key={item.title}
                  className="card-lift flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono font-semibold text-[#2563eb]">
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <MapPin className="h-3 w-3 text-[#f97316]" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0b1120]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-slate-700">{item.institute}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "certifications" && (
            <div className="grid gap-5 md:grid-cols-3">
              {certificationsData.map((item) => (
                <div
                  key={item.title}
                  className="card-lift rounded-2xl border border-slate-200/90 bg-white p-6"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-slate-500">{item.period}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0b1120]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#2563eb]">{item.institute}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
