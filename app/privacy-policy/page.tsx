import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} — how we collect, use, and protect your information.`,
  path: "/privacy-policy",
});

const sections = [
  {
    title: "1. Information we collect",
    body: "When you use our contact form, book a consultation, or subscribe to our newsletter, we collect information you provide directly, such as your name, email address, phone number, and project details. We also collect standard analytics data (pages visited, browser type, general location) through cookies and similar technologies.",
  },
  {
    title: "2. How we use your information",
    body: "We use the information you provide to respond to inquiries, prepare quotes, deliver services, send updates about your project, and — where you've opted in — send occasional newsletter emails. We never sell your personal information to third parties.",
  },
  {
    title: "3. Cookies",
    body: "We use cookies to remember your preferences (such as dark mode) and to understand how visitors use our site. You can control cookie settings through the banner shown on your first visit or through your browser settings.",
  },
  {
    title: "4. Data sharing",
    body: "We may share information with trusted service providers who help us operate our business (such as hosting, email delivery, and analytics providers), all of whom are bound by confidentiality obligations. We do not share your data for third-party advertising purposes.",
  },
  {
    title: "5. Data retention",
    body: "We retain project and client information for as long as necessary to provide our services and comply with legal obligations. You may request deletion of your personal information at any time by contacting us.",
  },
  {
    title: "6. Your rights",
    body: "Depending on your location, you may have rights to access, correct, or delete your personal information, or to object to certain processing. To exercise these rights, contact us using the details below.",
  },
  {
    title: "7. Changes to this policy",
    body: "We may update this Privacy Policy from time to time. Material changes will be reflected by an updated revision date at the top of this page.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="relative overflow-hidden bg-white pb-24 pt-32 dark:bg-secondary-950 sm:pt-40">
      <div className="container-px mx-auto max-w-3xl">
        <p className="eyebrow mb-4">Legal</p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white">
          Privacy Policy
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
              Questions about this policy? Email us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="font-medium text-primary underline underline-offset-2">
                {siteConfig.email}
              </a>{" "}
              or write to us at {siteConfig.address}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
