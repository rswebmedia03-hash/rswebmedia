import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { PortfolioGrid } from "@/components/shared/PortfolioGrid";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Browse RS Webmedia's portfolio of websites for resorts, restaurants, clinics, real estate, education, and e-commerce brands.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <section className="relative overflow-hidden bg-white pb-24 pt-32 dark:bg-secondary-950 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Portfolio</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white sm:text-5xl">
            Work we&apos;re proud to show
          </h1>
          <p className="mx-auto mt-6 text-base leading-relaxed text-secondary-600 dark:text-secondary-300">
            Filter by industry, or open any project for the full case study.
          </p>
        </div>

        <PortfolioGrid />
      </div>
    </section>
  );
}
