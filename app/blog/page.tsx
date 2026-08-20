import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { BlogList } from "@/components/shared/BlogList";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Insights on web design, performance, and SEO from the RS Webmedia team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <section className="relative overflow-hidden bg-white pb-24 pt-32 dark:bg-secondary-950 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Blog</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white sm:text-5xl">
            Ideas on design, speed, and growth
          </h1>
        </div>
        <BlogList />
      </div>
    </section>
  );
}
