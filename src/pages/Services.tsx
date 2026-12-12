import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Clock, Info } from "lucide-react";
import { IMAGES, SERVICES, PLACEHOLDER_SERVICES, type Page } from "../data/content";
import { Reveal, LineReveal, ImageReveal, Eyebrow } from "../components/Reveal";
import QuoteForm from "../components/QuoteForm";

const FAQS = [
  { q: "How do I get started?", a: "Simply request a free quote through our form or contact page. We'll arrange a walk-through of your facility, discuss your needs, and prepare a tailored proposal — with no obligation." },
  { q: "Can services be tailored to my facility?", a: "Yes. Every facility is different, so every plan is too. We tailor scope, frequency and scheduling around your building, your hours and your budget." },
  { q: "What areas do you cover?", a: "We serve commercial clients across the region. Contact us with your facility location and we'll confirm coverage and next steps promptly." },
  { q: "How quickly will I receive a quote?", a: "Most quote requests receive a response within one business day. Larger or more complex facilities may need a walk-through first — we'll keep you updated throughout." },
];

export default function Services({ onNavigate }: { onNavigate: (p: Page) => void }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-ivory-50">
      {/* Hero */}
      <section className="grain relative -mt-[76px] overflow-hidden bg-forest-950 pt-40  md:pt-48">
        <div className="absolute inset-0">
          <img src={IMAGES.skyscraper} alt="Modern glass commercial building" className="img-warm h-full w-full object-cover opacity-40" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/80 to-forest-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-10 lg:px-10">
          <Reveal><Eyebrow light>Our Services</Eyebrow></Reveal>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-light leading-[1.02] text-ivory-50 sm:text-6xl lg:text-7xl">
            <LineReveal>Cleaning &amp; maintenance</LineReveal>
            <LineReveal delay={0.1}><em className="italic text-champagne-300">without compromise.</em></LineReveal>
          </h1>
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-ivory-100/80">
              Four core services, one standard. Explore what we offer — and how each service keeps your facility clean, comfortable and operating at its best.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Detailed services */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl space-y-24 px-6 lg:space-y-32 lg:px-10">
          {SERVICES.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={s.id} id={s.id} className="scroll-mt-32">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                    <Reveal>
                      <div className="relative">
                        <ImageReveal src={s.image} alt={s.alt} className="aspect-[16/10] rounded-[28px]" />
                        <span className="absolute -bottom-5 left-6 rounded-full bg-forest-900 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-champagne-300 shadow-xl">
                          {s.frequency}
                        </span>
                      </div>
                    </Reveal>
                  </div>
                  <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                    <Reveal delay={0.1}>
                      <p className="font-display text-6xl font-light text-ivory-300">{s.number}</p>
                      <h2 className="mt-3 font-display text-3xl font-light leading-tight text-charcoal-900 sm:text-4xl">{s.title}</h2>
                      <p className="mt-4 text-[15px] leading-relaxed text-charcoal-700">{s.description}</p>
                      <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.22em] text-forest-800">What’s included</p>
                      <ul className="mt-3 space-y-2.5">
                        {s.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-3 text-[14px] font-medium text-charcoal-700">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest-900">
                              <Check className="h-3 w-3 text-champagne-300" />
                            </span>
                            {inc}
                          </li>
                        ))}
                      </ul>
                      <button onClick={() => onNavigate("contact")} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-ivory-50 transition-all duration-300 hover:-translate-y-0.5">
                        Request this service <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </Reveal>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Placeholders */}
      <section className="border-y border-dashed border-champagne-600/40 bg-ivory-100 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-champagne-600">
                  <Info className="h-4 w-4" /> Additional Services — Details to Be Confirmed
                </p>
                <h2 className="mt-3 font-display text-3xl font-light text-charcoal-900 sm:text-4xl">More ways we can help — <em className="italic text-forest-700">coming soon.</em></h2>
              </div>
              <p className="max-w-sm text-[13px] leading-relaxed text-charcoal-500">
                The services below are placeholders pending confirmation from Amel Cleaning Maintenance Inc. Scope and availability will be updated once confirmed.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {PLACEHOLDER_SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.1}>
                <div className="group relative overflow-hidden rounded-[24px] border-2 border-dashed border-champagne-600/40 bg-white">
                  <div className="relative h-52 overflow-hidden">
                    <img src={s.image} alt={s.alt} loading="lazy" className="img-warm h-full w-full object-cover opacity-70 grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                    <span className="absolute left-4 top-4 rounded-full bg-forest-950/80 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-champagne-300 backdrop-blur">
                      To be confirmed
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="font-display text-sm italic text-champagne-600">{s.number}</p>
                    <h3 className="mt-1 font-display text-2xl font-light text-charcoal-900">{s.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-charcoal-700">{s.short}</p>
                    <p className="mt-4 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-charcoal-500">
                      <Clock className="h-3.5 w-3.5" /> {s.frequency}
                    </p>
                    <button onClick={() => onNavigate("contact")} className="mt-5 text-[12px] font-bold uppercase tracking-[0.16em] text-forest-900">
                      <span className="link-line">Ask about this service</span>
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <Reveal><Eyebrow>Questions</Eyebrow></Reveal>
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] text-charcoal-900 sm:text-5xl">
              <LineReveal>Before you</LineReveal>
              <LineReveal delay={0.1}><em className="italic text-forest-700">ask…</em></LineReveal>
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-5 text-[15px] leading-relaxed text-charcoal-700">
                Everything you need to know about working with Amel. Still curious? <button onClick={() => onNavigate("contact")} className="font-bold text-forest-900 underline-offset-4 hover:underline">Get in touch</button> — we’re happy to help.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <div className="divide-y divide-ivory-300 border-y border-ivory-300">
              {FAQS.map((f, i) => {
                const open = openFaq === i;
                return (
                  <Reveal key={f.q} delay={i * 0.06}>
                    <div>
                      <button
                        onClick={() => setOpenFaq(open ? null : i)}
                        className="flex w-full items-center justify-between gap-6 py-6 text-left"
                        aria-expanded={open}
                      >
                        <span className={`font-display text-xl font-light transition-colors sm:text-2xl ${open ? "text-forest-800" : "text-charcoal-900"}`}>{f.q}</span>
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1 transition-all duration-500 ${open ? "rotate-180 bg-forest-900 text-champagne-300 ring-forest-900" : "text-forest-900 ring-ivory-300"}`}>
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-2xl pb-7 text-[15px] leading-relaxed text-charcoal-700">{f.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 lg:pb-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <Reveal><Eyebrow>Ready When You Are</Eyebrow></Reveal>
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] text-charcoal-900 sm:text-5xl">
              <LineReveal>Let’s keep your workplace</LineReveal>
              <LineReveal delay={0.1}><em className="italic text-forest-700">at its best.</em></LineReveal>
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-charcoal-700">
                Request a free, no-obligation quote today — and experience the standard that businesses have trusted since 2000.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 overflow-hidden rounded-[24px]">
                <ImageReveal src={IMAGES.conference2} alt="Pristine conference room" className="aspect-[16/9]" />
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15}><QuoteForm /></Reveal>
        </div>
      </section>
    </div>
  );
}
