import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { NAV_LINKS, type Page } from "../data/content";

export default function Navbar({
  page,
  onNavigate,
  dark = false,
}: {
  page: Page;
  onNavigate: (p: Page) => void;
  dark?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open ]);

  const solid = scrolled || open;
  const textDark = solid ? "text-charcoal-900" : dark ? "text-ivory-50" : "text-charcoal-900";

  const go = (p: Page) => {
    setOpen(false);
    onNavigate(p);
  };

  return (
    <>
      {/* Top strip */}
      <div className={`relative z-50 hidden border-b md:block ${solid ? "border-ivory-200 bg-ivory-50" : "border-white/10 bg-forest-950"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 lg:px-10">
          <p className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${solid ? "text-forest-700" : "text-ivory-100/80"}`}>
            Serving businesses since 2000
          </p>
          <div className="flex items-center gap-6">
            <span className={`flex items-center gap-2 text-[11px] font-semibold tracking-wide ${solid ? "text-charcoal-700" : "text-ivory-100/80"}`}>
              <Phone className="h-3 w-3 text-champagne-500" /> Request a free quote today
            </span>
            <span className={`h-3 w-px ${solid ? "bg-ivory-300" : "bg-white/25"}`} />
            <span className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${solid ? "text-forest-700" : "text-champagne-300"}`}>
              Commercial Cleaning &amp; Maintenance
            </span>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          solid ? "bg-ivory-50/90 shadow-[0_1px_0_0_rgba(14,46,34,0.08),0_12px_40px_-20px_rgba(14,46,34,0.25)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          {/* Logo */}
          <button onClick={() => go("home")} className="group flex items-center gap-3 text-left" aria-label="Amel Cleaning Maintenance Inc. — Home">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-900 font-display text-lg font-semibold text-champagne-300 ring-1 ring-champagne-500/40 transition-transform duration-500 group-hover:rotate-[8deg]">
              A
            </span>
            <span className="leading-none">
              <span className={`block font-display text-[22px] font-semibold tracking-[0.08em] ${textDark}`}>AMEL</span>
              <span className={`mt-1 block text-[9px] font-bold uppercase tracking-[0.3em] ${solid ? "text-champagne-600" : "text-champagne-300"}`}>
                Cleaning Maintenance Inc.
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <button
                key={l.page}
                onClick={() => go(l.page)}
                className={`link-line text-[13px] font-bold uppercase tracking-[0.14em] transition-colors ${page === l.page ? "active" : ""} ${textDark} ${page === l.page ? (solid ? "text-forest-900" : "text-champagne-300") : "opacity-80 hover:opacity-100"}`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              onClick={() => go("contact")}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-forest-900 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-ivory-50 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 translate-y-full bg-champagne-500 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
              <span className="relative transition-colors duration-300 group-hover:text-forest-950">Request a Quote</span>
              <ArrowUpRight className="relative h-4 w-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-forest-950" />
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className={`flex h-11 w-11 items-center justify-center rounded-full ring-1 lg:hidden ${solid ? "bg-forest-900 text-ivory-50 ring-forest-900" : "bg-white/10 text-ivory-50 ring-white/30 backdrop-blur"}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-30 bg-forest-950 lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-32">
              <nav className="space-y-2" aria-label="Mobile">
                {NAV_LINKS.map((l, i) => (
                  <motion.button
                    key={l.page}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => go(l.page)}
                    className="group flex w-full items-baseline gap-4 border-b border-white/10 py-5 text-left"
                  >
                    <span className="font-display text-sm italic text-champagne-400">0{i + 1}</span>
                    <span className={`font-display text-4xl font-light ${page === l.page ? "text-champagne-300" : "text-ivory-50"}`}>{l.label}</span>
                    <ArrowUpRight className="ml-auto h-5 w-5 text-champagne-400 opacity-0 transition-opacity group-hover:opacity-100" />
                  </motion.button>
                ))}
              </nav>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-champagne-400">Serving businesses since 2000</p>
                <button
                  onClick={() => go("contact")}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-champagne-500 py-4 text-sm font-bold uppercase tracking-[0.14em] text-forest-950"
                >
                  Request a Free Quote <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
