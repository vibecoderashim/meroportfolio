import { useState } from "react";
import { Globe, Mail, Phone, Send, Copy, CheckCircle2 } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";
import { trackConversion } from "@/lib/analytics";
import ScrollFoldBlock from "@/components/ScrollFoldBlock";

export default function ContactSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("+9779815904119");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    trackConversion("contact_form_submit", { source: "homepage_contact" });

    const waText = [
      "*New Portfolio Inquiry (www.ashimshrestha.info.np):*",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Message: ${form.message}`,
    ].join("\n");

    window.open(
      `https://wa.me/9779815904119?text=${encodeURIComponent(waText)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="studio-canvas-alt relative overflow-hidden border-b border-white/10 pt-14 sm:pt-20 lg:pt-24"
    >
      <ScrollFoldBlock className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4e3a3] sm:text-sm">
          12 / Connect Directly
        </p>
        <h2 className="display-type mt-2 text-[clamp(3.1rem,15vw,7.2rem)]">CONTACT ME</h2>

        <div className="mt-8 grid items-end gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Cutout Portrait holding laptop (Page 16) */}
          <div className="order-2 flex justify-center lg:order-1 lg:col-span-5 lg:justify-start">
            <ResponsiveImage
              basePath="/media/pdf/portraits/laptop-editorial"
              widths={[480, 768]}
              sizes="(min-width: 1024px) 420px, 75vw"
              width={768}
              height={809}
              alt="Ashim Shrestha — Contact portrait holding laptop"
              className="block max-h-[300px] w-auto object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)] sm:max-h-[380px] lg:max-h-[420px]"
            />
          </div>

          {/* Right: Exact PDF Contact Channels + Quick Inquiry Form */}
          <div className="order-1 space-y-6 pb-8 sm:space-y-8 sm:pb-14 lg:order-2 lg:col-span-7 lg:pb-24">
            <div className="space-y-4 sm:space-y-5">
              <a
                href="https://www.ashimshrestha.info.np/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 sm:gap-4"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white group-hover:border-[#f4e3a3] group-hover:text-[#f4e3a3] sm:h-12 sm:w-12">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 sm:text-xs">
                    Website
                  </span>
                  <span className="block break-all font-heading text-base font-medium text-white group-hover:text-[#f4e3a3] sm:text-xl">
                    www.ashimshrestha.info.np
                  </span>
                </div>
              </a>

              <a
                href="mailto:ashimshresthamail@gmail.com"
                className="group flex items-center gap-3.5 sm:gap-4"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white group-hover:border-[#f4e3a3] group-hover:text-[#f4e3a3] sm:h-12 sm:w-12">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 sm:text-xs">
                    Email Address
                  </span>
                  <span className="block break-all font-heading text-base font-medium text-white group-hover:text-[#f4e3a3] sm:text-xl">
                    ashimshresthamail@gmail.com
                  </span>
                </div>
              </a>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white sm:h-12 sm:w-12">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 sm:text-xs">
                      Phone Number
                    </span>
                    <div className="font-heading text-base font-medium text-white sm:text-xl">
                      <a href="tel:+9779815904119" className="hover:text-[#f4e3a3]">
                        9815904119
                      </a>
                      <span className="mx-1.5 text-zinc-500 sm:mx-2">/</span>
                      <a href="tel:+9779824923352" className="hover:text-[#f4e3a3]">
                        9824923352
                      </a>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 font-mono text-[11px] text-zinc-300 hover:border-[#f4e3a3] hover:text-[#f4e3a3]"
                >
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  {copiedPhone ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            {/* Exact PDF Social Handles Bar */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-white/10 py-4 text-sm sm:py-5 sm:text-base">
              <a
                href="https://facebook.com/ashimshrestha.np"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 text-zinc-200 underline-offset-4 hover:text-[#f4e3a3] hover:underline"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1877F2] text-white">
                  <FacebookIcon className="h-3.5 w-3.5" />
                </span>
                fb/ashimshrestha.np
              </a>
              <a
                href="https://instagram.com/ashimshrestha.np"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 text-zinc-200 underline-offset-4 hover:text-[#f4e3a3] hover:underline"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white">
                  <InstagramIcon className="h-3.5 w-3.5" />
                </span>
                ashimshrestha.np
              </a>
              <a
                href="https://linkedin.com/in/ashimshrestha.np"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 text-zinc-200 underline-offset-4 hover:text-[#f4e3a3] hover:underline"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0A66C2] text-white">
                  <LinkedinIcon className="h-3.5 w-3.5" />
                </span>
                in/ashimshrestha.np
              </a>
            </div>

            {/* Interactive WhatsApp / Project Inquiry Form (16px inputs prevent iOS zoom) */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
              {submitted ? (
                <div className="py-6 text-center">
                  <CheckCircle2
                    className="mx-auto h-9 w-9 text-emerald-400"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-heading text-lg font-bold text-white">
                    WhatsApp Opened
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Your inquiry is ready to send directly to +977 9815904119.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", message: "" });
                    }}
                    className="pdf-pill mt-4 min-h-[44px] px-5 py-2 text-xs font-bold uppercase tracking-wider"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#f4e3a3]">
                    Quick Project Message (Direct to WhatsApp)
                  </p>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name *"
                        className="h-12 w-full rounded-xl border border-white/15 bg-black/30 px-3.5 text-base text-white placeholder:text-zinc-400 focus:border-[#f4e3a3] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="sr-only">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="Email address *"
                        className="h-12 w-full rounded-xl border border-white/15 bg-black/30 px-3.5 text-base text-white placeholder:text-zinc-400 focus:border-[#f4e3a3] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Project details
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your website, marketing campaign, or branding goals *"
                      className="w-full resize-none rounded-xl border border-white/15 bg-black/30 p-3.5 text-base text-white placeholder:text-zinc-400 focus:border-[#f4e3a3] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="submit"
                      className="btn-press inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#f4e3a3] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#141518] hover:bg-white sm:text-sm"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </button>
                    <a
                      href="https://wa.me/9779815904119"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackConversion("whatsapp_click", { source: "homepage_contact" })}
                      className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950 sm:text-sm"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Direct Chat
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </ScrollFoldBlock>
    </section>
  );
}
