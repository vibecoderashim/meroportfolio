import { useState } from "react";
import { ArrowLeft, ArrowRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    initials: "AS",
    avatarBg: "bg-[#2563eb] text-white",
    name: "Amit Surana",
    designation: "Principal",
    company: "Eastern College of Engineering",
    project: "Institutional Web Architecture & Academic Portal",
    date: "Direct Educational Partner",
    rating: 5,
    text: "Ashim delivered an outstanding, highly responsive web portal for Eastern College of Engineering. His technical competence and proactive design approach streamlined our student and faculty communications seamlessly.",
  },
  {
    id: 2,
    initials: "RG",
    avatarBg: "bg-[#f97316] text-white",
    name: "Roshan Ghimire",
    designation: "Director",
    company: "Birat College",
    project: "Educational Web Portal & Digital Growth",
    date: "Direct Institutional Collaboration",
    rating: 5,
    text: "Ashim is an exceptionally talented developer and digital strategist. His dedication, technical precision, and innovative vision in building our digital platforms at Birat College exceeded all our expectations.",
  },
  {
    id: 3,
    initials: "PA",
    avatarBg: "bg-violet-600 text-white",
    name: "Priyanka Agrawal",
    designation: "Director",
    company: "Bigadco",
    project: "Corporate Branding & Web Ecosystem",
    date: "Strategic Enterprise Engagement",
    rating: 5,
    text: "Ashim's technical execution and digital growth strategy brought immense value to Bigadco. The web experience and marketing funnel he engineered significantly boosted our brand visibility and customer acquisition.",
  },
  {
    id: 4,
    initials: "PS",
    avatarBg: "bg-[#059669] text-white",
    name: "Pranav Shrestha",
    designation: "Director",
    company: "Mr.HVAC & MEP ENGINEERING PVT.LTD",
    project: "Engineering Corporate Portal & SEO Optimization",
    date: "Corporate Client Project",
    rating: 5,
    text: "Ashim engineered a sleek, professional digital presence for Mr.HVAC & MEP Engineering. His work elevated our online search visibility and established a strong digital footprint for our engineering services.",
  },
  {
    id: 5,
    initials: "AA",
    avatarBg: "bg-[#0b1120] text-white",
    name: "Amit Agrawal",
    designation: "Co-Founder",
    company: "Awai Nepal",
    project: "Brand Strategy & E-Commerce Infrastructure",
    date: "Startup Partner Venture",
    rating: 5,
    text: "Ashim is a master at turning ideas into high-performing digital products. His work on Awai Nepal's digital platform provided us with a seamless user experience and a powerful foundation for our business growth.",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const item = testimonials[current];

  return (
    <section id="testimonials" className="border-b border-slate-200 bg-white py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-amber-800">
              07 / Client Feedback
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#0b1120] sm:text-4xl">
              What clients say.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-[#2563eb] hover:bg-blue-50 hover:text-[#2563eb]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-[#2563eb] hover:bg-blue-50 hover:text-[#2563eb]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <figure className="mt-10 rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#faf9f6] via-blue-50/35 to-orange-50/30 p-7 sm:p-11">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100/80 text-[#2563eb]">
                <Quote className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-base font-bold text-[#0b1120]">{item.project}</p>
                <p className="font-mono text-xs text-slate-500">{item.date}</p>
              </div>
            </div>
            <div
              className="flex items-center gap-0.5 rounded-full bg-amber-50 px-3 py-1.5 text-amber-500 ring-1 ring-amber-200/70"
              aria-label="5 out of 5 stars"
            >
              {Array.from({ length: item.rating }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              ))}
            </div>
          </div>

          <blockquote className="mt-7 font-heading text-xl font-medium leading-relaxed text-[#0b1120] sm:text-2xl">
            &ldquo;{item.text}&rdquo;
          </blockquote>

          <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-6">
            <div className="flex items-center gap-3.5">
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full font-heading text-sm font-bold ${item.avatarBg}`}
                aria-hidden="true"
              >
                {item.initials}
              </span>
              <div>
                <p className="font-heading text-base font-bold text-[#0b1120]">{item.name}</p>
                <p className="text-xs font-medium text-slate-600">
                  {item.designation} · <span className="text-[#2563eb]">{item.company}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Select testimonial">
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === current}
                  aria-label={`View testimonial from ${t.name}`}
                  onClick={() => setCurrent(idx)}
                  className={`h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                    idx === current ? "w-8 bg-[#2563eb]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
