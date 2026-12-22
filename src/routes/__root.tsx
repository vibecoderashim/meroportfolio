import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import {
  AUTHOR,
  buildPersonSchema,
  buildProfessionalServiceSchema,
  buildWebsiteSchema,
} from "@/lib/seo";
import appCss from "../styles.css?url";

const GA4_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined;
const GSC_TOKEN = import.meta.env.VITE_GSC_VERIFICATION as string | undefined;
const BING_TOKEN = import.meta.env.VITE_BING_VERIFICATION as string | undefined;

function NotFoundComponent() {
  return (
    <main className="studio-canvas flex min-h-screen items-center justify-center px-4 text-zinc-100">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-[#f4e3a3]">Error 404</p>
        <h1 className="display-type mt-2 text-[clamp(3.2rem,14vw,4.8rem)]">NOT FOUND</h1>
        <p className="mt-4 text-sm text-zinc-400">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="pdf-pill inline-flex min-h-[44px] items-center justify-center px-6 py-2.5 text-xs font-bold uppercase tracking-widest"
          >
            Go to Home
          </Link>
          <Link
            to="/services"
            className="btn-press inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#f4e3a3] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-[#141518]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRoute({
  head: () => {
    const meta: Array<Record<string, string>> = [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "author", content: AUTHOR.name },
      { name: "theme-color", content: "#141518" },
      { property: "og:locale", content: "en_US" },
    ];

    if (GSC_TOKEN) {
      meta.push({ name: "google-site-verification", content: GSC_TOKEN });
    }
    if (BING_TOKEN) {
      meta.push({ name: "msvalidate.01", content: BING_TOKEN });
    }

    return {
      meta,
      links: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Anton&display=swap",
        },
        { rel: "stylesheet", href: appCss },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

const globalGraph = {
  "@context": "https://schema.org",
  "@graph": [buildPersonSchema(), buildWebsiteSchema(), buildProfessionalServiceSchema()],
};

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalGraph) }}
        />
        {GA4_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}',{anonymize_ip:true});`,
              }}
            />
          </>
        )}
      </head>
      <body className="bg-[#141518] text-zinc-100 font-body antialiased selection:bg-[#f4e3a3] selection:text-[#141518]">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
