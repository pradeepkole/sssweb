import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { MANPOWER_SERVICES } from "@/data/services";
import { assetUrl } from "@/lib/asset";

export default function ManpowerServicePage() {
  return (
    <div>
      <PageBanner
        title="Manpower Services"
        subtitle="Skilled & Unskilled Labour, Front & Back Office Staffing, and Temporary Event Workforce with full PF/ESIC compliance."
        breadcrumb={[{ label: "Manpower Services" }]}
        image="/images/service-manpower.jpg"
      />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MANPOWER_SERVICES.map((srv) => (
              <Link key={srv.slug} href={`/manpower-service/${srv.slug}`} className="service-card group overflow-hidden flex flex-col">
                <div className="relative h-52 overflow-hidden">
                  <img src={assetUrl(srv.image)} alt={srv.title} className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06134b] to-transparent p-4 pt-8">
                    <h2 className="text-base font-bold text-white uppercase">{srv.title}</h2>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-slate-600 leading-relaxed">{srv.shortDesc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0174be]">
                    Explore Details <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
