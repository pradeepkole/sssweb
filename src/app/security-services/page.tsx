"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { useApp } from "@/context/LanguageContext";
import { SECURITY_SERVICES } from "@/data/services";
import { getLocalizedService } from "@/data/localizedServices";
import { UI_COMMON_BY_LANG } from "@/data/localizedContent";
import { INNER_COPY } from "@/data/localizedInnerPages";
import { assetUrl } from "@/lib/asset";

export default function SecurityServicesPage() {
  const { lang } = useApp();
  const copy = INNER_COPY[lang].securityPage;
  const ui = UI_COMMON_BY_LANG[lang];

  const personnel = SECURITY_SERVICES.filter((s) => s.group === "personnel");
  const verticals = SECURITY_SERVICES.filter((s) => s.group === "vertical");

  return (
    <div>
      <PageBanner
        title={copy.bannerTitle}
        subtitle={copy.bannerSub}
        breadcrumb={[{ label: copy.bannerTitle }]}
      />

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mid-title mb-6">
            <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">{copy.group1Title}</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {personnel.map((srv) => {
              const loc = getLocalizedService(srv.slug, lang, srv.title, srv.shortDesc);
              return (
                <Link
                  key={srv.slug}
                  href={`/security-services/${srv.slug}`}
                  className="service-card group overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={assetUrl(srv.image)}
                      alt={loc.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06134b] to-transparent p-3 pt-8">
                      <h3 className="text-sm font-bold text-white uppercase">{loc.title}</h3>
                    </div>
                  </div>
                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <p className="text-xs text-slate-600 leading-relaxed">{loc.shortDesc}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0174be]">
                      {ui.exploreService} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mid-title mt-14 mb-6">
            <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">{copy.group2Title}</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {verticals.map((srv) => {
              const loc = getLocalizedService(srv.slug, lang, srv.title, srv.shortDesc);
              return (
                <Link
                  key={srv.slug}
                  href={`/security-services/${srv.slug}`}
                  className="service-card group overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={assetUrl(srv.image)}
                      alt={loc.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06134b] to-transparent p-3 pt-8">
                      <h3 className="text-sm font-bold text-white uppercase">{loc.title}</h3>
                    </div>
                  </div>
                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <p className="text-xs text-slate-600 leading-relaxed">{loc.shortDesc}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0174be]">
                      {ui.exploreSector} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
