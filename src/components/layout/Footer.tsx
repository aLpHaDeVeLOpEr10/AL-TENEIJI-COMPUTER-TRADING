"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa6";
import { FiArrowRight } from "react-icons/fi";
import Logo from "@/components/ui/Logo";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Solutions",
    links: [
      { label: "Business Laptops", href: "/#solutions" },
      { label: "Enterprise Servers", href: "/#solutions" },
      { label: "Networking", href: "/#solutions" },
      { label: "Storage", href: "/#solutions" },
      { label: "Security & CCTV", href: "/#solutions" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Desktops", href: "/#experience" },
      { label: "Printers", href: "/#experience" },
      { label: "Accessories", href: "/#experience" },
      { label: "Cloud", href: "/#experience" },
      { label: "Workstations", href: "/#experience" },
    ],
  },
  {
    title: "Brands",
    links: [
      { label: "Apple", href: "/#brands" },
      { label: "Dell", href: "/#brands" },
      { label: "HP", href: "/#brands" },
      { label: "Lenovo", href: "/#brands" },
      { label: "Cisco", href: "/#brands" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Consultation", href: "/contact" },
      { label: "Support", href: "/#process" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/contact" },
    ],
  },
];

const socials = [
  { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
  { icon: FaXTwitter, label: "X", href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaFacebookF, label: "Facebook", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0a0f1c]">
      <div className="grid-bg grid-bg-fade absolute inset-0 opacity-30" />
      <div className="absolute left-1/2 top-0 h-40 w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />

      <div className="container-max relative px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* Brand + newsletter */}
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {site.name} — powering modern businesses across the UAE with
              premium computers, servers, networking, and enterprise IT
              infrastructure.
            </p>

            <form onSubmit={onSubmit} className="mt-7 max-w-sm">
              <label
                htmlFor="newsletter"
                className="text-xs font-medium uppercase tracking-wider text-slate-500"
              >
                Newsletter
              </label>
              <div className="mt-2 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1.5 pl-4">
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-gradient text-white transition-transform hover:scale-105"
                >
                  <FiArrowRight className="h-4 w-4" />
                </button>
              </div>
              {sent && (
                <p className="mt-2 text-xs text-cyan">
                  Thank you — you&apos;re subscribed.
                </p>
              )}
            </form>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-400 transition-colors hover:text-cyan"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-center text-xs text-slate-500 sm:text-left">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-cyan/40 hover:text-cyan"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
