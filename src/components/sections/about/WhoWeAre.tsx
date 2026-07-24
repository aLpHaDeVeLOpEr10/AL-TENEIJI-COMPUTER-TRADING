"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const highlights = [
  "Industry expertise across every business sector",
  "A relentless commitment to genuine, certified quality",
  "A customer-first approach built on long-term partnerships",
];

export default function WhoWeAre() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute left-0 top-1/4 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container-max grid items-center gap-14 lg:grid-cols-2">
        {/* Image */}
        <Reveal direction="right">
          <div className="relative">
            <div className="glass relative overflow-hidden rounded-3xl p-2">
              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
                <Image
                  src="/images/about/who-we-are.svg"
                  alt="Enterprise technology workspace with connected infrastructure"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass-strong absolute -bottom-6 -right-4 rounded-2xl px-5 py-4 shadow-glow sm:-right-6"
            >
              <p className="text-3xl font-bold text-white">15+</p>
              <p className="text-xs text-slate-400">Years of expertise</p>
            </motion.div>
            <div className="absolute -left-4 top-8 -z-10 h-40 w-40 rounded-full bg-cyan/20 blur-3xl" />
          </div>
        </Reveal>

        {/* Content */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="Who We Are"
            title={
              <>
                Technology That Powers{" "}
                <span className="gradient-text">Business Growth</span>
              </>
            }
          />

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-400">
            <Reveal delay={0.05}>
              <p>
                AL TENEIJI COMPUTER TRADING LLC is a Dubai-based supplier of
                computers, servers, networking equipment, printers, storage, and
                complete enterprise IT infrastructure. We equip organizations
                across the UAE with the technology they need to operate,
                compete, and grow.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Our philosophy is simple: pair genuine, certified products with
                expert consultation and dependable support. From a single
                workstation to a full data-center rollout, we deliver solutions
                engineered around each client&apos;s real-world needs — never a
                one-size-fits-all catalog.
              </p>
            </Reveal>
          </div>

          <ul className="mt-8 space-y-3">
            {highlights.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-3 text-sm text-slate-200"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-gradient text-white">
                  <FiArrowRight className="h-3.5 w-3.5" />
                </span>
                {item}
              </motion.li>
            ))}
          </ul>

          <Reveal delay={0.15}>
            <Link href="/#contact" className="btn-primary mt-9">
              Contact Our Team
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
