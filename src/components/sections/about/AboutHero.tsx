"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import Particles from "@/components/ui/Particles";

export default function AboutHero() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden pt-32 pb-20">
      {/* Background */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/about/hero.svg"
          alt="Modern enterprise office with servers, networking, and cloud infrastructure"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-dark/85 via-dark/75 to-dark" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-dark via-dark/40 to-transparent" />
      <div className="grid-bg grid-bg-fade absolute inset-0 -z-10 opacity-50" />

      <div className="absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-primary/25 blur-[120px]" />
      <div className="absolute right-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-cyan/15 blur-[120px]" />

      <Particles count={26} />

      <div className="container-max px-5 sm:px-8 lg:px-12">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center gap-2 text-sm text-slate-400"
        >
          <Link href="/" className="transition-colors hover:text-cyan">
            Home
          </Link>
          <FiChevronRight className="h-4 w-4 text-slate-600" />
          <span className="font-medium text-white">About Us</span>
        </motion.nav>

        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="eyebrow"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-glow" />
          Who We Are
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
        >
          About{" "}
          <span className="gradient-text">AL TENEIJI COMPUTER TRADING</span>{" "}
          LLC
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-slate-300 md:text-lg"
        >
          Helping businesses across the UAE succeed with reliable IT products,
          enterprise technology solutions, and professional support.
        </motion.p>
      </div>
    </section>
  );
}
