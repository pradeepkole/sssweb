import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { assetUrl } from "@/lib/asset";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumb: Array<{ label: string; href?: string }>;
  image?: string;
  accent?: "navy" | "green";
}

export default function PageBanner({
  title,
  subtitle,
  breadcrumb,
  image = "/images/hero-team.jpg",
  accent = "navy",
}: PageBannerProps) {
  return (
    <section
      className={`relative overflow-hidden py-12 sm:py-16 text-white ${
        accent === "green" ? "bg-[#0d5202]" : "bg-[#06134b]"
      }`}
    >
      <img
        src={assetUrl(image)}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div
        className={`absolute inset-0 ${
          accent === "green"
            ? "bg-gradient-to-r from-[#0d5202]/95 via-[#0d5202]/80 to-transparent"
            : "bg-gradient-to-r from-[#06134b]/95 via-[#0e1c5c]/80 to-transparent"
        }`}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <nav className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-sky-200">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          {breadcrumb.map((item) => (
            <React.Fragment key={item.label}>
              <ChevronRight className="h-3.5 w-3.5 opacity-70" />
              {item.href ? (
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-white">{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase">{title}</h1>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-200">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
