"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs as defaultFaqs } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FaqItem = { question: string; answer: string };

export function FAQSection({
  items = defaultFaqs,
  showHeading = true,
  title = "Frequently asked questions",
}: {
  items?: FaqItem[];
  showHeading?: boolean;
  title?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section bg-white dark:bg-secondary-950">
      <div className="container-px mx-auto max-w-3xl">
        {showHeading && (
          <SectionHeading eyebrow="FAQ" title={title} description="Still have questions? Reach out and we'll get back to you within one business day." />
        )}

        <div className="mt-12 divide-y divide-secondary-100 border-y border-secondary-100 dark:divide-secondary-800 dark:border-secondary-800">
          {items.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.question}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-secondary-900 dark:text-white sm:text-base">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary-100 text-secondary-600 dark:bg-white/5 dark:text-secondary-300"
                  >
                    <ChevronDown size={14} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
