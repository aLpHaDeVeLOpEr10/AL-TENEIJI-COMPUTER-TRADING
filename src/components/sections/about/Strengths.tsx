"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlineCube,
  HiOutlineUserGroup,
  HiOutlineSparkles,
  HiOutlineLifebuoy,
} from "react-icons/hi2";
import Counter from "@/components/ui/Counter";
import SectionHeading from "@/components/ui/SectionHeading";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: IconType;
}

const stats: Stat[] = [
  { value: 10000, suffix: "+", label: "Products", icon: HiOutlineCube },
  {
    value: 1000,
    suffix: "+",
    label: "Business Clients",
    icon: HiOutlineUserGroup,
  },
  {
    value: 50,
    suffix: "+",
    label: "Technology Brands",
    icon: HiOutlineSparkles,
  },
  { value: 24, suffix: "/7", label: "Technical Support", icon: HiOutlineLifebuoy },
];

export default function Strengths() {
  return (
    <section className="section-pad relative overflow-hidden bg-[#0b1220]">
      <div className="grid-bg grid-bg-fade absolute inset-0 -z-10 opacity-40" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[130px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Company Strengths"
          title={
            <>
              Trusted by businesses,{" "}
              <span className="gradient-text">measured by results</span>
            </>
          }
          description="Numbers that reflect our scale, reliability, and commitment to organizations across the UAE."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden rounded-2xl p-6 text-center shadow-card sm:p-8"
            >
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-cyan/10 blur-2xl transition-opacity group-hover:bg-cyan/20" />
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-accent-gradient text-white shadow-glow">
                <stat.icon className="h-6 w-6" />
              </span>
              <p className="mt-5 text-3xl font-bold text-white sm:text-4xl">
                <Counter to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
