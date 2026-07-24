"use client";

import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import Particles from "@/components/ui/Particles";
import { site } from "@/lib/site";

export default function ConsultationCTA() {
  return (
    <section className="section-pad">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] p-10 text-center sm:p-16"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 -z-10 animate-gradient-shift bg-[linear-gradient(120deg,#0c3f8c,#1565d8,#00c8ff,#1565d8)] bg-[length:300%_300%]" />
          <div className="absolute inset-0 -z-10 bg-dark/40" />
          <div className="grid-bg absolute inset-0 -z-10 opacity-30" />
          <Particles count={24} />

          <div className="relative mx-auto max-w-3xl">
            <span className="eyebrow !border-white/25 !text-white">
              Business Consultation
            </span>
            <h2 className="mt-6 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              Transform Your Business With Smart Technology
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-base leading-relaxed text-slate-100/90 md:text-lg">
              Whether you&apos;re upgrading your office, building new IT
              infrastructure, or sourcing enterprise hardware, our specialists
              are ready to help.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-primary transition-all duration-300 hover:shadow-glow-lg hover:-translate-y-0.5"
              >
                Request Consultation
                <FiArrowRight className="h-4 w-4" />
              </a>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/15"
              >
                Talk to an Expert
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
