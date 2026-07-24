"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlineLightBulb,
  HiOutlineShieldCheck,
  HiOutlineCheckBadge,
  HiOutlineSparkles,
  HiOutlineHandThumbUp,
  HiOutlineArrowTrendingUp,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";

interface Value {
  title: string;
  description: string;
  icon: IconType;
}

const values: Value[] = [
  {
    title: "Innovation",
    description:
      "We embrace emerging technology to keep our clients ahead of the curve.",
    icon: HiOutlineLightBulb,
  },
  {
    title: "Integrity",
    description:
      "Honest advice, transparent pricing, and genuine products — always.",
    icon: HiOutlineShieldCheck,
  },
  {
    title: "Reliability",
    description:
      "Dependable delivery and support our clients can build their business on.",
    icon: HiOutlineCheckBadge,
  },
  {
    title: "Quality",
    description:
      "Only certified, enterprise-grade hardware with full manufacturer warranty.",
    icon: HiOutlineSparkles,
  },
  {
    title: "Customer Success",
    description:
      "Your outcomes drive every solution we recommend and deploy.",
    icon: HiOutlineHandThumbUp,
  },
  {
    title: "Continuous Improvement",
    description:
      "We evolve constantly to serve you better across every engagement.",
    icon: HiOutlineArrowTrendingUp,
  },
];

export default function CoreValues() {
  return (
    <section className="section-pad relative overflow-hidden bg-[#0b1220]">
      <div className="grid-bg grid-bg-fade absolute inset-0 -z-10 opacity-40" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Our Core Values"
          title={
            <>
              The principles behind{" "}
              <span className="gradient-text">everything we do</span>
            </>
          }
          description="Our values shape how we work with clients, partners, and each other every single day."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, i) => (
            <motion.article
              key={value.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group card-hairline relative overflow-hidden rounded-2xl bg-card p-7 shadow-card"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan/10 blur-2xl transition-opacity duration-300 group-hover:bg-cyan/20" />
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-cyan ring-1 ring-white/10 transition-colors group-hover:bg-accent-gradient group-hover:text-white">
                <value.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {value.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
