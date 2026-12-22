import { useState } from "react";
import { ArrowUpRight, Heart, Check } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import Modal from "@/components/Modal";

type BrandOverview = {
  parentCompany: string;
  tagline: string;
  sloganFocus: string;
  category: string;
  targetAudience: string;
  positioning: string;
};

type ContentPillar = {
  title: string;
  tag: string;
  desc: string;
};

type StrategyAnalysisSection = {
  title: string;
  items: { label: string; text: string }[];
};

type Project = {
  id: string;
  title: string;
  category: string;
  badge: string;
  badgeStyle: string;
  stageBg: string;
  likes: number;
  mediaBase: string;
  mediaWidth: number;
  mediaHeight: number;
  client: string;
  tech: string[];
  description: string;
  results: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  brandOverview?: BrandOverview;
  contentPillars?: ContentPillar[];
  strategyAnalysis?: StrategyAnalysisSection[];
};

const projects: Project[] = [
  {
    id: "hello-sunflower-oil",
    title: "Hello Sunflower Oil (Nepal) — Content Strategy & Social Planning",
    category: "Content Strategy",
    badge: "Content Strategy",
    badgeStyle: "bg-amber-50 text-amber-800 border border-amber-200",
    stageBg: "bg-gradient-to-br from-amber-50 via-orange-50/70 to-yellow-50",
    likes: 980,
    mediaBase: "/media/portfolio/hello-sunflower-oil",
    mediaWidth: 800,
    mediaHeight: 800,
    client: "Pashupati Khadya Tel Udyog Pvt. Ltd.",
    tech: [
      "Content Strategy",
      "Social Content Pillars",
      "FMCG Marketing",
      "Brand Positioning",
      "Influencer Outreach",
      "Consumer Education",
    ],
    description:
      "A strategic multi-layered content creation framework and market positioning plan for Hello Sunflower Oil in Nepal, building long-term consumer trust, top-of-mind brand recall, and market differentiation.",
    results: "4 Core Content Pillars scaling brand authority & cultural recall across Nepal",
    metrics: [
      { label: "Content Pillars", value: "4 Frameworks" },
      { label: "Market Segment", value: "FMCG Oil" },
      { label: "Core Promise", value: "Health & Pride" },
      { label: "Audience", value: "Nepali Families" },
    ],
    deliverables: [
      "Brand Overview & Market Positioning Architecture",
      "4-Tier Social Content Pillar Framework (Health, Culture, Influencer, Utility)",
      "Cultural & Seasonal Integration (Monsoon foods: Sel Roti, Kothe Momo, Aloo Chop)",
      "Food Blogger & Creator Collaborations (Suzu Bhatta, Maya Yogi)",
      "Health & Wellness Educational Positioning ('Skincare starts in the kitchen')",
      "Recipe Showcases & Myth-Busting Content Funnel",
    ],
    brandOverview: {
      parentCompany: "Pashupati Khadya Tel Udyog Pvt. Ltd.",
      tagline: '"Say Hello to good health!" / "Pure goodness, naturally."',
      sloganFocus:
        '"मेरो देश मेरो उत्पादन" ("My Country, My Product" — emphasizing national pride & local manufacturing)',
      category: "FMCG / Edible Oils (Refined Sunflower Oil)",
      targetAudience:
        "Urban and semi-urban Nepali households, primary family decision-makers (homemakers/parents), food enthusiasts, and health-conscious consumers.",
      positioning:
        "In a competitive edible oil market dominated by both domestic brands and imported products, Hello Sunflower Oil positions itself as a light, healthy, premium, yet culturally grounded home-cooking companion.",
    },
    contentPillars: [
      {
        title: "Health & Wellness Messaging",
        tag: "PILLAR 01",
        desc: "Focuses on Vitamin E, Omega-6 fatty acids, heart-smart benefits, and digestibility ('light on the stomach'). Extends benefits to skincare ('Skincare starts in the kitchen') and myth-busting edible fat misconceptions.",
      },
      {
        title: "Cultural & Seasonal Integration",
        tag: "PILLAR 02",
        desc: "Aligns closely with Nepali weather, festivals, and food culture. Highlights localized monsoon comfort foods (Sel Roti, Kothe Momo, Aloo Chop) and emotional appeals ('Mother's love in every meal').",
      },
      {
        title: "Influencer & Creator Integration",
        tag: "PILLAR 03",
        desc: "Cross-posts and reshares content from popular local food bloggers (Suzu Bhatta, Maya Yogi). Features authentic recipes (Mutton Curry, Chicken Gravy, Pani Puri) showcasing oil performance & taste.",
      },
      {
        title: "Educational & Utility Tips",
        tag: "PILLAR 04",
        desc: "Actionable kitchen utility advice, oil storage tips, smoke point guidance, and smart portion awareness for everyday healthy home cooking.",
      },
    ],
    strategyAnalysis: [
      {
        title: "A. Health & Wellness Positioning",
        items: [
          {
            label: "Key Messaging",
            text: "Focuses on Vitamin E, Omega-6 fatty acids, heart-smart benefits, and digestibility ('light on the stomach').",
          },
          {
            label: "Unique Angles",
            text: "Extends health benefits beyond basic nutrition to wellness themes—such as skincare benefits ('Skincare starts in the kitchen' via Omega-6) and heart health for long-term family care.",
          },
          {
            label: "Educational / Myth-Busting",
            text: "Addresses misconceptions about edible fats by highlighting unsaturated fat composition.",
          },
        ],
      },
      {
        title: "B. Cultural & Seasonal Relevance",
        items: [
          {
            label: "Local Context",
            text: "Aligns closely with Nepali weather, festivals, and food culture. During the monsoon season, posts highlight localized comfort foods like Sel Roti, Kothe Momo, and Aloo Chop.",
          },
          {
            label: "Emotional Appeals",
            text: "Leverages themes of motherly affection, family gatherings, and home-cooked warmth ('Mother's love in every meal').",
          },
        ],
      },
      {
        title: "C. Influencer & Creator Integration",
        items: [
          {
            label: "Food Blogger Partnerships",
            text: "Cross-posts and reshares content from popular local food bloggers and content creators (e.g., Suzu Bhatta, Maya Yogi).",
          },
          {
            label: "Recipe Showcases",
            text: "Features everyday dishes (Mutton Curry, Chicken Gravy, Pani Puri) to demonstrate oil performance, clarity, and taste enhancement in authentic Nepali recipes.",
          },
        ],
      },
    ],
  },
  {
    id: "puset-purbanchal-university",
    title: "PUSET / PUSAT Biratnagar — Content Strategy & Graphic Design",
    category: "Content Strategy",
    badge: "Content & Design",
    badgeStyle: "bg-blue-50 text-[#2563eb] border border-blue-200",
    stageBg: "bg-gradient-to-br from-blue-50 via-indigo-50/70 to-sky-50",
    likes: 950,
    mediaBase: "/media/portfolio/purbanchal-university",
    mediaWidth: 250,
    mediaHeight: 250,
    client: "PUSAT / PUSET (Purbanchal University School of Engineering, Science & Technology)",
    tech: [
      "Content Strategy",
      "Graphic Design Systems",
      "Digital Marketing Analysis",
      "Enrollment Campaigns",
      "Notice Board Model",
      "Tech Bootcamp Promo",
    ],
    description:
      "A comprehensive digital marketing framework, content strategy planning, and graphic design execution for PUSET / PUSAT Biratnagar, combining administrative notice dissemination, hands-on skill bootcamp campaigns, and student enrollment growth.",
    results: "4-Tier Digital Content Pillars & Elevated Institutional Brand Trust in Eastern Nepal",
    metrics: [
      { label: "Content Pillars", value: "4 Pillars" },
      { label: "Location", value: "Biratnagar" },
      { label: "Core Programs", value: "BIT, BCA, AI" },
      { label: "Audience", value: "+2 & Tech Students" },
    ],
    deliverables: [
      "Institutional Brand Overview & Digital Strategy Architecture",
      "4-Tier Content Pillar Framework (Notices, Bootcamps, Admissions, Routines)",
      "Graphic Design Assets for Hands-on Technical Bootcamps (Full Stack, Python AI, Cybersecurity)",
      "Notice Board Communication Model for High Daily Active Engagement",
      "Academic Enrollment & Course Diversity Promotion (B.Tech in Artificial Intelligence)",
      "Visual Collateral Design for Campus Workshops & Certification Ceremonies",
    ],
    brandOverview: {
      parentCompany: "Purbanchal University (PU) — Constituent School",
      tagline: '"Affordable, Government-Standard Technical Education"',
      sloganFocus: '"PUSAT / PUSET — Central Campus Biratnagar (Eastern Nepal)"',
      category: "Higher Education / Science, Engineering & Technology",
      targetAudience:
        "High school graduates (+2 Science/Management with Math), diploma holders, tech professionals, and parents seeking accredited university-level technical education in Eastern Nepal.",
      positioning:
        "As a constituent school of a major public university in Nepal, PUSAT/PUSET holds significant credibility for providing affordable, government-standard technical education, practical industry bootcamps, and cutting-edge tech degrees like B.Tech in AI.",
    },
    contentPillars: [
      {
        title: "Operational Notices & Announcements",
        tag: "PILLAR 01",
        desc: "High-frequency administrative communication using official scanned PDF notices, exam schedules, re-totaling results, and university directives to drive daily active checks.",
      },
      {
        title: "Hands-on Skill-Building Bootcamps",
        tag: "PILLAR 02",
        desc: "Specialized short-term technical bootcamps featuring 15-Day Full Stack Web Dev, 10-Day Python for AI (Data, Language & Vision), and Cybersecurity & Ethical Hacking workshops.",
      },
      {
        title: "Admission & Enrollment Campaigns",
        tag: "PILLAR 03",
        desc: "High-converting graphic design banners and digital campaigns promoting undergraduate (BIT, BCA-IT, B.Tech in AI) and postgraduate (MCA, PGDCA-IT) admissions.",
      },
      {
        title: "Academic & Examination Routine Posts",
        tag: "PILLAR 04",
        desc: "Structured, clean graphic templates for routine exam announcements, result publishing, and university academic calendars for seamless student navigation.",
      },
    ],
    strategyAnalysis: [
      {
        title: "A. Notice Board Model (Administrative Communication)",
        items: [
          {
            label: "High Frequency",
            text: "A large volume of content consists of official scanned PDF notices, exam schedules, re-totaling results, and university directives.",
          },
          {
            label: "Utility Focus",
            text: "Functions primarily as a digital notice board for current students and faculty, ensuring high daily active checks by enrolled students.",
          },
        ],
      },
      {
        title: "B. Skill-Building & Industry Readiness Focus",
        items: [
          {
            label: "Hands-on Training Highlights",
            text: "Actively showcases specialized short-term technical bootcamps: 15-Day Full Stack Web Development, 10-Day Python for AI, and Cybersecurity & Ethical Hacking Workshops.",
          },
          {
            label: "Practical Visuals & Graphics",
            text: "Shares photographs and custom graphics of students attending lab sessions, workshops, and receiving certificates.",
          },
        ],
      },
      {
        title: "C. Academic Diversity & New Tech Courses",
        items: [
          {
            label: "Cutting-Edge Curriculum",
            text: "Promotes modern skill tracks like B.Tech in Artificial Intelligence alongside traditional IT/Computer degrees (BIT, BCA-IT, MCA).",
          },
        ],
      },
    ],
  },
  {
    id: "air-conditioner-bazar",
    title: "Air Conditioner Bazar (Nepal) — D2C E-Com & Digital Marketing",
    category: "Digital Marketing",
    badge: "D2C E-Commerce",
    badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    stageBg: "bg-gradient-to-br from-sky-50 via-cyan-50/70 to-emerald-50/60",
    likes: 960,
    mediaBase: "/media/portfolio/ac-bazar",
    mediaWidth: 800,
    mediaHeight: 400,
    client: "Air Conditioner Bazar (AC Bazar Nepal)",
    tech: [
      "D2C E-Commerce",
      "Digital Marketing",
      "Content Strategy",
      "Graphic Collaterals",
      "WhatsApp CRM Funnel",
      "Multi-Brand Catalog",
    ],
    description:
      "A specialized niche aggregator and direct-to-consumer (D2C) hybrid e-commerce marketing strategy for Air Conditioner Bazar in Nepal, driving multi-brand sales across Daikin, Midea, TOSOT, Mitsubishi, and CHIGO.",
    results: "4 Core Hybrid E-Com Pillars & Instant WhatsApp Consultation Conversion Architecture",
    metrics: [
      { label: "HVAC Brands", value: "6 Authorized" },
      { label: "E-Com Model", value: "Niche D2C" },
      { label: "CRM Flow", value: "WhatsApp" },
      { label: "B2B Partner", value: "Mr. HVAC" },
    ],
    deliverables: [
      "Category-Focused E-Commerce Marketplace & Funnel Architecture",
      "Multi-Brand Aggregation Framework (Daikin, Midea, TOSOT, Mitsubishi, MBO, CHIGO)",
      "Instant WhatsApp CRM Lead Routing & Consultation Trigger Integration",
      "Transparent Pricing, MRP Discounting & Warranty Assurance Strategy",
      "End-to-End MEP & Interior Design Ecosystem Packaging with Mr. HVAC & DE'BAHA",
      "Graphic Design Assets for Residential Split & Commercial Cassette AC Campaigns",
    ],
    brandOverview: {
      parentCompany: "Air Conditioner Bazar (AC Bazar Nepal)",
      tagline: '"www.airconditionerbazar.com — Nepal\'s Niche HVAC Marketplace"',
      sloganFocus:
        '"Authorized Distributor for Global HVAC Brands (Daikin, Midea, TOSOT, Mitsubishi, CHIGO)"',
      category: "Category-Focused E-Commerce / Residential & Commercial HVAC",
      targetAudience:
        "Homeowners, corporate office managers, architects, hospitality venues, and B2B contractors seeking verified HVAC units with technical installation support in Nepal.",
      positioning:
        "Air Conditioner Bazar operates on a specialized Niche Aggregator & Direct-to-Consumer (D2C) model solving price opacity, unauthorized gray-market imports, and post-sale installation friction.",
    },
    contentPillars: [
      {
        title: "Multi-Brand Aggregation",
        tag: "PILLAR 01",
        desc: "Curated catalog of top global HVAC brands (Daikin, Midea, TOSOT, Mitsubishi, MBO, CHIGO) with technical filtering by tonnage (1.0 to 4.0 Ton), inverter technology, and energy ratings.",
      },
      {
        title: "Instant CRM Integration",
        tag: "PILLAR 02",
        desc: "Direct 1-click WhatsApp order and inquiry triggers embedded across all digital channels and product pages to convert high-ticket purchases through personal consultation.",
      },
      {
        title: "Transparent Pricing & Warranty",
        tag: "PILLAR 03",
        desc: "Upfront display of MRP versus discounted retail pricing (12% off Daikin, 16% off Midea, 20% off TOSOT) building buyer confidence without requiring showroom visits.",
      },
      {
        title: "End-to-End MEP & Design Integration",
        tag: "PILLAR 04",
        desc: "B2B ecosystem bundle with Mr. HVAC & MEP Engineering Pvt. Ltd. and DE'BAHA Interiors for technical site surveys, sizing, ducting, and maintenance.",
      },
    ],
    strategyAnalysis: [
      {
        title: "1. Category Specificity over Mass E-Commerce",
        items: [
          {
            label: "Strategic Advantage",
            text: "Unlike general marketplaces where HVAC products are buried, AC Bazar provides deep technical filtering (tonnage, inverter type, energy ratings, commercial ducting vs. wall mount).",
          },
        ],
      },
      {
        title: "2. Instant WhatsApp CRM Conversions",
        items: [
          {
            label: "High-Ticket Conversion",
            text: "Recognizing that high-ticket purchases in Nepal require real-time consultation, the platform embeds direct WhatsApp Order/Inquiry buttons on every product page.",
          },
        ],
      },
      {
        title: "3. Transparent Price & Discount Structuring",
        items: [
          {
            label: "Buyer Confidence",
            text: "Displays MRP versus discounted retail pricing (12% off Daikin, 16% off Midea, 20% off TOSOT), removing showroom friction.",
          },
        ],
      },
      {
        title: "4. Full-Lifecycle B2B/B2C Ecosystem Services",
        items: [
          {
            label: "Overcoming Buyer Hesitation",
            text: "Bundles technical site surveys, professional HVAC sizing, installation, and maintenance under partner engineering firms (Mr. HVAC & DE'BAHA Interiors).",
          },
        ],
      },
    ],
  },
  {
    id: "mr-hvac-mep-engineering",
    title: "Mr. HVAC & MEP Engineering — Web Transformation & SEO Roadmap",
    category: "Development",
    badge: "Web & SEO",
    badgeStyle: "bg-orange-50 text-[#ea580c] border border-orange-200",
    stageBg: "bg-gradient-to-br from-slate-100 via-blue-50/60 to-orange-50/50",
    likes: 990,
    mediaBase: "/media/portfolio/mr-hvac-logo",
    mediaWidth: 800,
    mediaHeight: 791,
    client: "Mr. HVAC & MEP Engineering Pvt. Ltd.",
    tech: [
      "Headless Web Dev",
      "UX/UI Architecture",
      "Technical Web Audit",
      "SEO Growth Roadmap",
      "Speed Optimization",
      "B2B Lead Funnel",
    ],
    description:
      "A complete digital transformation, technical web performance audit, clean component re-architecture, and 4-pillar SEO growth roadmap for Mr. HVAC & MEP Engineering Pvt. Ltd. in Kathmandu, Nepal.",
    results: "4-Pillar Web Blueprint & B2B Organic Lead Engine for Enterprise MEP Projects",
    metrics: [
      { label: "B2B Clients", value: "Daraz, eSewa" },
      { label: "Core Services", value: "MEPF & HVAC" },
      { label: "Domain", value: "mrhvac.com.np" },
      { label: "Load Target", value: "<1.5s" },
    ],
    deliverables: [
      "Executive Summary & Brand Positioning Architecture for Enterprise B2B Validation",
      "4-Tier Web Development Blueprint (Component Cleanup, Dynamic Maps, Speed, CRM Automation)",
      "Technical Web Audit & DOM Redundancy Fixes (CLS, Asset Minification, Script Cleanup)",
      "Appointment & Time-Picker UI Integration for Enterprise Consultation Calls",
      "4-Pillar SEO Growth Roadmap (Commercial Keywords, Technical Schema, Google Maps, Backlinks)",
      "Filterable Commercial Project Showcase (Commercial Offices, Hospitality, Industrial MEP)",
    ],
    brandOverview: {
      parentCompany: "Mr. HVAC & MEP Engineering Pvt. Ltd.",
      tagline: '"Buddhanagar, Bibhuti Marga, Kathmandu — www.mrhvac.com.np"',
      sloganFocus:
        '"Full-Spectrum Mechanical, Electrical, Plumbing, Firefighting (MEPF) & HVAC Engineering"',
      category: "Commercial & Industrial MEP / HVAC Engineering Services",
      targetAudience:
        "Architects, general contractors, corporate interior firms, hotel developers, and enterprise clients (Daraz HQ Nepal, eSewa Call Center, F1Soft, Dalai La Hotel).",
      positioning:
        "While Mr. HVAC possesses elite B2B engineering credentials in Nepal, its web platform functions as an essential client validation hub engineered for fast enterprise lead capture.",
    },
    contentPillars: [
      {
        title: "Component Architecture Cleanup",
        tag: "PILLAR 01",
        desc: "Re-architect frontend using lightweight frameworks, eliminate duplicate DOM markup, and replace hardcoded stat counters with live data.",
      },
      {
        title: "Interactive Portfolio & Dynamic Maps",
        tag: "PILLAR 02",
        desc: "Filterable project showcase (Commercial Offices, Hospitality, Industrial MEP) with installation maps and downloadable PDF specs.",
      },
      {
        title: "Performance Optimization & Caching",
        tag: "PILLAR 03",
        desc: "Convert media to WebP/AVIF, minify CSS/JS assets, and configure server-side caching to hit sub-1.5s mobile load times.",
      },
      {
        title: "Lead Funnel Conversion Automation",
        tag: "PILLAR 04",
        desc: "Streamlined appointment scheduling with calendar sync, automated CRM routing, and WhatsApp instant consultation for RFP tenders.",
      },
    ],
    strategyAnalysis: [
      {
        title: "Technical Web Audit & DOM Redundancy Findings",
        items: [
          {
            label: "DOM Redundancy & Duplicate Markup",
            text: "Eliminated duplicate navigation blocks, repeating carousels, and layout shifts (CLS) caused by unsized media.",
          },
          {
            label: "Assets & Script Management",
            text: "Replaced uncompressed images and render-blocking scripts slowing mobile networks across Nepal.",
          },
          {
            label: "Appointment / Time-Picker UI",
            text: "Replaced high-friction custom pickers with calendar-synced inquiry capture.",
          },
        ],
      },
      {
        title: "SEO Growth Four-Pillar Roadmap",
        items: [
          {
            label: "Organic Search Landscape",
            text: "Captures commercial architects, hotel developers, and contractors searching for MEPF services before issuing RFPs.",
          },
          {
            label: "Execution Pillars",
            text: "1. High-Intent Commercial Keywords · 2. Technical & Schema Markup · 3. Local SEO & Google Maps · 4. B2B Authority Backlinks.",
          },
        ],
      },
    ],
  },
];

