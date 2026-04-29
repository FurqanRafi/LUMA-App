import React from "react";
import { Sparkles, MessageSquare, Briefcase } from "lucide-react";

const cols = [
  {
    title: "Product",
    links: ["Workspace", "Engine", "Insight", "Vault", "Changelog"],
  },
  {
    title: "Company",
    links: ["Studio", "Careers · 4 open", "Press kit", "Investors", "Brand"],
  },
  {
    title: "Resources",
    links: ["Docs", "API reference", "Status", "Security", "Trust center"],
  },
];

export const Footer = () => {
  return (
    <footer
      className="relative border-t border-white/70 bg-white/30 backdrop-blur-xl pt-20 pb-10 mt-12"
      data-testid="site-footer"
    >
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-2xl glass-strong flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-[#4F46E5]" strokeWidth={2.2} />
              </div>
              <span className="font-['Outfit'] text-2xl font-light tracking-tighter-2">
                Lumen<span className="text-[#4F46E5]">.</span>
              </span>
            </div>
            <p className="mt-5 text-foreground/65 leading-relaxed max-w-sm">
              A translucent operating layer for modern teams. Built in Lisbon &
              New York · since 2021.
            </p>

            {/* Newsletter */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-7 flex items-center gap-2 max-w-sm glass-strong rounded-full p-1.5"
              data-testid="footer-newsletter"
            >
              <input
                type="email"
                placeholder="you@studio.com"
                className="flex-1 bg-transparent px-4 py-2 outline-none text-sm placeholder:text-foreground/40"
                data-testid="footer-newsletter-input"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground/90 transition"
                data-testid="footer-newsletter-submit"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/55">
                  {c.title}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-foreground/75 hover:text-foreground transition-colors text-[15px]"
                        data-testid={`footer-link-${l.split(" ")[0].toLowerCase()}`}
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Massive wordmark */}
        <div className="mt-16 select-none">
          <div className="font-['Outfit'] font-light tracking-tighter-2 text-[24vw] leading-none bg-gradient-to-b from-foreground/15 to-foreground/0 bg-clip-text text-transparent">
            Lumen
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 pt-8 border-t border-white/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-foreground/55">
          <div data-testid="footer-copyright">
            © {new Date().getFullYear()} Lumen Studio · All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            {[
              { Icon: MessageSquare, label: "social" },
              { Icon: Briefcase, label: "careers" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                className="h-9 w-9 rounded-full glass-strong flex items-center justify-center hover:-translate-y-0.5 transition-all"
                data-testid={`footer-social-${label}`}
                aria-label={label}
              >
                <Icon className="h-4 w-4" strokeWidth={1.6} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
