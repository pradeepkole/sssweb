import React from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { WHY_CHOOSE_POINTS } from "@/data/company";

export default function WhyUsPage() {
  return (
    <div>
      <PageBanner
        title="Why Choose Spearhead Security?"
        subtitle="12+ Years • 190+ Clients • 2000+ Personnel • 100% Statutory Compliance."
        breadcrumb={[{ label: "Why Us" }]}
        image="/images/lady-guard.jpg"
      />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <div className="mid-title mb-6">
                <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">
                  11 Reasons Leading Enterprises Trust Spearhead
                </h2>
              </div>
              <div className="space-y-3">
                {WHY_CHOOSE_POINTS.map((pt, idx) => (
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
                  Our Standard Billing & Contract Terms
                </div>
                <ul className="mt-4 space-y-3 text-sm text-slate-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#21a9e1] shrink-0 mt-0.5" />
                    <span>Flexible 08 Hours & 12 Hours per-head monthly shift plans (26/30 days).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#21a9e1] shrink-0 mt-0.5" />
                    <span>Clear billing cycle: 1st to 30th/31st of every month.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#21a9e1] shrink-0 mt-0.5" />
                    <span>Standard GST as per Govt. norms with full input tax credit.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#21a9e1] shrink-0 mt-0.5" />
                    <span>Available across Security Officer, Supervisor, Guard, Lady Guard, HK Supervisor, HK Boy & HK Lady.</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <Link
                    href="/contact-us"
                    className="block w-full rounded bg-[#21a9e1] py-3 text-center text-xs font-bold uppercase text-white hover:bg-white hover:text-[#0e1c5c] transition"
                  >
                    Request Customized Quotation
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
