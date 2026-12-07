import React from "react";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { BLOG_POSTS, BRANCHES } from "@/data/company";
import { FACILITY_SERVICES, MANPOWER_SERVICES, SECURITY_SERVICES } from "@/data/services";

export default function SitemapPage() {
  return (
    <div>
      <PageBanner
        title="Website Sitemap"
        subtitle="Complete directory of all Spearhead Security Service pages, services, branches & insights."
        breadcrumb={[{ label: "Sitemap" }]}
      />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <h2 className="mb-3 border-b-2 border-[#0e1c5c] pb-1 font-extrabold text-[#0e1c5c] uppercase">
              Core Pages
            </h2>
            <ul className="space-y-1.5 text-slate-700">
              <li><Link href="/" className="hover:text-[#0174be]">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-[#0174be]">About Us & Compliance</Link></li>
              <li><Link href="/operation" className="hover:text-[#0174be]">Security Operation</Link></li>
              <li><Link href="/training" className="hover:text-[#0174be]">Guard Training</Link></li>
              <li><Link href="/why-us" className="hover:text-[#0174be]">Why Choose Us</Link></li>
              <li><Link href="/clients" className="hover:text-[#0174be]">190+ Clients Directory</Link></li>
              <li><Link href="/career" className="hover:text-[#0174be]">Career / Guard Jobs</Link></li>
              <li><Link href="/faq" className="hover:text-[#0174be]">FAQ</Link></li>
              <li><Link href="/brochure" className="hover:text-[#0174be]">Company Brochure / Profile</Link></li>
              <li><Link href="/contact-us" className="hover:text-[#0174be]">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#0174be]">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 border-b-2 border-[#0e1c5c] pb-1 font-extrabold text-[#0e1c5c] uppercase">
              Security Services (16)
            </h2>
            <ul className="space-y-1.5 text-slate-700">
              <li><Link href="/security-services" className="font-semibold text-[#0174be]">All Security Services</Link></li>
              {SECURITY_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/security-services/${s.slug}`} className="hover:text-[#0174be]">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 border-b-2 border-[#0d5202] pb-1 font-extrabold text-[#0d5202] uppercase">
              Facility & Manpower (6)
            </h2>
            <ul className="space-y-1.5 text-slate-700 mb-6">
              <li><Link href="/facility-service" className="font-semibold text-[#0d5202]">All Facility Services</Link></li>
              {FACILITY_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/facility-service/${s.slug}`} className="hover:text-[#0d5202]">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li className="pt-2"><Link href="/manpower-service" className="font-semibold text-[#0174be]">All Manpower Services</Link></li>
              {MANPOWER_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/manpower-service/${s.slug}`} className="hover:text-[#0174be]">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 border-b-2 border-[#0e1c5c] pb-1 font-extrabold text-[#0e1c5c] uppercase">
              Branches & Blog
            </h2>
            <ul className="space-y-1.5 text-slate-700 mb-6">
              {BRANCHES.map((b) => (
                <li key={b.slug}>
                  <Link href={`/branches/${b.slug}`} className="hover:text-[#0174be]">
                    Security Service in {b.city}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mb-2 font-bold text-[#0e1c5c] uppercase text-xs">Blog Articles</h3>
            <ul className="space-y-1.5 text-xs text-slate-700">
              <li><Link href="/blog" className="font-semibold text-[#0174be]">All Articles</Link></li>
              {BLOG_POSTS.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="hover:text-[#0174be]">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
