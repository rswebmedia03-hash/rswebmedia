"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { pricingPlans, pricingComparison } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PricingSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className="section bg-secondary-50/60 dark:bg-white/[0.02]">
      <div className="container-px mx-auto max-w-7xl">
        {showHeading && (
          <SectionHeading
            eyebrow="Pricing"
            title="Transparent packages, no hidden costs"
            description="Every project starts with a scoped quote. These starting packages give you a sense of investment."
          />
        )}

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative flex flex-col rounded-3xl p-8 ${
                plan.highlighted
                  ? "border-2 border-primary bg-white shadow-glow dark:bg-secondary-900"
                  : "card-surface"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-white">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-xl font-bold text-secondary-900 dark:text-white">
                {plan.name}
              </h3>
              <p className="mt-2 text-sm text-secondary-600 dark:text-secondary-400">
                {plan.description}
              </p>
              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold text-secondary-900 dark:text-white">
                  {plan.price}
                </span>
                <span className="text-sm text-secondary-500 dark:text-secondary-400">
                  {plan.cadence !== "quote" ? `/ ${plan.cadence}` : ""}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-secondary-700 dark:text-secondary-300">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={plan.highlighted ? "btn-primary mt-8 justify-center" : "btn-secondary mt-8 justify-center"}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="mt-16 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse overflow-hidden rounded-2xl text-sm">
            <thead>
              <tr className="bg-secondary-900 text-white dark:bg-white dark:text-secondary-900">
                <th className="p-4 text-left font-semibold">Feature</th>
                <th className="p-4 text-center font-semibold">Starter</th>
                <th className="p-4 text-center font-semibold">Business</th>
                <th className="p-4 text-center font-semibold">Premium</th>
              </tr>
            </thead>
            <tbody>
              {pricingComparison.map((row, i) => (
                <tr
                  key={row.feature}
                  className={i % 2 === 0 ? "bg-white dark:bg-secondary-900/50" : "bg-secondary-50 dark:bg-secondary-900/20"}
                >
                  <td className="p-4 font-medium text-secondary-800 dark:text-secondary-200">
                    {row.feature}
                  </td>
                  {(["starter", "business", "premium"] as const).map((key) => (
                    <td key={key} className="p-4 text-center">
                      {typeof row[key] === "boolean" ? (
                        row[key] ? (
                          <Check size={16} className="mx-auto text-accent" />
                        ) : (
                          <X size={16} className="mx-auto text-secondary-300 dark:text-secondary-700" />
                        )
                      ) : (
                        <span className="text-secondary-700 dark:text-secondary-300">{row[key]}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
