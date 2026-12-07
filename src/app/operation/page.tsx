import React from "react";
import Link from "next/link";
import { CheckCircle2, ClipboardCheck, Eye, Radio, ShieldAlert, Truck } from "lucide-react";
import PageBanner from "@/components/PageBanner";

export default function OperationPage() {
  const pillars = [
    {
      icon: ClipboardCheck,
      title: "1. Pre-Deployment Security Survey",
      desc: "Before placing a single guard, our Operations Officer audits perimeter blind spots, gate traffic, shift overlap needs, and emergency exits.",
    },
    {
      icon: Eye,
      title: "2. 24x7 Surprise Night Patrolling",
      desc: "Field Officers conduct unannounced late-night site inspections across Kagal, Shiroli, Sangli, Ichalkaranji, Pune, Mumbai, Goa & Belagavi.",
    },
    {
      icon: Radio,
      title: "3. Zero-Gap Reliever Pool",
      desc: "A standby reserve team ensures zero unmanned posts even during sudden leave, festivals, or peak production shifts.",
    },
    {
      icon: Truck,
      title: "4. Material & Weighbridge Control",
      desc: "Strict verification of inward/outward challans, scrap dispatch, and contractor workforce entries to stop inventory pilferage.",
    },
    {
      icon: ShieldAlert,
      title: "5. 48-Hour Escalation Resolution",
      desc: "Direct escalation channel to Head Office Operations ensures any guard replacement or protocol upgrade happens within 48 hours.",
    },
    {
      icon: CheckCircle2,
      title: "6. Transparent 1st-to-30th/31st MIS",
      desc: "Clear attendance muster rolls alongside EPFO, ESIC, and GST challans delivered seamlessly with monthly invoices.",
    },
  ];

  return (
    <div>
      <PageBanner
        title="Security Operations & Command"
        subtitle="Structured site audits, 24x7 surprise night patrolling, and zero-gap shift supervision."
        breadcrumb={[{ label: "Operation" }]}
        image="/images/service-industrial.jpg"
      />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mid-title mb-8">
            <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">
              6-Pillar Spearhead Operational Framework
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => {
              const Icon = p.icon;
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
              <h3 className="text-lg font-bold">Schedule a Free Security Risk Assessment at Your Site</h3>
              <p className="text-xs sm:text-sm text-sky-200 mt-1">
                Our Operations Team will visit your factory, hospital, or campus and prepare a tailored guard deployment plan.
              </p>
            </div>
            <Link
              href="/contact-us"
              className="rounded bg-[#21a9e1] px-5 py-3 text-xs font-bold uppercase text-white hover:bg-white hover:text-[#0e1c5c] transition shrink-0"
            >
              Book Site Survey
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
