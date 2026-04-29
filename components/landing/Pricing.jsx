import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const tiers = [
  {
    name: "Studio",
    price: { monthly: 12, yearly: 9 },
    description: "For solo operators and tiny teams.",
    features: [
      "Up to 3 seats",
      "10 GB encrypted vault",
      "Basic AI assist",
      "Community support",
    ],
    cta: "Start studio",
    highlighted: false,
  },
  {
    name: "Pro",
    price: { monthly: 28, yearly: 22 },
    description: "For modern teams that ship every day.",
    features: [
      "Unlimited seats",
      "1 TB encrypted vault",
      "Native AI fabric · GPT-class",
      "Visual orchestration engine",
      "Priority support · 4h SLA",
      "SOC2 + audit logs",
    ],
    cta: "Start pro",
    highlighted: true,
    badge: "Most popular",
  },
  {
    name: "Atelier",
    price: { monthly: "Talk", yearly: "Talk" },
    description: "For studios, funds and labels with custom needs.",
    features: [
      "White-glove onboarding",
      "Dedicated edge cluster",
      "Hardware key enforcement",
      "Custom retention policies",
      "Named solution architect",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
];

export const Pricing = () => {
  const [yearly, setYearly] = useState(true);

  return (
    <section
      id="pricing"
      className="relative py-24 sm:py-32"
      data-testid="pricing-section"
    >
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-foreground/55">
            Pricing
          </div>
          <h2 className="mt-3 font-['Outfit'] text-4xl sm:text-5xl font-light tracking-tighter-2 leading-[1.05]">
            Honest pricing.
            <br />
            <em className="font-medium not-italic text-[#4F46E5]">No surprises.</em>
          </h2>
          <p className="mt-5 text-foreground/60 leading-relaxed">
            Start free for 14 days. Cancel any time. Yearly billing saves ~20%.
          </p>

          {/* Billing toggle */}
          <div
            className="mt-8 inline-flex items-center gap-1 p-1 rounded-full glass-strong"
            data-testid="pricing-toggle"
          >
            <button
              onClick={() => setYearly(false)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all ${
                !yearly ? "bg-foreground text-white" : "text-foreground/60"
              }`}
              data-testid="pricing-toggle-monthly"
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-1.5 ${
                yearly ? "bg-foreground text-white" : "text-foreground/60"
              }`}
              data-testid="pricing-toggle-yearly"
            >
              Yearly
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                  yearly ? "bg-white/20 text-white" : "bg-[#4F46E5]/15 text-[#4F46E5]"
                }`}
              >
                -20%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                t.highlighted
                  ? "glass-strong pricing-glow md:-translate-y-4 z-10"
                  : "glass-card"
              }`}
              data-testid={`pricing-card-${t.name.toLowerCase()}`}
            >
              {t.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="px-3 py-1 rounded-full bg-foreground text-white text-[10px] font-bold uppercase tracking-[0.18em] flex items-center gap-1.5 shadow-lg shadow-black/20">
                    <Sparkles className="h-3 w-3" />
                    {t.badge}
                  </div>
                </div>
              )}

              <div>
                <div className="text-xs font-bold uppercase tracking-[0.22em] text-foreground/55">
                  {t.name}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  {typeof t.price[yearly ? "yearly" : "monthly"] === "number" ? (
                    <>
                      <span className="font-['Outfit'] text-5xl font-light tracking-tighter-2">
                        ${t.price[yearly ? "yearly" : "monthly"]}
                      </span>
                      <span className="text-foreground/55 text-sm font-medium">
                        / seat / mo
                      </span>
                    </>
                  ) : (
                    <span className="font-['Outfit'] text-5xl font-light tracking-tighter-2">
                      Let&apos;s talk
                    </span>
                  )}
                </div>
                <p className="mt-3 text-foreground/60 leading-relaxed">
                  {t.description}
                </p>
              </div>

              <ul className="mt-7 space-y-3 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        t.highlighted
                          ? "bg-[#4F46E5] text-white"
                          : "bg-foreground/8 text-foreground"
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </div>
                    <span className="text-foreground/75 text-[15px] leading-relaxed">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={t.name === "Atelier" ? "#contact" : "#contact"}
                className={`mt-8 w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full font-medium transition-all ${
                  t.highlighted
                    ? "bg-foreground text-white hover:bg-foreground/90 shadow-lg shadow-foreground/20 hover:-translate-y-0.5"
                    : "bg-white/70 backdrop-blur-md border border-white text-foreground hover:bg-white"
                }`}
                data-testid={`pricing-cta-${t.name.toLowerCase()}`}
              >
                {t.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
