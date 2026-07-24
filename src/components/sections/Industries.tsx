"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
  HiOutlineBuildingOffice2,
  HiOutlineBuildingLibrary,
  HiOutlineAcademicCap,
  HiOutlineHeart,
  HiOutlineShoppingBag,
  HiOutlineSparkles,
  HiOutlineBanknotes,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";

interface Industry {
  title: string;
  description: string;
  icon: IconType;
  image: string;
}

const industries: Industry[] = [
  {
    title: "Corporate Offices",
    description: "End-to-end workplace technology and device fleets.",
    icon: HiOutlineBuildingOffice2,
    image: "/images/industries/corporate.svg",
  },
  {
    title: "Government",
    description: "Secure, compliant infrastructure for public sector.",
    icon: HiOutlineBuildingLibrary,
    image: "/images/industries/government.svg",
  },
  {
    title: "Education",
    description: "Smart classrooms, labs, and campus networks.",
    icon: HiOutlineAcademicCap,
    image: "/images/industries/education.svg",
  },
  {
    title: "Healthcare",
    description: "Reliable systems for hospitals and clinics.",
    icon: HiOutlineHeart,
    image: "/images/industries/healthcare.svg",
  },
  {
    title: "Retail",
    description: "POS, surveillance, and in-store technology.",
    icon: HiOutlineShoppingBag,
    image: "/images/industries/retail.svg",
  },
  {
    title: "Hospitality",
    description: "Guest experience and back-office IT.",
    icon: HiOutlineSparkles,
    image: "/images/industries/hospitality.svg",
  },
  {
    title: "Financial Services",
    description: "High-security infrastructure and uptime.",
    icon: HiOutlineBanknotes,
    image: "/images/industries/finance.svg",
  },
];

export default function Industries() {
  return (
    <section className="section-pad relative overflow-hidden bg-[#0b1220]">
      <div className="grid-bg grid-bg-fade absolute inset-0 -z-10 opacity-40" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Industries We Serve"
          title={
            <>
              Technology tailored to{" "}
              <span className="gradient-text">every sector</span>
            </>
          }
          description="From government to healthcare, we deliver specialized IT solutions that meet the unique demands of each industry."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <motion.article
              key={industry.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group card-hairline relative min-h-[300px] overflow-hidden rounded-3xl ${
                i === 0 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <Image
                src={industry.image}
                alt={industry.title}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Glass overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-dark/20" />
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-accent-gradient opacity-10" />
              </div>

              <div className="relative flex h-full flex-col justify-end p-6">
                <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-cyan backdrop-blur-md ring-1 ring-white/15 transition-colors group-hover:bg-accent-gradient group-hover:text-white">
                  <industry.icon className="h-6 w-6" />
                </span>
                <h3 className="text-xl font-semibold text-white">
                  {industry.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {industry.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
