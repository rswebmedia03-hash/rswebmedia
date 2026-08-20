import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import ContactCTA from "@/components/home/ContactCTA";

export const metadata: Metadata = buildMetadata({
  title: "Our Process",
  description:
    "How RS Webmedia takes a website from discovery to launch — a structured, seven-stage process built for clarity and quality.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white pb-8 pt-32 dark:bg-secondary-950 sm:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />
        <div className="container-px mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Process</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white sm:text-5xl">
            No surprises, from kickoff to launch
          </h1>
          <p className="mx-auto mt-6 text-base leading-relaxed text-secondary-600 dark:text-secondary-300">
            Every project follows the same seven stages, so you always know
            what&apos;s happening and what comes next.
          </p>
        </div>
      </section>
      <ProcessTimeline showHeading={false} />
      <ContactCTA />
    </>
  );
}
