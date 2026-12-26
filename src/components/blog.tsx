"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import {
  ShieldAlert,
  KeyRound,
  Smartphone,
  BookOpen,
  Clock,
  ArrowRight,
} from "lucide-react";

import { posts, getReadingTime } from "@/data/posts";

const icons = {
  shield: ShieldAlert,
  key: KeyRound,
  mobile: Smartphone,
};

const categories = [
  "All",
  ...Array.from(new Set(posts.map((post) => post.category))),
];

export default function Blog() {
  const [category, setCategory] = useState("All");
  const reduceMotion = useReducedMotion();

  const filteredPosts = posts.filter(
    (post) =>
      category === "All" || post.category === category
  );

  return (
    <section id="blog" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-3 font-mono text-sm tracking-widest text-primary">
            08 / KNOWLEDGE SHARING
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Security Research &{" "}
            <span className="gradient-text">Blog</span>
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mt-5 max-w-2xl text-muted">
            Technical insights, security methodologies,
            research, and lessons from practical
            cybersecurity assessments.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={
                "rounded-lg border px-4 py-2 text-sm font-medium transition-colors " +
                (category === item
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-border bg-card text-muted hover:border-primary hover:text-primary")
              }
            >
              {item}
            </button>
          ))}
        </div>

        {/* Blog Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {filteredPosts.map((post, index) => {
            const PostIcon =
              icons[post.icon as keyof typeof icons] ||
              BookOpen;

            return (
              <motion.article
                key={post.slug}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="glass-card flex flex-col overflow-hidden"
              >

                {/* Article Cover */}
                <div className="cyber-grid flex h-44 items-center justify-center border-b border-border bg-gradient-to-br from-blue-500/10 to-purple-500/10">
                  <PostIcon
                    size={70}
                    strokeWidth={1.2}
                    className="text-primary"
                  />
                </div>

                {/* Article Content */}
                <div className="flex flex-1 flex-col p-6">

                  <p className="mb-3 font-mono text-xs text-primary">
                    {post.category}
                  </p>

                  <h3 className="mb-4 text-xl font-bold">
                    <Link
                      href={"/blog/" + post.slug}
                      className="hover:text-primary"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">
                    {post.description}
                  </p>

                  {/* Article Tags */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-background px-2 py-1 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Article Footer */}
                  <div className="flex items-center justify-between gap-3 border-t border-border pt-5">

                    <span className="flex items-center gap-2 text-xs text-muted">
                      <Clock size={15} />
                      {getReadingTime(post.content)} min read
                    </span>

                    <Link
                      href={"/blog/" + post.slug}
                      className="flex items-center gap-2 text-sm font-medium text-primary"
                    >
                      Read Article
                      <ArrowRight size={16} />
                    </Link>

                  </div>

                </div>

              </motion.article>
            );
          })}

        </div>

      </div>
    </section>
  );
}