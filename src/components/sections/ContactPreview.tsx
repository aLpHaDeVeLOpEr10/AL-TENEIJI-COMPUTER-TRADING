"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlineClock,
} from "react-icons/hi2";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

interface Item {
  icon: IconType;
  label: string;
  value: string;
  href?: string;
}

const items: Item[] = [
  {
    icon: HiOutlinePhone,
    label: "Phone",
    value: site.phone,
    href: site.phoneHref,
  },
  {
    icon: HiOutlineEnvelope,
    label: "Email",
    value: site.email,
    href: site.emailHref,
  },
  { icon: HiOutlineMapPin, label: "Location", value: site.location },
  { icon: HiOutlineClock, label: "Business Hours", value: site.hours },
];

export default function ContactPreview() {
  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div className="container-max">
        <SectionHeading
          eyebrow="Get In Touch"
          title={
            <>
              Let&apos;s build your{" "}
              <span className="gradient-text">technology roadmap</span>
            </>
          }
          description="Reach out to our team for expert consultation, quotations, or technical support anywhere in the UAE."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const content = (
              <>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-gradient text-white shadow-glow">
                  <item.icon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-1 font-semibold text-white">{item.value}</p>
                </div>
              </>
            );

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="glass flex h-full items-center gap-4 rounded-2xl p-5 transition-colors hover:border-cyan/40"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="glass flex h-full items-center gap-4 rounded-2xl p-5">
                    {content}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
