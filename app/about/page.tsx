import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { teamMembers, stats } from "@/lib/data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/shared/Icon";
import { Award } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Meet RS Webmedia — the team behind 180+ high-converting websites for small businesses, resorts, clinics, and growing brands.",
  path: "/about",
});

const coreValues = [
  { title: "Craft over templates", description: "Every project is designed from a blank canvas around your brand, never a recycled theme.", icon: "PenTool" },
  { title: "Performance is a feature", description: "A slow site is a broken site. Speed is built in from the first commit.", icon: "Gauge" },
  { title: "Honest scoping", description: "We tell you what a project actually needs — not what pads the invoice.", icon: "ShieldCheck" },
  { title: "Long-term partnership", description: "We stay on after launch. Your site's success is our metric, not the handoff date.", icon: "Handshake" },
];

const awards = [
  { title: "Awwwards Honorable Mention", year: "2025", note: "Harbor Point Resort" },
  { title: "CSS Design Awards — Site of the Day", year: "2024", note: "Northgate Realty" },
  { title: "Clutch Top Web Design Agency", year: "2023 & 2024", note: "Regional listing" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero / Story */}
      <section className="relative overflow-hidden bg-white pb-20 pt-32 dark:bg-secondary-950 sm:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />
        <div className="container-px mx-auto max-w-4xl text-center">
          <p className="eyebrow mb-4">About RS Webmedia</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white sm:text-5xl">
            We started RS Webmedia to fix a simple problem
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-secondary-600 dark:text-secondary-300 sm:text-lg">
            Too many small businesses were stuck choosing between cheap, generic
            templates and agency prices they couldn&apos;t justify. Since 2018, we&apos;ve
            built a studio that delivers premium, custom-coded websites at a
            price that makes sense for growing businesses — without cutting
            corners on design or performance.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-secondary-100 bg-secondary-50/60 py-12 dark:border-secondary-800 dark:bg-white/[0.02]">
        <div className="container-px mx-auto grid max-w-5xl grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-bold text-primary sm:text-4xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs text-secondary-500 dark:text-secondary-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section bg-white dark:bg-secondary-950">
        <div className="container-px mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
          <div className="card-surface rounded-3xl p-8">
            <span className="eyebrow">Our Mission</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-secondary-900 dark:text-white">
              Build websites that pay for themselves
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
              We measure success in bookings, leads, and revenue — not just
              pixels. Every design decision is made with conversion in mind,
              because a beautiful site that doesn&apos;t perform isn&apos;t doing its job.
            </p>
          </div>
          <div className="card-surface rounded-3xl p-8">
            <span className="eyebrow">Our Vision</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-secondary-900 dark:text-white">
              The go-to studio for growing businesses
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
              We want RS Webmedia to be the studio local and independent
              businesses think of first — known for design quality that
              punches above its price point.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section bg-secondary-50/60 dark:bg-white/[0.02]">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading eyebrow="What we believe" title="Core values" />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((v) => (
              <div key={v.title} className="card-surface rounded-2xl p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon name={v.icon} size={18} />
                </span>
                <h3 className="mt-4 text-sm font-bold text-secondary-900 dark:text-white">{v.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary-600 dark:text-secondary-400">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-white dark:bg-secondary-950">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading eyebrow="Team" title="The people behind the work" />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((m) => (
              <div key={m.name} className="card-surface rounded-2xl p-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-display text-lg font-bold text-white">
                  {m.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="mt-4 text-sm font-bold text-secondary-900 dark:text-white">{m.name}</h3>
                <p className="text-xs font-medium text-primary">{m.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-secondary-600 dark:text-secondary-400">
                  {m.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-secondary-50/60 dark:bg-white/[0.02]">
        <div className="container-px mx-auto max-w-3xl">
          <SectionHeading eyebrow="Milestones" title="Our journey so far" />
          <div className="relative mt-12 space-y-8">
            <div className="absolute bottom-0 left-[7px] top-2 w-px bg-secondary-200 dark:bg-secondary-800" />
            {[
              { year: "2018", text: "RS Webmedia founded, first three client sites launched." },
              { year: "2020", text: "Expanded into e-commerce and Shopify development." },
              { year: "2022", text: "Passed 100 websites launched across 9 industries." },
              { year: "2024", text: "Recognized with an Awwwards honorable mention." },
              { year: "2026", text: "180+ sites launched, team grows to a full-stack studio." },
            ].map((item) => (
              <div key={item.year} className="relative flex gap-5 pl-0">
                <span className="relative z-10 mt-1 h-4 w-4 shrink-0 rounded-full border-2 border-primary bg-white dark:bg-secondary-950" />
                <div>
                  <p className="font-display text-sm font-bold text-primary">{item.year}</p>
                  <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section bg-white dark:bg-secondary-950">
        <div className="container-px mx-auto max-w-4xl">
          <SectionHeading eyebrow="Recognition" title="Awards & mentions" />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {awards.map((a) => (
              <div key={a.title} className="card-surface rounded-2xl p-6 text-center">
                <Award className="mx-auto mb-3 text-accent" size={22} />
                <p className="text-sm font-bold text-secondary-900 dark:text-white">{a.title}</p>
                <p className="mt-1 text-xs text-secondary-500 dark:text-secondary-400">{a.year} · {a.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
