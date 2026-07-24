"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineClock,
} from "react-icons/hi2";
import { site } from "@/lib/site";

interface InfoCard {
  icon: IconType;
  title: string;
  lines: string[];
  href?: string;
}

const cards: InfoCard[] = [
  {
    icon: HiOutlineMapPin,
    title: "Office Address",
    lines: [site.location, "Business Bay District"],
  },
  {
    icon: HiOutlinePhone,
    title: "Phone Number",
    lines: [site.phone, "Sales & Support"],
    href: site.phoneHref,
  },
  {
    icon: HiOutlineEnvelope,
    title: "Email Address",
    lines: [site.email, "24/7 Enquiries"],
    href: site.emailHref,
  },
  {
    icon: HiOutlineClock,
    title: "Business Hours",
    lines: ["Monday – Saturday", "8:00 AM – 6:00 PM"],
  },
];

export default function ContactInfoCards() {
  return (
    <section className="relative z-10 -mt-16 px-5 sm:px-8 lg:px-12">
      <div className="container-max grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => {
          const inner = (
            <>
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-cyan/10 blur-2xl transition-opacity duration-300 group-hover:bg-cyan/25" />
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-gradient text-white shadow-glow">
                <card.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-white">
                {card.title}
              </h3>
              <div className="mt-2 space-y-0.5">
                {card.lines.map((line, j) => (
                  <p
                    key={line}
                    className={
                      j === 0
                        ? "text-sm font-medium text-slate-200"
                        : "text-sm text-slate-500"
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>
            </>
          );

          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
            >
              {card.href ? (
                <a
                  href={card.href}
                  className="group glass relative block h-full overflow-hidden rounded-2xl p-6 shadow-card transition-colors hover:border-cyan/40"
                >
                  {inner}
                </a>
              ) : (
                <div className="group glass relative h-full overflow-hidden rounded-2xl p-6 shadow-card transition-colors hover:border-cyan/40">
                  {inner}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
