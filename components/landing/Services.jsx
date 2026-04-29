/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Layers3, Cpu, LineChart, Lock, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Layers3,
    name: "Lumen · Workspace",
    tagline: "Docs, tasks & data in one translucent surface.",
    bullets: ["Real-time co-editing", "200+ block types", "Native AI assistant"],
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?crop=entropy&cs=srgb&fm=jpg&w=900&q=85",
  },
  {
    icon: Cpu,
    name: "Lumen · Engine",
    tagline: "An automation runtime that thinks in workflows.",
    bullets: ["Visual + code", "Edge execution", "1-click rollback"],
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?crop=entropy&cs=srgb&fm=jpg&w=900&q=85",
  },
  {
    icon: LineChart,
    name: "Lumen · Insight",
    tagline: "Live dashboards your CFO actually trusts.",
    bullets: ["Auto-modelled KPIs", "SQL-free queries", "Audit trail"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&w=900&q=85",
  },
  {
    icon: Lock,
    name: "Lumen · Vault",
    tagline: "Secrets, keys and access without the spreadsheet.",
    bullets: ["Zero-knowledge sync", "Hardware key support", "SOC2 type II"],
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=srgb&fm=jpg&w=900&q=85",
  },
];

export const Services = () => {
  const [active, setActive] = useState(0);

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32"
      data-testid="services-section"
    >
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-foreground/55">
              The Suite
            </div>
            <h2 className="mt-3 font-['Outfit'] text-4xl sm:text-5xl font-light tracking-tighter-2 leading-[1.05]">
              Four products,
              <br />
              <em className="font-medium text-[#4F46E5] not-italic">one continuous canvas</em>.
            </h2>
          </div>
          <p className="text-foreground/60 max-w-md leading-relaxed">
            Hover or tap a card to preview. Everything you see runs live —
            no static screenshots.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Service list */}
          <div className="lg:col-span-7 space-y-4">
            {services.map((s, i) => {
              const Icon = s.icon;
              const isActive = active === i;
              return (
                <motion.button
                  key={s.name}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  className={`w-full text-left glass-card rounded-3xl p-6 sm:p-7 transition-all duration-500 hover:shadow-[0_18px_50px_rgba(0,0,0,0.08)] ${
                    isActive
                      ? "ring-2 ring-[#4F46E5]/40 bg-white/75 -translate-y-1"
                      : "hover:-translate-y-0.5"
                  }`}
                  data-testid={`service-item-${i}`}
                >
                  <div className="flex items-start gap-5">
                    <div
                      className={`h-14 w-14 rounded-2xl flex items-center justify-center transition-all ${
                        isActive
                          ? "bg-foreground text-white shadow-lg shadow-foreground/20"
                          : "glass-strong"
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-['Outfit'] text-2xl font-medium tracking-tight">
                          {s.name}
                        </h3>
                        <ArrowRight
                          className={`h-5 w-5 transition-all flex-shrink-0 ${
                            isActive
                              ? "text-[#4F46E5] translate-x-1"
                              : "text-foreground/30"
                          }`}
                        />
                      </div>
                      <p className="mt-1 text-foreground/65 leading-relaxed">
                        {s.tagline}
                      </p>
                      <div
                        className={`mt-4 flex flex-wrap gap-2 transition-all ${
                          isActive ? "opacity-100" : "opacity-60"
                        }`}
                      >
                        {s.bullets.map((b) => (
                          <span
                            key={b}
                            className="text-xs font-medium px-3 py-1 rounded-full bg-white/70 border border-white text-foreground/70"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Preview pane */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[4/5] rounded-[32px] overflow-hidden glass-card"
                data-testid="service-preview"
              >
                <img
                  src={services[active].image}
                  alt={services[active].name}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="glass-strong rounded-2xl p-5">
                    <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/55">
                      Now previewing
                    </div>
                    <div className="font-['Outfit'] text-2xl font-medium tracking-tight mt-1">
                      {services[active].name}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
