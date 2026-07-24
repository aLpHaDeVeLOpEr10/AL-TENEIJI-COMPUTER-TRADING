"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  FiCheckCircle,
  FiLoader,
  FiSend,
  FiCalendar,
} from "react-icons/fi";

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  companyType: string;
  subject: string;
  message: string;
  agree: boolean;
}

const initialState: FormState = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  companyType: "",
  subject: "",
  message: "",
  agree: false,
};

const companyTypes = [
  "Corporate Office",
  "Government Organization",
  "Educational Institution",
  "Healthcare",
  "SME / Small Business",
  "Retail Business",
  "Hospitality",
  "IT Company",
  "Other",
];

type Errors = Partial<Record<keyof FormState, string>>;

const fieldBase =
  "peer w-full rounded-xl border border-white/10 bg-white/5 px-4 pt-6 pb-2 text-sm text-white outline-none transition-all duration-200 placeholder-transparent focus:border-cyan/60 focus:bg-white/[0.07] focus:shadow-[0_0_0_3px_rgba(0,200,255,0.12)]";
const labelBase =
  "pointer-events-none absolute left-4 top-2 text-xs text-slate-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-500 peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan";

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!form.email.trim()) {
      next.email = "Please enter your business email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    if (!form.message.trim()) next.message = "Please tell us how we can help.";
    if (!form.agree) next.agree = "Please accept the Privacy Policy.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    if (!validate()) return;

    setStatus("loading");
    // Placeholder submission — wire to an API route or email service.
    window.setTimeout(() => {
      setStatus("success");
      setForm(initialState);
      window.setTimeout(() => setStatus("idle"), 5000);
    }, 1600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="glass relative overflow-hidden rounded-3xl p-6 shadow-card sm:p-9"
    >
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />

      <div className="relative">
        <h2 className="text-2xl font-bold text-white">Send us a message</h2>
        <p className="mt-2 text-sm text-slate-400">
          Fill in the form and our sales team will get back to you within one
          business day.
        </p>

        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-cyan/30 bg-cyan/5 p-10 text-center"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-accent-gradient text-white shadow-glow">
              <FiCheckCircle className="h-8 w-8" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">
                Thank you — your enquiry has been received.
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                One of our technology consultants will contact you shortly.
              </p>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <div className="relative">
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    className={fieldBase}
                    aria-invalid={!!errors.fullName}
                  />
                  <label htmlFor="fullName" className={labelBase}>
                    Full Name *
                  </label>
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                )}
              </div>

              {/* Company Name */}
              <div>
                <div className="relative">
                  <input
                    id="company"
                    type="text"
                    placeholder="Company Name"
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                    className={fieldBase}
                  />
                  <label htmlFor="company" className={labelBase}>
                    Company Name
                  </label>
                </div>
              </div>

              {/* Business Email */}
              <div>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    placeholder="Business Email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    className={fieldBase}
                    aria-invalid={!!errors.email}
                  />
                  <label htmlFor="email" className={labelBase}>
                    Business Email *
                  </label>
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <div className="relative">
                  <input
                    id="phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className={fieldBase}
                    aria-invalid={!!errors.phone}
                  />
                  <label htmlFor="phone" className={labelBase}>
                    Phone Number *
                  </label>
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                )}
              </div>

              {/* Company Type */}
              <div>
                <div className="relative">
                  <select
                    id="companyType"
                    value={form.companyType}
                    onChange={(e) => update("companyType", e.target.value)}
                    className={`${fieldBase} appearance-none cursor-pointer ${
                      form.companyType ? "text-white" : "text-slate-500"
                    }`}
                  >
                    <option value="" disabled hidden>
                      Company Type
                    </option>
                    {companyTypes.map((t) => (
                      <option key={t} value={t} className="bg-dark text-white">
                        {t}
                      </option>
                    ))}
                  </select>
                  <label
                    htmlFor="companyType"
                    className="pointer-events-none absolute left-4 top-2 text-xs text-slate-500"
                  >
                    Company Type
                  </label>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
                    ▾
                  </span>
                </div>
              </div>

              {/* Subject */}
              <div>
                <div className="relative">
                  <input
                    id="subject"
                    type="text"
                    placeholder="Subject"
                    value={form.subject}
                    onChange={(e) => update("subject", e.target.value)}
                    className={fieldBase}
                  />
                  <label htmlFor="subject" className={labelBase}>
                    Subject
                  </label>
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <div className="relative">
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Message"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={`${fieldBase} resize-none`}
                  aria-invalid={!!errors.message}
                />
                <label htmlFor="message" className={labelBase}>
                  How can we help you? *
                </label>
              </div>
              {errors.message && (
                <p className="mt-1 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            {/* Privacy checkbox */}
            <div>
              <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={(e) => update("agree", e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-white/20 bg-white/5 accent-cyan"
                />
                <span>
                  I agree to the{" "}
                  <a href="#" className="text-cyan hover:underline">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
              {errors.agree && (
                <p className="mt-1 text-xs text-red-400">{errors.agree}</p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <FiLoader className="h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <FiCalendar className="h-4 w-4" />
                    Request Consultation
                  </>
                )}
              </button>
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-secondary flex-1 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <FiSend className="h-4 w-4" />
                Send Enquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </motion.div>
  );
}
