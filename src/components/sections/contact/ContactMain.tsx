"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { IconType } from "react-icons";
import { FiPhone, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineCalendarDays } from "react-icons/hi2";
import ContactForm from "./ContactForm";
import { site } from "@/lib/site";

interface QuickAction {
  icon: IconType;
  label: string;
  href: string;
  external?: boolean;
}

const actions: QuickAction[] = [
  { icon: FiPhone, label: "Call Sales", href: site.phoneHref },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    href: site.whatsappHref,
    external: true,
  },
  { icon: FiMail, label: "Email Us", href: site.emailHref },
  {
    icon: HiOutlineCalendarDays,
    label: "Book Consultation",
    href: "#contact-form",
  },
];

export default function ContactMain() {
  return (
    <section id="contact-form" className="section-pad relative overflow-hidden">
      <div className="absolute left-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container-max grid items-start gap-8 lg:grid-cols-2">
        {/* Left — form */}
        <ContactForm />

        {/* Right — illustration + floating panel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:sticky lg:top-28"
        >
          <div className="glass relative overflow-hidden rounded-3xl p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/contact/workspace.svg"
                alt="Enterprise technology workspace and connected infrastructure"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent" />
            </div>
          </div>

          {/* Floating assistance panel */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass-strong absolute inset-x-4 bottom-4 rounded-2xl p-5 shadow-glow sm:inset-x-6 sm:bottom-6 sm:p-6"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan shadow-glow" />
              <h3 className="text-base font-semibold text-white">
                Need Immediate Assistance?
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Our specialists are one click away.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  {...(action.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm font-medium text-slate-200 transition-all duration-300 hover:border-cyan/40 hover:bg-white/10"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent-gradient text-white transition-transform group-hover:scale-105">
                    <action.icon className="h-4 w-4" />
                  </span>
                  {action.label}
                </a>
              ))}
            </div>
          </motion.div>

          <div className="absolute -right-4 top-8 -z-10 h-40 w-40 rounded-full bg-cyan/20 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
