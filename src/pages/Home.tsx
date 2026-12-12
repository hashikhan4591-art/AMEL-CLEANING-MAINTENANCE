import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, BadgeCheck, Building2, CalendarCheck, ChevronDown, ShieldCheck, Sparkles } from "lucide-react";
import { IMAGES, SERVICES, GALLERY, type Page } from "../data/content";
import { Reveal, LineReveal, ImageReveal, Eyebrow } from "../components/Reveal";
import QuoteForm from "../components/QuoteForm";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Home({ onNavigate }: { onNavigate: (p: Page) => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const marqueeItems = ["Commercial Cleaning", "Facility Maintenance", "Floor Care", "Day Porter Support", "Since 2000", "Premium Facility Care"];

  return (
    <div className="bg-ivory-50">
      {/* ============ HERO ============ */}
      <section ref={heroRef} className="grain relative -mt-[76px] overflow-hidden bg-forest-950 ">
        <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
          <img src={IMAGES.hero} alt="Beautifully maintained modern commercial interior" className="img-warm h-full w-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/70 to-forest-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-forest-950/40" />
        </motion.div>

        {/* Vertical side label */}
        <div className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 items-center gap-4 lg:flex">
          <span className="vertical-text text-[10px] font-bold uppercase tracking-[0.4em] text-ivory-100/60">Est. 2000 — Premium Facility Care</span>
          <span className="h-24 w-px bg-champagne-400/50" />
        </div>

        <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-10 pt-40 md:pt-48 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15, ease: EASE }}>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-champagne-400/40 bg-forest-950/50 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-champagne-300 backdrop-blur">
                <Award className="h-3.5 w-3.5" /> Serving businesses since 2000
              </span>
              <span className="hidden rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-ivory-100/80 backdrop-blur sm:inline-flex">
                25+ Years of Excellence
              </span>
            </div>
          </motion.div>

          <h1 className="mt-7 max-w-5xl font-display text-[13.5vw] font-light leading-[0.95] text-ivory-50 sm:text-7xl lg:text-[96px]">
            <span className="block overflow-hidden">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.25, ease: EASE }}>
                Your Space.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.38, ease: EASE }}>
                Our Standard of <em className="font-normal italic text-champagne-300">Excellence.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
            className="mt-6 max-w-xl text-[16px] leading-relaxed text-ivory-100/85 sm:text-lg"
          >
            Professional cleaning and maintenance solutions designed to keep your workplace clean, comfortable, and operating at its best.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.68, ease: EASE }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              onClick={() => onNavigate("contact")}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-champagne-500 px-8 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-forest-950 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-15px_rgba(201,169,106,0.6)]"
            >
              Request a Free Quote
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => onNavigate("services")}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-ivory-50/40 px-8 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-ivory-50 backdrop-blur transition-all duration-300 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950"
            >
              Explore Our Services
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>

          {/* Hero stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
            className="mt-14 grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-6"
          >
            {[
              { k: "25+", v: "Years in business" },
              { k: "2000", v: "Established" },
              { k: "100%", v: "Commitment to quality" },
            ].map((s) => (
              <div key={s.v} className="px-4 first:pl-0 sm:px-8">
                <p className="font-display text-3xl font-light text-champagne-300 sm:text-4xl">{s.k}</p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-ivory-100/60">{s.v}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 flex items-center gap-2 text-ivory-100/50"
          >
            <ChevronDown className="h-4 w-4 animate-bounce" />
            <span className="text-[11px] font-bold uppercase tracking-[0.24em]">Scroll to explore</span>
          </motion.div>
        </motion.div>
      </section>

      {/* ============ MARQUEE ============ */}
      <div className="overflow-hidden border-b border-ivory-200 bg-ivory-100 py-4" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-display text-lg italic text-forest-800">{t}</span>
              <Sparkles className="h-4 w-4 text-champagne-600" />
            </span>
          ))}
        </div>
      </div>

      {/* ============ INTRO ============ */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
          <div className="lg:col-span-6">
            <Reveal><Eyebrow>Our Story · Since 2000</Eyebrow></Reveal>
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] text-charcoal-900 sm:text-5xl lg:text-[56px]">
              <LineReveal>Experience You Can See.</LineReveal>
              <LineReveal delay={0.1}><em className="italic text-forest-700">Quality You Can Trust.</em></LineReveal>
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-xl text-[16px] leading-relaxed text-charcoal-700">
                For over two decades, <strong className="font-bold text-charcoal-900">Amel Cleaning Maintenance Inc.</strong> has helped businesses present their best — every single day. We combine dependable cleaning with thoughtful facility maintenance, delivered by professional teams who treat your space like their own.
              </p>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-charcoal-700">
                No shortcuts. No surprises. Just consistent, meticulous care that keeps your workplace welcoming for clients and comfortable for the people who work there.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-9 flex flex-wrap gap-8">
                <div>
                  <p className="font-display text-4xl font-light text-forest-900">25<span className="text-champagne-600">+</span></p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal-500">Years of service</p>
                </div>
                <div className="h-12 w-px bg-ivory-300" />
                <div>
                  <p className="font-display text-4xl font-light text-forest-900">2000</p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal-500">Founded</p>
                </div>
                <div className="h-12 w-px bg-ivory-300" />
                <div>
                  <p className="font-display text-4xl font-light text-forest-900">1<span className="text-champagne-600">st</span></p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal-500">Impression, every time</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <button onClick={() => onNavigate("about")} className="group mt-10 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-forest-900">
                <span className="link-line">Discover our story</span>
                <ArrowRight className="h-4 w-4 text-champagne-600 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6">
            <Reveal delay={0.1} className="relative">
              <ImageReveal src={IMAGES.introMain} alt="Spacious modern office interior" className="aspect-[4/3] rounded-[28px]" />
              <motion.div
                initial={{ opacity: 0, y: 30, rotate: -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: -2 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
                className="absolute -bottom-10 -left-4 w-44 sm:-left-8 sm:w-56"
              >
                <ImageReveal src={IMAGES.introSmall} alt="Professional cleaner at work" className="aspect-[3/4] rounded-2xl shadow-2xl ring-4 ring-ivory-50" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
                className="absolute -top-5 right-4 flex items-center gap-3 rounded-2xl bg-forest-900 px-5 py-4 text-ivory-50 shadow-xl sm:right-8"
              >
                <BadgeCheck className="h-6 w-6 text-champagne-300" />
                <div className="leading-tight">
                  <p className="font-display text-lg">Trusted Since 2000</p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-ivory-100/60">Dependable · Professional</p>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ SERVICES PREVIEW ============ */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal><Eyebrow>What We Do</Eyebrow></Reveal>
              <h2 className="mt-6 max-w-2xl font-display text-4xl font-light leading-[1.05] text-charcoal-900 sm:text-5xl">
                <LineReveal>Cleaning &amp; maintenance,</LineReveal>
                <LineReveal delay={0.1}><em className="italic text-forest-700">done properly.</em></LineReveal>
              </h2>
            </div>
            <Reveal delay={0.2}>
              <button onClick={() => onNavigate("services")} className="group inline-flex items-center gap-2 rounded-full border border-forest-900 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-forest-900 transition-all duration-300 hover:bg-forest-900 hover:text-ivory-50">
                All services <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Reveal>
          </div>

          <div className="mt-16 space-y-20 lg:space-y-28">
            {SERVICES.map((s, i) => {
              const flip = i % 2 === 1;
              return (
                <article key={s.id} className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-14 ${flip ? "" : ""}`}>
                  <div className={`relative lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                    <Reveal>
                      <div className="group relative cursor-pointer" onClick={() => onNavigate("services")}>
                        <ImageReveal src={s.image} alt={s.alt} className="aspect-[16/10] rounded-[28px]" />
                        <div className="absolute inset-0 rounded-[28px] bg-gradient-to-t from-forest-950/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        <span className="absolute left-5 top-5 rounded-full bg-ivory-50/90 px-4 py-2 font-display text-sm italic text-forest-900 backdrop-blur">
                          {s.number} — {s.frequency}
                        </span>
                        <span className="absolute bottom-5 right-5 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full bg-champagne-500 text-forest-950 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </div>
                    </Reveal>
                  </div>
                  <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                    <Reveal delay={0.1}>
                      <p className="font-display text-6xl font-light text-ivory-300">{s.number}</p>
                      <h3 className="mt-3 font-display text-3xl font-light leading-tight text-charcoal-900 sm:text-4xl">{s.title}</h3>
                      <p className="mt-4 text-[15px] font-semibold leading-relaxed text-forest-800">{s.short}</p>
                      <p className="mt-3 text-[15px] leading-relaxed text-charcoal-700">{s.description}</p>
                      <button onClick={() => onNavigate("services")} className="group mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-forest-900">
                        <span className="link-line">Learn more</span>
                        <ArrowRight className="h-4 w-4 text-champagne-600 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </Reveal>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE AMEL ============ */}
      <section className="grain relative overflow-hidden bg-forest-950 py-24 text-ivory-50 lg:py-32">
        <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-champagne-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-forest-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal><Eyebrow light>Why Choose Amel</Eyebrow></Reveal>
              <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] sm:text-5xl">
                <LineReveal>The partner your</LineReveal>
                <LineReveal delay={0.1}><em className="italic text-champagne-300">facility deserves.</em></LineReveal>
              </h2>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ivory-100/75">
                  Since 2000, businesses have trusted Amel to keep their spaces immaculate — not because we promise perfection, but because we deliver consistency, day after day, year after year.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="relative mt-10 hidden lg:block">
                  <ImageReveal src={IMAGES.lobby2} alt="Elegant corporate lobby maintained by Amel" className="aspect-[4/5] rounded-[28px]" />
                  <div className="absolute -bottom-6 -right-6 rounded-2xl bg-champagne-500 px-6 py-5 text-forest-950 shadow-2xl">
                    <p className="font-display text-3xl font-medium">25+ Years</p>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em]">of trusted service</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-px overflow-hidden rounded-[28px] bg-white/10 ring-1 ring-white/10 sm:grid-cols-2">
                {[
                  { icon: Award, title: "Established Experience", text: "Serving businesses since 2000 — over two decades of proven, dependable facility care." },
                  { icon: ShieldCheck, title: "Consistent Standards", text: "Checklists, inspections and trained teams ensure the same high standard, every visit." },
                  { icon: Sparkles, title: "Attention to Detail", text: "From lobbies to boardrooms, we notice the details others miss — and we take care of them." },
                  { icon: Building2, title: "Dependable Relationships", text: "We build long-term partnerships, not one-off jobs. Your facility, our shared reputation." },
                ].map((f, i) => (
                  <Reveal key={f.title} delay={i * 0.08} className="bg-forest-900/80 p-8 backdrop-blur transition-colors duration-500 hover:bg-forest-800">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-champagne-500/15 ring-1 ring-champagne-400/30">
                      <f.icon className="h-5 w-5 text-champagne-300" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-light">{f.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-ivory-100/70">{f.text}</p>
                    <p className="mt-5 font-display text-sm italic text-champagne-400/70">0{i + 1}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[28px] border border-champagne-400/25 bg-white/5 p-8 sm:flex-row sm:items-center">
                  <p className="max-w-md font-display text-2xl font-light leading-snug">
                    “A clean facility isn’t a luxury. It’s the <em className="italic text-champagne-300">first impression</em> of your business.”
                  </p>
                  <button onClick={() => onNavigate("contact")} className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-champagne-500 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-forest-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-champagne-400">
                    Get a quote <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <Reveal><div className="flex justify-center"><Eyebrow>A Closer Look</Eyebrow></div></Reveal>
            <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-light leading-[1.05] text-charcoal-900 sm:text-5xl">
              <LineReveal>Professionally maintained,</LineReveal>
              <LineReveal delay={0.1}><em className="italic text-forest-700">beautifully presented.</em></LineReveal>
            </h2>
            <Reveal delay={0.2}>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-charcoal-700">
                A glimpse into the commercial environments we care for — offices, lobbies, meeting spaces and common areas kept at their best.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {GALLERY.map((g, i) => (
              <Reveal key={g.label} delay={(i % 4) * 0.08} className={g.tall ? "row-span-2" : ""}>
                <div className="group relative h-full overflow-hidden rounded-[22px]">
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    className={`img-warm w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] ${g.tall ? "aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[420px]" : "aspect-[4/3]"}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 right-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-champagne-300">{g.label}</p>
                    <p className="mt-1 font-display text-lg italic text-ivory-50">Maintained by Amel</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ APPROACH ============ */}
      <section className="border-y border-ivory-200 bg-ivory-100 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal><Eyebrow>Our Approach</Eyebrow></Reveal>
              <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] text-charcoal-900 sm:text-5xl">
                <LineReveal>Simple process.</LineReveal>
                <LineReveal delay={0.1}><em className="italic text-forest-700">Serious standards.</em></LineReveal>
              </h2>
              <Reveal delay={0.2}>
                <p className="mt-5 text-[15px] leading-relaxed text-charcoal-700">
                  Getting started is straightforward. We handle the details — you enjoy a facility that always looks its best.
                </p>
                <button onClick={() => onNavigate("contact")} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-forest-900 px-7 py-4 text-[12px] font-bold uppercase tracking-[0.14em] text-ivory-50 transition-all duration-300 hover:-translate-y-0.5">
                  Start the conversation <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </Reveal>
            </div>

            <div className="relative lg:col-span-8">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.4, ease: EASE }}
                className="absolute left-[27px] top-2 h-[calc(100%-16px)] w-px origin-top bg-gradient-to-b from-champagne-500 via-forest-700 to-forest-900 sm:left-[35px]"
              />
              <div className="space-y-10">
                {[
                  { n: "01", title: "Walk-through & Assessment", text: "We visit your facility, listen to your needs, and assess every space — from entrances to back offices." },
                  { n: "02", title: "Tailored Plan & Quote", text: "You receive a clear, no-obligation proposal with scope, schedule and transparent pricing." },
                  { n: "03", title: "Professional Service", text: "Our trained, uniformed teams deliver consistent cleaning and maintenance to agreed standards." },
                  { n: "04", title: "Ongoing Quality Checks", text: "Regular inspections and open communication keep standards high — and your facility at its best." },
                ].map((step, i) => (
                  <Reveal key={step.n} delay={i * 0.1}>
                    <div className="group flex gap-5 sm:gap-8">
                      <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest-900 font-display text-lg italic text-champagne-300 ring-4 ring-ivory-100 transition-transform duration-500 group-hover:scale-110 sm:h-[72px] sm:w-[72px]">
                        {step.n}
                      </span>
                      <div className="rounded-[22px] bg-white p-6 ring-1 ring-ivory-200 transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_24px_50px_-24px_rgba(14,46,34,0.3)] sm:p-7">
                        <h3 className="font-display text-2xl font-light text-charcoal-900">{step.title}</h3>
                        <p className="mt-2 text-[14px] leading-relaxed text-charcoal-700">{step.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-full border border-ivory-300 bg-white px-8 py-5 text-[12px] font-bold uppercase tracking-[0.18em] text-forest-800">
              <span className="flex items-center gap-2"><CalendarCheck className="h-4 w-4 text-champagne-600" /> Flexible scheduling</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-champagne-600" /> Trained &amp; vetted teams</span>
              <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-champagne-600" /> Quality inspected</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ QUOTE CTA ============ */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <img src={IMAGES.building} alt="" aria-hidden="true" className="img-warm h-full w-full object-cover opacity-[0.08]" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory-50 via-transparent to-ivory-50" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <Reveal><Eyebrow>Request a Quote</Eyebrow></Reveal>
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] text-charcoal-900 sm:text-5xl lg:text-[56px]">
              <LineReveal>Let’s Keep Your</LineReveal>
              <LineReveal delay={0.1}>Workplace <em className="italic text-forest-700">at Its Best.</em></LineReveal>
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-charcoal-700">
                Tell us about your facility and we’ll prepare a tailored, no-obligation quote. Most inquiries receive a response within one business day.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <ul className="mt-8 space-y-4">
                {["Free, no-obligation assessment", "Transparent pricing — no hidden costs", "Flexible schedules around your business"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-[15px] font-semibold text-charcoal-900">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest-900"><BadgeCheck className="h-4 w-4 text-champagne-300" /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-10 flex items-center gap-4">
                <ImageReveal src={IMAGES.reception} alt="Maintained reception area" className="h-20 w-28 rounded-2xl" />
                <p className="max-w-[240px] text-[13px] leading-relaxed text-charcoal-500">
                  <span className="font-bold text-charcoal-900">Serving businesses since 2000.</span><br />Experience you can see. Quality you can trust.
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <QuoteForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
