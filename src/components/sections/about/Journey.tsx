"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { IconType } from "react-icons";
import {
  HiOutlineFlag,
  HiOutlineCube,
  HiOutlineBuildingOffice2,
  HiOutlineRocketLaunch,
  HiOutlineSparkles,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";

interface Milestone {
  title: string;
  description: string;
  icon: IconType;
}

const milestones: Milestone[] = [
  {
    title: "Company Founded",
    description:
      "Established in Dubai with a mission to supply reliable, genuine IT products to businesses across the Emirates.",
    icon: HiOutlineFlag,
  },
  {
    title: "Expanded Product Portfolio",
    description:
      "Grew our catalog to cover laptops, desktops, servers, networking, printers, storage, and accessories from leading brands.",
    icon: HiOutlineCube,
  },
  {
    title: "Serving Enterprise Clients",
    description:
      "Became a trusted partner for corporate, government, education, and healthcare organizations with large-scale deployments.",
    icon: HiOutlineBuildingOffice2,
  },
  {
    title: "Technology Solutions Growth",
    description:
      "Evolved from hardware supply into full IT infrastructure, cloud, security, and consulting solutions.",
    icon: HiOutlineRocketLaunch,
  },
  {
    title: "Future Innovation",
    description:
      "Continuing to invest in emerging technology to help UAE businesses lead their digital transformation.",
    icon: HiOutlineSparkles,
  },
];

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="section-pad relative overflow-hidden bg-[#0b1220]">
      <div className="grid-bg grid-bg-fade absolute inset-0 -z-10 opacity-40" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Our Journey"
          title={
            <>
              A story of <span className="gradient-text">continuous growth</span>
            </>
          }
          description="From a focused Dubai supplier to a full-scale enterprise technology partner across the UAE."
        />

        <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
          {/* Track */}
          <div className="absolute left-6 top-2 h-full w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-6 top-2 h-full w-px origin-top bg-gradient-to-b from-primary to-cyan sm:left-1/2 sm:-translate-x-1/2"
          />

          <div className="space-y-10">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={m.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex items-start gap-6 sm:w-1/2 ${
                    isLeft
                      ? "sm:ml-0 sm:pr-12 sm:text-right"
                      : "sm:ml-auto sm:pl-12"
                  }`}
                >
                  {/* Node */}
                  <span
                    className={`absolute left-6 top-1 z-10 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full bg-accent-gradient text-white shadow-glow sm:left-auto ${
                      isLeft
                        ? "sm:right-0 sm:translate-x-1/2"
                        : "sm:left-0 sm:-translate-x-1/2"
                    }`}
                  >
                    <m.icon className="h-5 w-5" />
                  </span>

                  <div
                    className={`glass ml-14 w-full rounded-2xl p-6 shadow-card transition-colors hover:border-cyan/30 sm:ml-0 ${
                      isLeft ? "sm:mr-6" : "sm:ml-6"
                    }`}
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
                      Step {i + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {m.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
