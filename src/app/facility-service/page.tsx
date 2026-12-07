import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { FACILITY_SERVICES } from "@/data/services";
import { assetUrl } from "@/lib/asset";

export default function FacilityServicePage() {
  return (
    <div>
      <PageBanner
        title="Facility Management Service"
        subtitle="Supervised Housekeeping Supervisors, Housekeeping Boys & Ladies, Office Boys, and Pantry Support Staff."
        breadcrumb={[{ label: "Facility Service" }]}
        image="/images/service-facility.jpg"
        accent="green"
      />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FACILITY_SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                href={`/facility-service/${srv.slug}`}
                className="service-card group overflow-hidden flex flex-col border border-emerald-200"
              >
                <div className="relative h-52 overflow-hidden">
                  <img src={assetUrl(srv.image)} alt={srv.title} className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d5202] to-transparent p-4 pt-8">
                    <h2 className="text-base font-bold text-white uppercase">{srv.title}</h2>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-slate-600 leading-relaxed">{srv.shortDesc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0d5202]">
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
