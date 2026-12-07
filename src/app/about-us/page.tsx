"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, Building2, CheckCircle2, Eye, ShieldCheck, Target } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { BRANCHES, COMPANY, COMPLIANCE_ITEMS } from "@/data/company";
import { assetUrl } from "@/lib/asset";

type Tab = "about" | "mission" | "whatsnew" | "compliance";

export default function AboutUsPage() {
  const [tab, setTab] = useState<Tab>("about");

  return (
    <div>
      <PageBanner
        title="About Spearhead Security Service"
        subtitle="Vigilance • Discipline • Trust Since 2014 — Protecting 190+ Industrial & Institutional Clients."
        breadcrumb={[{ label: "About Us" }]}
      />

      {/* Sub-navigation tabs matching Globe Security */}
      <div className="border-b border-slate-200 bg-[#f7f7f7]">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 py-3">
          {(
            [
              ["about", "About Spearhead"],
              ["mission", "Mission & Vision"],
              ["whatsnew", "Operational Milestones"],
              ["compliance", "Certificates & Compliance"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`rounded px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                tab === id
                  ? "bg-[#0e1c5c] text-white shadow"
                  : "bg-white text-slate-700 border border-slate-300 hover:border-[#21a9e1]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          {tab === "about" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                <div className="mid-title">
                  <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">
                    Over 12 Years of Disciplined Guarding Excellence
                  </h2>
                </div>
                <p>
                  Established in <strong>2014</strong> and headquartered in <strong>Jaysingpur (Dist. Kolhapur)</strong>,{" "}
                  <strong>{COMPANY.name}</strong> is a professionally managed, PASARA Act 2007 licensed security,
                  facility management, and manpower organization serving Government, Semi-Government, and Private enterprises.
                </p>
                <p>
                  With a strong operational footprint across <strong>{BRANCHES.map((b) => b.slug === "kolhapur" ? "Kolhapur" : b.city).join(", ")}</strong>,
                  we deploy <strong>2000+ trained personnel</strong> — including Ex-Servicemen Officers, Licensed Armed Guards,
                  Civilian Guards, Lady Guards, Bouncers, Housekeeping Teams, and Industrial Contract Labour.
                </p>
                <p>
                  Our rapid growth to <strong>190+ active clients</strong> stems from strict background verification,
                  surprise night checks, zero-gap shift relievers, and 100% timely statutory PF, ESIC & GST compliance.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link href="/clients" className="btn-arrow-navy">
                    View 190+ Clients
                  </Link>
                  <Link href="/brochure" className="btn-arrow-grey">
                    Download Company Profile
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-xl border-4 border-[#e2eff4] shadow-xl">
                  <img src={assetUrl("/images/hero-team.jpg")} alt="Spearhead Leadership & Guard Force" className="w-full object-cover" />
                </div>
              </div>
            </div>
          )}

          {tab === "mission" && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-lg border-t-4 border-[#0e1c5c] bg-[#f7f7f7] p-7 shadow-sm">
                <div className="flex items-center gap-3">
                  <Target className="h-8 w-8 text-[#0174be]" />
                  <h2 className="text-xl font-extrabold text-[#0e1c5c] uppercase">Our Mission</h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  To deliver proactive, customized, and legally compliant security and facility management solutions that
                  protect human life, industrial assets, and corporate reputation — 24 hours a day, 365 days a year.
                </p>
              </div>
              <div className="rounded-lg border-t-4 border-[#21a9e1] bg-[#f7f7f7] p-7 shadow-sm">
                <div className="flex items-center gap-3">
                  <Eye className="h-8 w-8 text-[#0e1c5c]" />
                  <h2 className="text-xl font-extrabold text-[#0e1c5c] uppercase">Our Vision</h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  To be Western & Southern India’s most trusted single-window security and manpower partner, setting the
                  benchmark for guard welfare, training discipline, and client retention.
                </p>
              </div>
            </div>
          )}

          {tab === "whatsnew" && (
            <div className="space-y-4">
              <div className="mid-title mb-6">
                <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">
                  Growth Milestones (2014 – 2026)
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {[
                  {
                    year: "2014 – 2018",
                    title: "Foundation & MIDC Expansion",
                    desc: "Started operations in Jaysingpur (Kolhapur) and rapidly earned the trust of leading foundries and textile mills across Shiroli, Kagal & Ichalkaranji.",
                  },
                  {
                    year: "2019 – 2022",
                    title: "PASARA Renewal & Multi-Sector Scale",
                    desc: "Expanded into Multi-Specialty Hospitals in Sangli–Miraj, Universities, Sugar Factories, and renewed PASARA Licence (2022).",
                  },
                  {
                    year: "2023 – 2026",
                    title: "6 Regional Hubs & 2000+ Force",
                    desc: "Crossed 190+ prestigious clients and 2000+ active guards/facility staff across Kolhapur, Sangli, Pune, Mumbai, Goa & Belagavi.",
                  },
                ].map((m) => (
                  <div key={m.year} className="rounded-lg border border-slate-200 bg-[#f7f7f7] p-6 shadow-2xs">
                    <span className="inline-block rounded bg-[#0e1c5c] px-3 py-1 text-xs font-bold text-white">
                      {m.year}
                    </span>
                    <h3 className="mt-3 text-base font-extrabold text-[#0e1c5c]">{m.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(tab === "compliance" || tab === "about") && (
            <div id="compliance" className={tab === "about" ? "mt-14 pt-10 border-t border-slate-200" : ""}>
              <div className="mid-title mb-6">
                <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">
                  Statutory Licences & Registrations
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  100% audit-ready compliance protecting principal employers against statutory liabilities.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {COMPLIANCE_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-sky-200 bg-[#f8fbfe] p-4 shadow-2xs hover:border-[#0e1c5c] transition"
                  >
                    <div className="flex items-center gap-2 text-[#0174be]">
                      <ShieldCheck className="h-5 w-5 shrink-0" />
                      <h3 className="text-xs font-extrabold text-[#0e1c5c] uppercase">{item.label}</h3>
                    </div>
                    <div className="mt-2 rounded bg-white px-2.5 py-1.5 font-mono text-xs font-bold text-slate-800 border border-slate-200 break-all">
                      {item.code}
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{item.note}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4 rounded-lg bg-[#0e1c5c] p-5 text-white">
                <Award className="h-8 w-8 text-amber-400 shrink-0" />
                <div className="flex-1 text-xs sm:text-sm">
                  <strong>Government & Corporate Tender Ready:</strong> Complete EPFO, ESIC, Contract Labour, and GST
                  challan documentation is furnished with every monthly invoice.
                </div>
                <Link
                  href="/contact-us"
                  className="rounded bg-[#21a9e1] px-4 py-2 text-xs font-bold uppercase text-white hover:bg-white hover:text-[#0e1c5c] transition"
                >
                  Request Compliance Copy
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
