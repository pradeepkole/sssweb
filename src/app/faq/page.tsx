"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { useApp } from "@/context/LanguageContext";
import { INNER_COPY } from "@/data/localizedInnerPages";

export default function FaqPage() {
  const { lang } = useApp();
  const copy = INNER_COPY[lang].faq;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div>
      <PageBanner
        title={copy.bannerTitle}
        subtitle={copy.bannerSub}
        breadcrumb={[{ label: copy.bannerTitle }]}
      />
      <section className="py-12 bg-[#f7f7f7]">
        <div className="mx-auto max-w-4xl px-4 space-y-3">
          {copy.items.map((item, idx) => (
            <div key={item.q} className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-2xs">
              <button
                type="button"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="flex w-full items-center justify-between px-5 py-4 text-left font-bold text-sm sm:text-base text-[#0e1c5c] hover:bg-sky-50/60 cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 text-[#0174be] shrink-0 transition-transform ${
                    openIdx === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIdx === idx && (
                <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-700">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
