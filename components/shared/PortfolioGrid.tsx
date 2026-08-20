"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink, ArrowLeftRight } from "lucide-react";
import { portfolioProjects, portfolioCategories } from "@/lib/data";
import { PortfolioCard } from "@/components/shared/PortfolioCard";
import type { PortfolioProject } from "@/types";

export function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [sliderPos, setSliderPos] = useState(50);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return portfolioProjects;
    return portfolioProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      {/* Filters */}
      <div className="mb-12 flex flex-wrap justify-center gap-2">
        {portfolioCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeCategory === cat
                ? "bg-primary text-white"
                : "border border-secondary-200 text-secondary-600 hover:border-primary hover:text-primary dark:border-secondary-700 dark:text-secondary-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry-style grid */}
      <motion.div layout className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <PortfolioCard
              key={project.slug}
              project={project}
              onOpenCaseStudy={(p) => {
                setSelected(p);
                setSliderPos(50);
              }}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-sm text-secondary-500 dark:text-secondary-400">
          No projects in this category yet — check back soon.
        </p>
      )}

      {/* Case study modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-secondary-950/70 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl dark:bg-secondary-900"
            >
              <div
                className="relative flex h-40 items-start justify-end p-5"
                style={{ background: `linear-gradient(135deg, ${selected.colorFrom}, ${selected.colorTo})` }}
              >
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close case study"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur hover:bg-white/30"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {selected.category}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-secondary-900 dark:text-white">
                  {selected.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
                  {selected.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {selected.techStack.map((t) => (
                    <span key={t} className="rounded-full bg-secondary-100 px-2.5 py-1 text-[11px] font-medium text-secondary-600 dark:bg-white/5 dark:text-secondary-300">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-y border-secondary-100 py-5 dark:border-secondary-800">
                  {selected.results.map((r) => (
                    <div key={r.label}>
                      <p className="font-display text-xl font-bold text-primary">{r.value}</p>
                      <p className="text-xs text-secondary-500 dark:text-secondary-400">{r.label}</p>
                    </div>
                  ))}
                </div>

                {/* Before / After comparison */}
                <div className="mt-6">
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-secondary-500 dark:text-secondary-400">
                    <ArrowLeftRight size={13} /> Before &amp; after redesign (drag to compare)
                  </p>
                  <div className="relative h-48 select-none overflow-hidden rounded-xl bg-secondary-100 dark:bg-secondary-800">
                    <div className="absolute inset-0 flex items-center justify-center bg-secondary-300 text-xs font-semibold text-secondary-600 dark:bg-secondary-700 dark:text-secondary-300">
                      Before
                    </div>
                    <div
                      className="absolute inset-y-0 left-0 flex items-center justify-center overflow-hidden"
                      style={{
                        width: `${sliderPos}%`,
                        background: `linear-gradient(135deg, ${selected.colorFrom}, ${selected.colorTo})`,
                      }}
                    >
                      <span className="text-xs font-semibold text-white">After</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={sliderPos}
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      aria-label="Before and after comparison slider"
                      className="absolute inset-x-0 bottom-2 mx-auto w-[90%] accent-primary"
                    />
                  </div>
                </div>

                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-7 w-full justify-center"
                >
                  Visit Live Demo <ExternalLink size={15} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
