"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";
import {
  HiOutlineCube,
  HiOutlineSparkles,
  HiOutlineUserGroup,
  HiOutlineLifebuoy,
} from "react-icons/hi2";
import Particles from "@/components/ui/Particles";

const stats = [
  {
    icon: HiOutlineCube,
    value: "10,000+",
    label: "Available Products",
    delay: 0,
  },
  {
    icon: HiOutlineSparkles,
    value: "50+",
    label: "Enterprise Brands",
    delay: 0.15,
  },
  {
    icon: HiOutlineUserGroup,
    value: "1000+",
    label: "Business Clients",
    delay: 0.3,
  },
  {
    icon: HiOutlineLifebuoy,
    value: "24/7",
    label: "Technical Support",
    delay: 0.45,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 lg:pt-32"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero-bg.svg"
          alt="Modern enterprise server room with glowing network infrastructure"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-dark/80 via-dark/70 to-dark" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-dark via-dark/50 to-transparent" />
      <div className="grid-bg grid-bg-fade absolute inset-0 -z-10 opacity-60" />

      {/* Glow blobs */}
      <div className="absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-primary/30 blur-[120px]" />
      <div className="absolute right-0 top-1/3 -z-10 h-96 w-96 rounded-full bg-cyan/20 blur-[130px]" />

      <Particles count={30} />

      <div className="container-max grid items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
        {/* Left column */}
        <div className="max-w-xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-glow" />
            The Future of Business Technology
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Powering Modern Businesses With{" "}
            <span className="gradient-text">Enterprise Technology</span>{" "}
            Solutions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 md:text-lg"
          >
            Providing premium computers, networking equipment, printers,
            servers, business IT infrastructure, and technology solutions for
            organizations across the UAE.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a href="#solutions" className="btn-primary">
              Explore Solutions
              <FiArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-secondary">
              Request Consultation
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex items-center gap-6 text-sm text-slate-400"
          >
            <div className="flex -space-x-2">
              {["#1565D8", "#00C8FF", "#4285e6", "#0c3f8c"].map((c, i) => (
                <span
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-dark"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <span>Trusted by 1000+ organizations across the Emirates</span>
          </motion.div>
        </div>

        {/* Right column — floating dashboard cards */}
        <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4 sm:gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.4 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={i % 2 === 1 ? "mt-8" : ""}
            >
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{
                  duration: 6 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: stat.delay,
                }}
                className="glass group relative overflow-hidden rounded-2xl p-5 shadow-card transition-colors hover:border-cyan/40"
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-cyan/10 blur-2xl transition-opacity group-hover:opacity-100" />
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-gradient text-white shadow-glow">
                  <stat.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#solutions"
        aria-label="Scroll to solutions"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 md:flex"
      >
        <span className="text-[11px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <FiChevronDown className="h-5 w-5 text-cyan" />
        </motion.span>
      </motion.a>
    </section>
  );
}
