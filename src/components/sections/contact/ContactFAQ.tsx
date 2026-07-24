"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";

interface Faq {
  question: string;
  answer: string;
}

const faqs: Faq[] = [
  {
    question: "How can I request a quotation?",
    answer:
      "Simply fill in the enquiry form above with your requirements, or call our sales team directly. We'll prepare a detailed, competitive quotation and send it to your business email — usually within one business day.",
  },
  {
    question: "Do you supply enterprise businesses?",
    answer:
      "Yes. We work with corporate offices, government organizations, educational institutions, healthcare providers, and large enterprises across the UAE — from single deployments to full IT infrastructure projects.",
  },
  {
    question: "Can I order hardware in bulk?",
    answer:
      "Absolutely. Bulk and volume orders are one of our specialties, backed by dedicated pricing, coordinated delivery, and optional annual supply contracts for ongoing procurement.",
  },
  {
    question: "Do you provide IT consultation?",
    answer:
      "Yes. Our certified specialists offer end-to-end consultation — from requirement analysis and solution design to delivery, installation, and after-sales support.",
  },
  {
    question: "How quickly will your sales team respond?",
    answer:
      "Our team typically responds within one business day. For urgent requirements, call us directly or reach out on WhatsApp for immediate assistance.",
  },
];

export default function ContactFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute right-1/4 top-0 -z-10 h-72 w-72 rounded-full bg-cyan/10 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Frequently asked{" "}
              <span className="gradient-text">questions</span>
            </>
          }
          description="Quick answers to the questions businesses ask us most often."
        />

        <div className="mx-auto mt-14 max-w-3xl space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={`card-hairline overflow-hidden rounded-2xl bg-card/60 transition-colors ${
                  isOpen ? "border-cyan/30" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-white">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-accent-gradient text-white"
                        : "bg-white/5 text-cyan ring-1 ring-white/10"
                    }`}
                  >
                    <FiPlus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400 sm:px-6 sm:pb-6">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
