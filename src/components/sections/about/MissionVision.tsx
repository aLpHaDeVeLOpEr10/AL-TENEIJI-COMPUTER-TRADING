"use client";

import { motion } from "framer-motion";
import { HiOutlineFlag, HiOutlineEye } from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";

const cards = [
  {
    tag: "Our Mission",
    icon: HiOutlineFlag,
    text: "Deliver reliable enterprise IT products and technology solutions while providing exceptional customer service, competitive pricing, and long-term business value.",
  },
  {
    tag: "Our Vision",
    icon: HiOutlineEye,
    text: "Become one of the UAE's most trusted technology partners for businesses seeking modern IT infrastructure and digital transformation.",
  },
];

export default function MissionVision() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute right-1/4 top-0 -z-10 h-72 w-72 rounded-full bg-cyan/10 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Mission & Vision"
          title={
            <>
              Driven by purpose,{" "}
              <span className="gradient-text">guided by vision</span>
            </>
          }
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cards.map((card, i) => (
            <motion.article
              key={card.tag}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group glass relative overflow-hidden rounded-3xl p-8 shadow-card sm:p-10"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl transition-opacity duration-500 group-hover:bg-cyan/20" />
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 ring-1 ring-cyan/30 transition-opacity duration-300 group-hover:opacity-100" />

              <motion.span
                whileHover={{ rotate: 6, scale: 1.05 }}
                className="grid h-16 w-16 place-items-center rounded-2xl bg-accent-gradient text-white shadow-glow"
              >
                <card.icon className="h-8 w-8" />
              </motion.span>
              <h3 className="mt-6 text-2xl font-bold text-white">{card.tag}</h3>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {card.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