const categories = ["All", "Content Strategy", "Digital Marketing", "Development"] as const;

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [likeCounts, setLikeCounts] = useState<Record<string, { count: number; liked: boolean }>>(
    () => {
      const initial: Record<string, { count: number; liked: boolean }> = {};
      for (const p of projects) {
        initial[p.id] = { count: p.likes, liked: false };
      }
      return initial;
    },
  );

  const toggleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setLikeCounts((prev) => {
      const current = prev[id];
      if (!current) return prev;
      return {
        ...prev,
        [id]: {
          count: current.liked ? current.count - 1 : current.count + 1,
          liked: !current.liked,
        },
      };
    });
  };

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="border-b border-slate-200 bg-white py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#2563eb]">
              03 / Selected Case Studies
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#0b1120] sm:text-4xl">
              Featured work &amp; measurable outcomes.
            </h2>
          </div>

          <div role="tablist" aria-label="Filter case studies" className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[#2563eb] text-white shadow-xs shadow-blue-600/25"
                      : "border border-slate-200 bg-[#faf9f6] text-slate-600 hover:border-[#2563eb]/40 hover:text-[#2563eb]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const likeState = likeCounts[project.id] || { count: project.likes, liked: false };
            return (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="card-lift group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white hover:border-[#2563eb]/50"
              >
                <div>
                  <div
                    className={`flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-slate-100 p-7 ${project.stageBg}`}
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/90 p-5 shadow-sm ring-1 ring-slate-900/5">
                      <ResponsiveImage
                        basePath={project.mediaBase}
                        widths={[400, 800]}
                        sizes="(min-width: 768px) 420px, 100vw"
                        width={project.mediaWidth}
                        height={project.mediaHeight}
                        alt={`${project.client} — ${project.badge}`}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${project.badgeStyle}`}
                      >
                        {project.badge}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => toggleLike(e, project.id)}
                        aria-label={`Like ${project.title}`}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
                          likeState.liked
                            ? "border-rose-500 bg-rose-500 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-rose-300 hover:text-rose-600"
                        }`}
                      >
                        <Heart
                          className={`h-3 w-3 ${likeState.liked ? "fill-current" : ""}`}
                          aria-hidden="true"
                        />
                        <span className="tabular-nums">{likeState.count}</span>
                      </button>
                    </div>

                    <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-[#0b1120] group-hover:text-[#2563eb] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>

                    {/* Visible Highlight KPIs on Card */}
                    <dl className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-[#faf9f6] p-3">
                      {project.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                            {m.label}
                          </dt>
                          <dd className="font-heading text-sm font-bold text-[#0b1120]">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/60 px-6 py-3.5">
                  <span className="truncate text-xs font-medium text-slate-600">
                    {project.client}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#2563eb] group-hover:text-[#ea580c]">
                    Read Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full Case Study Reader Modal */}
      <Modal
        open={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
        maxWidthClass="max-w-3xl"
      >
        {selectedProject && (
          <div>
            <div
              className={`mb-6 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 p-6 ${selectedProject.stageBg}`}
            >
              <div className="flex h-full w-full items-center justify-center rounded-xl bg-white/95 p-5 shadow-xs">
                <ResponsiveImage
                  basePath={selectedProject.mediaBase}
                  widths={[400, 800]}
                  sizes="(min-width: 768px) 640px, 100vw"
                  width={selectedProject.mediaWidth}
                  height={selectedProject.mediaHeight}
                  alt={selectedProject.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span
                className={`rounded-full px-3 py-0.5 font-mono font-semibold uppercase tracking-wider ${selectedProject.badgeStyle}`}
              >
                {selectedProject.badge}
              </span>
              <span className="text-slate-600">
                Client: <strong className="text-[#0b1120]">{selectedProject.client}</strong>
              </span>
            </div>

            <h3 className="mt-2 font-heading text-2xl font-bold text-[#0b1120]">
              {selectedProject.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {selectedProject.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-slate-200 bg-[#faf9f6] px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563eb]">
                Proven Results &amp; Impact
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0b1120]">{selectedProject.results}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-blue-100 pt-4 sm:grid-cols-4">
                {selectedProject.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="text-[11px] font-medium text-slate-500">{m.label}</dt>
                    <dd className="mt-0.5 font-heading text-base font-bold text-[#0b1120]">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {selectedProject.brandOverview && (
              <div className="mt-6 space-y-5 border-t border-slate-200 pt-6">
                <div>
                  <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-[#0b1120]">
                    1. Brand Overview &amp; Market Positioning
                  </h4>
                  <dl className="mt-3 grid gap-3 text-xs sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-3">
                      <dt className="font-medium text-slate-500">Parent Company</dt>
                      <dd className="mt-0.5 font-semibold text-[#0b1120]">
                        {selectedProject.brandOverview.parentCompany}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-3">
                      <dt className="font-medium text-slate-500">Category</dt>
                      <dd className="mt-0.5 font-semibold text-[#0b1120]">
                        {selectedProject.brandOverview.category}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-[#faf9f6] p-3">
                      <dt className="font-medium text-slate-500">Tagline / Core Promise</dt>
                      <dd className="mt-0.5 font-semibold text-[#0b1120]">
                        {selectedProject.brandOverview.tagline}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                      <dt className="font-medium text-emerald-700">Primary Slogan Focus</dt>
                      <dd className="mt-0.5 font-semibold text-emerald-900">
                        {selectedProject.brandOverview.sloganFocus}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    <strong className="text-[#0b1120]">Target Audience:</strong>{" "}
                    {selectedProject.brandOverview.targetAudience}
                  </p>
                  <p className="mt-2 rounded-xl border border-orange-200/80 bg-orange-50/60 p-3 text-xs leading-relaxed text-slate-700">
                    <strong className="text-[#ea580c]">Positioning:</strong>{" "}
                    {selectedProject.brandOverview.positioning}
                  </p>
                </div>

                {selectedProject.contentPillars && (
                  <div>
                    <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-[#0b1120]">
                      2. Core Content &amp; Execution Pillars
                    </h4>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {selectedProject.contentPillars.map((pillar) => (
                        <div
                          key={pillar.tag}
                          className="rounded-xl border border-slate-200 bg-white p-4"
                        >
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563eb]">
                            {pillar.tag}
                          </span>
                          <h5 className="mt-1 font-heading text-sm font-bold text-[#0b1120]">
                            {pillar.title}
                          </h5>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {pillar.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProject.strategyAnalysis && (
                  <div>
                    <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-[#0b1120]">
                      3. Strategic Breakdown
                    </h4>
                    <div className="mt-3 space-y-3">
                      {selectedProject.strategyAnalysis.map((sec) => (
                        <div
                          key={sec.title}
                          className="rounded-xl border border-slate-200 bg-[#faf9f6] p-4"
                        >
                          <h5 className="text-xs font-bold uppercase tracking-wide text-[#0b1120]">
                            {sec.title}
                          </h5>
                          <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                            {sec.items.map((item) => (
                              <li key={item.label}>
                                <strong className="text-[#0b1120]">{item.label}:</strong>{" "}
                                {item.text}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 border-t border-slate-200 pt-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                Deliverables
              </h4>
              <ul className="mt-3 space-y-2">
                {selectedProject.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="btn-press inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2563eb] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
              >
                Request Similar Strategy
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
