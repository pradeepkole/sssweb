import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { BLOG_POSTS } from "@/data/company";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div>
      <PageBanner
        title={post.title}
        subtitle={`${post.city} • ${post.date} • ${post.readTime}`}
        breadcrumb={[{ label: "Blog", href: "/blog" }, { label: post.city }]}
      />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-4xl px-4">
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#0174be] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Articles
          </Link>
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
