"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const emptyForm: FormData = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormData, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // PLACEHOLDER: send `form` to your backend / CRM / email service here.
    setSubmitted(true);
  };

  return (
    <div className="rounded-lg border border-line bg-white p-6 sm:p-8 card-shadow">
      <h3 className="font-display text-2xl font-semibold text-ink">
        Send us a message
      </h3>
      <p className="mt-1.5 text-sm text-muted">
        We typically respond within one business day.
      </p>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex flex-col items-center rounded-sm border border-gold/40 bg-cream px-6 py-14 text-center"
          >
            <CheckCircle2 className="h-12 w-12 text-gold-dark" />
            <h4 className="mt-5 font-display text-2xl font-semibold text-ink">
              Message sent
            </h4>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              Thank you, {form.name.split(" ")[0] || "there"}. Your message is
              on its way and a member of our team will be in touch shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setForm(emptyForm);
                setSubmitted(false);
              }}
              className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark underline-offset-4 hover:underline"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            className="mt-8 grid gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="field-label">Full Name *</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Your name"
                  className="field"
                />
              </label>
              <label className="block">
                <span className="field-label">Email *</span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="you@example.com"
                  className="field"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="field-label">Phone</span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="field"
                />
              </label>
              <label className="block">
                <span className="field-label">Subject</span>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => set("subject", e.target.value)}
                  placeholder="How can we help?"
                  className="field"
                />
              </label>
            </div>

            <label className="block">
              <span className="field-label">Message *</span>
              <textarea
                rows={6}
                required
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                placeholder="Tell us about your requirements…"
                className="field resize-none"
              />
            </label>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2.5 rounded-sm bg-gold px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-gold-light"
            >
              Send Message
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
