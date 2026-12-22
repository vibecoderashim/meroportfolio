export interface CaseStudyItem {
  id: string;
  title: string;
  client: string;
  industry: string;
  location: string;
  category: string;
  summary: string;
  challenge: string;
  strategy: string[];
  deliverables: string[];
  verifiableHighlights: Array<{ label: string; value: string }>;
  imageBase: string;
  imageWidths: number[];
  imageWidth: number;
  imageHeight: number;
  relatedServiceSlugs: string[];
}

export const caseStudiesData: CaseStudyItem[] = [
  {
    id: "ramro-heavenly-bites",
    title: "Ramro – Heavenly Bites: Multi-Campaign Meta Ads & Brand Reach Strategy",
    client: "Ramro – Heavenly Bites",
    industry: "FMCG / Bakery & Packaged Snacks",
    location: "Nepal (Nationwide & Regional Retail)",
    category: "Social Media & Paid Ads",
    summary:
      "Structured multi-campaign Meta Ads management for Ramro – Heavenly Bites covering Daraz traffic campaigns, Bhatbhateni and Big Mart regional awareness campaigns, catalog sales, and Facebook engagement.",
    challenge:
      "Packaged snack brands in Nepal compete for attention across crowded retail shelves and e-commerce marketplaces (Daraz, Big Mart, Bhatbhateni). Campaigns needed high-volume localized reach and engaging product creatives to drive both retail recall and dealership/marketplace interest.",
    strategy: [
      "Segmented campaigns by objective and retail touchpoint (Daraz Traffic, Big Mart regional awareness, Bhatbhateni ads, Itahari & Thankot localized reach, and catalog traffic).",
      "Designed scroll-stopping product carousel ads highlighting Peanut Butter Cookies, Butter Cookies, and Shahi Namkeen.",
      "Paired video views optimization with engagement campaigns to strengthen social proof on the 30K+ follower Facebook page.",
    ],
    deliverables: [
      "Multi-campaign Meta Ads Manager architecture & Advantage+ audience testing",
      "Carousel & video creative production for flagship product lines",
      "Localized city and retail-chain awareness campaigns across Nepal",
      "Performance tracking across Reach and Video Views",
    ],
    verifiableHighlights: [
      { label: "Top Campaign Reach", value: "665,379" },
      { label: "Top Campaign Video Views", value: "363,630" },
      { label: "Facebook Community", value: "30K+ Followers" },
      { label: "Campaign Scope", value: "10+ Active Sets" },
    ],
    imageBase: "/media/pdf/campaigns/ramro-ads-table",
    imageWidths: [640, 1200],
    imageWidth: 1120,
    imageHeight: 700,
    relatedServiceSlugs: ["social-media-marketing", "digital-marketing", "graphic-design"],
  },
  {
    id: "hello-sunflower-oil",
    title: "Hello Sunflower Oil: Cultural & Health-Led Monthly Content Strategy",
    client: "Pashupati Khadya Tel Udyog Pvt. Ltd. (Hello Sunflower Oil)",
    industry: "FMCG / Refined Edible Oil",
    location: "Nepal",
    category: "Content Strategy & Graphic Design",
    summary:
      "Developed a structured 4-pillar content strategy and full-month social media creative calendar blending Nepali cultural identity ('My Country, My Product'), regional pride (Himalayas, Hills, Terai), festivals, and everyday cooking utility.",
    challenge:
      "In Nepal's competitive edible oil market dominated by both domestic and imported brands, generic product photos fail to build household loyalty. Hello Sunflower Oil needed consistent visual storytelling rooted in Nepali family life and health awareness.",
    strategy: [
      "Built 4 repeatable content pillars: Health & Wellness (Vitamin E, Omega-6), Cultural & Festive moments (Maghe Sankranti, Saraswati Puja, monsoon comfort foods), Regional Nepali Pride (Himalayas, Hills, Terai), and Practical Recipe Guides (Chicken Dhido Thali Set).",
      "Standardized visual brand framing across every monthly post so the bottle, badge, and warm golden palette remain instantly recognizable in mobile feeds.",
      "Integrated local Nepali food creator collaborations to demonstrate authentic everyday cooking performance.",
    ],
    deliverables: [
      "4-pillar social content architecture & brand positioning plan",
      "Monthly visual content calendar with festival, regional, and recipe creatives",
      "Consistent typography, packaging lockup, and color system across posts",
      "Educational health messaging & myth-busting social series",
    ],
    verifiableHighlights: [
      { label: "Content Framework", value: "4 Core Pillars" },
      { label: "Monthly Creative Grid", value: "Full Calendar" },
      { label: "Target Market", value: "Nepali Households" },
      { label: "Category", value: "FMCG Edible Oil" },
    ],
    imageBase: "/media/pdf/campaigns/hello-calendar",
    imageWidths: [520],
    imageWidth: 520,
    imageHeight: 631,
    relatedServiceSlugs: ["graphic-design", "social-media-marketing", "digital-marketing"],
  },
  {
    id: "happy-pharma",
    title: "Happy Pharma: Responsive Corporate & Pharmaceutical Product Website",
    client: "Happy Pharma",
    industry: "Pharmaceuticals & Healthcare",
    location: "Nepal",
    category: "WordPress Development",
    summary:
      "Designed and developed a clean, responsive corporate website for Happy Pharma to present its pharmaceutical product catalog, brand partners, quality standards, and direct contact pathways.",
    challenge:
      "Growing healthcare and pharmaceutical companies need a trustworthy, structured online catalog where doctors, distributors, and patients can quickly review product usage instructions, ingredients, and company credentials.",
    strategy: [
      "Structured clear navigation (Home, Product, Gallery, About Us, Contact Us) with scannable product education layouts (such as usage instructions and pH/ingredient breakdowns).",
      "Built mobile-responsive templates so partners and healthcare buyers can inspect offerings smoothly on phones and desktops.",
      "Highlighted partner brands and compliance trust indicators cleanly above the fold.",
    ],
    deliverables: [
      "Responsive WordPress business website",
      "Structured pharmaceutical product presentation & usage guides",
      "Partner logo showcase and direct inquiry contact page",
      "Clean, maintainable CMS backend for team updates",
    ],
    verifiableHighlights: [
      { label: "Platform", value: "WordPress" },
      { label: "Industry", value: "Healthcare / Pharma" },
      { label: "Focus", value: "Product & Trust Hub" },
      { label: "Responsive", value: "Mobile & Desktop" },
    ],
    imageBase: "/media/pdf/projects/happy-pharma-1",
    imageWidths: [480, 854],
    imageWidth: 854,
    imageHeight: 632,
    relatedServiceSlugs: ["wordpress-development", "seo", "graphic-design"],
  },
  {
    id: "awai-nepal",
    title: "Awai Nepal: Consumer Electronics Catalog Website & Video Promotion",
    client: "Awai Nepal",
    industry: "Consumer Electronics & Home Appliances",
    location: "Nepal",
    category: "WordPress, E-Commerce & Video",
    summary:
      "Built a structured electronics catalog website and produced promotional video campaigns showcasing Awai Nepal's washing machines, air conditioners, freezers, and smart home appliances.",
    challenge:
      "Electronics buyers compare technical specs (motor warranty, inverter efficiency, capacity) before contacting dealers. Awai Nepal needed an organized digital storefront and engaging video content to build buyer confidence across Nepal.",
    strategy: [
      "Created a clean category-driven product catalog with prominent search, warranty callouts (e.g., motor warranty badges), and an About brand story page.",
      "Produced short-form promotional video creatives tailored for social media discovery and mobile viewers.",
      "Streamlined inquiry paths so customers and dealers can quickly request pricing and availability.",
    ],
    deliverables: [
      "Dynamic WordPress electronics catalog & brand story website",
      "Category navigation, product search, and promotional hero banners",
      "Promotional electronics video campaign (YouTube & social cuts)",
      "Mobile-friendly browsing and direct customer inquiry links",
    ],
    verifiableHighlights: [
      { label: "Product Line", value: "ACs, Washers, TVs" },
      { label: "Deliverables", value: "Website + Video" },
      { label: "Market", value: "All-Nepal Delivery" },
      { label: "Platform", value: "WordPress / Web" },
    ],
    imageBase: "/media/pdf/projects/awai-nepal-1",
    imageWidths: [480, 835],
    imageWidth: 835,
    imageHeight: 626,
    relatedServiceSlugs: ["wordpress-development", "video-production", "sales-lead-generation"],
  },
  {
    id: "mr-hvac-mep-engineering",
    title: "Mr. HVAC & MEP Engineering: Corporate Website, Video & SEO Architecture",
    client: "Mr. HVAC & MEP Engineering Pvt. Ltd.",
    industry: "Commercial HVAC & MEP Engineering",
    location: "Buddhanagar, Kathmandu, Nepal",
    category: "Web Development, SEO & Video",
    summary:
      "Developed an informative corporate engineering website, promotional video showcase, and technical SEO roadmap for Mr. HVAC & MEP Engineering Pvt. Ltd. in Kathmandu.",
    challenge:
      "Commercial architects, hotel developers, and enterprise contractors evaluate MEPF & HVAC engineering firms online before requesting quotes or tenders. The site needed clear service positioning, easy quote/appointment access, and commercial search visibility.",
    strategy: [
      "Built a clean service-first corporate website highlighting Heating, Ventilation, Air Conditioning, Plumbing, Electrical, and Firefighting (MEPF) capabilities.",
      "Produced a commercial promotional video showcase demonstrating VRF/VRV systems, industrial ducting, and on-site engineering work.",
      "Mapped a 4-pillar SEO roadmap covering commercial B2B keywords, technical performance cleanup, local Kathmandu/Nepal search signals, and structured inquiry flows.",
    ],
    deliverables: [
      "Corporate WordPress website with service pages & quote request paths",
      "Promotional commercial HVAC & MEP video shoot",
      "Technical DOM/speed audit & 4-pillar SEO growth roadmap",
      "B2B trust presentation highlighting commercial credentials",
    ],
    verifiableHighlights: [
      { label: "Location", value: "Kathmandu, Nepal" },
      { label: "Scope", value: "Web + Video + SEO" },
      { label: "Sector", value: "Commercial MEPF" },
      { label: "Goal", value: "B2B Lead Capture" },
    ],
    imageBase: "/media/pdf/projects/mr-hvac-1",
    imageWidths: [480, 798],
    imageWidth: 798,
    imageHeight: 470,
    relatedServiceSlugs: ["wordpress-development", "seo", "video-production", "business-growth-consulting"],
  },
  {
    id: "air-conditioner-bazar",
    title: "Air Conditioner Bazar: Niche D2C HVAC Strategy & WhatsApp Lead Funnel",
    client: "Air Conditioner Bazar (AC Bazar Nepal)",
    industry: "HVAC Retail & D2C E-Commerce",
    location: "Nepal",
    category: "Digital Marketing & Lead Funnel",
    summary:
      "Crafted a niche D2C e-commerce and WhatsApp conversion strategy for Air Conditioner Bazar covering authorized multi-brand HVAC units (Daikin, Midea, TOSOT, Mitsubishi, CHIGO) paired with partner installation services.",
    challenge:
      "High-ticket AC buyers in Nepal face price opacity and post-sale installation worries on generic marketplaces. Buyers needed transparent MRP vs. retail pricing, technical tonnage filtering, and fast human consultation.",
    strategy: [
      "Positioned the platform around category specialization (tonnage, inverter specs, residential vs. commercial cassette units) rather than competing with mass marketplaces.",
      "Integrated direct WhatsApp consultation triggers across product touchpoints to convert high-ticket buyers smoothly.",
      "Bundled pre-sale sizing and installation assurance with engineering partners to remove purchase hesitation.",
    ],
    deliverables: [
      "Niche D2C e-commerce positioning & funnel blueprint",
      "Transparent price/discount communication structure",
      "Direct WhatsApp CRM inquiry workflow",
      "Campaign creative direction for residential & commercial AC lines",
    ],
    verifiableHighlights: [
      { label: "Model", value: "Niche D2C + B2B" },
      { label: "Lead Channel", value: "WhatsApp CRM" },
      { label: "Catalog", value: "Multi-Brand HVAC" },
      { label: "Market", value: "Nepal" },
    ],
    imageBase: "/media/portfolio/ac-bazar",
    imageWidths: [400, 800],
    imageWidth: 800,
    imageHeight: 400,
    relatedServiceSlugs: ["sales-lead-generation", "digital-marketing", "business-growth-consulting"],
  },
  {
    id: "puset-purbanchal-university",
    title: "PUSET / PUSAT Biratnagar: Institutional Content Strategy & Graphic Systems",
    client: "Purbanchal University School of Engineering, Science & Technology (PUSET / PUSAT)",
    industry: "Higher Education & Technology",
    location: "Biratnagar, Nepal",
    category: "Content Strategy & Graphic Design",
    summary:
      "Structured institutional content strategy and visual communication design for PUSET / PUSAT Biratnagar covering academic admissions (BIT, BCA, B.Tech in AI), hands-on technical bootcamps, and daily administrative notices.",
    challenge:
      "Public university constituent schools must balance high-frequency administrative notices for enrolled students with persuasive enrollment and workshop marketing for prospective +2 graduates across Eastern Nepal.",
    strategy: [
      "Organized communication into 4 distinct pillars: Operational Notices, Hands-on Skill Bootcamps (Full Stack, Python for AI, Cybersecurity), Admissions Campaigns, and Exam/Routine Templates.",
      "Standardized graphic collateral so workshops, lab sessions, and admission calls project modern technical credibility.",
    ],
    deliverables: [
      "4-tier institutional content framework",
      "Graphic design assets for technical bootcamps & admissions",
      "Structured visual templates for exam routines and campus notices",
    ],
    verifiableHighlights: [
      { label: "Location", value: "Biratnagar, Nepal" },
      { label: "Programs", value: "BIT, BCA, B.Tech AI" },
      { label: "Pillars", value: "4 Content Tracks" },
      { label: "Sector", value: "Higher Education" },
    ],
    imageBase: "/media/portfolio/purbanchal-university",
    imageWidths: [400, 800],
    imageWidth: 250,
    imageHeight: 250,
    relatedServiceSlugs: ["graphic-design", "social-media-marketing", "digital-marketing"],
  },
];

