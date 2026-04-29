import React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  Workflow,
  Sparkles,
  GaugeCircle,
  Globe2,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    eyebrow: "01 · Speed",
    title: "Sub-frame interactions",
    desc: "Every click renders in under 16ms. No spinners, no waiting — work moves with you.",
    span: "md:col-span-7",
    accent: "from-[#E8E0F0] to-transparent",
  },
  {
    icon: ShieldCheck,
    eyebrow: "02 · Trust",
    title: "SOC2 + zero-knowledge",
    desc: "End-to-end encryption with audited keys. Your team holds the only set.",
    span: "md:col-span-5",
    accent: "from-[#E0F2E9] to-transparent",
  },
  {
    icon: Workflow,
    eyebrow: "03 · Flow",
    title: "Visual orchestration",
    desc: "Drag, drop, ship. Compose pipelines with the same ease as a slide deck.",
    span: "md:col-span-4",
    accent: "from-[#FFEAD9] to-transparent",
  },
  {
    icon: Sparkles,
    eyebrow: "04 · Intelligence",
    title: "Native AI fabric",
    desc: "Every surface understands context — summarise, draft, decide in one keystroke.",
    span: "md:col-span-4",
    accent: "from-[#DDE0FF] to-transparent",
  },
  {
    icon: GaugeCircle,
    eyebrow: "05 · Insight",
    title: "Living dashboards",
    desc: "Your numbers, recomputed in real time. No exports, no stale screenshots.",
    span: "md:col-span-4",
    accent: "from-[#E8E0F0] to-transparent",
  },
  {
    icon: Globe2,
    eyebrow: "06 · Reach",
    title: "Edge-first delivery",
    desc: "Deployed across 312 cities. Identical latency from Lagos to London.",
    span: "md:col-span-12",
    accent: "from-[#E0F2E9] to-transparent",
  },
];

export const Features = () => {
  return (
    <section
      id="features"
      className="relative py-24 sm:py-32"
      data-testid="features-section"
    >
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-foreground/55">
              The Surface
            </div>
            <h2 className="mt-3 font-['Outfit'] text-4xl sm:text-5xl font-light tracking-tighter-2 leading-[1.05]">
              Six panes of <em className="font-medium text-[#4F46E5] not-italic">crystal</em>.
              <br />
              One operating layer.
            </h2>
          </div>
          <p className="text-foreground/60 max-w-md leading-relaxed">
            Each surface is engineered to disappear — leaving only the work in front
            of you. Hover any tile to feel the parallax.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={`group relative ${f.span} glass-card rounded-3xl p-7 sm:p-8 overflow-hidden cursor-pointer transition-shadow hover:shadow-[0_18px_50px_rgba(0,0,0,0.08)]`}
                data-testid={`feature-card-${i + 1}`}
              >
                {/* Accent gradient */}
                <div
                  className={`absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br ${f.accent} opacity-90 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="h-12 w-12 rounded-2xl glass-strong flex items-center justify-center">
                    <Icon className="h-5 w-5 text-foreground" strokeWidth={1.6} />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-foreground/40 transition-all duration-300 group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>

                <div className="relative mt-8">
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/45">
                    {f.eyebrow}
                  </div>
                  <h3 className="mt-2 font-['Outfit'] text-2xl sm:text-[26px] font-medium tracking-tight leading-tight">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-foreground/60 leading-relaxed text-[15px] max-w-md">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
