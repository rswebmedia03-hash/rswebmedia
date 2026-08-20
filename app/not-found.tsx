import Link from "next/link";
import { Home, ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-white px-5 dark:bg-secondary-950">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />
      <div className="mx-auto max-w-md text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Compass size={28} />
        </span>
        <p className="mt-6 font-display text-7xl font-extrabold text-secondary-900 dark:text-white">
          404
        </p>
        <h1 className="mt-3 font-display text-xl font-bold text-secondary-900 dark:text-white">
          This page took a wrong turn
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s
          get you back on track.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            <Home size={16} /> Back to Home
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Us <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
