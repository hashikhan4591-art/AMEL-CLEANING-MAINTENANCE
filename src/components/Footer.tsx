import { ArrowUpRight, MapPin, Clock, ShieldCheck } from "lucide-react";
import { NAV_LINKS, type Page } from "../data/content";

export default function Footer({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-ivory-50">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <button onClick={() => onNavigate("home")} className="flex items-center gap-3 text-left">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory-50 font-display text-xl font-semibold text-forest-900">
                A
              </span>
              <span className="leading-none">
                <span className="block font-display text-2xl font-semibold tracking-[0.08em]">AMEL</span>
                <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.3em] text-champagne-400">
                  Cleaning Maintenance Inc.
                </span>
              </span>
            </button>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ivory-100/70">
              Professional cleaning and maintenance solutions designed to keep your workplace clean, comfortable, and operating at its best — since 2000.
            </p>
            <div className="mt-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-champagne-400" />
              <p className="text-[13px] leading-snug text-ivory-100/80">
                <span className="font-bold text-ivory-50">25+ years of dependable service.</span> Consistent standards, professional teams, lasting client relationships.
              </p>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-champagne-400">Explore</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.page}>
                  <button onClick={() => onNavigate(l.page)} className="group flex items-center gap-2 text-[15px] font-medium text-ivory-100/80 transition-colors hover:text-ivory-50">
                    <span className="h-px w-4 bg-champagne-500 transition-all duration-300 group-hover:w-7" />
                    {l.label}
                  </button>
                </li>
              ))}
              <li>
                <button onClick={() => onNavigate("services")} className="group flex items-center gap-2 text-[15px] font-medium text-ivory-100/80 transition-colors hover:text-ivory-50">
                  <span className="h-px w-4 bg-champagne-500 transition-all duration-300 group-hover:w-7" />
                  Request a Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-champagne-400">Get in Touch</p>
            <ul className="mt-5 space-y-4 text-[15px] text-ivory-100/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" />
                <span>Serving commercial clients across the region.<br />Contact us to confirm coverage for your facility.</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" />
                <span>Quotes responded to within 1 business day.</span>
              </li>
            </ul>
            <button
              onClick={() => onNavigate("contact")}
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-champagne-500 px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-forest-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-champagne-400"
            >
              Request a Free Quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="pointer-events-none mt-16 select-none overflow-hidden border-t border-white/10 pt-8">
          <p className="text-center font-display text-[18vw] font-light leading-[0.8] tracking-[0.04em] text-white/[0.06] lg:text-[190px]">
            AMEL
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[12px] text-ivory-100/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Amel Cleaning Maintenance Inc. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em]">Est. 2000 — Your Space. Our Standard.</p>
        </div>
      </div>
    </footer>
  );
}
