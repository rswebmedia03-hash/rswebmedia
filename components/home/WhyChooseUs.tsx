"use client";

import { motion } from "framer-motion";
import { whyChooseUs } from "@/lib/data";
import { Icon } from "@/components/shared/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function WhyChooseUs() {
  return (
    <section className="section bg-white dark:bg-secondary-950">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why RS Webmedia"
          title="Built for performance, designed to convert"
          description="Every project ships with the same non-negotiable standards, regardless of size or budget."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              className="rounded-2xl border border-secondary-100 p-5 transition-colors hover:border-primary/30 dark:border-secondary-800"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent-600 dark:text-accent-400">
                <Icon name={item.icon} size={18} />
              </span>
              <h3 className="mt-4 text-sm font-bold text-secondary-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-secondary-600 dark:text-secondary-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
