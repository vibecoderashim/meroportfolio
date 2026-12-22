import { useState } from "react";
import { Check, ArrowUpRight } from "lucide-react";
import Modal from "@/components/Modal";

export type ToolItem = {
  id: string;
  name: string;
  category: "web" | "marketing" | "seo" | "design" | "ai";
  categoryLabel: string;
  level: number;
  experience: string;
  tagline: string;
  description: string;
  features: string[];
};

const categoryStyles: Record<
  ToolItem["category"],
  { badge: string; bar: string; dot: string }
> = {
  web: {
    badge: "bg-blue-50 text-[#2563eb]",
    bar: "bg-[#2563eb]",
    dot: "bg-[#2563eb]",
  },
  marketing: {
    badge: "bg-emerald-50 text-emerald-700",
    bar: "bg-[#059669]",
    dot: "bg-[#059669]",
  },
  seo: {
    badge: "bg-amber-50 text-amber-800",
    bar: "bg-amber-500",
    dot: "bg-amber-500",
  },
  design: {
    badge: "bg-orange-50 text-[#ea580c]",
    bar: "bg-[#f97316]",
    dot: "bg-[#f97316]",
  },
  ai: {
    badge: "bg-violet-50 text-violet-700",
    bar: "bg-violet-600",
    dot: "bg-violet-600",
  },
};

