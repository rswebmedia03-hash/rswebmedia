"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "@/types";

export function PortfolioCard({
  project,
  onOpenCaseStudy,
}: {
  project: PortfolioProject;
  onOpenCaseStudy?: (project: PortfolioProject) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="card-surface group overflow-hidden rounded-2xl"
    >
      <div
        className="relative flex h-48 items-end overflow-hidden p-5"
        style={{
          background: `linear-gradient(135deg, ${project.colorFrom}, ${project.colorTo})`,
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)] transition-transform duration-500 group-hover:scale-110"
        />
        <span className="relative rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {project.category}
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-secondary-900 dark:text-white">
              {project.name}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-secondary-500 dark:text-secondary-400">
              {project.industry}
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((t) => (
            <span
              key={t}
              className="rounded-full bg-secondary-100 px-2.5 py-1 text-[11px] font-medium text-secondary-600 dark:bg-white/5 dark:text-secondary-300"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-secondary-100 pt-4 dark:border-secondary-800">
          {project.results.map((r) => (
            <div key={r.label}>
              <p className="font-display text-base font-bold text-primary">{r.value}</p>
              <p className="text-[11px] text-secondary-500 dark:text-secondary-400">{r.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-900 hover:text-primary dark:text-white"
          >
            Live Demo <ExternalLink size={13} />
          </a>
          <button
            onClick={() => onOpenCaseStudy?.(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-700"
          >
            Case Study <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
