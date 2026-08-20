import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/data";
import { ContactForm } from "@/components/shared/ContactForm";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Get a free quote or book a consultation with RS Webmedia. Tell us about your project and we'll reply within one business day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-white pb-24 pt-32 dark:bg-secondary-950 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Contact</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white sm:text-5xl">
            Let&apos;s talk about your project
          </h1>
          <p className="mx-auto mt-6 text-base leading-relaxed text-secondary-600 dark:text-secondary-300">
            Fill out the form and we&apos;ll get back to you within one business
            day, or reach out directly using the details below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* Info column */}
          <div className="space-y-6">
            <div className="card-surface space-y-5 rounded-3xl p-6 sm:p-8">
              <a href={`mailto:${siteConfig.email}`} className="flex items-start gap-3 group">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail size={17} />
                </span>
                <div>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400">Email us</p>
                  <p className="text-sm font-semibold text-secondary-900 group-hover:text-primary dark:text-white">
                    {siteConfig.email}
                  </p>
                </div>
              </a>
              <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} className="flex items-start gap-3 group">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Phone size={17} />
                </span>
                <div>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400">Call us</p>
                  <p className="text-sm font-semibold text-secondary-900 group-hover:text-primary dark:text-white">
                    {siteConfig.phone}
                  </p>
                </div>
              </a>
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent-600 dark:text-accent-400">
                  <MessageCircle size={17} />
                </span>
                <div>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400">WhatsApp</p>
                  <p className="text-sm font-semibold text-secondary-900 group-hover:text-primary dark:text-white">
                    Message us directly
                  </p>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin size={17} />
                </span>
                <div>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400">Studio address</p>
                  <p className="text-sm font-semibold text-secondary-900 dark:text-white">{siteConfig.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Clock size={17} />
                </span>
                <div>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400">Business hours</p>
                  <p className="text-sm font-semibold text-secondary-900 dark:text-white">{siteConfig.hours}</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div
              role="img"
              aria-label={`Map showing ${siteConfig.address}`}
              className="relative flex h-56 items-center justify-center overflow-hidden rounded-3xl border border-secondary-100 bg-secondary-100 dark:border-secondary-800 dark:bg-secondary-900"
            >
              <div className="absolute inset-0 bg-grid-light bg-grid opacity-50 dark:bg-grid-dark" />
              <div className="relative flex flex-col items-center gap-2 text-secondary-500 dark:text-secondary-400">
                <MapPin size={26} className="text-primary" />
                <p className="text-xs font-medium">Map placeholder — embed Google Maps here</p>
              </div>
            </div>
          </div>

          {/* Form column */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