const allTools: ToolItem[] = [
  {
    id: "react-next",
    name: "React.js & Next.js",
    category: "web",
    categoryLabel: "Web Dev",
    level: 95,
    experience: "6+ yrs",
    tagline: "Ultra-Fast Full-Stack React Architecture",
    description:
      "Engineering high-speed interactive web applications, SSR platforms, and custom UI components optimized for sub-second rendering.",
    features: [
      "Server-Side Rendering (SSR) & Static Site Generation (SSG)",
      "Tailwind CSS & GPU-accelerated micro-interactions",
      "API Route Proxying & Secure Token Storage",
      "Core Web Vitals Performance Score 95+",
    ],
  },
  {
    id: "wordpress-woo",
    name: "WordPress & WooCommerce",
    category: "web",
    categoryLabel: "CMS & E-Com",
    level: 98,
    experience: "7+ yrs",
    tagline: "Custom WooCommerce Stores & High-Converting Sites",
    description:
      "Building scalable e-commerce systems, custom PHP themes, Elementor Pro blocks, custom post types, and database speed tuning.",
    features: [
      "Custom WooCommerce Payment & Shipping Gateways",
      "Direct WhatsApp Instant Inquiry & Order Routing",
      "Redis Caching & Database Optimization",
      "Custom Plugin Development & ACF Pro Integration",
    ],
  },
  {
    id: "elementor-pro",
    name: "Elementor Pro",
    category: "web",
    categoryLabel: "CMS Builder",
    level: 96,
    experience: "6+ yrs",
    tagline: "Pixel-Perfect Custom Elementor Layouts",
    description:
      "Crafting bespoke Elementor Pro templates, dynamic loop grids, and lightweight responsive blocks without unnecessary bloat.",
    features: [
      "Custom Elementor Loop Grids & Dynamic Tags",
      "Header, Footer & Popup Builder Systems",
      "CSS Flexbox & Grid Container Optimization",
      "Lightweight Performance Tuning",
    ],
  },
  {
    id: "html5-css3",
    name: "HTML5 & Modern CSS3",
    category: "web",
    categoryLabel: "Core Web",
    level: 98,
    experience: "7+ yrs",
    tagline: "Semantic HTML5 Markup & Modern CSS Architecture",
    description:
      "Writing clean, accessible semantic HTML structure paired with CSS Grid, Flexbox, custom properties, and GPU-composited transitions.",
    features: [
      "Semantic SEO-Ready HTML Structures",
      "CSS Grid & Multi-Breakpoint Responsive Layouts",
      "GPU-Accelerated Keyframe & Transition Systems",
      "Cross-Browser Accessibility Standards",
    ],
  },
  {
    id: "tailwind-css",
    name: "Tailwind CSS",
    category: "web",
    categoryLabel: "Frontend UI",
    level: 98,
    experience: "5+ yrs",
    tagline: "Design Systems with Zero Runtime Overhead",
    description:
      "Building disciplined typography scales, consistent spacing tokens, responsive grids, and minimal compiled CSS bundles.",
    features: [
      "Minimal Purged Production CSS Footprint",
      "Consistent Design Tokens & Spacing Systems",
      "Responsive Touch Target Discipline",
      "Zero-Runtime Styling Performance",
    ],
  },
  {
    id: "meta-ads",
    name: "Meta Ads Manager & CAPI",
    category: "marketing",
    categoryLabel: "Paid Social",
    level: 96,
    experience: "5+ yrs",
    tagline: "Full-Funnel Facebook & Instagram Ads Scaling",
    description:
      "Managing $100K+ ad budgets with Server-Side Conversion API (CAPI), lookalike audiences, retargeting funnels, and reel creative testing.",
    features: [
      "Server-Side Conversion API (CAPI) & Pixel Setup",
      "A/B Creative Hook & Video Reel Testing",
      "High-Intent Retargeting & Lookalike Audiences",
      "Weekly ROAS Reporting & Account Scaling",
    ],
  },
  {
    id: "google-ads",
    name: "Google Search Ads & PPC",
    category: "marketing",
    categoryLabel: "Paid Search",
    level: 94,
    experience: "5+ yrs",
    tagline: "High-Intent Google Search & Performance Max",
    description:
      "Architecting Google Search & Performance Max campaigns with Quality Score optimization, bid guardrails, and negative keyword filtering.",
    features: [
      "High-Intent Keyword Bidding & Quality Score Tuning",
      "Performance Max & Shopping Feed Optimization",
      "Negative Keyword Mining & Budget Guardrails",
      "Conversion Value Tracking & Maximize ROAS Strategy",
    ],
  },
  {
    id: "mailchimp-email",
    name: "Mailchimp & Email Flows",
    category: "marketing",
    categoryLabel: "Email Automation",
    level: 90,
    experience: "4+ yrs",
    tagline: "Automated Lead Sequences & Retention Flows",
    description:
      "Designing responsive email templates, customer segmentation, welcome drip sequences, and abandoned cart recovery funnels.",
    features: [
      "Automated Welcome Drip & Nurture Sequences",
      "E-Commerce Abandoned Cart Recovery Flows",
      "Audience Segmentation & Tagging Rules",
      "A/B Subject Line & Open Rate Optimization",
    ],
  },
  {
    id: "semrush-seo",
    name: "Semrush & Technical SEO",
    category: "seo",
    categoryLabel: "SEO Auditing",
    level: 92,
    experience: "5+ yrs",
    tagline: "Technical SEO Audits & Rank #1 Growth Roadmaps",
    description:
      "Ranking businesses in Google organic search with competitor gap analysis, structured schema markup, and local GBP optimization.",
    features: [
      "Keyword Research & Search Intent Mapping",
      "Technical Core Web Vitals & Schema Integration",
      "Local Google Business Profile Ranking & Citations",
      "Organic Backlink Audits & Competitor Gap Analysis",
    ],
  },
  {
    id: "ga4-gtm",
    name: "Google Analytics 4 & GTM",
    category: "seo",
    categoryLabel: "Analytics",
    level: 94,
    experience: "5+ yrs",
    tagline: "Conversion Event Tracking & Funnel Attribution",
    description:
      "Deploying custom GTM event tags, GA4 e-commerce funnels, cross-domain tracking, and Looker Studio performance dashboards.",
    features: [
      "GA4 E-Commerce Event & Purchase Tracking",
      "Google Tag Manager Custom DataLayers",
      "Cross-Domain & Form Submission Attribution",
      "Real-Time Looker Studio Executive Reports",
    ],
  },
  {
    id: "figma-design",
    name: "Figma & UI/UX Systems",
    category: "design",
    categoryLabel: "UI/UX",
    level: 92,
    experience: "6+ yrs",
    tagline: "Interactive Prototypes & Brand Style Guides",
    description:
      "Designing conversion-focused UI/UX layouts, wireframes, component systems, logos, and marketing collaterals.",
    features: [
      "Interactive High-Fidelity UI Prototypes",
      "Brand Style Guides & Logo Vector Systems",
      "Social Media Ad Creatives & Packaging Mockups",
      "Responsive Layout Grids & Typography Pairs",
    ],
  },
  {
    id: "adobe-photoshop",
    name: "Adobe Photoshop",
    category: "design",
    categoryLabel: "Graphics",
    level: 90,
    experience: "6+ yrs",
    tagline: "Product Retouching & High-CTR Ad Banners",
    description:
      "Editing product photography, promotional banners, social media graphics, and color-graded visual campaigns.",
    features: [
      "E-Commerce Product Retouching & Lighting",
      "High-CTR Social Media Ad Banners",
      "Multi-Layer Compositing & Cleanup",
      "Color Grading & Typography Layouts",
    ],
  },
  {
    id: "adobe-illustrator",
    name: "Adobe Illustrator",
    category: "design",
    categoryLabel: "Vector",
    level: 88,
    experience: "5+ yrs",
    tagline: "Vector Logos, Icons & Brand Identity Systems",
    description:
      "Crafting scalable vector logos, custom icons, print collateral, billboards, and clean SVG artwork for the web.",
    features: [
      "Vector Logo Design & Scalable Icons",
      "Print Packaging, Flyers & Billboards",
      "Brand Style Guides & Custom Marks",
      "Clean Production-Ready SVG Exports",
    ],
  },
  {
    id: "canva-pro",
    name: "Canva Pro",
    category: "design",
    categoryLabel: "Creative Ops",
    level: 95,
    experience: "5+ yrs",
    tagline: "Rapid Social Creative & Pitch Decks",
    description:
      "Producing high-volume marketing banners, Instagram reels, ad templates, and client presentation decks.",
    features: [
      "Rapid Social Media Creative Production",
      "Short-Form Reel & Story Video Templates",
      "Brand Kit Maintenance & Shared Libraries",
      "Client Presentation Decks & PDF Guides",
    ],
  },
  {
    id: "chatgpt-openai",
    name: "ChatGPT & OpenAI API",
    category: "ai",
    categoryLabel: "AI Workflows",
    level: 94,
    experience: "3+ yrs",
    tagline: "AI Assistants, Copy Systems & API Integration",
    description:
      "Leveraging structured prompting and OpenAI APIs for conversion copy workflows, SEO research, and smart customer support.",
    features: [
      "Structured Ad & Landing Page Copy Workflows",
      "Custom Knowledge-Base Assistants",
      "OpenAI API Integration for Web Apps",
      "Automated Content QA & Structuring",
    ],
  },
  {
    id: "ai-gemini",
    name: "Gemini AI & Python",
    category: "ai",
    categoryLabel: "AI Agents",
    level: 90,
    experience: "3+ yrs",
    tagline: "AI Agents & Autonomous Workflow Pipelines",
    description:
      "Integrating Gemini AI workflows, automated messaging pipelines, and Python automation scripts to streamline business operations.",
    features: [
      "Custom Gemini Prompting & Agent Pipelines",
      "WhatsApp & Email Lead Qualification Flows",
      "Python Data Extraction & Webhook Scripts",
      "Automated CRM Sync & Reporting",
    ],
  },
  {
    id: "zapier-make",
    name: "Zapier & Automation",
    category: "ai",
    categoryLabel: "Integrations",
    level: 92,
    experience: "4+ yrs",
    tagline: "Cross-App Data Sync & Real-Time Lead Routing",
    description:
      "Connecting CRMs, ad lead forms, email platforms, and spreadsheets into zero-friction automated revenue pipelines.",
    features: [
      "Meta Instant Form to CRM Real-Time Sync",
      "Automated WhatsApp & Email Lead Alerts",
      "Google Sheets & Database Auto-Population",
      "Multi-Step Conditional Routing Logic",
    ],
  },
];

