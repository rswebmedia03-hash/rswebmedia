"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, PlayCircle, Sparkles } from "lucide-react";
import { stats } from "@/lib/data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pb-24 pt-36 dark:bg-secondary-950 sm:pb-32 sm:pt-44">
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-light bg-grid opacity-70 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />
        <div className="absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-primary/20 blur-[100px] animate-float" />
        <div className="absolute top-40 left-[5%] h-64 w-64 rounded-full bg-accent/20 blur-[100px] animate-float [animation-delay:-3s]" />
      </div>

      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-secondary-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-secondary-700 shadow-soft backdrop-blur dark:border-secondary-800 dark:bg-white/5 dark:text-secondary-200"
          >
            <Sparkles size={13} className="text-accent" />
            Trusted by 180+ businesses since 2018
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-secondary-900 dark:text-white sm:text-6xl"
          >
            We build high-converting websites that help businesses{" "}
            <span className="relative inline-block whitespace-nowrap text-primary">
              grow.
              <svg
                aria-hidden
                viewBox="0 0 200 20"
                className="absolute -bottom-2 left-0 w-full text-accent"
              >
                <motion.path
                  d="M2 15 Q 50 20 100 8 T 198 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.6, ease: "easeInOut" }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-secondary-600 dark:text-secondary-300 sm:text-lg"
          >
            RS Webmedia designs and builds premium, fast, SEO-ready websites for
            small businesses, restaurants, resorts, clinics, and growing brands —
            engineered to turn visitors into customers.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link href="/contact" className="btn-primary">
              Get a Free Quote
              <ArrowUpRight size={16} />
            </Link>
            <Link href="/portfolio" className="btn-secondary">
              <PlayCircle size={16} />
              View Portfolio
            </Link>
          </motion.div>
        </div>

        {/* Growth chart signature element */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="relative mx-auto mt-16 max-w-4xl"
        >
          <div className="card-surface relative overflow-hidden rounded-3xl p-6 sm:p-10">
            <div className="flex items-center justify-between text-xs font-medium text-secondary-500 dark:text-secondary-400">
              <span className="eyebrow !text-secondary-500 dark:!text-secondary-400">
                Average client traffic, 6 months post-launch
              </span>
              <span className="flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 font-semibold text-accent-600 dark:text-accent-400">
                +142%
              </span>
            </div>
            <svg viewBox="0 0 600 160" className="mt-6 w-full" aria-hidden>
              <defs>
                <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M0 130 L 85 118 L 170 122 L 255 90 L 340 96 L 425 55 L 510 40 L 600 10 L 600 160 L 0 160 Z"
                fill="url(#growthFill)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.1 }}
              />
              <motion.path
                d="M0 130 L 85 118 L 170 122 L 255 90 L 340 96 L 425 55 L 510 40 L 600 10"
                fill="none"
                stroke="#2563EB"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, delay: 0.9, ease: "easeInOut" }}
              />
              {[0, 85, 170, 255, 340, 425, 510, 600].map((x, i) => {
                const ys = [130, 118, 122, 90, 96, 55, 40, 10];
                return (
                  <motion.circle
                    key={x}
                    cx={x === 0 ? 3 : x === 600 ? 597 : x}
                    cy={ys[i]}
                    r="4.5"
                    fill="#2563EB"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + i * 0.1, duration: 0.3 }}
                  />
                );
              })}
            </svg>

            <div className="mt-4 grid grid-cols-2 gap-6 border-t border-secondary-100 pt-6 dark:border-secondary-800 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center sm:text-left">
                  <p className="font-display text-2xl font-bold text-secondary-900 dark:text-white sm:text-3xl">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-secondary-500 dark:text-secondary-400">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
