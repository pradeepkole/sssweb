"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { useApp } from "@/context/LanguageContext";
import { WHY_CHOOSE_BY_LANG } from "@/data/localizedContent";
import { INNER_COPY } from "@/data/localizedInnerPages";

export default function WhyUsPage() {
  const { lang } = useApp();
  const copy = INNER_COPY[lang].whyUs;
  const points = WHY_CHOOSE_BY_LANG[lang];

  return (
    <div>
      <PageBanner
        title={copy.bannerTitle}
        subtitle={copy.bannerSub}
        breadcrumb={[{ label: copy.bannerTitle }]}
        image="/images/lady-guard.jpg"
      />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <div className="mid-title mb-6">
                <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">{copy.heading}</h2>
              </div>
              <div className="space-y-3">
                {points.map((pt, idx) => (
                  <div
                    key={pt}
                    className="flex items-start gap-3 rounded-lg border border-slate-200 bg-[#f7f7f7] p-4"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0e1c5c] text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-800">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl bg-[#0e1c5c] p-6 text-white shadow-xl">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase">
                  <ShieldCheck className="h-5 w-5" />
                  {copy.billingTitle}
                </div>
                <ul className="mt-4 space-y-3 text-sm text-slate-200">
                  {copy.billingPoints.map((bp) => (
                    <li key={bp} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#21a9e1] shrink-0 mt-0.5" />
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link
                    href="/contact-us"
                    className="block w-full rounded bg-[#21a9e1] py-3 text-center text-xs font-bold uppercase text-white hover:bg-white hover:text-[#0e1c5c] transition"
                  >
                    {copy.ctaBtn}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
