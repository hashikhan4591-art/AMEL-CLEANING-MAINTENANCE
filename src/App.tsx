import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import type { Page } from "./data/content";

const TITLES: Record<Page, string> = {
  home: "Amel Cleaning Maintenance Inc. — Your Space. Our Standard of Excellence.",
  about: "About Us — Amel Cleaning Maintenance Inc. | Serving Businesses Since 2000",
  services: "Services — Amel Cleaning Maintenance Inc. | Commercial Cleaning & Maintenance",
  contact: "Contact Us — Amel Cleaning Maintenance Inc. | Request a Free Quote",
};

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const navigate = useCallback((p: Page) => {
    setPage(p);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    document.title = TITLES[page];
  }, [page]);

  return (
    <div className="min-h-screen bg-ivory-50 font-sans text-charcoal-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest-900 focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-ivory-50"
      >
        Skip to content
      </a>
      <Navbar page={page} onNavigate={navigate} dark={page !== "home" ? true : true} />
      <main id="main">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {page === "home" && <Home onNavigate={navigate} />}
            {page === "about" && <About onNavigate={navigate} />}
            {page === "services" && <Services onNavigate={navigate} />}
            {page === "contact" && <Contact onNavigate={navigate} />}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
