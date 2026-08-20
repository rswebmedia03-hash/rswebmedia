"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsSlider({ showHeading = true }: { showHeading?: boolean }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <section className="section bg-white dark:bg-secondary-950">
      <div className="container-px mx-auto max-w-7xl">
        {showHeading && (
          <SectionHeading
            eyebrow="Testimonials"
            title="What clients say after launch"
            description="Real feedback from the businesses we've built for."
          />
        )}

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((t) => (
                <div key={t.name} className="min-w-0 flex-[0_0_100%] px-2">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="card-surface flex flex-col items-center rounded-3xl p-8 text-center sm:p-12"
                  >
                    <Quote className="mb-4 text-primary/30" size={32} />
                    <div className="mb-4 flex gap-1">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} size={15} className="fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="font-display text-lg font-medium leading-relaxed text-secondary-800 dark:text-secondary-100 sm:text-xl">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-6">
                      <p className="text-sm font-bold text-secondary-900 dark:text-white">
                        {t.name}
                      </p>
                      <p className="text-xs text-secondary-500 dark:text-secondary-400">
                        {t.role}, {t.company}
                      </p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={scrollPrev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary-200 text-secondary-600 transition-colors hover:border-primary hover:text-primary dark:border-secondary-700 dark:text-secondary-300"
            >
              <ChevronLeft size={17} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    selected === i ? "w-6 bg-primary" : "w-1.5 bg-secondary-200 dark:bg-secondary-700"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={scrollNext}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary-200 text-secondary-600 transition-colors hover:border-primary hover:text-primary dark:border-secondary-700 dark:text-secondary-300"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
