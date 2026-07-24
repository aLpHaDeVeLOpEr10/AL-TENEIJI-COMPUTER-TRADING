"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineCpuChip,
  HiOutlineWifi,
  HiOutlineServerStack,
  HiOutlineDocumentText,
  HiOutlineLifebuoy,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";

interface Enquiry {
  title: string;
  description: string;
  icon: IconType;
}

const enquiries: Enquiry[] = [
  {
    title: "Enterprise IT Consultation",
    description:
      "Expert guidance to plan and design the right technology for your business.",
    icon: HiOutlineChatBubbleLeftRight,
  },
  {
    title: "Corporate Hardware Procurement",
    description:
      "Source laptops, desktops, and devices at scale with volume pricing.",
    icon: HiOutlineCpuChip,
  },
  {
    title: "Networking Solutions",
    description:
      "Design and deploy secure, high-performance business networks.",
    icon: HiOutlineWifi,
  },
  {
    title: "Server Infrastructure",
    description:
      "Enterprise servers, racks, and data-center rollouts built to scale.",
    icon: HiOutlineServerStack,
  },
  {
    title: "Annual IT Supply Contracts",
    description:
      "Reliable, contracted supply agreements for ongoing procurement.",
    icon: HiOutlineDocumentText,
  },
  {
    title: "Technical Support Enquiries",
    description:
      "Dedicated after-sales support and maintenance for your systems.",
    icon: HiOutlineLifebuoy,
  },
];

export default function BusinessEnquiry() {
  return (
    <section className="section-pad relative overflow-hidden bg-[#0b1220]">
      <div className="grid-bg grid-bg-fade absolute inset-0 -z-10 opacity-40" />

      <div className="container-max">
        <SectionHeading
          eyebrow="How We Can Help"
          title={
            <>
              What businesses <span className="gradient-text">contact us</span>{" "}
              for
            </>
          }
          description="Whatever your technology need, our team is ready to provide the right solution and a fast response."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {enquiries.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group card-hairline relative overflow-hidden rounded-2xl bg-card p-7 shadow-card"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan/10 blur-2xl transition-opacity duration-300 group-hover:bg-cyan/20" />
              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-cyan/30 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-cyan ring-1 ring-white/10 transition-colors group-hover:bg-accent-gradient group-hover:text-white">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">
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
