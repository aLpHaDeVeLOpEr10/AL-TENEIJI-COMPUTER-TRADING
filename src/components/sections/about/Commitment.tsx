"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
  HiOutlineCheckBadge,
  HiOutlineUserGroup,
  HiOutlineLifebuoy,
  HiOutlineHandRaised,
  HiOutlineLightBulb,
} from "react-icons/hi2";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

interface Pledge {
  title: string;
  description: string;
  icon: IconType;
}

const pledges: Pledge[] = [
  {
    title: "Genuine Products",
    description: "Only authentic, certified hardware with full warranty.",
    icon: HiOutlineCheckBadge,
  },
  {
    title: "Professional Service",
    description: "A skilled team delivering every project with care.",
    icon: HiOutlineUserGroup,
  },
  {
    title: "Reliable Support",
    description: "Responsive technical support whenever you need it.",
    icon: HiOutlineLifebuoy,
  },
  {
    title: "Long-Term Partnerships",
    description: "We grow with our clients, not just supply them.",
    icon: HiOutlineHandRaised,
  },
  {
    title: "Continuous Innovation",
    description: "Always adopting the technology that moves you forward.",
    icon: HiOutlineLightBulb,
  },
];

export default function Commitment() {
  return (
    <section className="section-pad relative overflow-hidden bg-[#0b1220]">
      <div className="grid-bg grid-bg-fade absolute inset-0 -z-10 opacity-40" />

      <div className="container-max grid items-center gap-14 lg:grid-cols-2">
        {/* Content */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="Our Commitment"
            title={
              <>
                A promise you can{" "}
                <span className="gradient-text">build on</span>
              </>
            }
            description="Our commitment goes beyond the sale — it's the foundation of every relationship we build."
          />

          <ul className="mt-9 space-y-4">
            {pledges.map((pledge, i) => (
              <motion.li
                key={pledge.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex items-start gap-4 rounded-2xl border border-white/5 bg-card/40 p-4 transition-colors hover:border-cyan/30 hover:bg-card"
              >
                <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-gradient text-white shadow-glow">
                  <pledge.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-white">{pledge.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {pledge.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Illustration */}
        <Reveal direction="left" className="order-first lg:order-last">
          <div className="relative">
            <div className="glass relative overflow-hidden rounded-3xl p-2">
              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
                <Image
                  src="/images/about/commitment.svg"
                  alt="Enterprise technology partnership and infrastructure commitment"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -right-4 top-8 -z-10 h-40 w-40 rounded-full bg-primary/25 blur-3xl" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
