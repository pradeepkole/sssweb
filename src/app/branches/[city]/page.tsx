import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, Phone } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import QuickInquiryForm from "@/components/QuickInquiryForm";
import { BRANCHES } from "@/data/company";
import { SECURITY_SERVICES } from "@/data/services";

export function generateStaticParams() {
  return BRANCHES.map((b) => ({ city: b.slug }));
}

export default async function BranchDetailPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const branch = BRANCHES.find((b) => b.slug === city);
  if (!branch) notFound();

  return (
    <div>
      <PageBanner
        title={`Security Service in ${branch.city}`}
        subtitle={`${branch.regionLabel} • ${branch.state}`}
        breadcrumb={[{ label: "Contact Us", href: "/contact-us" }, { label: branch.city }]}
      />
      <section className="py-12 bg-[#f7f7f7]">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-lg bg-white p-6 shadow-md border border-slate-200">
              <h2 className="text-xl font-extrabold text-[#0e1c5c] uppercase">
                Spearhead Operations — {branch.city}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{branch.summary}</p>

              <div className="mt-5 space-y-2 rounded bg-sky-50 p-4 text-xs sm:text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-[#0174be] shrink-0 mt-0.5" />
                  <span>{branch.address}</span>
                </div>
                <div className="flex items-center gap-2 font-bold text-[#0e1c5c]">
                  <Phone className="h-4 w-4 text-[#0174be] shrink-0" />
                  <span>{branch.phone}</span>
                </div>
              </div>

              <h3 className="mt-6 text-sm font-bold text-[#0e1c5c] uppercase">
                Active Industrial & Commercial Coverage Zones:
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {branch.coverage.map((zone) => (
                  <span
                    key={zone}
                    className="inline-flex items-center gap-1 rounded-full bg-[#e2eff4] px-3 py-1 text-xs font-semibold text-[#0e1c5c]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0174be]" />
                    {zone}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-md border border-slate-200">
              <h3 className="text-sm font-extrabold text-[#0e1c5c] uppercase mb-3">
                Popular Services in {branch.city}
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {SECURITY_SERVICES.slice(0, 8).map((s) => (
                  <Link
                    key={s.slug}
                    href={`/security-services/${s.slug}`}
                    className="rounded border border-slate-200 px-3 py-2 font-semibold text-slate-700 hover:border-[#21a9e1] hover:text-[#0e1c5c]"
                  >
                    ▸ {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuickInquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
