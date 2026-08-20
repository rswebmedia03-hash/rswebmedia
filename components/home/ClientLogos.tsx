import { clientLogos } from "@/lib/data";

export default function ClientLogos() {
  const loop = [...clientLogos, ...clientLogos];

  return (
    <section className="border-y border-secondary-100 bg-secondary-50/60 py-10 dark:border-secondary-800 dark:bg-white/[0.02]">
      <div className="container-px mx-auto max-w-7xl">
        <p className="eyebrow mb-6 text-center !text-secondary-400">
          Trusted by teams across hospitality, real estate, healthcare &amp; retail
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-secondary-50 to-transparent dark:from-secondary-950 sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-secondary-50 to-transparent dark:from-secondary-950 sm:w-32" />
        <div className="flex w-max animate-marquee gap-16">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex shrink-0 items-center font-display text-lg font-bold tracking-tight text-secondary-300 dark:text-secondary-700"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
