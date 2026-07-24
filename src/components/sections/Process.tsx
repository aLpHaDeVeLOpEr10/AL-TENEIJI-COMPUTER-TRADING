"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineClipboardDocumentList,
  HiOutlineLightBulb,
  HiOutlineTruck,
  HiOutlineWrenchScrewdriver,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";

interface Step {
  title: string;
  description: string;
  icon: IconType;
}

const steps: Step[] = [
  {
    title: "Consultation",
    description: "We listen to your goals and technical requirements.",
    icon: HiOutlineChatBubbleLeftRight,
  },
  {
    title: "Requirement Analysis",
    description: "Our specialists assess scope, scale, and budget.",
    icon: HiOutlineClipboardDocumentList,
  },
  {
    title: "Solution Recommendation",
    description: "We architect the ideal hardware and infrastructure.",
    icon: HiOutlineLightBulb,
  },
  {
    title: "Delivery & Installation",
    description: "Fast delivery and professional on-site setup.",
    icon: HiOutlineTruck,
  },
  {
    title: "After-Sales Support",
    description: "Ongoing maintenance and dedicated technical support.",
    icon: HiOutlineWrenchScrewdriver,
  },
];

export default function Process() {
  return (
    <section id="process" className="section-pad relative overflow-hidden">
      <div className="container-max">
        <SectionHeading
          eyebrow="Our Process"
          title={
            <>
              A proven path from{" "}
              <span className="gradient-text">idea to implementation</span>
            </>
          }
          description="A structured, transparent process that ensures the right technology is delivered on time, every time."
        />

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-0 top-8 hidden h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 mb-5">
                  <motion.span
                    whileHover={{ scale: 1.08 }}
                    className="grid h-16 w-16 place-items-center rounded-2xl bg-accent-gradient text-white shadow-glow"
                  >
                    <step.icon className="h-7 w-7" />
                  </motion.span>
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full border border-white/10 bg-dark text-[11px] font-bold text-cyan">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
