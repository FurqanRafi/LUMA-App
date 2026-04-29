/* eslint-disable @next/next/no-img-element */
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, Star } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative pt-32 sm:pt-40 pb-16 sm:pb-24"
      data-testid="hero-section"
    >
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left content */}
          <div className="lg:col-span-7">
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-strong text-xs font-bold tracking-[0.18em] uppercase text-foreground/70"
              data-testid="hero-badge"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5] animate-pulse" />
              New · v2.4 · Crystal Engine
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={1}
              className="mt-6 font-['Outfit'] text-5xl sm:text-6xl lg:text-7xl font-light tracking-tighter-2 leading-[0.95] text-foreground"
              data-testid="hero-headline"
            >
              Software that feels{" "}
              <span className="italic font-medium text-[#4F46E5]">like glass</span>.
              <br />
              Built to make work{" "}
              <span className="relative inline-block">
                weightless
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 10"
                  fill="none"
                >
                  <path
                    d="M2 7C40 2 80 2 198 7"
                    stroke="#4F46E5"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                </svg>
              </span>
              .
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={2}
              className="mt-7 text-lg text-foreground/65 max-w-xl leading-relaxed"
              data-testid="hero-subheadline"
            >
              Lumen is a translucent operating layer for modern teams — a single
              workspace where docs, data and decisions move at the speed of thought.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={3}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#pricing"
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-foreground text-white rounded-full font-medium shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/25 hover:-translate-y-0.5 transition-all"
                data-testid="hero-primary-cta"
              >
                Start free trial
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#features"
                className="group inline-flex items-center gap-2 px-6 py-3.5 glass-strong rounded-full font-medium text-foreground hover:bg-white/80 transition-all"
                data-testid="hero-secondary-cta"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch the film · 1:24
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={4}
              className="mt-10 flex items-center gap-6"
              data-testid="hero-social-proof"
            >
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1655249481446-25d575f1c054?w=80&h=80&fit=crop&crop=faces",
                  "https://images.pexels.com/photos/14585727/pexels-photo-14585727.jpeg?w=80",
                  "https://images.unsplash.com/photo-1576558656222-ba66febe3dec?w=80&h=80&fit=crop&crop=faces",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=faces",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="h-10 w-10 rounded-full ring-2 ring-white object-cover"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-foreground">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-foreground stroke-none" />
                  ))}
                  <span className="ml-1 text-sm font-semibold">4.9</span>
                </div>
                <span className="text-xs text-foreground/55 font-medium">
                  Loved by 18,400+ teams
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
            data-testid="hero-visual"
          >
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden glass-card">
              <img
                src="https://images.pexels.com/photos/33978451/pexels-photo-33978451.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=720"
                alt="Abstract glass illustration"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-white/10" />

              {/* Floating glass card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="absolute top-6 left-6 glass-strong rounded-2xl p-4 w-[200px]"
              >
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-foreground/55">
                  Active session
                </div>
                <div className="mt-2 font-['Outfit'] text-2xl font-medium tracking-tight">
                  12,847
                </div>
                <div className="mt-1 flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  +18.3% this week
                </div>
                <div className="mt-3 h-10 flex items-end gap-1">
                  {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm bg-gradient-to-t from-[#4F46E5]/70 to-[#4F46E5]/20"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Floating glass card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.8 }}
                className="absolute bottom-6 right-6 glass-strong rounded-2xl p-4 w-[220px]"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#E8E0F0] to-[#FFEAD9] flex items-center justify-center font-['Outfit'] font-medium">
                    L
                  </div>
                  <div>
                    <div className="text-sm font-semibold leading-tight">
                      Launch ready
                    </div>
                    <div className="text-xs text-foreground/55">
                      All systems green
                    </div>
                  </div>
                </div>
                <div className="mt-3 h-1.5 rounded-full bg-foreground/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "92%" }}
                    transition={{ delay: 1.1, duration: 1.2 }}
                    className="h-full bg-gradient-to-r from-[#4F46E5] to-[#7C7BFF]"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Logo strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 sm:mt-28"
          data-testid="hero-logo-strip"
        >
          <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-foreground/45 text-center">
            Trusted by forward thinking teams
          </div>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center opacity-70">
            {["Helix", "Northwind", "Atlas", "Parallel", "Mira", "Quanta"].map(
              (name) => (
                <div
                  key={name}
                  className="font-['Outfit'] text-xl tracking-tight text-foreground/60 text-center font-light"
                >
                  {name}
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
