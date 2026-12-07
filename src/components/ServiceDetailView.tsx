"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { useApp } from "@/context/LanguageContext";
import { getLocalizedService } from "@/data/localizedServices";
import QuickInquiryForm from "./QuickInquiryForm";
import PageBanner from "./PageBanner";
import { assetUrl } from "@/lib/asset";

interface ServiceDetailViewProps {
  service: ServiceItem;
  related: ServiceItem[];
  parentTitle: string;
  parentHref: string;
}

export default function ServiceDetailView({
  service,
  related,
  parentTitle,
  parentHref,
}: ServiceDetailViewProps) {
  const { lang } = useApp();
  const loc = getLocalizedService(service.slug, lang, service.title, service.shortDesc);

  return (
    <div>
      <PageBanner
        title={loc.title}
        subtitle={service.heroSubtitle}
        image={service.image}
        accent={service.category === "facility" ? "green" : "navy"}
        breadcrumb={[{ label: parentTitle, href: parentHref }, { label: loc.title }]}
      />

      <section className="py-12 bg-[#f7f7f7]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Main Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="overflow-hidden rounded-lg bg-white shadow-md border border-slate-200">
                <img
                  src={assetUrl(service.image)}
                  alt={service.title}
                  className="h-64 sm:h-80 w-full object-cover"
                />
                <div className="p-6">
                  <div className="mid-title">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0e1c5c] uppercase">
                      {service.title} Overview
                    </h2>
                  </div>
                  <div className="mt-4 space-y-3 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                    {service.overview.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  <div className="mt-6 rounded-md border border-sky-200 bg-sky-50/70 p-4 flex items-center gap-3">
                    <Clock className="h-5 w-5 text-[#0174be] shrink-0" />
                    <div className="text-xs sm:text-sm font-semibold text-[#0e1c5c]">
                      Shift & Deployment Plan: <span className="font-normal text-slate-700">{service.shiftNote}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Deliverables */}
              <div className="rounded-lg bg-white p-6 shadow-md border border-slate-200">
                <h3 className="text-lg font-extrabold text-[#0e1c5c] uppercase">
                  Key Operational Features
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-[#21a9e1] shrink-0 mt-1" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="mt-6 text-sm font-bold text-[#0e1c5c] uppercase">Ideal For Sectors:</h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {service.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full bg-[#e2eff4] px-3 py-1 text-xs font-semibold text-[#0e1c5c]"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-[#0174be]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar Form */}
            <div className="lg:col-span-5 space-y-6">
              <QuickInquiryForm defaultService={service.title} />

              <div className="rounded-lg bg-white p-5 shadow-md border border-slate-200">
                <h3 className="text-sm font-extrabold text-[#0e1c5c] uppercase border-b pb-2">
                  Related {parentTitle}
                </h3>
                <div className="mt-3 space-y-2">
                  {related.slice(0, 6).map((item) => (
                    <Link
                      key={item.slug}
                      href={`${parentHref}/${item.slug}`}
                      className="flex items-center justify-between rounded px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#e2eff4] hover:text-[#0e1c5c] transition"
                    >
                      <span>{getLocalizedService(item.slug, lang, item.title, item.shortDesc).title}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#0174be]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
