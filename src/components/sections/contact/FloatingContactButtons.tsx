"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FiPhone, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { site } from "@/lib/site";

interface Fab {
  icon: IconType;
  label: string;
  href: string;
  className: string;
  pulse?: boolean;
  external?: boolean;
}

const buttons: Fab[] = [
  {
    icon: FaWhatsapp,
    label: "Chat on WhatsApp",
    href: site.whatsappHref,
    className: "bg-[#25D366] shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)]",
    pulse: true,
    external: true,
  },
  {
    icon: FiPhone,
    label: "Call us",
    href: site.phoneHref,
    className: "bg-accent-gradient shadow-glow",
  },
  {
    icon: FiMail,
    label: "Email us",
    href: site.emailHref,
    className: "bg-primary shadow-glow-blue",
  },
];

export default function FloatingContactButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {buttons.map((btn, i) => (
        <motion.a
          key={btn.label}
          href={btn.href}
          {...(btn.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          aria-label={btn.label}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: 1 + i * 0.12,
            type: "spring",
            stiffness: 200,
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`group relative grid h-13 w-13 place-items-center rounded-full text-white ${btn.className}`}
          style={{ height: 52, width: 52 }}
        >
          {btn.pulse && (
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40" />
          )}
          <btn.icon className="relative h-6 w-6" />
          <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-lg bg-dark px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 md:block">
            {btn.label}
          </span>
        </motion.a>
      ))}
    </div>
  );
}