export interface TestimonialItem {
  id: number;
  name: string;
  designation: string;
  company: string;
  project: string;
  relationship: string;
  quote: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: 1,
    name: "Amit Surana",
    designation: "Principal",
    company: "Eastern College of Engineering",
    project: "Institutional Web Architecture & Digital Presence",
    relationship: "Educational Institution Partner",
    quote:
      "Ashim delivered an outstanding, highly responsive web portal for Eastern College of Engineering. His technical competence and proactive design approach streamlined our student and faculty communications seamlessly.",
  },
  {
    id: 2,
    name: "Roshan Ghimire",
    designation: "Director",
    company: "Birat College",
    project: "Educational Web Portal & Digital Growth",
    relationship: "Institutional Collaboration",
    quote:
      "Ashim is an exceptionally talented developer and digital strategist. His dedication, technical precision, and innovative vision in building our digital platforms at Birat College exceeded all our expectations.",
  },
  {
    id: 3,
    name: "Priyanka Agrawal",
    designation: "Director",
    company: "Bigadco",
    project: "Corporate Branding & Digital Ecosystem",
    relationship: "Corporate Client",
    quote:
      "Ashim's technical execution and digital growth strategy brought immense value to Bigadco. The web experience and marketing funnel he engineered significantly boosted our brand visibility and customer acquisition.",
  },
  {
    id: 4,
    name: "Pranav Shrestha",
    designation: "Director",
    company: "Mr.HVAC & MEP ENGINEERING PVT.LTD",
    project: "Corporate Website, Promotional Video & SEO",
    relationship: "Corporate Engineering Client",
    quote:
      "Ashim engineered a sleek, professional digital presence for Mr.HVAC & MEP Engineering. His work elevated our online search visibility and established a strong digital footprint for our engineering services.",
  },
  {
    id: 5,
    name: "Amit Agrawal",
    designation: "Co-Founder",
    company: "Awai Nepal",
    project: "Brand Strategy, Website & Electronics Video",
    relationship: "Electronics Brand Partner",
    quote:
      "Ashim is a master at turning ideas into high-performing digital products. His work on Awai Nepal's digital platform provided us with a seamless user experience and a powerful foundation for our business growth.",
  },
];

