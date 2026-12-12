import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { SERVICES } from "../data/content";

const inputCls =
  "w-full rounded-xl border border-ivory-200 bg-white px-4 py-3.5 text-[15px] text-charcoal-900 placeholder:text-charcoal-500/60 outline-none transition-all duration-300 focus:border-forest-700 focus:ring-4 focus:ring-forest-900/10";
const labelCls = "mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-forest-800";

export default function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [ref, setRef] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.fullName?.trim()) errs.fullName = "Please enter your full name.";
    if (!data.businessName?.trim()) errs.businessName = "Please enter your business name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? "")) errs.email = "Please enter a valid email address.";
    if (!data.phone?.trim() || data.phone.replace(/\D/g, "").length < 7) errs.phone = "Please enter a valid phone number.";
    if (!data.service) errs.service = "Please select a service.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("sending");
    // Simulate submission — reference generated client-side
    setTimeout(() => {
      setRef(`AMEL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
      setStatus("done");
      try {
        const saved = JSON.parse(localStorage.getItem("amel-quotes") ?? "[]");
        saved.push({ ...data, ref: `AMEL-${new Date().getFullYear()}`, at: new Date().toISOString() });
        localStorage.setItem("amel-quotes", JSON.stringify(saved));
      } catch {
        /* storage unavailable */
      }
    }, 1400);
  };

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-full flex-col items-center justify-center rounded-3xl bg-forest-900 px-8 py-14 text-center text-ivory-50"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-champagne-500/20 ring-1 ring-champagne-400/40">
          <CheckCircle2 className="h-8 w-8 text-champagne-300" />
        </span>
        <h3 className="mt-6 font-display text-3xl font-light">Thank you — request received.</h3>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ivory-100/75">
          Our team will review your inquiry and respond within <strong className="text-ivory-50">1 business day</strong> with next steps and a tailored quote.
        </p>
        <p className="mt-5 rounded-full border border-white/15 px-4 py-2 text-[12px] font-bold uppercase tracking-[0.2em] text-champagne-300">
          Reference · {ref}
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-8 text-[12px] font-bold uppercase tracking-[0.18em] text-ivory-100/70 underline-offset-4 hover:text-ivory-50 hover:underline"
        >
          Submit another inquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-6 shadow-[0_30px_80px_-30px_rgba(14,46,34,0.35)] ring-1 ring-ivory-200 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-900">
          <Sparkles className="h-4 w-4 text-champagne-300" />
        </span>
        <div>
          <p className="font-display text-xl font-medium text-charcoal-900">Request a Free Quote</p>
          <p className="text-[12px] text-charcoal-500">No obligation · Response within 1 business day</p>
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="fullName" className={labelCls}>Full Name *</label>
          <input id="fullName" name="fullName" autoComplete="name" placeholder="Jane Smith" className={inputCls} />
          {errors.fullName && <p className="mt-1.5 text-[12px] font-semibold text-red-700">{errors.fullName}</p>}
        </div>
        <div>
          <label htmlFor="businessName" className={labelCls}>Business Name *</label>
          <input id="businessName" name="businessName" autoComplete="organization" placeholder="Acme Corp." className={inputCls} />
          {errors.businessName && <p className="mt-1.5 text-[12px] font-semibold text-red-700">{errors.businessName}</p>}
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>Email Address *</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" className={inputCls} />
          {errors.email && <p className="mt-1.5 text-[12px] font-semibold text-red-700">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>Phone Number *</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(555) 123-4567" className={inputCls} />
          {errors.phone && <p className="mt-1.5 text-[12px] font-semibold text-red-700">{errors.phone}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className={labelCls}>Service Required *</label>
          <select id="service" name="service" defaultValue="" className={`${inputCls} appearance-none`}>
            <option value="" disabled>Select a service…</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>{s.title}</option>
            ))}
            <option value="Multiple / Not sure yet">Multiple services / Not sure yet</option>
            <option value="Other">Other (please describe below)</option>
          </select>
          {errors.service && <p className="mt-1.5 text-[12px] font-semibold text-red-700">{errors.service}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="details" className={labelCls}>Additional Project Details</label>
          <textarea
            id="details"
            name="details"
            rows={4}
            placeholder="Tell us about your facility — size, location, frequency, and anything else that matters…"
            className={`${inputCls} resize-none`}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group relative mt-6 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-forest-900 py-4 text-[13px] font-bold uppercase tracking-[0.16em] text-ivory-50 transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-80"
      >
        <span className="absolute inset-0 translate-y-full bg-champagne-500 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
        <span className="relative flex items-center gap-2 transition-colors duration-300 group-hover:text-forest-950">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Request a Quote <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </span>
      </button>
      <p className="mt-4 text-center text-[12px] leading-relaxed text-charcoal-500">
        By submitting, you agree to be contacted about your inquiry. We never share your details.
      </p>
      <AnimatePresence>{status === "sending" && <span className="sr-only">Submitting form</span>}</AnimatePresence>
    </form>
  );
}
