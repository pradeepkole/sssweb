import React from "react";
import PageBanner from "@/components/PageBanner";
import { COMPANY } from "@/data/company";

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageBanner
        title="Privacy Policy"
        subtitle={`Information handling & inquiry confidentiality at ${COMPANY.name}.`}
        breadcrumb={[{ label: "Privacy Policy" }]}
      />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-4xl px-4 space-y-5 text-sm leading-relaxed text-slate-700">
          <p>
            <strong>{COMPANY.name}</strong> respects the privacy of every client, visitor, and job applicant interacting
            with our website.
          </p>
          <h2 className="text-lg font-bold text-[#0e1c5c]">1. Information We Collect</h2>
          <p>
            When you submit an inquiry, quotation request, or career form, we collect only the contact details you
            voluntarily provide (such as Name, Phone Number, Email Address, City, and Service Requirement) strictly to
            respond to your request.
          </p>
          <h2 className="text-lg font-bold text-[#0e1c5c]">2. How We Use Information</h2>
          <p>
            Submitted details are routed to our authorized Sales or HR desk ({COMPANY.email} / {COMPANY.mobileDisplay})
            for arranging site surveys, issuing proposals, or scheduling interviews. We never sell or rent your data to
            third parties.
          </p>
          <h2 className="text-lg font-bold text-[#0e1c5c]">3. Contact for Privacy Queries</h2>
          <p>
            For any data correction or removal request, write to{" "}
            <a href={`mailto:${COMPANY.email}`} className="font-semibold text-[#0174be] underline">
              {COMPANY.email}
            </a>{" "}
            or reach our Head Office at {COMPANY.headOffice.address}.
          </p>
        </div>
      </section>
    </div>
  );
}
