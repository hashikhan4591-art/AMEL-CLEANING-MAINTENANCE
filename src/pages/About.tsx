import { motion } from "framer-motion";
import { ArrowRight, Award, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { IMAGES, type Page } from "../data/content";
import { Reveal, LineReveal, ImageReveal, Eyebrow } from "../components/Reveal";
import QuoteForm from "../components/QuoteForm";

export default function About({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <div className="bg-ivory-50">
      {/* Hero */}
      <section className="grain relative -mt-[76px] overflow-hidden bg-forest-950 pt-40  md:pt-48">
        <div className="absolute inset-0">
          <img src={IMAGES.glassCity} alt="Modern glass commercial buildings" className="img-warm h-full w-full object-cover opacity-40" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/80 to-forest-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-10 lg:px-10">
          <Reveal><Eyebrow light>About Us</Eyebrow></Reveal>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-light leading-[1.02] text-ivory-50 sm:text-6xl lg:text-7xl">
            <LineReveal>Two decades of care,</LineReveal>
            <LineReveal delay={0.1}><em className="italic text-champagne-300">one standard: excellence.</em></LineReveal>
          </h1>
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-ivory-100/80">
              Amel Cleaning Maintenance Inc. was founded in 2000 with a simple belief — that a well-maintained workplace reflects the professionalism of the business inside it. Twenty-five years later, that belief still guides everything we do.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="mt-10 flex flex-wrap gap-3">
              {["Est. 2000", "Commercial Specialists", "Dependable Teams"].map((t) => (
                <span key={t} className="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-ivory-100/85 backdrop-blur">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <Reveal><Eyebrow>Our Story</Eyebrow></Reveal>
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.08] text-charcoal-900 sm:text-5xl">
              Built on trust. <em className="italic text-forest-700">Kept by consistency.</em>
            </h2>
            <Reveal delay={0.15}>
              <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-charcoal-700">
                <p>
                  When Amel Cleaning Maintenance Inc. began in <strong className="text-charcoal-900">2000</strong>, the goal was straightforward: provide businesses with cleaning and maintenance services they could rely on without having to think about them. No missed visits. No corners cut. No surprises.
                </p>
                <p>
                  Over the years, that approach earned us something more valuable than contracts — <strong className="text-charcoal-900">long-term client relationships</strong>. Businesses stayed with us because their facilities looked better, their teams felt better, and their clients noticed the difference.
                </p>
                <p>
                  Today, we continue to serve professional facilities with the same values that started it all: professionalism, attention to detail, and dependable service. Whether it’s a daily office clean or a full facility maintenance programme, every job is held to the same standard — <em className="font-display italic text-forest-800">our standard of excellence.</em>
                </p>
              </div>
            </Reveal>

            {/* Timeline */}
            <div className="mt-14 space-y-0">
              {[
                { year: "2000", title: "Founded", text: "Amel Cleaning Maintenance Inc. is established with a commitment to dependable commercial cleaning." },
                { year: "2000s", title: "Growing partnerships", text: "Word of mouth and repeat business expand our portfolio of offices and professional facilities." },
                { year: "Today", title: "25+ years strong", text: "A trusted name in facility care — same values, same standard, every single day." },
              ].map((t, i) => (
                <Reveal key={t.year} delay={i * 0.1}>
                  <div className="group flex gap-6 border-t border-ivory-300 py-7 transition-colors duration-300 hover:bg-white/60 sm:gap-10 sm:px-4">
                    <p className="w-20 shrink-0 font-display text-2xl font-light italic text-champagne-600 sm:text-3xl">{t.year}</p>
                    <div>
                      <h3 className="font-display text-2xl font-light text-charcoal-900">{t.title}</h3>
                      <p className="mt-1.5 max-w-lg text-[14px] leading-relaxed text-charcoal-700">{t.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal delay={0.1}>
                <ImageReveal src={IMAGES.lobby2} alt="Elegant lobby maintained by Amel" className="aspect-[4/5] rounded-[28px]" />
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-[22px] bg-forest-900 p-6 text-ivory-50">
                    <p className="font-display text-4xl font-light text-champagne-300">25+</p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-ivory-100/60">Years of service</p>
                  </div>
                  <div className="rounded-[22px] bg-white p-6 ring-1 ring-ivory-200">
                    <p className="font-display text-4xl font-light text-forest-900">2000</p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-charcoal-500">Year founded</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-4 overflow-hidden rounded-[22px]">
                  <ImageReveal src={IMAGES.team} alt="Professional team in a modern conference room" className="aspect-[16/9]" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="grain relative overflow-hidden bg-forest-950 py-24 text-ivory-50 lg:py-32">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <Reveal><div className="flex justify-center"><Eyebrow light>What We Stand For</Eyebrow></div></Reveal>
            <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-light leading-[1.05] sm:text-5xl">
              <LineReveal>Values you can</LineReveal>
              <LineReveal delay={0.1}><em className="italic text-champagne-300">see in every space.</em></LineReveal>
            </h2>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Reliability", text: "We show up, on schedule, every time. Your facility never waits on us." },
              { icon: Sparkles, title: "Detail", text: "We sweat the small stuff — because your clients notice it too." },
              { icon: Award, title: "Professionalism", text: "Trained, uniformed, courteous teams who represent your business well." },
              { icon: HeartHandshake, title: "Partnership", text: "We listen first, then deliver. Long-term trust over short-term jobs." },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="group h-full rounded-[24px] border border-white/10 bg-white/5 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-champagne-400/40 hover:bg-white/10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-champagne-500/15 ring-1 ring-champagne-400/30 transition-transform duration-500 group-hover:scale-110">
                    <v.icon className="h-5 w-5 text-champagne-300" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-light">{v.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ivory-100/70">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-14 grid items-center gap-8 rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-8">
                <p className="font-display text-2xl font-light leading-snug sm:text-3xl">
                  “We don’t just clean buildings. We help businesses <em className="italic text-champagne-300">look their best</em> — for their clients, their teams, and themselves.”
                </p>
                <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.22em] text-ivory-100/50">— The Amel Standard, since 2000</p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <button onClick={() => onNavigate("contact")} className="group inline-flex items-center gap-2 rounded-full bg-champagne-500 px-7 py-4 text-[12px] font-bold uppercase tracking-[0.14em] text-forest-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-champagne-400">
                  Work with us <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <Reveal><Eyebrow>Next Step</Eyebrow></Reveal>
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] text-charcoal-900 sm:text-5xl">
              <LineReveal>Experience the</LineReveal>
              <LineReveal delay={0.1}><em className="italic text-forest-700">Amel difference.</em></LineReveal>
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-charcoal-700">
                Join the businesses that have trusted Amel since 2000. Request a free quote and see what consistent, professional facility care feels like.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.4 }} className="mt-8 overflow-hidden rounded-[24px]">
                <ImageReveal src={IMAGES.businessman} alt="Confident professional in a modern office" className="aspect-[16/9]" />
              </motion.div>
            </Reveal>
          </div>
          <Reveal delay={0.15}><QuoteForm /></Reveal>
        </div>
      </section>
    </div>
  );
}
