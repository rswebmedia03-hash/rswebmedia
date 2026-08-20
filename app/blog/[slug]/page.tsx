import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { buildMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return buildMetadata({ title: "Article not found", description: "This article could not be found.", path: "/blog" });
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
  };

  return (
    <article className="relative overflow-hidden bg-white pb-24 pt-32 dark:bg-secondary-950 sm:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] dark:bg-grid-dark" />

      <div className="container-px mx-auto max-w-3xl">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-secondary-500 dark:text-secondary-400">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-primary">Blog</Link>
          <span>/</span>
          <span className="text-secondary-700 dark:text-secondary-300">{post.title}</span>
        </nav>

        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {post.category}
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-secondary-900 dark:text-white sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-secondary-500 dark:text-secondary-400">
          <span className="flex items-center gap-1.5">
            <User size={13} /> {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar size={13} />
            {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} /> {post.readTime}
          </span>
        </div>

        <div className="mt-10">
          {post.content.map((paragraph, i) => (
            <p key={i} className="mb-5 text-base leading-relaxed text-secondary-700 dark:text-secondary-300">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-secondary-100 pt-8 dark:border-secondary-800">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-600 hover:text-primary dark:text-secondary-300">
            <ArrowLeft size={15} /> Back to blog
          </Link>
          <Link href="/contact" className="btn-primary">
            Start a Project <ArrowRight size={15} />
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <p className="eyebrow mb-5">Related articles</p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="card-surface group rounded-2xl p-6 transition-colors hover:border-primary/30"
                >
                  <h3 className="font-display text-sm font-bold text-secondary-900 dark:text-white">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-secondary-600 dark:text-secondary-400">
                    {r.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
