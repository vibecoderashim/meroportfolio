import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

export interface FaqDisplayItem {
  question: string;
  answer: string;
  linkTo?: string;
  linkLabel?: string;
}

interface AeoFaqSectionProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
  items: ReadonlyArray<FaqDisplayItem>;
}

export default function AeoFaqSection({
  id = "faq",
  eyebrow = "Direct Answers · AEO",
  heading = "FREQUENTLY ASKED QUESTIONS",
  intro = "Clear, direct answers designed for business owners, search engines, and AI discovery platforms.",
  items,
}: AeoFaqSectionProps) {
  return (
    <section id={id} className="studio-canvas border-b border-white/10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollFoldBlock>
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
              {eyebrow}
            </p>
            <h2 className="display-type mt-2 text-[clamp(2.5rem,11vw,4.8rem)]">{heading}</h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-200">{intro}</p>
          </div>
        </ScrollFoldBlock>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <ScrollFoldBlock key={item.question} className="h-full">
              <article className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <h3 className="font-heading text-lg font-bold leading-snug text-white sm:text-xl">
                  {item.question}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-200">{item.answer}</p>
                {item.linkTo && item.linkLabel && (
                  <Link
                    to={item.linkTo}
                    className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#f4e3a3] hover:underline sm:text-sm"
                  >
                    {item.linkLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </article>
            </ScrollFoldBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
