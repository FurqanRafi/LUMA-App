/* eslint-disable @next/next/no-img-element */
import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const stats = [
  { value: "18.4K", label: "Teams onboarded" },
  { value: "312", label: "Edge regions" },
  { value: "99.99%", label: "Uptime · last 12mo" },
  { value: "$2.1B", label: "Workflows processed" },
];

const points = [
  "A studio of 42 designers, engineers and former operators",
  "Founded in 2021 — privately held, profitable since '23",
  "Built on the belief that interface is the product",
];

export const About = () => {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32"
      data-testid="about-section"
    >
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
            data-testid="about-image-frame"
          >
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden glass-card">
              <img
                src="https://images.unsplash.com/photo-1771678040857-51d00a11be7a?crop=entropy&cs=srgb&fm=jpg&w=900&q=85"
                alt="Lumen office"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />

              {/* Stat badge */}
              <div className="absolute bottom-6 left-6 right-6 glass-strong rounded-2xl p-5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/55">
                    Series B · led by
                  </div>
                  <div className="font-['Outfit'] text-xl font-medium tracking-tight mt-1">
                    Index Ventures
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-['Outfit'] text-3xl font-light tracking-tighter-2">
                    $84M
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-foreground/55">
                    raised · 2024
                  </div>
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div className="hidden lg:block absolute -top-8 -right-8 h-32 w-32 rounded-3xl glass-strong p-4 rotate-6">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-foreground/55">
                Made in
              </div>
              <div className="font-['Outfit'] text-2xl font-medium tracking-tight mt-1 leading-tight">
                Lisbon
                <br />
                & NYC
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
            data-testid="about-content"
          >
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-foreground/55">
              The Studio
            </div>
            <h2 className="mt-3 font-['Outfit'] text-4xl sm:text-5xl font-light tracking-tighter-2 leading-[1.05]">
              We design tools we&apos;d <em className="font-medium not-italic">want to use</em>{" "}
              every day.
            </h2>
            <p className="mt-6 text-foreground/65 text-lg leading-relaxed">
              Lumen began as a private studio building internal tools for hedge funds,
              labels and design houses. Today we ship a single product — but the
              obsession is the same: software that respects your attention.
            </p>

            <ul className="mt-8 space-y-3">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-foreground/75"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#4F46E5] flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="glass-card rounded-2xl p-4"
                  data-testid={`stat-${s.label.split(" ")[0].toLowerCase()}`}
                >
                  <div className="font-['Outfit'] text-2xl sm:text-3xl font-light tracking-tighter-2">
                    {s.value}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-foreground/55 mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
