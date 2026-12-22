export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  name: string;
  shortTitle: string;
  cluster: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  semanticKeywords: string[];
  heroTagline: string;
  directDefinition: string;
  nepalMarketContext: string;
  whoItIsFor: string[];
  deliverables: string[];
  process: Array<{ step: string; title: string; detail: string }>;
  relatedServices: string[];
  relatedCaseStudies: string[];
  relatedArticles: string[];
  faqs: ServiceFaq[];
  whatsappPrefill: string;
}

export const servicesData: ServiceItem[] = [
  {
    slug: "digital-marketing",
    number: "01",
    name: "Digital Marketing Services in Nepal",
    shortTitle: "Digital Marketing",
    cluster: "Digital Marketing",
    seoTitle: "Digital Marketing Services in Nepal | Ashim Shrestha — Strategy & Growth",
    metaDescription:
      "Full-funnel digital marketing services in Nepal by Ashim Shrestha. Combine SEO, Meta Ads, Google Ads, content strategy, and analytics to generate qualified leads and sales.",
    primaryKeyword: "Digital Marketing Expert in Nepal",
    semanticKeywords: [
      "Digital Marketer in Nepal",
      "Digital Marketing Consultant Nepal",
      "Online Marketing Expert Nepal",
      "Full-Stack Digital Marketing Strategy",
    ],
    heroTagline: "Integrated online marketing systems built for measurable leads and sales.",
    directDefinition:
      "Digital marketing aligns search visibility, paid advertising, social content, website conversion architecture, and analytics into one measurable customer acquisition system rather than isolated social media boosting.",
    nepalMarketContext:
      "Businesses across Kathmandu, Biratnagar, Damak, Jhapa, Itahari, Pokhara, and Butwal often waste ad spend by boosting posts without landing pages, audience tracking, or follow-up funnels. An integrated strategy connects discovery directly to WhatsApp, phone inquiries, and website conversions.",
    whoItIsFor: [
      "Nepali SMEs, retailers, and FMCG brands moving beyond inconsistent page boosts",
      "Colleges, hospitals, real estate firms, and B2B engineering companies seeking qualified inquiries",
      "Startups launching new products and needing a cohesive go-to-market digital foundation",
    ],
    deliverables: [
      "Full digital presence & competitor channel audit",
      "90-day integrated acquisition roadmap (organic + paid)",
      "Audience persona, messaging, and offer positioning",
      "Meta Ads & Google Ads campaign architecture with tracking",
      "Landing page & WhatsApp conversion funnel alignment",
      "Monthly KPI reporting focused on leads, reach, and cost efficiency",
    ],
    process: [
      {
        step: "01",
        title: "Audit & Opportunity Mapping",
        detail: "Evaluate your website, search demand, competitor ads, and current lead flow.",
      },
      {
        step: "02",
        title: "Channel & Offer Strategy",
        detail: "Select the highest-leverage mix of SEO, Meta Ads, Google Ads, and content.",
      },
      {
        step: "03",
        title: "Creative & Technical Execution",
        detail: "Launch campaigns, visuals, landing pages, and conversion tracking.",
      },
      {
        step: "04",
        title: "Optimization & Reporting",
        detail: "Cut wasted spend, scale winning audiences/creatives, and track lead quality.",
      },
    ],
    relatedServices: ["seo", "social-media-marketing", "google-ads", "business-growth-consulting"],
    relatedCaseStudies: ["ramro-heavenly-bites", "hello-sunflower-oil", "air-conditioner-bazar"],
    relatedArticles: [
      "digital-marketing-cost-in-nepal",
      "meta-ads-vs-google-ads-nepal",
      "small-business-digital-growth-nepal",
    ],
    faqs: [
      {
        question: "What makes full-stack digital marketing different from simple social media boosting?",
        answer:
          "Boosting posts buys temporary impressions without funnel structure. Full-stack digital marketing integrates SEO, targeted ad sets, creative testing, fast websites, analytics tracking, and WhatsApp/form lead capture so spending produces trackable inquiries.",
      },
      {
        question: "Which cities in Nepal do you serve for digital marketing?",
        answer:
          "Based in Damak, Jhapa, I work remotely and on-site with businesses across Kathmandu, Biratnagar, Itahari, Birtamod, Pokhara, Butwal, and international clients.",
      },
      {
        question: "How long does it take to see results from digital marketing?",
        answer:
          "Paid campaigns (Meta Ads and Google Search Ads) begin generating inquiries within days of launch, while SEO and brand authority compound steadily over 3 to 6 months.",
      },
    ],
    whatsappPrefill: "Hi Ashim, I want to discuss a Digital Marketing strategy for my business.",
  },
  {
    slug: "seo",
    number: "02",
    name: "SEO Services & Website Optimization in Nepal",
    shortTitle: "SEO Services",
    cluster: "SEO & GEO",
    seoTitle: "SEO Expert & SEO Services in Nepal | Ashim Shrestha",
    metaDescription:
      "Technical SEO, on-page optimization, local SEO, and content architecture in Nepal by Ashim Shrestha. Improve Google rankings, Core Web Vitals, and organic leads.",
    primaryKeyword: "SEO Expert in Nepal",
    semanticKeywords: [
      "SEO Consultant in Nepal",
      "Website SEO Optimization Nepal",
      "Local SEO Nepal",
      "Technical SEO Audit Nepal",
    ],
    heroTagline: "Technical precision and topical authority that compound organic search traffic.",
    directDefinition:
      "Search Engine Optimization (SEO) improves how search engines crawl, index, understand, and rank your website for high-intent commercial and informational queries—turning organic search into a durable lead channel.",
    nepalMarketContext:
      "Many Nepalese business websites suffer from slow hosting, uncompressed images, missing canonical tags, client-only rendering, and thin service pages. Fixing technical foundations alongside structured local content creates strong organic advantages across Kathmandu, Biratnagar, Pokhara, and Eastern Nepal.",
    whoItIsFor: [
      "Service companies (HVAC, real estate, education, healthcare, B2B) targeting high-intent Google searches",
      "E-commerce stores wanting lower customer acquisition costs than paid ads alone",
      "Businesses whose existing websites are not getting indexed or ranked on Google",
    ],
    deliverables: [
      "Full technical SEO audit (crawlability, indexing, canonicals, Core Web Vitals)",
      "Keyword research & topical cluster architecture mapped to pages",
      "On-page optimization (titles, meta descriptions, heading hierarchy, internal links)",
      "JSON-LD structured data implementation (Person, Service, FAQ, Breadcrumb, Article)",
      "Local SEO setup for Nepalese city and regional search intent",
      "Google Search Console & Bing Webmaster Tools performance monitoring",
    ],
    process: [
      {
        step: "01",
        title: "Technical & Index Audit",
        detail: "Identify crawl blocks, slow assets, duplicate URLs, and schema errors.",
      },
      {
        step: "02",
        title: "Keyword & Page Mapping",
        detail: "Cluster search intent so every service and article targets clear demand.",
      },
      {
        step: "03",
        title: "On-Page & Speed Fixes",
        detail: "Optimize HTML semantics, AVIF/WebP media, internal links, and structured data.",
      },
      {
        step: "04",
        title: "Authority & Content Growth",
        detail: "Publish practical topical guides and refine pages from Search Console data.",
      },
    ],
    relatedServices: ["geo-aeo", "wordpress-development", "digital-marketing"],
    relatedCaseStudies: ["mr-hvac-mep-engineering", "air-conditioner-bazar"],
    relatedArticles: [
      "how-to-rank-higher-on-google-nepal",
      "what-is-geo-generative-engine-optimization",
      "wordpress-speed-seo-checklist-nepal",
    ],
    faqs: [
      {
        question: "Can any SEO consultant guarantee the #1 spot on Google?",
        answer:
          "No ethical SEO specialist can guarantee #1 rankings because search algorithms weigh hundreds of dynamic factors and competitor actions. What can be guaranteed is clean technical architecture, authoritative content, and measurable growth in impressions, rankings, and qualified organic inquiries.",
      },
      {
        question: "Why is my website not showing up on Google in Nepal?",
        answer:
          "Common causes include missing sitemap submission, client-side JavaScript rendering that hides content from crawlers, accidental noindex tags, duplicate non-canonical URLs, or thin pages lacking clear keyword and location relevance.",
      },
      {
        question: "Do you handle both Technical SEO and Local SEO?",
        answer:
          "Yes—covering site speed (LCP/CLS/INP), schema markup, crawl architecture, on-page content structure, and city-level local SEO signals across Nepal.",
      },
    ],
    whatsappPrefill: "Hi Ashim, I need an SEO audit and Google ranking strategy for my website.",
  },
  {
    slug: "geo-aeo",
    number: "03",
    name: "GEO & AEO Consulting (AI Search Optimization)",
    shortTitle: "GEO & AEO",
    cluster: "SEO & GEO",
    seoTitle: "GEO & AEO Consulting in Nepal | AI Search Optimization — Ashim Shrestha",
    metaDescription:
      "Prepare your brand for ChatGPT Search, Google AI Overviews, Perplexity, and Gemini. Entity-based Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) in Nepal.",
    primaryKeyword: "Generative Engine Optimization Nepal",
    semanticKeywords: [
      "GEO Consulting Nepal",
      "Answer Engine Optimization AEO",
      "AI Search Optimization",
      "Entity SEO Specialist Nepal",
    ],
    heroTagline: "Make your brand clear, structured, and citation-worthy for AI search engines.",
    directDefinition:
      "Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) structure your brand entity, verifiable expertise, schema markup, and direct question-answer content so AI platforms like ChatGPT Search, Google Gemini, and Perplexity accurately understand and cite your business.",
    nepalMarketContext:
      "Decision-makers in Nepal increasingly ask ChatGPT, Gemini, and Google AI Overviews for recommendations before clicking websites. Brands with consistent entity signals, crawlable SSR HTML, transparent service definitions, and original case studies earn disproportionate visibility.",
    whoItIsFor: [
      "Founders, consultants, and agencies building personal or corporate brand authority",
      "B2B, education, software, and healthcare organizations answering high-research buyer questions",
      "Forward-looking Nepali brands wanting early-mover advantage in AI discovery",
    ],
    deliverables: [
      "Entity consistency audit across website, schema, and public social profiles",
      "Crawlable SSR/HTML verification so critical facts aren't trapped in JS",
      "Direct Q&A content architecture (AEO) with concise, factual answers",
      "Structured JSON-LD knowledge graph (Person, Organization, Service, FAQ, Article)",
      "Optional llms.txt discovery index and clean XML sitemap architecture",
      "Original case study & E-E-A-T authority page structuring",
    ],
    process: [
      {
        step: "01",
        title: "Entity & AI Visibility Audit",
        detail: "Check how AI search tools currently describe your brand and spot missing facts.",
      },
      {
        step: "02",
        title: "Knowledge Graph & Schema",
        detail: "Implement clean, truthful JSON-LD linking your brand, services, and profiles.",
      },
      {
        step: "03",
        title: "Answer-First Content Design",
        detail: "Structure clear definitions, comparisons, and FAQs that models can cite cleanly.",
      },
      {
        step: "04",
        title: "Crawlability & Authority Loop",
        detail: "Ensure fast HTML rendering, internal topical hubs, and ongoing content depth.",
      },
    ],
    relatedServices: ["seo", "digital-marketing", "business-growth-consulting"],
    relatedCaseStudies: ["hello-sunflower-oil", "mr-hvac-mep-engineering"],
    relatedArticles: [
      "what-is-geo-generative-engine-optimization",
      "how-to-rank-higher-on-google-nepal",
    ],
    faqs: [
      {
        question: "What is the difference between SEO, AEO, and GEO?",
        answer:
          "SEO optimizes pages to rank in classic search results; AEO structures concise direct answers for featured snippets and voice/answer engines; GEO ensures generative AI systems (ChatGPT, Gemini, Perplexity) recognize your brand entity and cite your expertise accurately.",
      },
      {
        question: "Does adding llms.txt guarantee AI citations?",
        answer:
          "No. llms.txt is a helpful discovery aid, not a ranking shortcut. Real AI visibility comes from crawlable HTML, factual depth, clear entity signals, structured data, and genuinely useful original content.",
      },
    ],
    whatsappPrefill: "Hi Ashim, I'm interested in GEO & AEO AI Search Optimization for my brand.",
  },
  {
    slug: "graphic-design",
    number: "04",
    name: "Graphic Design & Brand Identity in Nepal",
    shortTitle: "Graphic Design",
    cluster: "Graphic Design",
    seoTitle: "Graphic Designer in Nepal | Brand Identity & Ad Creatives — Ashim Shrestha",
    metaDescription:
      "Professional graphic design services in Nepal by Ashim Shrestha. Brand identity systems, logos, monthly social media creatives, packaging, and high-CTR ad visuals.",
    primaryKeyword: "Graphic Designer in Nepal",
    semanticKeywords: [
      "Professional Graphic Designer Nepal",
      "Brand Identity Design Nepal",
      "Social Media Post Designer Nepal",
      "FMCG Creative Design Nepal",
    ],
    heroTagline: "Visual identity systems and campaign creatives engineered to stop the scroll.",
    directDefinition:
      "Strategic graphic design translates your brand positioning into cohesive logos, typography, color systems, packaging, and campaign creatives that build instant trust before a prospect reads a single sentence.",
    nepalMarketContext:
      "From cultural festival campaigns (Maghe Sankranti, Saraswati Puja, Dashain, Tihar) to daily FMCG and educational social calendars, Nepalese audiences respond strongly to visuals that feel culturally grounded yet modern and uncluttered.",
    whoItIsFor: [
      "FMCG, food, electronics, and retail brands needing consistent monthly social calendars",
      "Colleges and institutions running admissions, bootcamp, and notice communication",
      "Startups building a credible brand identity from day one",
    ],
    deliverables: [
      "Logo design, visual identity systems, and brand usage guidelines",
      "Monthly social media content calendars & festival campaign creatives",
      "High-converting Meta & Google Display ad banners and carousels",
      "Print collateral: brochures, flyers, standees, and packaging mockups",
      "Clean, editable source files (Photoshop, Illustrator, Figma, Canva kits)",
    ],
    process: [
      {
        step: "01",
        title: "Brand & Audience Discovery",
        detail: "Define positioning, cultural hooks, and competitive visual differentiation.",
      },
      {
        step: "02",
        title: "Visual Direction & Grids",
        detail: "Establish typography, color hierarchy, and reusable layout systems.",
      },
      {
        step: "03",
        title: "Creative Production",
        detail: "Design campaign posts, ad variations, and brand collateral with sharp detail.",
      },
      {
        step: "04",
        title: "Delivery & Iteration",
        detail: "Export web/print-optimized assets and refine based on ad engagement data.",
      },
    ],
    relatedServices: ["social-media-marketing", "video-production", "digital-marketing"],
    relatedCaseStudies: ["hello-sunflower-oil", "puset-purbanchal-university"],
    relatedArticles: ["brand-identity-guide-nepal", "small-business-digital-growth-nepal"],
    faqs: [
      {
        question: "Do you design complete monthly social media calendars?",
        answer:
          "Yes—including campaign concepts, copy direction, Nepali cultural/seasonal creatives, product showcases, and ad-ready sizing, as delivered for brands like Hello Sunflower Oil and PUSET Biratnagar.",
      },
      {
        question: "What design tools do you work with?",
        answer:
          "Adobe Photoshop, Adobe Illustrator, Figma, and Canva Pro—providing print-ready files, scalable vectors, and lightweight web formats.",
      },
    ],
    whatsappPrefill: "Hi Ashim, I need Graphic Design / Brand Identity support for my business.",
  },
  {
    slug: "video-production",
    number: "05",
    name: "Video Editing & Video Production in Nepal",
    shortTitle: "Video Production",
    cluster: "Video Creation",
    seoTitle: "Video Editor & Promotional Video Production in Nepal | Ashim Shrestha",
    metaDescription:
      "Commercial video shoots, motion graphics, social reels, and promotional video editing in Nepal by Ashim Shrestha. Built for brand reach and paid video performance.",
    primaryKeyword: "Video Editor in Nepal",
    semanticKeywords: [
      "Video Production Nepal",
      "Promotional Video Maker Nepal",
      "Social Media Reels Editor Nepal",
      "Motion Graphics Nepal",
    ],
    heroTagline: "Commercial shoots, motion graphics, and short-form video built for retention.",
    directDefinition:
      "Performance-focused video production combines clear storytelling, sharp editing, motion text callouts, and platform-native pacing so videos capture attention in the first 3 seconds and drive real inquiries.",
    nepalMarketContext:
      "Short-form reels and promotional product showcases consistently earn the lowest cost-per-view and highest engagement across Facebook, Instagram, TikTok, and YouTube in Nepal—especially for electronics, showrooms, engineering services, and retail brands.",
    whoItIsFor: [
      "Electronics showrooms, retail stores, and D2C brands launching product promotions",
      "B2B engineering and corporate firms showcasing real projects and team capabilities",
      "Brands running Meta Video Ads that need stronger hooks and watch time",
    ],
    deliverables: [
      "Promotional video scripting, shoot direction, and pacing plan",
      "4K commercial video editing, color grading, and clean audio mixing",
      "Motion graphics, kinetic typography, and product highlight callouts",
      "Multi-aspect exports (16:9 YouTube/Website + 9:16 Reels/Shorts/TikTok)",
      "Ad-ready creative hooks designed for paid video campaigns",
    ],
    process: [
      {
        step: "01",
        title: "Concept & Hook Scripting",
        detail: "Structure the opening 3-second hook, key proof points, and CTA.",
      },
      {
        step: "02",
        title: "Production / Footage Review",
        detail: "Capture clean showroom, product, or on-site B2B visuals.",
      },
      {
        step: "03",
        title: "Editing & Motion Graphics",
        detail: "Cut for retention with Premiere Pro & After Effects animations.",
      },
      {
        step: "04",
        title: "Multi-Platform Formatting",
        detail: "Deliver lightweight web embeds and vertical social cuts.",
      },
    ],
    relatedServices: ["social-media-marketing", "graphic-design", "digital-marketing"],
    relatedCaseStudies: ["mr-hvac-mep-engineering", "ramro-heavenly-bites"],
    relatedArticles: ["meta-ads-vs-google-ads-nepal", "small-business-digital-growth-nepal"],
    faqs: [
      {
        question: "Can I see real promotional videos you have produced?",
        answer:
          "Yes—you can watch actual promotional video showcases for Mr. HVAC & MEP Engineering, Amit Impex (Damak), and Awai Nepal directly on the Portfolio page.",
      },
      {
        question: "Do you edit videos for both YouTube and vertical Reels/Shorts?",
        answer:
          "Yes. Every video project can be delivered in landscape 16:9 for YouTube/websites and vertical 9:16 for Instagram Reels, Facebook Reels, YouTube Shorts, and TikTok.",
      },
    ],
    whatsappPrefill: "Hi Ashim, I want to discuss a promotional video shoot or video editing project.",
  },
  {
    slug: "wordpress-development",
    number: "06",
    name: "WordPress Website Development in Nepal",
    shortTitle: "WordPress Dev",
    cluster: "WordPress Development",
    seoTitle: "WordPress Developer in Nepal | Fast, SEO-Ready Websites — Ashim Shrestha",
    metaDescription:
      "Custom WordPress and WooCommerce website development in Nepal by Ashim Shrestha. Responsive, fast-loading, mobile-first business websites built for SEO and conversions.",
    primaryKeyword: "WordPress Developer Nepal",
    semanticKeywords: [
      "WooCommerce Developer Nepal",
      "Business Website Design Nepal",
      "Elementor Pro Developer Nepal",
      "SEO-Friendly WordPress Websites",
    ],
    heroTagline: "Fast, mobile-first WordPress & WooCommerce websites built to rank and convert.",
    directDefinition:
      "Professional WordPress development pairs clean responsive UX, lightweight theme/Elementor architecture, technical SEO foundations, and direct WhatsApp/form lead capture—without plugin bloat that slows mobile visitors.",
    nepalMarketContext:
      "Most visitors in Nepal browse on mobile data networks. Bloated templates with uncompressed photos lose prospects before the page finishes loading. Every build prioritizes crisp mobile speed, clean URL architecture, and easy client self-management.",
    whoItIsFor: [
      "Pharmaceutical, manufacturing, HVAC, and B2B companies needing credible corporate sites",
      "Retail and electronics businesses launching WooCommerce product catalogs with WhatsApp ordering",
      "Colleges, agencies, and founders replacing outdated, slow websites",
    ],
    deliverables: [
      "Custom responsive WordPress or WooCommerce site architecture",
      "Clean Elementor Pro or lightweight custom theme implementation",
      "Core Web Vitals speed tuning (WebP/AVIF media, caching, asset cleanup)",
      "Built-in on-page SEO structure, XML sitemap, and schema readiness",
      "WhatsApp instant inquiry buttons, contact forms, and GA4 tracking",
      "Security hardening, SSL configuration, and handover training",
    ],
    process: [
      {
        step: "01",
        title: "Sitemap & Wireframe",
        detail: "Map pages around search intent and buyer decision paths.",
      },
      {
        step: "02",
        title: "UI Design & Development",
        detail: "Build responsive desktop, tablet, and mobile layouts with clean components.",
      },
      {
        step: "03",
        title: "Speed & SEO Hardening",
        detail: "Compress media, configure caching, verify headings, and test mobile UX.",
      },
      {
        step: "04",
        title: "Launch & Support",
        detail: "Deploy to live domain, submit sitemap to Search Console, and train your team.",
      },
    ],
    relatedServices: ["seo", "sales-lead-generation", "graphic-design"],
    relatedCaseStudies: ["happy-pharma", "awai-nepal", "mr-hvac-mep-engineering"],
    relatedArticles: [
      "wordpress-speed-seo-checklist-nepal",
      "how-to-rank-higher-on-google-nepal",
    ],
    faqs: [
      {
        question: "What types of websites have you built with WordPress?",
        answer:
          "Corporate B2B sites, pharmaceutical company websites (Happy Pharma), electronics e-commerce catalogs (Awai Nepal), HVAC & MEP engineering portals (Mr. HVAC), and educational institution portals.",
      },
      {
        question: "Will I be able to update text and products myself after launch?",
        answer:
          "Yes. Every WordPress and WooCommerce build is structured cleanly so your team can update products, blogs, notices, and images without touching code.",
      },
    ],
    whatsappPrefill: "Hi Ashim, I need a fast, SEO-friendly WordPress or WooCommerce website.",
  },
  {
    slug: "social-media-marketing",
    number: "07",
    name: "Social Media Marketing in Nepal",
    shortTitle: "Social Media",
    cluster: "Social Media Marketing",
    seoTitle: "Social Media Marketing Expert in Nepal | Meta Ads & Content — Ashim Shrestha",
    metaDescription:
      "Strategic social media marketing and Meta Ads management in Nepal by Ashim Shrestha. Content calendars, audience targeting, reels, and measurable reach & engagement.",
    primaryKeyword: "Social Media Marketing Expert Nepal",
    semanticKeywords: [
      "Facebook Ads Expert Nepal",
      "Instagram Marketing Nepal",
      "Social Media Strategy Nepal",
      "Content Calendar Planning Nepal",
    ],
    heroTagline: "Content pillars and targeted Meta campaigns that grow communities and sales.",
    directDefinition:
      "Social media marketing combines structured monthly content pillars, culturally resonant visuals, community consistency, and Meta Ads Manager targeting to turn Facebook and Instagram into predictable awareness and inquiry engines.",
    nepalMarketContext:
      "Facebook and Instagram remain the primary discovery platforms for Nepalese households, students, and shoppers. Success requires moving beyond random posts to structured pillars—health/utility, cultural moments, creator collaborations, and carousel/video conversion ads.",
    whoItIsFor: [
      "FMCG, food, and consumer brands scaling nationwide reach across Nepal",
      "Local retail showrooms, colleges, and service providers targeting city-level audiences",
      "Businesses struggling with inconsistent posting and low ad return",
    ],
    deliverables: [
      "4-pillar social media strategy tailored to your audience",
      "Monthly content calendar with visuals, captions, and festival hooks",
      "Meta Ads Manager campaign setup (Awareness, Traffic, Engagement, Leads)",
      "Carousel, reel, and video ad creative testing",
      "Pixel & Conversion API (CAPI) tracking setup where applicable",
      "Transparent campaign reach, video views, and lead reporting",
    ],
    process: [
      {
        step: "01",
        title: "Page & Audience Audit",
        detail: "Review existing content, audience demographics, and competitor positioning.",
      },
      {
        step: "02",
        title: "Content Pillars & Calendar",
        detail: "Plan a balanced monthly mix of brand, cultural, educational, and offer posts.",
      },
      {
        step: "03",
        title: "Meta Ads Execution",
        detail: "Run structured ad sets targeting high-relevance regions and interests.",
      },
      {
        step: "04",
        title: "Performance Scaling",
        detail: "Double down on top-performing creatives and refine targeting weekly.",
      },
    ],
    relatedServices: ["graphic-design", "video-production", "google-ads", "digital-marketing"],
    relatedCaseStudies: ["ramro-heavenly-bites", "hello-sunflower-oil", "puset-purbanchal-university"],
    relatedArticles: ["meta-ads-vs-google-ads-nepal", "digital-marketing-cost-in-nepal"],
    faqs: [
      {
        question: "Do you handle both organic content calendars and paid Meta Ads?",
        answer:
          "Yes. Combining strong organic content pillars (as created for Hello Sunflower Oil) with structured Meta Ads Manager campaigns (as executed for Ramro – Heavenly Bites) consistently outperforms running either alone.",
      },
      {
        question: "How do you target specific cities like Kathmandu, Biratnagar, or Damak?",
        answer:
          "Meta Ads Manager allows precise geo-radius targeting, language preferences, interest layers, and custom retargeting audiences so budgets stay focused on real buyers in your service areas.",
      },
    ],
    whatsappPrefill: "Hi Ashim, I want to grow my brand through Social Media Marketing & Meta Ads.",
  },
  {
    slug: "google-ads",
    number: "08",
    name: "Google Ads & Paid Search Management in Nepal",
    shortTitle: "Google Ads",
    cluster: "Google Ads",
    seoTitle: "Google Ads Specialist in Nepal | Search & Lead Campaigns — Ashim Shrestha",
    metaDescription:
      "High-intent Google Ads management in Nepal by Ashim Shrestha. Search campaigns, keyword bidding, negative keyword protection, GA4 conversion tracking, and lead growth.",
    primaryKeyword: "Google Ads Specialist Nepal",
    semanticKeywords: [
      "Google Search Ads Nepal",
      "PPC Management Nepal",
      "Lead Generation Ads Nepal",
      "Performance Max Nepal",
    ],
    heroTagline: "Capture high-intent buyers at the exact moment they search Google.",
    directDefinition:
      "Google Ads puts your business at the top of search results when prospects actively search for your service or product—paired with tight keyword intent controls, persuasive ad copy, and landing page conversion tracking.",
    nepalMarketContext:
      "In Nepal, high-ticket categories like HVAC engineering, education admissions, healthcare, real estate, software, and B2B services see strong buyer intent on Google Search—yet poorly structured broad-match campaigns waste budgets quickly without negative keyword hygiene.",
    whoItIsFor: [
      "B2B and high-ticket service providers targeting active buyer searches",
      "E-commerce and retail businesses capturing branded and product-specific search demand",
      "Brands pairing Google Search capture with Meta Ads top-of-funnel awareness",
    ],
    deliverables: [
      "Search intent keyword research & ad-group structuring",
      "Negative keyword list creation to eliminate irrelevant clicks",
      "High-CTR Responsive Search Ad copywriting & extensions",
      "GA4 & Google Tag Manager conversion tracking (calls, WhatsApp, forms)",
      "Landing page alignment recommendations to lift Quality Score",
      "Ongoing bid optimization and transparent performance reports",
    ],
    process: [
      {
        step: "01",
        title: "Search Demand & Budget Plan",
        detail: "Estimate CPCs, keyword volume, and realistic lead costs in your niche.",
      },
      {
        step: "02",
        title: "Campaign & Tracking Build",
        detail: "Structure tight ad groups, extensions, and conversion tracking.",
      },
      {
        step: "03",
        title: "Launch & Search Term Mining",
        detail: "Monitor actual search queries daily and block wasted spend.",
      },
      {
        step: "04",
        title: "Conversion Rate Scaling",
        detail: "Test ad copy and landing sections to steadily improve cost per lead.",
      },
    ],
    relatedServices: ["seo", "sales-lead-generation", "digital-marketing"],
    relatedCaseStudies: ["air-conditioner-bazar", "mr-hvac-mep-engineering"],
    relatedArticles: ["meta-ads-vs-google-ads-nepal", "digital-marketing-cost-in-nepal"],
    faqs: [
      {
        question: "Should my business choose Google Ads or Meta Ads in Nepal?",
        answer:
          "Use Google Search Ads when prospects actively search for your solution (e.g., HVAC contractor, WordPress developer, college admission). Use Meta Ads to create visual demand and awareness. Many growing businesses run a hybrid 70/30 or 60/40 split.",
      },
      {
        question: "Do I need a website to run Google Search Ads?",
        answer:
          "Yes—a fast, focused landing page or service website with clear WhatsApp/call/form actions significantly lowers cost-per-lead and improves Google Ads Quality Score.",
      },
    ],
    whatsappPrefill: "Hi Ashim, I want to launch or optimize Google Ads campaigns for my business.",
  },
  {
    slug: "business-growth-consulting",
    number: "09",
    name: "Business Growth Consulting in Nepal",
    shortTitle: "Business Growth",
    cluster: "Business Consulting",
    seoTitle: "Business Growth Consultant in Nepal | Strategy & Digital Transformation — Ashim Shrestha",
    metaDescription:
      "Practical business growth consulting in Nepal by Ashim Shrestha. Opportunity research, competitor analysis, digital transformation, sales funnels, and marketing ROI planning.",
    primaryKeyword: "Business Growth Consultant in Nepal",
    semanticKeywords: [
      "Business Consultant Nepal",
      "Business Growth Strategist Nepal",
      "Startup Growth Strategy Nepal",
      "Digital Transformation Nepal",
    ],
    heroTagline: "Beyond marketing tactics—aligning offers, channels, and digital operations for growth.",
    directDefinition:
      "Business growth consulting diagnoses bottlenecks across market positioning, competitor differentiation, customer acquisition economics, sales follow-up, and digital systems so founders invest capital where it produces sustainable revenue.",
    nepalMarketContext:
      "Many Nepalese SMEs and retail operations have strong offline products (FMCG, electronics, education, engineering) but struggle to translate offline credibility into online market share. Practical consulting bridges real retail/business realities with modern digital growth systems.",
    whoItIsFor: [
      "Nepali SME founders and retail business owners expanding into digital channels",
      "Startups validating market opportunities, pricing, and customer acquisition plans",
      "Established companies modernizing legacy marketing and lead-handling workflows",
    ],
    deliverables: [
      "Business opportunity research & demand validation",
      "Market & competitor positioning analysis",
      "12-month digital transformation & growth roadmap",
      "Marketing budget allocation & channel ROI framework",
      "Sales funnel & CRM/WhatsApp follow-up workflow design",
      "Offer packaging, brand positioning, and conversion audits",
    ],
    process: [
      {
        step: "01",
        title: "Business & Funnel Diagnosis",
        detail: "Review products, margins, current sales channels, and customer friction.",
      },
      {
        step: "02",
        title: "Market & Competitor Research",
        detail: "Map underserved demand, search gaps, and competitor positioning.",
      },
      {
        step: "03",
        title: "Growth Blueprint & Budget Plan",
        detail: "Prioritize high-leverage initiatives with realistic timelines and budgets.",
      },
      {
        step: "04",
        title: "Execution Advisory",
        detail: "Guide implementation across web, marketing, creative, and sales teams.",
      },
    ],
    relatedServices: ["sales-lead-generation", "digital-marketing", "seo", "geo-aeo"],
    relatedCaseStudies: ["air-conditioner-bazar", "mr-hvac-mep-engineering", "hello-sunflower-oil"],
    relatedArticles: [
      "business-growth-strategies-nepali-smes",
      "small-business-digital-growth-nepal",
      "how-to-choose-digital-marketing-consultant-nepal",
    ],
    faqs: [
      {
        question: "How is business growth consulting different from hiring a social media manager?",
        answer:
          "A social media manager executes posts. A business growth consultant looks at the entire revenue engine—offer clarity, market demand, competitor positioning, website conversion, budget allocation, and lead-to-sale follow-up.",
      },
      {
        question: "Do you work with early-stage startups as well as established businesses in Nepal?",
        answer:
          "Yes—I advise both new ventures researching business opportunities and established retail, manufacturing, educational, and B2B businesses modernizing their digital growth.",
      },
    ],
    whatsappPrefill: "Hi Ashim, I would like to schedule a Business Growth Consulting session.",
  },
  {
    slug: "sales-lead-generation",
    number: "10",
    name: "Sales & Lead Generation Strategy in Nepal",
    shortTitle: "Lead Generation",
    cluster: "Sales Growth",
    seoTitle: "Lead Generation Expert in Nepal | Sales Funnels & CRO — Ashim Shrestha",
    metaDescription:
      "Turn website traffic and social reach into qualified sales inquiries. Conversion Rate Optimization (CRO), WhatsApp lead funnels, and B2B/B2C lead generation in Nepal by Ashim Shrestha.",
    primaryKeyword: "Lead Generation Expert Nepal",
    semanticKeywords: [
      "Increase Online Sales Nepal",
      "Sales Funnel Strategy Nepal",
      "Conversion Rate Optimization Nepal",
      "WhatsApp Lead Generation Nepal",
    ],
    heroTagline: "Turn attention and traffic into qualified inquiries and closed customers.",
    directDefinition:
      "Sales and lead generation strategy designs the complete journey from first click to booked consultation or order—optimizing landing pages, inquiry forms, WhatsApp routing, proof elements, and follow-up speed.",
    nepalMarketContext:
      "In Nepal, buyers—especially for high-ticket products like air conditioners, B2B engineering, college admissions, and wholesale dealerships—rarely convert on cold checkout forms alone. Combining transparent product information with 1-click WhatsApp consultation dramatically increases inquiry-to-sale rates.",
    whoItIsFor: [
      "Businesses getting website traffic or ad clicks that aren't converting into inquiries",
      "B2B, real estate, HVAC, education, and dealership brands needing higher lead quality",
      "D2C stores integrating WhatsApp CRM and structured inquiry funnels",
    ],
    deliverables: [
      "Conversion Rate Optimization (CRO) audit of key pages and forms",
      "High-converting service & campaign landing page architecture",
      "Direct WhatsApp CRM inquiry triggers with pre-filled context",
      "Lead qualification form design & follow-up script templates",
      "GA4 conversion event tracking across forms, calls, and WhatsApp",
      "A/B messaging and offer testing roadmap",
    ],
    process: [
      {
        step: "01",
        title: "Funnel Leak Audit",
        detail: "Find where prospects drop off between ad click, page visit, and inquiry.",
      },
      {
        step: "02",
        title: "Offer & Trust Engineering",
        detail: "Clarify value propositions, case proofs, pricing transparency, and CTAs.",
      },
      {
        step: "03",
        title: "Frictionless Capture Setup",
        detail: "Connect fast forms, click-to-call, and context-aware WhatsApp flows.",
      },
      {
        step: "04",
        title: "Measure & Optimize",
        detail: "Track every inquiry source and iterate to lower acquisition cost.",
      },
    ],
    relatedServices: ["business-growth-consulting", "google-ads", "social-media-marketing", "wordpress-development"],
    relatedCaseStudies: ["air-conditioner-bazar", "ramro-heavenly-bites", "mr-hvac-mep-engineering"],
    relatedArticles: [
      "business-growth-strategies-nepali-smes",
      "meta-ads-vs-google-ads-nepal",
    ],
    faqs: [
      {
        question: "Why do WhatsApp funnels convert so well in Nepal?",
        answer:
          "Nepali buyers value quick, direct human confirmation on pricing, delivery, and technical fit before paying. Pre-filled WhatsApp inquiry links reduce form friction and let your team close leads in minutes.",
      },
      {
        question: "How do you track whether leads actually came from SEO or ads?",
        answer:
          "Using GA4 custom conversion events, UTM campaign parameters, and pre-filled service inquiry tags so every WhatsApp click, email, and form submission is attributable.",
      },
    ],
    whatsappPrefill: "Hi Ashim, I want to improve our sales funnel and online lead generation.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