export interface VideoShowcaseItem {
  id: string;
  title: string;
  company: string;
  role: string;
  description: string;
  youtubeId: string;
  youtubeStart?: number;
  youtubeUrl: string;
  uploadDate: string;
  logoBase?: string;
}

export const videoShowcaseData: VideoShowcaseItem[] = [
  {
    id: "mr-hvac-video",
    title: "Mr. HVAC & MEP Engineering — Commercial HVAC Promotional Video",
    company: "Mr.HVAC & MEP ENGINEERING PVT.LTD",
    role: "Director: Pranav Shrestha",
    description:
      "Promotional video shoot highlighting commercial VRF/VRV central air conditioning, industrial ventilation ductwork, chiller plants, and MEP engineering services across Nepal.",
    youtubeId: "hxLtFB-NBC0",
    youtubeStart: 2,
    youtubeUrl: "https://youtu.be/hxLtFB-NBC0?t=2",
    uploadDate: "2025-06-01",
    logoBase: "/media/pdf/brands/mr-hvac",
  },
  {
    id: "amit-impex-video",
    title: "Amit Impex Damak — Electronics Showroom Promotional Video",
    company: "Amit Impex",
    role: "Director: Amit Agrawal",
    description:
      "Cinematic promotional video for Amit Impex in Damak showcasing consumer electronics, showroom products, and motion-graphic social media storytelling.",
    youtubeId: "_Ho-5AEvvOc",
    youtubeStart: 3,
    youtubeUrl: "https://youtu.be/_Ho-5AEvvOc?t=3",
    uploadDate: "2025-07-01",
  },
  {
    id: "awai-nepal-video",
    title: "Awai Nepal — Electronics & Smart Appliances Video Campaign",
    company: "Awai Nepal",
    role: "Co-Founder: Amit Agrawal",
    description:
      "Promotional video campaign highlighting consumer electronics and smart home appliances for Awai Nepal, built for mobile social engagement and catalog discovery.",
    youtubeId: "2v6B8ueTTww",
    youtubeStart: 1,
    youtubeUrl: "https://www.youtube.com/shorts/2v6B8ueTTww?t=1",
    uploadDate: "2025-08-01",
    logoBase: "/media/pdf/brands/awai-nepal",
  },
];
