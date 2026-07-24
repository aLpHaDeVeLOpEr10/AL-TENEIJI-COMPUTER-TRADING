"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { IconType } from "react-icons";
import {
  HiOutlineDeviceTablet,
  HiOutlineComputerDesktop,
  HiOutlinePrinter,
  HiOutlineServerStack,
  HiOutlineCloud,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";
import Particles from "@/components/ui/Particles";

interface Device {
  key: string;
  label: string;
  icon: IconType;
  headline: string;
  copy: string;
  specs: { k: string; v: string }[];
}

const devices: Device[] = [
  {
    key: "laptop",
    label: "Laptop",
    icon: HiOutlineDeviceTablet,
    headline: "Mobile Workstations",
    copy: "Enterprise ultrabooks with hardware-level security and all-day battery.",
    specs: [
      { k: "CPU", v: "Intel Core Ultra" },
      { k: "Security", v: "TPM 2.0" },
      { k: "Fleet", v: "Managed" },
    ],
  },
  {
    key: "desktop",
    label: "Desktop",
    icon: HiOutlineComputerDesktop,
    headline: "Power Desktops",
    copy: "Configurable workstations for design, engineering, and analytics.",
    specs: [
      { k: "GPU", v: "RTX Pro" },
      { k: "RAM", v: "Up to 128GB" },
      { k: "Storage", v: "NVMe SSD" },
    ],
  },
  {
    key: "printer",
    label: "Printer",
    icon: HiOutlinePrinter,
    headline: "Smart Printing",
    copy: "Networked multifunction printers with secure release and cloud print.",
    specs: [
      { k: "Speed", v: "60 ppm" },
      { k: "Connect", v: "Wi-Fi / LAN" },
      { k: "Secure", v: "PIN Release" },
    ],
  },
  {
    key: "rack",
    label: "Networking Rack",
    icon: HiOutlineServerStack,
    headline: "Data-Center Racks",
    copy: "Structured server racks with redundant power and enterprise switching.",
    specs: [
      { k: "Uptime", v: "99.99%" },
      { k: "Switching", v: "10/40GbE" },
      { k: "Power", v: "Redundant" },
    ],
  },
  {
    key: "cloud",
    label: "Cloud Dashboard",
    icon: HiOutlineCloud,
    headline: "Cloud Control",
    copy: "Unified dashboards to monitor infrastructure, backups, and security.",
    specs: [
      { k: "Backup", v: "Automated" },
      { k: "Monitor", v: "Real-time" },
      { k: "Scale", v: "On-demand" },
    ],
  },
];

export default function DigitalExperience() {
  const [active, setActive] = useState(0);
  const device = devices[active];

  return (
    <section
      id="experience"
      className="section-pad relative overflow-hidden bg-dark"
    >
      <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <Particles count={22} />

      <div className="container-max">
        <SectionHeading
          eyebrow="Digital Experience"
          title={
            <>
              Explore the connected{" "}
              <span className="gradient-text">technology ecosystem</span>
            </>
          }
          description="Every device, server, and service works together — select a product to preview how it fits your infrastructure."
        />

        <div className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Selector */}
          <div className="flex flex-col gap-3">
            {devices.map((d, i) => (
              <button
                key={d.key}
                type="button"
                onClick={() => setActive(i)}
                className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                  i === active
                    ? "border-cyan/40 bg-card shadow-glow"
                    : "border-white/5 bg-card/40 hover:border-white/15 hover:bg-card/70"
                }`}
              >
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-colors ${
                    i === active
                      ? "bg-accent-gradient text-white"
                      : "bg-white/5 text-cyan ring-1 ring-white/10"
                  }`}
                >
                  <d.icon className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-semibold text-white">{d.label}</p>
                  <p className="text-xs text-slate-400">{d.headline}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Stage */}
          <div className="relative min-h-[420px]">
            <div className="glass relative h-full overflow-hidden rounded-3xl p-8">
              <div className="grid-bg absolute inset-0 opacity-40" />
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan/20 blur-3xl" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={device.key}
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex h-full flex-col"
                >
                  {/* Mock device panel */}
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="glass-strong mx-auto flex aspect-video w-full max-w-md flex-col justify-between rounded-2xl p-5 shadow-card"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-gradient text-white shadow-glow">
                        <device.icon className="h-7 w-7" />
                      </span>
                      <div className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-cyan" />
                        <span className="h-2 w-2 rounded-full bg-primary" />
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {device.specs.map((s) => (
                        <div
                          key={s.k}
                          className="rounded-xl border border-white/5 bg-white/5 p-3"
                        >
                          <p className="text-[10px] uppercase tracking-wider text-slate-500">
                            {s.k}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-white">
                            {s.v}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <div className="mt-auto pt-6">
                    <h3 className="text-2xl font-bold text-white">
                      {device.headline}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                      {device.copy}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
