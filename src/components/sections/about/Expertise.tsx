"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlineComputerDesktop,
  HiOutlineWifi,
  HiOutlineCloud,
  HiOutlinePrinter,
  HiOutlineCircleStack,
  HiOutlineServerStack,
  HiOutlineLockClosed,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";

interface Expertise {
  title: string;
  description: string;
  icon: IconType;
}

const expertise: Expertise[] = [
  {
    title: "Business Computing",
    description: "Laptops, desktops, and workstations for every role.",
    icon: HiOutlineComputerDesktop,
  },
  {
    title: "Enterprise Networking",
    description: "Switching, routing, and secure wireless at scale.",
    icon: HiOutlineWifi,
  },
  {
    title: "Cloud Solutions",
    description: "Hybrid cloud, backup, and virtualization services.",
    icon: HiOutlineCloud,
  },
  {
    title: "Office Printing",
    description: "Managed print, MFPs, and scanning solutions.",
    icon: HiOutlinePrinter,
  },
  {
    title: "Data Storage",
    description: "NAS, SAN, and resilient backup architectures.",
    icon: HiOutlineCircleStack,
  },
  {
    title: "IT Infrastructure",
    description: "Servers, racks, and complete data-center rollouts.",
    icon: HiOutlineServerStack,
  },
  {
    title: "Security Solutions",
    description: "CCTV, access control, and endpoint protection.",
    icon: HiOutlineLockClosed,
  },
  {
    title: "Technical Consulting",
    description: "Expert guidance from planning to deployment.",
    icon: HiOutlineChatBubbleLeftRight,
  },
];

export default function Expertise() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Our Expertise"
          title={
            <>
              Deep capability across the{" "}
              <span className="gradient-text">technology spectrum</span>
            </>
          }
          description="Whatever your infrastructure needs, our specialists have the hands-on expertise to deliver it."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group card-hairline relative overflow-hidden rounded-2xl bg-card/60 p-6 transition-colors hover:bg-card"
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-cyan/30 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-cyan ring-1 ring-white/10 transition-colors group-hover:bg-accent-gradient group-hover:text-white">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
