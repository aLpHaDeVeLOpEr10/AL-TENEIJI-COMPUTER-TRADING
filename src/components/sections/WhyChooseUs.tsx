"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
  HiOutlineShieldCheck,
  HiOutlineCubeTransparent,
  HiOutlineCurrencyDollar,
  HiOutlineChatBubbleLeftRight,
  HiOutlineTruck,
  HiOutlineWrenchScrewdriver,
} from "react-icons/hi2";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

interface Reason {
  title: string;
  description: string;
  icon: IconType;
}

const reasons: Reason[] = [
  {
    title: "Certified IT Products",
    description: "100% genuine hardware with full manufacturer warranty.",
    icon: HiOutlineShieldCheck,
  },
  {
    title: "Enterprise Solutions",
    description: "Scalable infrastructure designed around your workflows.",
    icon: HiOutlineCubeTransparent,
  },
  {
    title: "Competitive Pricing",
    description: "Volume pricing and transparent enterprise quotations.",
    icon: HiOutlineCurrencyDollar,
  },
  {
    title: "Professional Consultation",
    description: "Certified specialists to architect the right solution.",
    icon: HiOutlineChatBubbleLeftRight,
  },
  {
    title: "Fast UAE Delivery",
    description: "Reliable logistics across all seven Emirates.",
    icon: HiOutlineTruck,
  },
  {
    title: "After-Sales Support",
    description: "Dedicated technical support and maintenance.",
    icon: HiOutlineWrenchScrewdriver,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute right-0 top-1/4 -z-10 h-80 w-80 rounded-full bg-cyan/10 blur-[120px]" />

      <div className="container-max grid items-center gap-14 lg:grid-cols-2">
        {/* Illustration */}
        <Reveal direction="right" className="order-2 lg:order-1">
          <div className="relative">
            <div className="glass relative overflow-hidden rounded-3xl p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/why-choose.svg"
                  alt="Enterprise IT infrastructure and technology consultation"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass-strong absolute -bottom-6 -right-4 rounded-2xl px-5 py-4 shadow-glow sm:-right-6"
            >
              <p className="text-3xl font-bold text-white">99.9%</p>
              <p className="text-xs text-slate-400">Client satisfaction</p>
            </motion.div>

            <div className="absolute -left-4 top-8 -z-10 h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
          </div>
        </Reveal>

        {/* Content */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            align="left"
            eyebrow="Why Businesses Choose Us"
            title={
              <>
                Your trusted partner for{" "}
                <span className="gradient-text">enterprise technology</span>
              </>
            }
            description="We combine premium products, expert consultation, and dependable support to deliver technology that moves your business forward."
          />

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, i) => (
              <motion.li
                key={reason.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex items-start gap-4 rounded-2xl border border-white/5 bg-card/40 p-4 transition-colors hover:border-cyan/30 hover:bg-card"
              >
                <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-gradient text-white shadow-glow">
                  <reason.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-white">{reason.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {reason.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
