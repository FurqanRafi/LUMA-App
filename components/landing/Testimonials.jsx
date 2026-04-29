/* eslint-disable @next/next/no-img-element */
import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Lumen replaced four tools in our stack and made the whole company feel calmer. It's the first software in years our team is genuinely excited to open.",
    name: "Amelia Hart",
    role: "VP Operations · Northwind Labs",
    avatar:
      "https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=srgb&fm=jpg&w=400&q=85",
    accent: "from-[#E8E0F0] to-transparent",
  },
  {
    quote:
      "The interface is so quiet that it disappears. After two weeks I noticed I'd shipped twice as much without trying — that's the highest compliment I can give.",
    name: "Daniel Okafor",
    role: "Head of Product · Helix",
    avatar:
      "https://images.pexels.com/photos/14585727/pexels-photo-14585727.jpeg?w=400",
    accent: "from-[#E0F2E9] to-transparent",
  },
  {
    quote:
      "We evaluated nine workspace tools. Only Lumen felt like it was built by people who actually use software for a living.",
    name: "Sofia Reyes",
    role: "Founder · Atlas Studio",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=faces",
    accent: "from-[#FFEAD9] to-transparent",
  },
  {
    quote:
      "Our security team approved Lumen in 48 hours — a record. The zero-knowledge architecture is the real deal, not marketing.",
    name: "Marcus Chen",
    role: "CTO · Quanta Finance",
    avatar:
      "https://images.unsplash.com/photo-1576558656222-ba66febe3dec?crop=entropy&cs=srgb&fm=jpg&w=400&q=85",
    accent: "from-[#DDE0FF] to-transparent",
  },
  {
    quote:
      "It looks like a piece of jewellery and works like a Swiss train. Honestly, I've never said that about a SaaS product.",
    name: "Priya Anand",
    role: "Design Director · Mira",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=faces",
    accent: "from-[#E8E0F0] to-transparent",
  },
];

export const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative py-24 sm:py-32"
      data-testid="testimonials-section"
    >
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16 mb-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-foreground/55">
              Voices
            </div>
            <h2 className="mt-3 font-['Outfit'] text-4xl sm:text-5xl font-light tracking-tighter-2 leading-[1.05]">
              Heard around <em className="font-medium not-italic">the studio</em>.
            </h2>
          </div>
          <p className="text-foreground/60 max-w-md leading-relaxed">
            Honest words from founders, operators and designers who switched —
            then never looked back. Scroll the wall →
          </p>
        </div>
      </div>

      <div
        className="hide-scrollbar flex overflow-x-auto snap-x snap-mandatory gap-6 px-6 sm:px-8 pb-8"
        data-testid="testimonials-rail"
      >
        <div className="flex-shrink-0 w-[max(0px,calc((100vw-80rem)/2))]" />
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: i * 0.05 }}
            className="snap-start flex-shrink-0 w-[88vw] sm:w-[480px] glass-card rounded-3xl p-7 sm:p-8 relative overflow-hidden hover:-translate-y-1 transition-transform"
            data-testid={`testimonial-card-${i}`}
          >
            <div
              className={`absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br ${t.accent} blur-2xl`}
            />
            <Quote
              className="h-7 w-7 text-[#4F46E5]/60 relative"
              strokeWidth={1.5}
            />
            <blockquote className="relative mt-5 font-['Outfit'] text-xl sm:text-[22px] font-light leading-snug tracking-tight text-foreground">
              &quot;{t.quote}&quot;
            </blockquote>
            <figcaption className="relative mt-7 flex items-center gap-3">
              <img
                src={t.avatar}
                alt={t.name}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-white"
              />
              <div>
                <div className="font-semibold text-foreground">{t.name}</div>
                <div className="text-xs font-medium text-foreground/55">
                  {t.role}
                </div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
        <div className="flex-shrink-0 w-[max(0px,calc((100vw-80rem)/2))]" />
      </div>
    </section>
  );
};
