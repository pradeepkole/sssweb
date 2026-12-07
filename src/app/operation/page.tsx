"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ClipboardCheck, Eye, Radio, ShieldAlert, Truck } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { useApp } from "@/context/LanguageContext";
import { INNER_COPY } from "@/data/localizedInnerPages";

const ICONS = [ClipboardCheck, Eye, Radio, Truck, ShieldAlert, CheckCircle2];

export default function OperationPage() {
  const { lang } = useApp();
  const copy = INNER_COPY[lang].operation;

  return (
    <div>
      <PageBanner
        title={copy.bannerTitle}
        subtitle={copy.bannerSub}
        breadcrumb={[{ label: copy.bannerTitle }]}
        image="/images/service-industrial.jpg"
      />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mid-title mb-8">
            <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">{copy.heading}</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {copy.pillars.map((p, idx) => {
              const Icon = ICONS[idx] || CheckCircle2;
              return (
                <div key={p.title} className="rounded-lg border border-slate-200 bg-[#f7f7f7] p-6 shadow-2xs">
                  <Icon className="h-8 w-8 text-[#0174be]" />
                  <h3 className="mt-3 text-base font-extrabold text-[#0e1c5c]">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-xl bg-[#0e1c5c] p-7 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold">{copy.ctaTitle}</h3>
              <p className="text-xs sm:text-sm text-sky-200 mt-1">{copy.ctaDesc}</p>
            </div>
            <Link
              href="/contact-us"
              className="rounded bg-[#21a9e1] px-5 py-3 text-xs font-bold uppercase text-white hover:bg-white hover:text-[#0e1c5c] transition shrink-0"
            >
              {copy.ctaBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
