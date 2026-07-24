"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

const brands = [
  "Apple",
  "Dell",
  "HP",
  "Lenovo",
  "Cisco",
  "Microsoft",
  "Asus",
  "Acer",
  "Brother",
  "Canon",
];

export default function Brands() {
  return (
    <section id="brands" className="section-pad relative overflow-hidden">
      <div className="container-max">
        <SectionHeading
          eyebrow="Featured Enterprise Brands"
          title={
            <>
              Partnered with the world&apos;s{" "}
              <span className="gradient-text">leading technology brands</span>
            </>
          }
          description="We are authorized to supply and support enterprise-grade hardware from the most trusted names in the industry."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {brands.map((brand, i) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 5) * 0.06 }}
              whileHover={{ y: -6 }}
              className="group card-hairline relative grid h-24 place-items-center overflow-hidden rounded-2xl bg-card/60 transition-colors hover:bg-card"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute inset-0 bg-accent-gradient opacity-10" />
                <div className="absolute -inset-px rounded-2xl ring-1 ring-cyan/40" />
              </div>
              <span className="relative text-lg font-semibold tracking-tight text-slate-400 transition-all duration-300 group-hover:scale-110 group-hover:text-white">
                {brand}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
