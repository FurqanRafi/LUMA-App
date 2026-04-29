import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";

const links = [
  { label: "Features", href: "#features" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/65 backdrop-blur-2xl border-b border-white/80 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
          : "bg-white/30 backdrop-blur-md border-b border-transparent"
      }`}
      data-testid="main-navbar"
    >
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2 group"
            data-testid="navbar-logo"
          >
            <div className="relative h-9 w-9 rounded-2xl glass-strong flex items-center justify-center overflow-hidden">
              <Sparkles className="h-4 w-4 text-[#4F46E5]" strokeWidth={2.2} />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-['Outfit'] text-2xl font-light tracking-tighter-2 text-foreground">
              Lumen<span className="text-[#4F46E5]">.</span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors rounded-full hover:bg-white/60"
                data-testid={`nav-link-${l.label.toLowerCase()}`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
              data-testid="navbar-signin"
            >
              Sign in
            </a>
            <a
              href="#pricing"
              className="px-5 py-2.5 text-sm font-medium text-white bg-foreground hover:bg-foreground/90 rounded-full shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5"
              data-testid="navbar-cta"
            >
              Start free
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden h-10 w-10 rounded-full glass-strong flex items-center justify-center"
            onClick={() => setMobileOpen((s) => !s)}
            data-testid="navbar-mobile-toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-white/80 backdrop-blur-2xl border-t border-white/70"
            data-testid="navbar-mobile-panel"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 text-base font-medium text-foreground/80 hover:bg-white/60 rounded-xl"
                  data-testid={`nav-mobile-link-${l.label.toLowerCase()}`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#pricing"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-3 py-3 text-center text-white bg-foreground rounded-full font-medium"
                data-testid="navbar-mobile-cta"
              >
                Start free
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
