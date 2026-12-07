"use client";

import React from "react";
import { Printer, ShieldCheck } from "lucide-react";
import { BRANCHES, COMPANY, COMPLIANCE_ITEMS } from "@/data/company";
import { ALL_CLIENTS } from "@/data/clients";
import { assetUrl } from "@/lib/asset";

export default function BrochurePage() {
  return (
    <div className="bg-slate-100 py-8 min-h-screen">
      {/* Top Action Bar */}
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 no-print">
        <div>
          <h1 className="text-lg font-extrabold text-[#0e1c5c]">
            Spearhead Security Service — Official Company Profile & Brochure
          </h1>
          <p className="text-xs text-slate-600">
            Click “Print / Save as PDF” to download a clean corporate brochure for client sharing.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded bg-[#0e1c5c] px-5 py-2.5 text-xs font-bold uppercase text-white shadow hover:bg-[#21a9e1] transition cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          Print / Save as PDF
        </button>
      </div>

      {/* Printable A4-style Corporate Profile Sheet */}
      <div className="mx-auto max-w-4xl rounded-lg bg-white p-8 sm:p-10 shadow-xl border border-slate-200">
        {/* Letterhead */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b-4 border-[#0e1c5c] pb-6">
          <div className="flex items-center gap-4">
            <img src={assetUrl("/images/spearhead-logo.png")} alt="Spearhead Emblem" className="h-20 w-20 object-contain" />
            <div>
              <h2 className="text-2xl font-extrabold text-[#0e1c5c]">{COMPANY.name}</h2>
              <p className="text-xs font-bold tracking-wider text-[#0174be] uppercase">{COMPANY.tagline}</p>
              <p className="mt-1 text-xs text-slate-600 max-w-md">{COMPANY.headOffice.address}</p>
            </div>
          </div>
          <div className="text-left sm:text-right text-xs text-slate-700 space-y-1">
            <div><strong>Ph:</strong> {COMPANY.phoneLandline}</div>
            <div><strong>Mob:</strong> {COMPANY.mobileDisplay}</div>
            <div><strong>Email:</strong> {COMPANY.email}</div>
            <div className="inline-block rounded bg-[#0e1c5c] px-2.5 py-0.5 text-[11px] font-bold text-white">
              Est. {COMPANY.foundedYear} • {COMPANY.type}
            </div>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="my-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="rounded bg-[#f7f7f7] p-3 border border-slate-200">
            <div className="text-xl font-extrabold text-[#0e1c5c]">190+</div>
            <div className="text-[11px] font-semibold text-slate-600">Trusted Clients</div>
          </div>
          <div className="rounded bg-[#f7f7f7] p-3 border border-slate-200">
            <div className="text-xl font-extrabold text-[#0e1c5c]">2000+</div>
            <div className="text-[11px] font-semibold text-slate-600">Trained Manpower</div>
          </div>
          <div className="rounded bg-[#f7f7f7] p-3 border border-slate-200">
            <div className="text-xl font-extrabold text-[#0e1c5c]">6</div>
            <div className="text-[11px] font-semibold text-slate-600">Regional Branches</div>
          </div>
          <div className="rounded bg-[#f7f7f7] p-3 border border-slate-200">
            <div className="text-xl font-extrabold text-[#0e1c5c]">100%</div>
            <div className="text-[11px] font-semibold text-slate-600">PASARA Compliant</div>
          </div>
        </div>

        {/* Proposal Summary */}
        <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-slate-700">
          <h3 className="text-sm font-extrabold text-[#0e1c5c] uppercase border-l-4 border-[#21a9e1] pl-2.5">
            Proposal for Providing Security, Facility & Manpower Services
          </h3>
          <p>
            Active since 2014 under <strong>PASARA Act 2007</strong>, Spearhead Security Service provides
            Ex-Servicemen, Armed Guards, Civilian Guards, Lady Guards, Bodyguards, Housekeeping Teams, and
            Skilled/Unskilled Labour to Government, Semi-Government, and Private organizations across{" "}
            {BRANCHES.map((b) => (b.slug === "kolhapur" ? "Kolhapur" : b.city)).join(", ")}.
          </p>
        </div>

        {/* Quotation Designations & Terms */}
        <div className="mt-6">
          <h3 className="mb-2 text-sm font-extrabold text-[#0e1c5c] uppercase border-l-4 border-[#21a9e1] pl-2.5">
            Deployment Categories & Standard Billing Cycle
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-slate-300 text-xs">
              <thead className="bg-[#0e1c5c] text-white">
                <tr>
                  <th className="border border-slate-300 px-3 py-2 text-left">Sr. No.</th>
                  <th className="border border-slate-300 px-3 py-2 text-left">Designation</th>
                  <th className="border border-slate-300 px-3 py-2 text-center">Shift Options</th>
                  <th className="border border-slate-300 px-3 py-2 text-left">Compliance</th>
                </tr>
              </thead>
              <tbody>
                {[
                  "Security Officer",
                  "Security Supervisor",
                  "Security Guard (Civilian / Ex-Servicemen / Armed)",
                  "Lady Security Guard",
                  "Supervisor (Housekeeping)",
                  "Housekeeping Boy (HK)",
                  "Housekeeping Lady (HK)",
                ].map((role, idx) => (
                  <tr key={role} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="border border-slate-300 px-3 py-1.5">{idx + 1}</td>
                    <td className="border border-slate-300 px-3 py-1.5 font-semibold text-[#0e1c5c]">{role}</td>
                    <td className="border border-slate-300 px-3 py-1.5 text-center">08 Hours / 12 Hours (26/30 days)</td>
                    <td className="border border-slate-300 px-3 py-1.5">PF, ESIC, PASARA & GST</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[11px] text-slate-600">
            <strong>Terms:</strong> (1) GST as per Govt. rules on whole billing. (2) Billing cycle: 1st to 30th/31st of every month. (3) Payment terms: 15 days after invoice submission.
          </p>
        </div>

        {/* Statutory Registrations (Safe Public Compliance Only) */}
        <div className="mt-6">
          <h3 className="mb-2 text-sm font-extrabold text-[#0e1c5c] uppercase border-l-4 border-[#21a9e1] pl-2.5">
            Statutory Certifications & Registrations
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {COMPLIANCE_ITEMS.map((c) => (
              <div key={c.label} className="flex items-center justify-between rounded border border-slate-200 px-3 py-1.5">
                <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0174be]" /> {c.label}
                </span>
                <span className="font-mono font-bold text-[#0e1c5c]">{c.code}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Key Clients */}
        <div className="mt-6">
          <h3 className="mb-2 text-sm font-extrabold text-[#0e1c5c] uppercase border-l-4 border-[#21a9e1] pl-2.5">
            Selected Key Clients (From {ALL_CLIENTS.length}+ Active Installations)
          </h3>
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {ALL_CLIENTS.filter((_, i) => i % 9 === 0)
              .slice(0, 18)
              .map((c) => (
                <span key={c.id} className="rounded bg-[#e2eff4] px-2.5 py-1 font-semibold text-[#0e1c5c]">
                  {c.name} ({c.location})
                </span>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
