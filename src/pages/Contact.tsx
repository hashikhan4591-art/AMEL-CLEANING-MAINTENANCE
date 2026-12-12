import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { IMAGES, type Page } from "../data/content";
import { Reveal, LineReveal, ImageReveal, Eyebrow } from "../components/Reveal";
import QuoteForm from "../components/QuoteForm";

export default function Contact({ onNavigate }: { onNavigate: (p: Page) => void }) {
  void onNavigate;
  return (
    <div className="bg-ivory-50">
      {/* Hero */}
      <section className="grain relative -mt-[76px] overflow-hidden bg-forest-950 pt-40  md:pt-48">
        <div className="absolute inset-0">
          <img src={IMAGES.reception} alt="Maintained corporate reception" className="img-warm h-full w-full object-cover opacity-40" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/80 to-forest-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-10 lg:px-10">
          <Reveal><Eyebrow light>Contact Us</Eyebrow></Reveal>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-light leading-[1.02] text-ivory-50 sm:text-6xl lg:text-7xl">
            <LineReveal>Let’s Keep Your</LineReveal>
            <LineReveal delay={0.1}>Workplace <em className="italic text-champagne-300">at Its Best.</em></LineReveal>
          </h1>
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-ivory-100/80">
              Tell us about your facility and we’ll prepare a tailored, no-obligation quote. We respond to every inquiry within one business day.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact grid */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          {/* Info column */}
          <div className="lg:col-span-5">
            <Reveal><Eyebrow>How to Reach Us</Eyebrow></Reveal>
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] text-charcoal-900 sm:text-5xl">
              <LineReveal>We’d love to</LineReveal>
              <LineReveal delay={0.1}><em className="italic text-forest-700">hear from you.</em></LineReveal>
            </h2>

            <div className="mt-10 space-y-4">
              {[
                { icon: Mail, title: "Email Us", text: "Send your inquiry through the form — it’s the fastest way to reach our team.", action: "Use the quote form" },
                { icon: Phone, title: "Call Us", text: "Prefer to talk? Reach out and we’ll walk through your needs together.", action: "Request a callback via form" },
                { icon: MapPin, title: "Service Area", text: "Serving commercial clients across the region. Contact us to confirm coverage for your facility.", action: "Check coverage" },
                { icon: Clock, title: "Response Time", text: "Every inquiry is answered within 1 business day — usually much sooner.", action: "Within 1 business day" },
              ].map((c, i) => (
                <Reveal key={c.title} delay={i * 0.07}>
                  <div className="group flex gap-5 rounded-[22px] bg-white p-6 ring-1 ring-ivory-200 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(14,46,34,0.3)]">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-900 transition-transform duration-500 group-hover:scale-110">
                      <c.icon className="h-5 w-5 text-champagne-300" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-light text-charcoal-900">{c.title}</h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-charcoal-700">{c.text}</p>
                      <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-champagne-600">{c.action}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="mt-6 flex items-start gap-4 rounded-[22px] bg-forest-900 p-6 text-ivory-50">
                <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-champagne-300" />
                <p className="text-[14px] leading-relaxed text-ivory-100/80">
                  <strong className="text-ivory-50">Your privacy matters.</strong> Your details are used only to prepare your quote and will never be shared with third parties.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.35}>
              <div className="mt-6 overflow-hidden rounded-[22px]">
                <ImageReveal src={IMAGES.meeting} alt="Professionally maintained meeting space" className="aspect-[16/9]" />
              </div>
            </Reveal>
          </div>

          {/* Form column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="lg:sticky lg:top-32">
                <QuoteForm />
                <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                  {[
                    { k: "Free", v: "No-obligation quote" },
                    { k: "1 Day", v: "Response time" },
                    { k: "25+", v: "Years trusted" },
                  ].map((s) => (
                    <div key={s.v} className="rounded-2xl bg-ivory-100 px-4 py-5 ring-1 ring-ivory-200">
                      <p className="font-display text-2xl font-light text-forest-900">{s.k}</p>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-charcoal-500">{s.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bottom strip */}
      <section className="border-t border-ivory-200 bg-ivory-100 py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center lg:flex-row lg:px-10 lg:text-left">
          <p className="max-w-xl font-display text-2xl font-light leading-snug text-charcoal-900 sm:text-3xl">
            Prefer to explore first? <em className="italic text-forest-700">See what we do.</em>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onNavigate("services")}
              className="rounded-full bg-forest-900 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-ivory-50 transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore Services
            </button>
            <button
              onClick={() => onNavigate("about")}
              className="rounded-full border border-forest-900 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-forest-900 transition-all duration-300 hover:bg-forest-900 hover:text-ivory-50"
            >
              About Amel
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
