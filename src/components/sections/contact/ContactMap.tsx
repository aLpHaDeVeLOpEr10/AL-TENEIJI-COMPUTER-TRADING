"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FiNavigation } from "react-icons/fi";
import { HiOutlineMapPin, HiOutlineClock } from "react-icons/hi2";
import { site } from "@/lib/site";

export default function ContactMap() {
  return (
    <section className="section-pad relative overflow-hidden pt-0">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="card-hairline relative overflow-hidden rounded-3xl"
        >
          {/* Map placeholder */}
          <div className="relative h-[380px] w-full sm:h-[460px]">
            <Image
              src="/images/contact/map.svg"
              alt="Map showing AL TENEIJI Computer Trading office location in Dubai"
              fill
              loading="lazy"
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-dark/70 via-transparent to-transparent" />
          </div>

          {/* Overlay location card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass-strong absolute inset-x-4 bottom-4 max-w-sm rounded-2xl p-6 shadow-glow sm:inset-x-8 sm:bottom-8"
          >
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-gradient text-white shadow-glow">
                <HiOutlineMapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">
                  Our Office
                </h3>
                <p className="mt-1 text-sm text-slate-300">{site.location}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <HiOutlineClock className="h-4 w-4 text-cyan" />
              Monday – Saturday · 8:00 AM – 6:00 PM
            </div>

            <a
              href="https://maps.google.com/?q=Dubai+United+Arab+Emirates"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5 w-full"
            >
              <FiNavigation className="h-4 w-4" />
              Get Directions
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
