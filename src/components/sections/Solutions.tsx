"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
  HiOutlineComputerDesktop,
  HiOutlineServerStack,
  HiOutlineCloud,
  HiOutlinePrinter,
  HiOutlineCircleStack,
  HiOutlineVideoCamera,
  HiOutlineCpuChip,
  HiOutlineWifi,
  HiOutlineDeviceTablet,
} from "react-icons/hi2";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";

interface Solution {
  title: string;
  description: string;
  icon: IconType;
  image: string;
  span: string;
}

const solutions: Solution[] = [
  {
    title: "Enterprise Servers",
    description:
      "High-performance rack, tower, and blade servers engineered for demanding workloads, virtualization, and mission-critical uptime.",
    icon: HiOutlineServerStack,
    image: "/images/solutions/servers.svg",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Business Laptops",
    description:
      "Premium mobile workstations and ultrabooks built for productivity, security, and enterprise fleet management.",
    icon: HiOutlineDeviceTablet,
    image: "/images/solutions/laptops.svg",
    span: "lg:col-span-2",
  },
  {
    title: "Networking Solutions",
    description: "Switches, routers, and wireless access points that scale.",
    icon: HiOutlineWifi,
    image: "/images/solutions/networking.svg",
    span: "lg:col-span-1",
  },
  {
    title: "Cloud Solutions",
    description: "Hybrid cloud, backup, and virtualization services.",
    icon: HiOutlineCloud,
    image: "/images/solutions/cloud.svg",
    span: "lg:col-span-1",
  },
  {
    title: "Desktop Workstations",
    description:
      "Powerful desktop systems tailored for engineering, design, and everyday business computing.",
    icon: HiOutlineComputerDesktop,
    image: "/images/solutions/desktops.svg",
    span: "lg:col-span-2",
  },
  {
    title: "Security & CCTV",
    description: "IP cameras, NVRs, and access control.",
    icon: HiOutlineVideoCamera,
    image: "/images/solutions/cctv.svg",
    span: "lg:col-span-1",
  },
  {
    title: "Printers & Scanners",
    description: "Laser, inkjet, and enterprise MFPs.",
    icon: HiOutlinePrinter,
    image: "/images/solutions/printers.svg",
    span: "lg:col-span-1",
  },
  {
    title: "Storage Solutions",
    description: "NAS, SAN, SSD arrays, and backup.",
    icon: HiOutlineCircleStack,
    image: "/images/solutions/storage.svg",
    span: "lg:col-span-1",
  },
  {
    title: "IT Accessories",
    description: "Peripherals, cabling, and components.",
    icon: HiOutlineCpuChip,
    image: "/images/solutions/accessories.svg",
    span: "lg:col-span-1",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="section-pad relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Tech Solutions"
          title={
            <>
              A complete <span className="gradient-text">technology stack</span>{" "}
              for every business
            </>
          }
          description="From endpoint devices to data-center infrastructure, we supply and deploy the hardware that keeps modern organizations running."
        />

        <div className="mt-14 grid auto-rows-[minmax(200px,1fr)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: (i % 4) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className={`group card-hairline relative flex flex-col justify-end overflow-hidden rounded-2xl bg-card p-6 shadow-card ${item.span}`}
            >
              {/* Image */}
              <div className="absolute inset-0 -z-10">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-40 transition-all duration-500 group-hover:scale-105 group-hover:opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/85 to-card/30" />
              </div>

              {/* Glow border on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-cyan/40 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative">
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-cyan ring-1 ring-white/10 transition-colors group-hover:bg-accent-gradient group-hover:text-white">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <FiArrowUpRight className="h-5 w-5 -translate-y-1 translate-x-1 text-slate-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-cyan group-hover:opacity-100" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
