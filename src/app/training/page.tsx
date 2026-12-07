"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Flame, ShieldCheck } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { useApp } from "@/context/LanguageContext";
import { INNER_COPY } from "@/data/localizedInnerPages";
import { assetUrl } from "@/lib/asset";

export default function TrainingPage() {
  const { lang } = useApp();
  const copy = INNER_COPY[lang].training;

  return (
    <div>
      <PageBanner
        title={copy.bannerTitle}
        subtitle={copy.bannerSub}
        breadcrumb={[{ label: copy.bannerTitle }]}
        image="/images/training-drill.jpg"
      />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <div className="mid-title">
                <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">{copy.heading}</h2>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">{copy.intro}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#0e1c5c] border border-sky-200">
                  <Flame className="h-4 w-4 text-amber-500" /> {copy.badge1}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#0e1c5c] border border-sky-200">
                  <ShieldCheck className="h-4 w-4 text-[#0174be]" /> {copy.badge2}
                </span>
              </div>
            </div>
            <div className="lg:col-span-6">
              <img
                src={assetUrl("/images/training-drill.jpg")}
                alt="Spearhead Security Service Training"
                className="w-full rounded-xl shadow-lg border-4 border-[#e2eff4] object-cover max-h-80"
              />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {copy.modules.map((mod) => (
              <div key={mod.title} className="rounded-lg border border-slate-200 bg-[#f7f7f7] p-6">
                <h3 className="text-base font-extrabold text-[#0e1c5c]">{mod.title}</h3>
                <ul className="mt-3 space-y-2">
                  {mod.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-[#21a9e1] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/career" className="btn-arrow-navy">
              {copy.ctaBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
