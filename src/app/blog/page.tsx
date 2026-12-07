import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { BLOG_POSTS } from "@/data/company";

export default function BlogIndexPage() {
  return (
    <div>
      <PageBanner
        title="Security Insights & Guides"
        subtitle="Regional industrial security strategies, PASARA compliance checklists & career FAQs."
        breadcrumb={[{ label: "Blog" }]}
      />
      <section className="py-12 bg-[#f7f7f7]">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-lg bg-white p-6 shadow-md border border-slate-200 hover:border-[#21a9e1] transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#0174be]">
                  <span>{post.city}</span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-extrabold text-[#0e1c5c] leading-snug">
                  {post.title}
                </h2>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0e1c5c]">
                Read Full Article <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
