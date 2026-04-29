import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    setSubmitting(true);
    // Frontend-only simulation
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    toast.success("Message received — we'll be in touch within 24h.");
    setForm({ name: "", email: "", company: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32"
      data-testid="contact-section"
    >
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: heading + contact info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-foreground/55">
              Say hello
            </div>
            <h2 className="mt-3 font-['Outfit'] text-4xl sm:text-5xl font-light tracking-tighter-2 leading-[1.05]">
              Let&apos;s build something
              <br />
              <em className="font-medium not-italic text-[#4F46E5]">translucent</em>.
            </h2>
            <p className="mt-6 text-foreground/65 text-lg leading-relaxed max-w-md">
              Tell us about your team. We reply within a working day — usually
              the same morning.
            </p>

            <div className="mt-10 space-y-4 max-w-md">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "studio@lumen.work",
                  testid: "contact-info-email",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+1 (415) 555 · 0142",
                  testid: "contact-info-phone",
                },
                {
                  icon: MapPin,
                  label: "Studios",
                  value: "Lisbon · New York",
                  testid: "contact-info-address",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 glass-card rounded-2xl p-4"
                    data-testid={item.testid}
                  >
                    <div className="h-11 w-11 rounded-xl glass-strong flex items-center justify-center">
                      <Icon className="h-4 w-4 text-foreground" strokeWidth={1.6} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/55">
                        {item.label}
                      </div>
                      <div className="font-['Outfit'] text-lg font-medium tracking-tight">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={onSubmit}
              className="glass-card rounded-[28px] p-8 sm:p-10"
              data-testid="contact-form"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="floating-input">
                  <input
                    id="name"
                    type="text"
                    placeholder=" "
                    value={form.name}
                    onChange={update("name")}
                    data-testid="contact-input-name"
                  />
                  <label htmlFor="name">Your name</label>
                </div>
                <div className="floating-input">
                  <input
                    id="email"
                    type="email"
                    placeholder=" "
                    value={form.email}
                    onChange={update("email")}
                    data-testid="contact-input-email"
                  />
                  <label htmlFor="email">Email address</label>
                </div>
              </div>

              <div className="mt-4 floating-input">
                <input
                  id="company"
                  type="text"
                  placeholder=" "
                  value={form.company}
                  onChange={update("company")}
                  data-testid="contact-input-company"
                />
                <label htmlFor="company">Company (optional)</label>
              </div>

              <div className="mt-4 floating-input">
                <textarea
                  id="message"
                  placeholder=" "
                  value={form.message}
                  onChange={update("message")}
                  data-testid="contact-input-message"
                />
                <label htmlFor="message">Tell us about your team</label>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-foreground/55 leading-relaxed max-w-sm">
                  By submitting you agree to our concise privacy note. No
                  marketing automation — humans read every message.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-foreground text-white rounded-full font-medium shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:hover:translate-y-0"
                  data-testid="contact-submit"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
