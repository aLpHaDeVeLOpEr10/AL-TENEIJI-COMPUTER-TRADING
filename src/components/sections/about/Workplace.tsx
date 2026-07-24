"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

interface Shot {
  title: string;
  image: string;
}

const shots: Shot[] = [
  { title: "Corporate Office", image: "/images/about/workplace/office.svg" },
  { title: "Showroom", image: "/images/about/workplace/showroom.svg" },
  { title: "Technical Team", image: "/images/about/workplace/team.svg" },
  { title: "Warehouse", image: "/images/about/workplace/warehouse.svg" },
  {
    title: "Networking Equipment",
    image: "/images/about/workplace/networking.svg",
  },
  {
    title: "Customer Support Center",
    image: "/images/about/workplace/support.svg",
  },
];

export default function Workplace() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute right-0 top-1/4 -z-10 h-80 w-80 rounded-full bg-cyan/10 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Our Workplace"
          title={
            <>
              Where <span className="gradient-text">technology</span> comes to
              life
            </>
          }
          description="A glimpse inside the spaces and teams that power our service across the Emirates."
        />

        {/* Masonry via CSS columns */}
        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {shots.map((shot, i) => (
            <motion.figure
              key={shot.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="group card-hairline relative block break-inside-avoid overflow-hidden rounded-2xl"
            >
              <div className="relative w-full">
                <Image
                  src={shot.image}
                  alt={shot.title}
                  width={800}
                  height={i % 2 === 0 ? 900 : 600}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-glow" />
                <span className="text-sm font-semibold text-white">
                  {shot.title}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
