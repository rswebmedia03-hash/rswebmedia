"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarCheck } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="section bg-white dark:bg-secondary-950">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-secondary-900 px-8 py-16 text-center dark:bg-white/5 sm:px-16 sm:py-24"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.35),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(20,184,166,0.3),transparent_50%)]"
          />
          <div className="relative">
            <p className="eyebrow !text-accent-400">Let&apos;s build something</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
              Ready for a website that actually grows your business?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-secondary-300 sm:text-base">
              Book a free, no-pressure consultation. We&apos;ll review your goals and
              tell you honestly what it&apos;ll take to get there.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Book a Free Consultation
                <CalendarCheck size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-white/40"
              >
                Get a Free Quote
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
