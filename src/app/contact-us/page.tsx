import React from "react";
import Link from "next/link";
import { AlertTriangle, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import QuickInquiryForm from "@/components/QuickInquiryForm";
import { BRANCHES, COMPANY } from "@/data/company";

export default function ContactUsPage() {
  return (
    <div>
      <PageBanner
        title="Contact Us"
        subtitle="Connect with Spearhead Security Service across Kolhapur, Sangli, Pune, Mumbai, Goa & Belagavi."
        breadcrumb={[{ label: "Contact Us" }]}
      />

      <section className="py-12 bg-[#f7f7f7]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Head Office & Branches */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-lg bg-white p-6 shadow-md border-t-4 border-[#0e1c5c]">
                <h2 className="text-xl font-extrabold text-[#0e1c5c] uppercase">
                  Registered Head Office — Jaysingpur (Kolhapur)
                </h2>
                <div className="mt-4 space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#21a9e1] shrink-0 mt-0.5" />
                    <span>{COMPANY.headOffice.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-[#21a9e1] shrink-0" />
                    <span>
                      Landline: <a href={COMPANY.phoneLandlineTel} className="font-bold text-[#0e1c5c]">{COMPANY.phoneLandline}</a> |
                      Mobile: <a href={COMPANY.mobileTel} className="font-bold text-[#0e1c5c]">{COMPANY.mobileDisplay}</a>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#21a9e1] shrink-0" />
                    <a href={`mailto:${COMPANY.email}`} className="font-bold text-[#0174be] hover:underline">
                      {COMPANY.email}
                    </a>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={COMPANY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded bg-[#2bab1c] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                  </a>
                  <a
                    href={COMPANY.mobileTel}
                    className="inline-flex items-center gap-2 rounded bg-[#0e1c5c] px-4 py-2 text-xs font-bold text-white hover:bg-[#21a9e1]"
                  >
                    <Phone className="h-4 w-4" /> Call {COMPANY.mobileDisplay}
                  </a>
                </div>
              </div>

              {/* 6 Branches Grid */}
              <div>
                <h3 className="mb-3 text-lg font-extrabold text-[#0e1c5c] uppercase">
                  6 Regional Operational Hubs
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {BRANCHES.map((branch) => (
                    <Link
                      key={branch.slug}
                      href={`/branches/${branch.slug}`}
                      className="rounded-lg border border-slate-200 bg-white p-4 shadow-2xs hover:border-[#21a9e1] transition block"
                    >
                      <div className="text-sm font-extrabold text-[#0e1c5c]">{branch.city}</div>
                      <div className="text-[11px] font-semibold text-[#0174be]">{branch.regionLabel}</div>
                      <p className="mt-2 text-xs text-slate-600 line-clamp-2">{branch.address}</p>
                      <div className="mt-2 text-[11px] font-bold text-slate-700">
                        Coverage: {branch.coverage.slice(0, 4).join(", ")}...
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Anti-Fraud Recruitment Notice matching Globe Security */}
              <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-950 leading-relaxed">
                  <strong>Anti-Job-Fraud Notice:</strong> Spearhead Security Service conducts recruitment directly through
                  our Jaysingpur Head Office, official Career Page, and verified helpline ({COMPANY.mobileDisplay} /{" "}
                  {COMPANY.email}). Beware of unauthorized agents claiming false fees.
                </div>
              </div>
            </div>

            {/* Right: Lead Form */}
            <div className="lg:col-span-5">
              <QuickInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
