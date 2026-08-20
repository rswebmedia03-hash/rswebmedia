import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { services } from "@/lib/data";
import { Icon } from "@/components/shared/Icon";
import { Check, ArrowRight } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Business websites, e-commerce, Shopify & WordPress development, redesigns, SEO, and custom web applications — explore every service RS Webmedia offers.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white pb-16 pt-32 dark:bg-secondary-950 sm:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />
        <div className="container-px mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-4">Services</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white sm:text-5xl">
            One studio, every website you&apos;ll need
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-secondary-600 dark:text-secondary-300">
            Jump to any service below for full details on what&apos;s included, our
            process, and starting pricing.
          </p>
        </div>

        {/* Quick nav */}
        <div className="container-px mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-2">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full border border-secondary-200 px-4 py-2 text-xs font-semibold text-secondary-600 transition-colors hover:border-primary hover:text-primary dark:border-secondary-700 dark:text-secondary-300"
            >
              {s.title}
            </a>
          ))}
        </div>
      </section>

      <div className="divide-y divide-secondary-100 dark:divide-secondary-800">
        {services.map((service, i) => (
          <section
            key={service.slug}
            id={service.slug}
            className={`scroll-mt-24 py-16 sm:py-20 ${
              i % 2 === 0 ? "bg-white dark:bg-secondary-950" : "bg-secondary-50/60 dark:bg-white/[0.02]"
            }`}
          >
            <div className="container-px mx-auto max-w-6xl">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon name={service.icon} size={22} />
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-bold text-secondary-900 dark:text-white sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
                    {service.overview}
                  </p>

                  <div className="mt-6 flex items-center gap-4">
                    <div>
                      <p className="text-xs text-secondary-500 dark:text-secondary-400">Starting at</p>
                      <p className="font-display text-2xl font-bold text-primary">{service.startingPrice}</p>
                    </div>
                    <Link href="/contact" className="btn-primary">
                      Get a Quote <ArrowRight size={15} />
                    </Link>
                  </div>

                  <div className="mt-8">
                    <p className="eyebrow mb-3">Our process</p>
                    <ol className="flex flex-wrap gap-2 text-xs">
                      {service.process.map((step, idx) => (
                        <li
                          key={step}
                          className="flex items-center gap-1.5 rounded-full bg-secondary-100 px-3 py-1.5 font-medium text-secondary-700 dark:bg-white/5 dark:text-secondary-300"
                        >
                          <span className="font-display font-bold text-primary">{idx + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="card-surface rounded-2xl p-6">
                    <p className="eyebrow mb-4">Features</p>
                    <ul className="space-y-2.5">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-secondary-700 dark:text-secondary-300">
                          <Check size={15} className="mt-0.5 shrink-0 text-accent" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="card-surface rounded-2xl p-6">
                    <p className="eyebrow mb-4">Benefits</p>
                    <ul className="space-y-2.5">
                      {service.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-secondary-700 dark:text-secondary-300">
                          <Check size={15} className="mt-0.5 shrink-0 text-primary" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="card-surface col-span-full rounded-2xl p-6">
                    <p className="eyebrow mb-4">FAQs</p>
                    <div className="space-y-4">
                      {service.faqs.map((faq) => (
                        <div key={faq.question}>
                          <p className="text-sm font-semibold text-secondary-900 dark:text-white">
                            {faq.question}
                          </p>
                          <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
