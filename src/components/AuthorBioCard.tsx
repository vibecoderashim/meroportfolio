import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";
import { AUTHOR } from "@/lib/seo";

export default function AuthorBioCard() {
  return (
    <ScrollFoldBlock>
      <aside
        aria-label="About the author"
        className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
      >
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <ResponsiveImage
            basePath="/media/avatar-ashim"
            widths={[96, 192]}
            sizes="64px"
            width={64}
            height={64}
            alt={AUTHOR.name}
            className="h-16 w-16 shrink-0 rounded-full border border-[#f4e3a3]/50 object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs uppercase tracking-wider text-[#f4e3a3]">Written by</p>
            <h3 className="font-heading text-xl font-bold text-white">{AUTHOR.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-200 sm:text-base">
              Digital Marketing Expert, SEO Specialist, Graphic Designer, WordPress Developer &amp;
              Business Growth Consultant based in Damak, Jhapa, Nepal—working with 50+ companies
              across Nepal and remote markets.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              <Link
                to="/about"
                className="inline-flex items-center gap-1 font-mono font-semibold text-[#f4e3a3] hover:underline"
              >
                Full Author Profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={AUTHOR.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-300 hover:text-white hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={AUTHOR.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-300 hover:text-white hover:underline"
              >
                Facebook
              </a>
              <a
                href={AUTHOR.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-300 hover:text-white hover:underline"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </aside>
    </ScrollFoldBlock>
  );
}
