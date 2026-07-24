"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlineCheckBadge,
  HiOutlineBuildingStorefront,
  HiOutlineShieldCheck,
  HiOutlineAcademicCap,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";

interface Cert {
  title: string;
  description: string;
  icon: IconType;
}

const certs: Cert[] = [
  {
    title: "Certified Products",
    description:
      "Every product we supply is genuine, certified, and backed by manufacturer warranty.",
    icon: HiOutlineCheckBadge,
  },
  {
    title: "Authorized Partners",
    description:
      "Trusted relationships with leading global technology brands and distributors.",
    icon: HiOutlineBuildingStorefront,
  },
  {
    title: "Quality Assurance",
    description:
      "Rigorous quality checks across sourcing, testing, and deployment.",
    icon: HiOutlineShieldCheck,
  },
  {
    title: "Professional Standards",
    description:
      "Industry best practices upheld across consultation and service delivery.",
    icon: HiOutlineAcademicCap,
  },
];

export default function Certifications() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Certifications & Partnerships"
          title={
            <>
              Standards that earn your{" "}
              <span className="gradient-text">confidence</span>
            </>
          }
          description="Our credentials and partnerships reflect a commitment to quality at every level."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certs.map((cert, i) => (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.1 }}
              whileHover={{ y: -8 }}
              className="group glass relative overflow-hidden rounded-2xl p-7 text-center shadow-card"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan/10 blur-2xl transition-opacity duration-300 group-hover:bg-cyan/20" />
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent-gradient text-white shadow-glow">
                <cert.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-white">
                {cert.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {cert.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
