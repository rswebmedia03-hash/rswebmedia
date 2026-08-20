"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts, blogCategories } from "@/lib/data";

export function BlogList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        query.trim() === "" ||
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const [featured, ...rest] = filtered;

  return (
    <div>
      {/* Search + filters */}
      <div className="mx-auto mb-14 flex max-w-2xl flex-col items-center gap-4">
        <div className="relative w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search articles"
            className="w-full rounded-full border border-secondary-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-primary dark:border-secondary-700 dark:bg-secondary-900"
          />
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-primary text-white"
                  : "border border-secondary-200 text-secondary-600 hover:border-primary hover:text-primary dark:border-secondary-700 dark:text-secondary-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-sm text-secondary-500 dark:text-secondary-400">
          No articles match your search.
        </p>
      )}

      {/* Featured article */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <Link
            href={`/blog/${featured.slug}`}
            className="card-surface group grid overflow-hidden rounded-3xl lg:grid-cols-2"
          >
            <div className="flex min-h-[220px] items-end bg-gradient-to-br from-primary to-accent p-8">
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                {featured.category}
              </span>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 text-xs text-secondary-500 dark:text-secondary-400">
                <span className="flex items-center gap-1">
                  <Calendar size={12} /> {new Date(featured.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {featured.readTime}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-secondary-900 dark:text-white">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary-600 dark:text-secondary-400">
                {featured.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Read article
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </motion.div>
      )}

      {/* Rest of grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4 }}
          >
            <Link href={`/blog/${post.slug}`} className="card-surface group flex h-full flex-col rounded-2xl overflow-hidden">
              <div className="h-32 bg-gradient-to-br from-secondary-700 to-secondary-900 p-5 flex items-end dark:from-secondary-800 dark:to-secondary-950">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-[11px] text-secondary-500 dark:text-secondary-400">
                  <span>{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-secondary-900 dark:text-white">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-secondary-600 dark:text-secondary-400">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  Read more
                  <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
