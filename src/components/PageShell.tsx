import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs, { type BreadcrumbItem } from "@/components/Breadcrumbs";

interface PageShellProps {
  breadcrumbs?: BreadcrumbItem[];
  children: ReactNode;
}

export default function PageShell({ breadcrumbs, children }: PageShellProps) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-[70vh]">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="studio-canvas border-b border-white/5 pt-6">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          </div>
        )}
        {children}
      </main>
      <Footer />
    </>
  );
}