const categoryTabs = [
  { id: "all", label: "All Stack" },
  { id: "web", label: "Web Dev" },
  { id: "marketing", label: "Paid Ads" },
  { id: "seo", label: "SEO & Analytics" },
  { id: "design", label: "Design" },
  { id: "ai", label: "AI & Automation" },
] as const;

export default function ToolsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedTool, setSelectedTool] = useState<ToolItem | null>(null);

  const filteredTools =
    activeCategory === "all" ? allTools : allTools.filter((t) => t.category === activeCategory);

  return (
    <section id="tools" className="border-b border-slate-200 bg-[#faf9f6] py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#ea580c]">
              02 / Technical Stack
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#0b1120] sm:text-4xl">
              Tools &amp; platforms I ship with daily.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter tools by category"
            className="flex flex-wrap gap-1.5"
          >
            {categoryTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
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

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => {
            const style = categoryStyles[tool.category];
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setSelectedTool(tool)}
                className="card-lift group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${style.badge}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
                      {tool.categoryLabel}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-slate-500">
                      {tool.experience}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-base font-bold text-[#0b1120] group-hover:text-[#2563eb] transition-colors">
                    {tool.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {tool.tagline}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span>Proficiency</span>
                    <span className="font-bold text-[#0b1120]">{tool.level}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${style.bar}`}
                      style={{ width: `${tool.level}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Modal
        open={!!selectedTool}
        onClose={() => setSelectedTool(null)}
        title={selectedTool?.name}
        maxWidthClass="max-w-lg"
      >
        {selectedTool && (
          <div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span
                className={`rounded-full px-2.5 py-0.5 font-semibold uppercase ${
                  categoryStyles[selectedTool.category].badge
                }`}
              >
                {selectedTool.categoryLabel}
              </span>
              <span className="text-slate-500">{selectedTool.experience} experience</span>
            </div>
            <h3 className="mt-2 font-heading text-2xl font-bold text-[#0b1120]">
              {selectedTool.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {selectedTool.description}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5">
              {selectedTool.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex justify-end gap-2.5 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setSelectedTool(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelectedTool(null)}
                className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
              >
                Discuss a Project
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
