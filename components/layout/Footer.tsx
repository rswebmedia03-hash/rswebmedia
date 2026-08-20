"use client";

import Link from "next/link";
import {
  Terminal,
  Twitter,
  Instagram,
  Linkedin,
  Facebook,
  Dribbble,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { siteConfig, services, navLinks } from "@/lib/data";

const socialIcons = {
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  dribbble: Dribbble,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-secondary-100 bg-secondary-50/60 dark:border-secondary-800 dark:bg-secondary-950">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary-900 text-white dark:bg-white dark:text-secondary-900">
                <Terminal size={16} strokeWidth={2.5} />
              </span>
              RS<span className="text-primary">Webmedia</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {Object.entries(siteConfig.social).map(([key, url]) => {
                const Icon = socialIcons[key as keyof typeof socialIcons];
                if (!Icon) return null;
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-secondary-200 text-secondary-500 transition-colors hover:border-primary hover:text-primary dark:border-secondary-700 dark:text-secondary-400"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-secondary-600 transition-colors hover:text-primary dark:text-secondary-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="eyebrow mb-4">Services</p>
            <ul className="space-y-3 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-secondary-600 transition-colors hover:text-primary dark:text-secondary-400"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <p className="eyebrow mb-4">Stay in touch</p>
            <ul className="space-y-3 text-sm text-secondary-600 dark:text-secondary-400">
              <li className="flex items-start gap-2">
                <Mail size={15} className="mt-0.5 shrink-0 text-primary" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={15} className="mt-0.5 shrink-0 text-primary" />
                <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} className="hover:text-primary">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-5 flex items-center gap-2"
              aria-label="Newsletter signup"
            >
              <input
                type="email"
                required
                placeholder="Your email"
                aria-label="Email address"
                className="w-full rounded-full border border-secondary-200 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary dark:border-secondary-700 dark:bg-secondary-900"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-transform hover:-translate-y-0.5"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-secondary-100 pt-8 text-xs text-secondary-500 dark:border-secondary-800 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-primary">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
