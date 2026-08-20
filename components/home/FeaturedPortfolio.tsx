"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolioProjects } from "@/lib/data";
import { PortfolioCard } from "@/components/shared/PortfolioCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function FeaturedPortfolio() {
  const featured = portfolioProjects.slice(0, 3);

  return (
    <section className="section bg-secondary-50/60 dark:bg-white/[0.02]">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Portfolio"
            title="Recent work, real results"
            description="A sample of projects across hospitality, healthcare, real estate, and retail."
            className="mx-0 text-left"
          />
          <Link
            href="/portfolio"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-700 sm:inline-flex"
          >
            View full portfolio <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((project) => (
            <PortfolioCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/portfolio" className="btn-secondary">
            View full portfolio <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
