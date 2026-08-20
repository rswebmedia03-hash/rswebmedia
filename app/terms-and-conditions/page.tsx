import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions for using ${siteConfig.name}'s website and services.`,
  path: "/terms-and-conditions",
});

const sections = [
  {
    title: "1. Acceptance of terms",
    body: "By accessing this website or engaging RS Webmedia for services, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our website or services.",
  },
  {
    title: "2. Services",
    body: "RS Webmedia provides website design, development, and related digital services as outlined in individual project proposals and agreements. Specific scope, timelines, and deliverables for paid engagements are defined in a separate signed agreement or statement of work.",
  },
  {
    title: "3. Payment terms",
    body: "Unless otherwise agreed in writing, projects require a deposit before work begins, with remaining balances due at agreed milestones. Late payments may result in a pause of project work until accounts are brought current.",
  },
  {
    title: "4. Intellectual property",
    body: "Upon full and final payment, clients receive ownership of the custom code, design files, and content created specifically for their project, excluding any third-party licenses, stock assets, or pre-existing RS Webmedia tools and frameworks used in the build.",
  },
  {
    title: "5. Revisions",
    body: "Each service package includes a defined number of revision rounds, as specified at the time of quoting. Additional revisions beyond the included rounds may be billed at our standard hourly rate.",
  },
  {
    title: "6. Website use",
    body: "You agree not to misuse this website, attempt unauthorized access to our systems, or use content from this site (including case studies and portfolio images) without permission.",
  },
  {
    title: "7. Limitation of liability",
    body: "RS Webmedia is not liable for indirect, incidental, or consequential damages arising from the use of our website or services, to the maximum extent permitted by law.",
  },
  {
    title: "8. Changes to these terms",
    body: "We may update these Terms & Conditions periodically. Continued use of our website or services after changes constitutes acceptance of the revised terms.",
  },
];

export default function TermsPage() {
  return (
    <section className="relative overflow-hidden bg-white pb-24 pt-32 dark:bg-secondary-950 sm:pt-40">
      <div className="container-px mx-auto max-w-3xl">
        <p className="eyebrow mb-4">Legal</p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-secondary-500 dark:text-secondary-400">
          Last updated: August 1, 2026
        </p>

        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-lg font-bold text-secondary-900 dark:text-white">
                {s.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
                {s.body}
              </p>
            </div>
          ))}

          <div>
            <h2 className="font-display text-lg font-bold text-secondary-900 dark:text-white">
              Contact us
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
              Questions about these terms? Email{" "}
              <a href={`mailto:${siteConfig.email}`} className="font-medium text-primary underline underline-offset-2">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
