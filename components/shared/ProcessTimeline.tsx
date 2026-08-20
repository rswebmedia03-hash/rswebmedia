"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessTimeline({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  return (
    <section className="section bg-secondary-50/60 dark:bg-white/[0.02]">
      <div className="container-px mx-auto max-w-7xl">
        {showHeading && (
          <SectionHeading
            eyebrow="Process"
            title="How a project moves from idea to launch"
            description="A structured, seven-stage process so you always know what's happening and what's next."
          />
        )}

        {/* Desktop horizontal timeline */}
        <div className="relative mt-16 hidden lg:block">
          <div className="absolute left-0 right-0 top-6 h-px bg-secondary-200 dark:bg-secondary-800" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ transformOrigin: "left" }}
            className="absolute left-0 right-0 top-6 h-px bg-gradient-to-r from-primary to-accent"
          />
          <div className="grid grid-cols-7 gap-4">
            {processSteps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative flex flex-col items-start"
              >
                <span className="relative z-10 mb-5 flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-white font-display text-sm font-bold text-primary dark:bg-secondary-950">
                  {s.step}
                </span>
                <h3 className="text-sm font-bold text-secondary-900 dark:text-white">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary-600 dark:text-secondary-400">
                  {s.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="relative mt-12 space-y-8 lg:hidden">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-secondary-200 dark:bg-secondary-800" />
          {processSteps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="relative flex gap-5 pl-0"
            >
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-white font-display text-sm font-bold text-primary dark:bg-secondary-950">
                {s.step}
              </span>
              <div className="pt-1.5">
                <h3 className="text-sm font-bold text-secondary-900 dark:text-white">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary-600 dark:text-secondary-400">
                  {s.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
