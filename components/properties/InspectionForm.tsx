"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarCheck, CheckCircle2, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { properties, type Property } from "@/data/properties";

const timeOptions = ["Morning (9am – 12pm)", "Afternoon (12pm – 4pm)", "Evening (4pm – 6pm)"];

interface FormData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  propertyId: string;
  message: string;
}

const emptyForm: FormData = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: timeOptions[0],
  propertyId: "",
  message: "",
};

export default function InspectionForm({
  initialProperty,
  className,
}: {
  /** Pre-select a property when used on a listing page. */
  initialProperty?: Property;
  className?: string;
}) {
  const [form, setForm] = useState<FormData>({
    ...emptyForm,
    propertyId: initialProperty?.id ?? "",
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormData, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // PLACEHOLDER: send `form` to your backend / CRM / email service here.
    setSubmitted(true);
  };

  const selectedProperty = properties.find((p) => p.id === form.propertyId);

  return (
    <div
      className={cn(
        "rounded-lg border border-line bg-white p-6 sm:p-8 card-shadow",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-sm bg-gold/15 text-gold-dark">
          <CalendarCheck className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-2xl font-semibold text-ink">
            Request an Inspection
          </h3>
          <p className="text-sm text-muted">
            Reserve a private viewing at your convenience.
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-8 flex flex-col items-center rounded-sm border border-gold/40 bg-cream px-6 py-14 text-center"
          >
            <CheckCircle2 className="h-12 w-12 text-gold-dark" />
            <h4 className="mt-5 font-display text-2xl font-semibold text-ink">
              Request received
            </h4>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              Thank you, {form.name.split(" ")[0] || "there"}. Our team will
              reach out within 24 hours to confirm your viewing
              {selectedProperty ? ` of ${selectedProperty.title}` : ""}.
            </p>
            <button
              type="button"
              onClick={() => {
                setForm(emptyForm);
                setSubmitted(false);
              }}
              className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark underline-offset-4 hover:underline"
            >
              Submit another request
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
                  placeholder="e.g. Ada Obi"
                  className="field"
                />
              </label>
              <label className="block">
                <span className="field-label">Phone *</span>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="e.g. +234 800 000 0000"
                  className="field"
                />
              </label>
            </div>

            <label className="block">
              <span className="field-label">Email *</span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="e.g. you@example.com"
                className="field"
              />
            </label>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="field-label">Preferred Date *</span>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => set("date", e.target.value)}
                  className="field"
                />
              </label>
              <label className="block">
                <span className="field-label">Preferred Time *</span>
                <select
                  value={form.time}
                  onChange={(e) => set("time", e.target.value)}
                  className="field"
                >
                  {timeOptions.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="field-label">Property *</span>
              <select
                required
                value={form.propertyId}
                onChange={(e) => set("propertyId", e.target.value)}
                className="field"
              >
                <option value="" disabled>
                  Select a property
                </option>
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} — {p.location}
                  </option>
                ))}
                <option value="other">Other / General enquiry</option>
              </select>
            </label>

            <label className="block">
              <span className="field-label">Message</span>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                placeholder="Tell us anything we should know before the viewing…"
                className="field resize-none"
              />
            </label>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2.5 rounded-sm bg-gold px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-gold-light"
            >
              Request Inspection
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <p className="text-center text-xs text-muted">
              Your details are kept private and never shared.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
