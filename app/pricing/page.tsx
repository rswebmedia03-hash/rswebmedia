import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { PricingSection } from "@/components/shared/PricingSection";
import { FAQSection } from "@/components/shared/FAQSection";

export const metadata: Metadata = buildMetadata({
  title: "Pricing",
  description:
    "Transparent starting packages for business websites, e-commerce stores, and custom web applications from RS Webmedia.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white pb-8 pt-32 dark:bg-secondary-950 sm:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />
        <div className="container-px mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Pricing</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white sm:text-5xl">
            Straightforward pricing, scoped to your project
          </h1>
          <p className="mx-auto mt-6 text-base leading-relaxed text-secondary-600 dark:text-secondary-300">
            These are starting points — every quote is tailored after a quick
            discovery call so you only pay for what you need.
          </p>
        </div>
      </section>
      <PricingSection showHeading={false} />
      <FAQSection title="Pricing questions" />
    </>
  );
}
