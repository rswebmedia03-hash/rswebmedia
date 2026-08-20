import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { testimonials } from "@/lib/data";
import { TestimonialsSlider } from "@/components/shared/TestimonialsSlider";
import { Star, Quote } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Testimonials",
  description:
    "See what clients say about working with RS Webmedia — real feedback from resorts, clinics, real estate, restaurants, and schools.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white pb-8 pt-32 dark:bg-secondary-950 sm:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />
        <div className="container-px mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Testimonials</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white sm:text-5xl">
            Don&apos;t take our word for it
          </h1>
        </div>
      </section>

      <TestimonialsSlider showHeading={false} />

      <section className="section bg-secondary-50/60 dark:bg-white/[0.02]">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="card-surface flex flex-col rounded-2xl p-6">
                <Quote size={22} className="mb-3 text-primary/30" />
                <div className="mb-3 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={13} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-secondary-700 dark:text-secondary-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 border-t border-secondary-100 pt-4 dark:border-secondary-800">
                  <p className="text-sm font-bold text-secondary-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
