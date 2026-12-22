import { useState } from "react";
import { Clock, ArrowUpRight } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import Modal from "@/components/Modal";

type BlogPost = {
  id: string;
  title: string;
  tag: string;
  tagStyle: string;
  date: string;
  readTime: string;
  coverType: "photo" | "seo-svg" | "ads-svg";
  mediaBase?: string;
  excerpt: string;
  content: string[];
  inlineImage?: {
    basePath: string;
    caption: string;
    alt: string;
  };
};

const posts: BlogPost[] = [
  {
    id: "seo-2026",
    title: "5 SEO & AI Search Trends That Will Dominate 2026",
    tag: "SEO & Growth",
    tagStyle: "bg-blue-50 text-[#2563eb]",
    date: "Apr 10, 2026",
    readTime: "5 min read",
    coverType: "seo-svg",
    excerpt:
      "As AI Overviews and Google Gemini reshape search engine result pages, traditional keyword stuffing is dead. Here is how to optimize for Answer Engine Optimization (AEO).",
    content: [
      "Search Engine Optimization is undergoing its biggest transformation in two decades. Traditional blue links are giving way to immediate AI summaries at the top of Google search results.",
      "1. Answer Engine Optimization (AEO): Structure your website schema and blog content in direct Question-and-Answer formats. Generative AI models cite authoritative, well-structured snippets.",
      "2. Entity-Based Keyword Architecture: Search engines no longer evaluate isolated keywords; they map topical authority entities across your entire domain.",
      "3. First-Party Experiential Proof: Google's E-E-A-T heavily favors real case studies, first-person metrics, and video evidence over regurgitated AI content.",
      "4. Core Web Vitals & Sub-Second Load Times: Sub-second load speed is no longer just a technical metric — it directly dictates crawl budget efficiency.",
    ],
  },
  {
    id: "brand-identity",
    title: "How to Build an Unforgettable Brand Identity from Scratch",
    tag: "Brand Design",
    tagStyle: "bg-orange-50 text-[#ea580c]",
    date: "Mar 25, 2026",
    readTime: "7 min read",
    coverType: "photo",
    mediaBase: "/media/brand-identity",
    inlineImage: {
      basePath: "/media/brand-identity",
      caption:
        "Visual Identity Blueprint: Logo Grid, Typographic Hierarchy & Digital Brand Asset System",
      alt: "Brand Identity Design System and Color Palette Guidelines by Ashim Shrestha",
    },
    excerpt:
      "A logo is not a brand. Learn how modern visual systems, color psychology, and typography build immediate trust before a customer ever reads your copy.",
    content: [
      "Most business owners confuse logo design with brand identity. A logo is simply a signature; a brand identity is the complete emotional atmosphere your business projects.",
      "Step 1: The Core Positioning Triangle. Define your brand archetype, target customer fear, and singular core promise before drawing a single vector line.",
      "Step 2: Mathematical Typographic Pairing. Combine a high-personality display font for headlines with a clean, ergonomic sans-serif for body copy.",
      "Step 3: Color Psychology in Digital UX. Primary accents should capture high visual frequency while neutral backgrounds reduce eye fatigue during long browsing sessions.",
      "Step 4: Consistent Packaging & Touchpoint Playbook. Ensure your social media reels, email banners, and physical packaging share an unmistakable visual rhythm.",
    ],
  },
  {
    id: "meta-vs-google",
    title: "Meta Ads vs Google Ads: High ROAS Scaling Framework",
    tag: "Paid Acquisition",
    tagStyle: "bg-emerald-50 text-emerald-700",
    date: "Mar 12, 2026",
    readTime: "6 min read",
    coverType: "ads-svg",
    excerpt:
      "Should you spend your ad budget on Google Search intent or Meta interruptive video ads? Here is a strategic framework to decide based on your business model.",
    content: [
      "Choosing between Meta Ads (Facebook & Instagram) and Google Ads is one of the most critical ad spend decisions for growing businesses.",
      "Google Search Ads win on High Intent. When a prospect searches for 'WordPress developer in Nepal' or 'emergency legal services', they are ready to hire immediately.",
      "Meta Ads win on Demand Generation & Visual Impulse. If your product requires visual demonstration or emotional appeal (such as DTC skincare or coffee roasters), Meta Reels allow you to generate demand out of thin air.",
      "The Hybrid Funnel Strategy: Allocate 70% of budget to Meta Ads for top-of-funnel discovery, and 30% to Google Search & Retargeting to capture high-intent leads who saw your social ads.",
    ],
  },
];

