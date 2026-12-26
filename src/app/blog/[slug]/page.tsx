import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { siteConfig } from "@/lib/site";

import {
  ArrowLeft,
  Clock,
  UserRound,
  BookOpen,
} from "lucide-react";

import { posts, getReadingTime } from "@/data/posts";

import "highlight.js/styles/github-dark.css";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const post = posts.find(
    (item) => item.slug === slug
  );

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
  title: post.title,
  description: post.description,
  keywords: post.tags,
  authors: [{ name: "Febia Thomas" }],
  alternates: {
    canonical: siteConfig.url + "/blog/" + post.slug,
  },
  openGraph: {
    title: post.title,
    description: post.description,
    type: "article",
    url: siteConfig.url + "/blog/" + post.slug,
  },
};
}

export default async function BlogArticle({
  params,
}: PageProps) {
  const { slug } = await params;

  const post = posts.find(
    (item) => item.slug === slug
  );

  if (!post) {
    notFound();
  }

  const relatedPosts = posts
    .filter((item) => item.slug !== slug)
    .slice(0, 2);

  return (
    <main className="min-h-screen px-6 py-12 md:py-20">

      <div className="mx-auto max-w-4xl">

        {/* Back Button */}
        <Link
          href="/#blog"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          <ArrowLeft size={18} />
          Back to Portfolio
        </Link>

        {/* Article Header */}
        <header className="relative mb-12 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-blue-500/5 via-card to-purple-500/10 p-6 md:p-10">

          <p className="mb-5 flex items-center gap-2 font-mono text-sm text-primary">
            <BookOpen size={18} />
            {post.category}
          </p>

          <h1 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {post.title}
          </h1>

          <p className="mb-6 text-lg leading-relaxed text-muted">
            {post.description}
          </p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted">

            <span className="flex items-center gap-2">
              <UserRound size={17} />
              Febia Thomas
            </span>

            <span className="flex items-center gap-2">
              <Clock size={17} />
              {getReadingTime(post.content)} min read
            </span>

          </div>

          {/* Article Tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-card px-3 py-1.5 text-xs text-primary"
              >
                {tag}
              </span>
            ))}
          </div>

        </header>

        {/* Article Content */}
        <article className="blog-content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
            skipHtml
          >
            {post.content}
          </ReactMarkdown>
        </article>

        {/* Related Articles */}
        <div className="mt-16 border-t border-border pt-10">

          <h2 className="mb-6 text-2xl font-bold">
            More Articles
          </h2>

          <div className="grid gap-5 md:grid-cols-2">

            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                href={"/blog/" + item.slug}
                className="glass-card block p-6"
              >

                <p className="mb-3 text-xs text-primary">
                  {item.category}
                </p>

                <h3 className="mb-3 font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm text-muted">
                  {item.description}
                </p>

              </Link>
            ))}

          </div>

        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-border pt-8 text-center text-sm text-muted">
          Designed & Built by Febia Thomas
        </footer>

      </div>
    </main>
  );
}