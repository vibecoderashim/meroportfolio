import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AUTHOR } from "@/lib/seo";
import { trackConversion } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/SocialIcons";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

interface ConsultationCtaProps {
  title?: string;
  description?: string;
  serviceName?: string;
  whatsappMessage?: string;
}

export default function ConsultationCta({
  title = "READY TO GROW YOUR ONLINE PRESENCE IN NEPAL?",
  description = "Discuss your website, SEO, social media, paid ads, or business growth goals directly with Ashim Shrestha.",
  serviceName = "General Consultation",
  whatsappMessage = "Hi Ashim, I would like to request a digital marketing / business growth consultation.",
}: ConsultationCtaProps) {
  const waHref = `https://wa.me/${AUTHOR.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="studio-canvas-alt border-b border-white/10 py-14 sm:py-20">
      <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#f4e3a3]/25 bg-white/[0.04] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
                Start a Conversation
              </p>
              <h2 className="display-type mt-2 text-[clamp(2.2rem,9vw,4rem)]">{title}</h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-200">{description}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversion("whatsapp_click", { source: serviceName })}
                className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#f4e3a3] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#141518] hover:bg-white sm:text-[13px]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <Link
                to="/contact"
                onClick={() =>
                  trackConversion("consultation_cta_click", { source: serviceName })
                }
                className="pdf-pill inline-flex min-h-[48px] items-center justify-center gap-1.5 px-6 py-3 text-xs font-bold uppercase tracking-wider sm:text-[13px]"
              >
                Request Consultation
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </ScrollFoldBlock>
    </section>
  );
}