function PostCover({ post }: { post: BlogPost }) {
  if (post.coverType === "photo" && post.mediaBase) {
    return (
      <ResponsiveImage
        basePath={post.mediaBase}
        widths={[480, 800]}
        sizes="(min-width: 768px) 360px, 100vw"
        width={800}
        height={447}
        alt={post.title}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
    );
  }

  if (post.coverType === "seo-svg") {
    return (
      <svg
        viewBox="0 0 640 360"
        width={640}
        height={360}
        role="img"
        aria-label="SEO and AI Search Core Web Vitals growth diagram"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="seoBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eff6ff" />
            <stop offset="100%" stopColor="#fff7ed" />
          </linearGradient>
          <linearGradient id="seoArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#seoBg)" />
        <g stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4">
          <line x1="56" y1="285" x2="584" y2="285" />
          <line x1="56" y1="215" x2="584" y2="215" />
          <line x1="56" y1="145" x2="584" y2="145" />
        </g>
        <path
          d="M 70 272 L 185 240 L 300 205 L 425 148 L 560 88 L 560 285 L 70 285 Z"
          fill="url(#seoArea)"
        />
        <path
          d="M 70 272 L 185 240 L 300 205 L 425 148 L 560 88"
          fill="none"
          stroke="#2563eb"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          [70, 272, "#2563eb"],
          [185, 240, "#2563eb"],
          [300, 205, "#2563eb"],
          [425, 148, "#f97316"],
          [560, 88, "#059669"],
        ].map(([cx, cy, stroke], idx) => (
          <circle
            key={idx}
            cx={cx as number}
            cy={cy as number}
            r="7"
            fill="#ffffff"
            stroke={stroke as string}
            strokeWidth="3.5"
          />
        ))}
        <rect x="56" y="34" width="248" height="32" rx="16" fill="#0b1120" />
        <text x="74" y="55" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily="monospace">
          AEO + TECHNICAL SEO · 2026
        </text>
        <rect x="404" y="302" width="180" height="28" rx="14" fill="#ffffff" stroke="#bfdbfe" />
        <text x="422" y="321" fill="#1d4ed8" fontSize="12" fontWeight="700" fontFamily="monospace">
          LCP &lt;= 2.5s · #1 RANK
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 360"
      width={640}
      height={360}
      role="img"
      aria-label="Meta Ads versus Google Ads hybrid ROAS funnel chart"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="adsBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ecfdf5" />
          <stop offset="100%" stopColor="#eff6ff" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#adsBg)" />
      <rect x="56" y="34" width="276" height="32" rx="16" fill="#0b1120" />
      <text x="74" y="55" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily="monospace">
        HYBRID ROAS SPLIT · 70 / 30
      </text>
      <rect x="56" y="96" width="388" height="56" rx="12" fill="#2563eb" />
      <text x="78" y="130" fill="#ffffff" fontSize="15" fontWeight="700" fontFamily="sans-serif">
        META ADS · 70% DEMAND GEN
      </text>
      <rect x="56" y="172" width="270" height="56" rx="12" fill="#f97316" />
      <text x="78" y="206" fill="#ffffff" fontSize="15" fontWeight="700" fontFamily="sans-serif">
        GOOGLE SEARCH · 30% INTENT
      </text>
      <rect x="56" y="252" width="516" height="50" rx="12" fill="#059669" />
      <text x="78" y="282" fill="#ffffff" fontSize="14" fontWeight="700" fontFamily="monospace">
        SERVER CAPI + GA4 ATTRIBUTION -&gt; 4.8x ROAS
      </text>
    </svg>
  );
}

export default function BlogSection() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="border-b border-slate-200 bg-white py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#ea580c]">
              09 / Writing &amp; Field Notes
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#0b1120] sm:text-4xl">
              Articles on SEO, branding &amp; paid growth.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Practical playbooks distilled from client campaigns and technical audits.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="card-lift group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white hover:border-[#2563eb]/50"
            >
              <div>
                <div className="aspect-video w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                  <PostCover post={post} />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${post.tagStyle}`}
                    >
                      {post.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-[#0b1120] group-hover:text-[#2563eb] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/50 px-6 py-3.5 text-xs">
                <time className="font-mono text-slate-500">{post.date}</time>
                <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#2563eb] group-hover:text-[#ea580c]">
                  Read
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <Modal
        open={!!selectedPost}
        onClose={() => setSelectedPost(null)}
        title={selectedPost?.title}
        maxWidthClass="max-w-2xl"
      >
        {selectedPost && (
          <article>
            <div className="mb-6 aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
              <PostCover post={selectedPost} />
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span
                className={`rounded-full px-2.5 py-0.5 font-semibold uppercase ${selectedPost.tagStyle}`}
              >
                {selectedPost.tag}
              </span>
              <time className="text-slate-500">{selectedPost.date}</time>
              <span className="text-slate-300">·</span>
              <span className="text-slate-500">{selectedPost.readTime}</span>
            </div>

            <h3 className="mt-2.5 font-heading text-2xl font-bold leading-snug text-[#0b1120]">
              {selectedPost.title}
            </h3>

            <div className="mt-6 space-y-4 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-700">
              {selectedPost.content.map((paragraph, idx) => (
                <div key={idx} className="space-y-4">
                  <p>{paragraph}</p>
                  {idx === 1 && selectedPost.inlineImage && (
                    <figure className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                      <ResponsiveImage
                        basePath={selectedPost.inlineImage.basePath}
                        widths={[480, 800]}
                        sizes="(min-width: 768px) 600px, 100vw"
                        width={800}
                        height={447}
                        alt={selectedPost.inlineImage.alt}
                        className="h-auto w-full object-cover"
                      />
                      <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-center text-xs text-slate-600">
                        {selectedPost.inlineImage.caption}
                      </figcaption>
                    </figure>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-7 flex justify-end border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="btn-press rounded-xl bg-[#2563eb] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
              >
                Close Article
              </button>
            </div>
          </article>
        )}
      </Modal>
    </section>
  );
}
