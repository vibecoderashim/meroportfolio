export const SITE_URL = "https://www.ashimshrestha.info.np";
export const SITE_NAME = "Ashim Shrestha";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-ashim-shrestha-full-stack-digital-marketer.jpg`;

export const AUTHOR = {
  name: "Ashim Shrestha",
  givenName: "Ashim",
  familyName: "Shrestha",
  brandPositioning:
    "Digital Marketing Expert, SEO Specialist, Graphic Designer, WordPress Developer & Business Growth Consultant in Nepal",
  shortRole:
    "Digital Marketing, SEO/GEO, Graphic Design, WordPress & Business Growth Consultant",
  email: "ashimshresthamail@gmail.com",
  phonePrimary: "+977-9815904119",
  phoneSecondary: "+977-9824923352",
  phoneDisplay: "9815904119 / 9824923352",
  whatsappNumber: "9779815904119",
  location: {
    locality: "Damak",
    region: "Jhapa",
    country: "Nepal",
    countryCode: "NP",
  },
  serviceAreas: [
    "Nepal",
    "Kathmandu",
    "Damak",
    "Jhapa",
    "Biratnagar",
    "Itahari",
    "Birtamod",
    "Pokhara",
    "Butwal",
  ],
  image: `${SITE_URL}/media/pdf/portraits/hero-suit-768.webp`,
  socials: {
    facebook: "https://facebook.com/ashimshrestha.np",
    instagram: "https://instagram.com/ashimshrestha.np",
    linkedin: "https://linkedin.com/in/ashimshrestha.np",
  },
  sameAs: [
    "https://facebook.com/ashimshrestha.np",
    "https://instagram.com/ashimshrestha.np",
    "https://linkedin.com/in/ashimshrestha.np",
  ],
} as const;

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean.replace(/\/+$/, "")}`;
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}

export function buildPageHead({
  title,
  description,
  path,
  type = "website",
  image = DEFAULT_OG_IMAGE,
  publishedTime,
  modifiedTime,
  noIndex = false,
}: PageSeoInput) {
  const url = canonicalUrl(path);
  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noIndex ? "noindex, follow" : "index, follow, max-image-preview:large",
    },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:site_name", content: `${SITE_NAME} — Digital Marketing & Business Growth Nepal` },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { property: "og:image:secure_url", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: title },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: title },
  ];

  if (type === "article" && publishedTime) {
    meta.push({ property: "article:published_time", content: publishedTime });
    meta.push({ property: "article:author", content: AUTHOR.name });
  }
  if (type === "article" && modifiedTime) {
    meta.push({ property: "article:modified_time", content: modifiedTime });
  }

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}

export function buildPersonSchema() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: AUTHOR.name,
    alternateName: "ashimshrestha.np",
    identifier: "ashimshrestha",
    givenName: AUTHOR.givenName,
    familyName: AUTHOR.familyName,
    jobTitle: AUTHOR.brandPositioning,
    description:
      "Ashim Shrestha is a multidisciplinary Digital Marketing Expert, SEO Specialist, Graphic Designer, WordPress Developer, and Business Growth Consultant based in Damak, Jhapa, Nepal, working with businesses across Kathmandu, Biratnagar, Pokhara, and remote markets.",
    url: `${SITE_URL}/`,
    image: AUTHOR.image,
    email: `mailto:${AUTHOR.email}`,
    telephone: AUTHOR.phonePrimary,
    address: {
      "@type": "PostalAddress",
      addressLocality: AUTHOR.location.locality,
      addressRegion: AUTHOR.location.region,
      addressCountry: AUTHOR.location.countryCode,
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Purbanchal University, Nepal",
      },
      {
        "@type": "EducationalOrganization",
        name: "Himalayan Higher Secondary School, Damak",
      },
    ],
    sameAs: AUTHOR.sameAs,
    knowsAbout: [
      "Digital Marketing Strategy",
      "Search Engine Optimization (SEO)",
      "Generative Engine Optimization (GEO)",
      "Answer Engine Optimization (AEO)",
      "Social Media Marketing",
      "Meta Ads",
      "Google Ads",
      "Graphic Design & Brand Identity",
      "Video Editing & Production",
      "WordPress Development",
      "Business Growth Consulting",
      "Lead Generation & Sales Funnels",
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "Ashim Shrestha — Digital Marketing, SEO & Business Growth Consultant in Nepal",
    description:
      "Official portfolio and knowledge hub of Ashim Shrestha, offering digital marketing, SEO, GEO/AEO, graphic design, video production, WordPress development, and business growth consulting in Nepal.",
    publisher: { "@id": `${SITE_URL}/#person` },
    inLanguage: "en-US",
  };
}

