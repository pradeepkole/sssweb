import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { SECURITY_SERVICES } from "@/data/services";
import { assetUrl } from "@/lib/asset";

export default function SecurityServicesPage() {
  const personnel = SECURITY_SERVICES.filter((s) => s.group === "personnel");
  const verticals = SECURITY_SERVICES.filter((s) => s.group === "vertical");

  return (
    <div>
      <PageBanner
        title="Security Services"
        subtitle="Comprehensive PASARA-licensed manned guarding across personnel specializations and industry verticals."
        breadcrumb={[{ label: "Security Services" }]}
      />

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mid-title mb-6">
            <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">
              Specialized Guarding Forces
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {personnel.map((srv) => (
              <Link key={srv.slug} href={`/security-services/${srv.slug}`} className="service-card group overflow-hidden flex flex-col">
                <div className="relative h-44 overflow-hidden">
                  <img src={assetUrl(srv.image)} alt={srv.title} className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06134b] to-transparent p-3 pt-8">
                    <h3 className="text-sm font-bold text-white uppercase">{srv.title}</h3>
                  </div>
                </div>
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <p className="text-xs text-slate-600 leading-relaxed">{srv.shortDesc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0174be]">
                    Explore Details <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mid-title mt-14 mb-6">
            <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">
              Industry Sector Security Solutions
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {verticals.map((srv) => (
              <Link key={srv.slug} href={`/security-services/${srv.slug}`} className="service-card group overflow-hidden flex flex-col">
                <div className="relative h-44 overflow-hidden">
                  <img src={assetUrl(srv.image)} alt={srv.title} className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06134b] to-transparent p-3 pt-8">
                    <h3 className="text-sm font-bold text-white uppercase">{srv.title}</h3>
                  </div>
                </div>
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <p className="text-xs text-slate-600 leading-relaxed">{srv.shortDesc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0174be]">
                    Explore Sector <ArrowRight className="h-3.5 w-3.5" />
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
