"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HiOutlineCheck } from "react-icons/hi2";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const checklist = [
  "Certified Technology Products",
  "Enterprise Solutions",
  "Experienced Team",
  "Competitive Pricing",
  "Professional Consultation",
  "Reliable Technical Support",
  "Fast Delivery",
];

export default function AboutWhyChooseUs() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute left-0 top-1/4 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container-max grid items-center gap-14 lg:grid-cols-2">
        {/* Content */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="Why Choose Us"
            title={
              <>
                Everything you need in a{" "}
                <span className="gradient-text">technology partner</span>
              </>
            }
            description="We bring together premium products, expert people, and dependable service so your technology never holds you back."
          />

          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {checklist.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-card/40 px-4 py-3 transition-colors hover:border-cyan/30 hover:bg-card"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-gradient text-white">
                  <HiOutlineCheck className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-slate-200">
                  {item}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Illustration */}
        <Reveal direction="left" className="order-first lg:order-last">
          <div className="relative">
            <div className="glass relative overflow-hidden rounded-3xl p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/why-choose.svg"
                  alt="Enterprise technology solutions and IT infrastructure"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-strong absolute -left-4 -top-6 rounded-2xl px-5 py-4 shadow-glow"
            >
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-xs text-slate-400">Genuine products</p>
            </motion.div>
            <div className="absolute -right-4 bottom-8 -z-10 h-40 w-40 rounded-full bg-cyan/20 blur-3xl" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