export function buildProfessionalServiceSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#service-practice`,
    name: "Ashim Shrestha Digital Marketing & Business Growth Consulting",
    url: `${SITE_URL}/`,
    image: AUTHOR.image,
    telephone: AUTHOR.phonePrimary,
    email: AUTHOR.email,
    founder: { "@id": `${SITE_URL}/#person` },
    address: {
      "@type": "PostalAddress",
      addressLocality: AUTHOR.location.locality,
      addressRegion: AUTHOR.location.region,
      addressCountry: AUTHOR.location.countryCode,
    },
    areaServed: AUTHOR.serviceAreas.map((area) => ({
      "@type": area === "Nepal" ? "Country" : "City",
      name: area,
    })),
    sameAs: AUTHOR.sameAs,
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildWebPageSchema({
  path,
  title,
  description,
  type = "WebPage",
}: {
  path: string;
  title: string;
  description: string;
  type?: "WebPage" | "ProfilePage" | "CollectionPage" | "ContactPage" | "AboutPage";
}) {
  const url = canonicalUrl(path);
  const base: Record<string, unknown> = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#person` },
    inLanguage: "en-US",
  };

  if (type === "ProfilePage") {
    base.dateCreated = "2024-01-01T00:00:00+05:45";
    base.dateModified = "2026-12-22T00:00:00+05:45";
    base.mainEntity = { "@id": `${SITE_URL}/#person` };
  }

  return base;
}

export function buildServiceSchema({
  slug,
  name,
  description,
  serviceType,
}: {
  slug: string;
  name: string;
  description: string;
  serviceType: string;
}) {
  const url = canonicalUrl(`/services/${slug}`);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { "@id": `${SITE_URL}/#person` },
    areaServed: AUTHOR.serviceAreas.map((area) => ({
      "@type": area === "Nepal" ? "Country" : "City",
      name: area,
    })),
  };
}

export function buildFaqSchema(faqs: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema({
  slug,
  title,
  description,
  publishedDate,
  updatedDate,
  image,
  category,
  keywords,
}: {
  slug: string;
  title: string;
  description: string;
  publishedDate: string;
  updatedDate: string;
  image?: string;
  category: string;
  keywords: string[];
}) {
  const url = canonicalUrl(`/blog/${slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: title,
    description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: image || DEFAULT_OG_IMAGE,
    datePublished: publishedDate.includes("T") ? publishedDate : `${publishedDate}T00:00:00+05:45`,
    dateModified: updatedDate.includes("T") ? updatedDate : `${updatedDate}T00:00:00+05:45`,
    articleSection: category,
    keywords: keywords.join(", "),
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
    inLanguage: "en-US",
  };
}

export function buildVideoSchema({
  name,
  description,
  youtubeId,
  embedUrl,
  uploadDate,
}: {
  name: string;
  description: string;
  youtubeId: string;
  embedUrl: string;
  uploadDate: string;
}) {
  return {
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`],
    uploadDate: uploadDate.includes("T") ? uploadDate : `${uploadDate}T00:00:00+05:45`,
    embedUrl,
    contentUrl: `https://youtu.be/${youtubeId}`,
    creator: { "@id": `${SITE_URL}/#person` },
  };
}

export function buildCreativeWorkSchema({
  name,
  description,
  url,
  image,
  genre,
}: {
  name: string;
  description: string;
  url: string;
  image: string;
  genre: string;
}) {
  return {
    "@type": "CreativeWork",
    name,
    description,
    url,
    image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
    genre,
    creator: { "@id": `${SITE_URL}/#person` },
  };
}
