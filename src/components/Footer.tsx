"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/LanguageContext";
import { BLOG_POSTS, BRANCHES, COMPANY } from "@/data/company";
import { FACILITY_SERVICES, MANPOWER_SERVICES, SECURITY_SERVICES } from "@/data/services";
import { getLocalizedService } from "@/data/localizedServices";

export default function Footer() {
  const { lang, t } = useApp();

  return (
    <footer className="bg-[#06134b] text-slate-200 no-print">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Security Services (2-col list) */}
          <div className="lg:col-span-4">
            <h4 className="mb-3 border-b border-white/15 pb-2 text-sm font-bold tracking-wider text-white uppercase">
              {t.footer.securityHeading}
            </h4>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
              {SECURITY_SERVICES.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/security-services/${srv.slug}`}
                  className="text-slate-300 hover:text-[#21a9e1] transition truncate"
                >
                  ▸ {getLocalizedService(srv.slug, lang, srv.title, srv.shortDesc).title}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Facility + Manpower */}
          <div className="lg:col-span-2">
            <h4 className="mb-3 border-b border-white/15 pb-2 text-sm font-bold tracking-wider text-white uppercase">
              {t.footer.facilityHeading}
            </h4>
            <ul className="space-y-1.5 text-xs mb-6">
              {FACILITY_SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link href={`/facility-service/${srv.slug}`} className="text-slate-300 hover:text-[#89d96a] transition">
                    ▸ {getLocalizedService(srv.slug, lang, srv.title, srv.shortDesc).title}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="mb-3 border-b border-white/15 pb-2 text-sm font-bold tracking-wider text-white uppercase">
              {t.footer.manpowerHeading}
            </h4>
            <ul className="space-y-1.5 text-xs">
              {MANPOWER_SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link href={`/manpower-service/${srv.slug}`} className="text-slate-300 hover:text-[#21a9e1] transition">
                    ▸ {getLocalizedService(srv.slug, lang, srv.title, srv.shortDesc).title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="mb-3 border-b border-white/15 pb-2 text-sm font-bold tracking-wider text-white uppercase">
              {t.footer.quickLinksHeading}
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li><Link href="/about-us" className="text-slate-300 hover:text-[#21a9e1]">▸ About Spearhead</Link></li>
              <li><Link href="/operation" className="text-slate-300 hover:text-[#21a9e1]">▸ Security Operation</Link></li>
              <li><Link href="/training" className="text-slate-300 hover:text-[#21a9e1]">▸ Training Academy</Link></li>
              <li><Link href="/why-us" className="text-slate-300 hover:text-[#21a9e1]">▸ Why Choose Us</Link></li>
              <li><Link href="/clients" className="text-slate-300 hover:text-[#21a9e1]">▸ 190+ Clients Directory</Link></li>
              <li><Link href="/faq" className="text-slate-300 hover:text-[#21a9e1]">▸ FAQ</Link></li>
              <li><Link href="/career" className="text-slate-300 hover:text-[#21a9e1]">▸ Career / Jobs</Link></li>
              <li><Link href="/brochure" className="text-amber-300 font-semibold hover:text-white">▸ Profile & Brochure PDF</Link></li>
              <li><Link href="/privacy-policy" className="text-slate-300 hover:text-[#21a9e1]">▸ Privacy Policy</Link></li>
              <li><Link href="/sitemap" className="text-slate-300 hover:text-[#21a9e1]">▸ Sitemap</Link></li>
            </ul>
          </div>

          {/* Column 4: Blog */}
          <div className="lg:col-span-2">
            <h4 className="mb-3 border-b border-white/15 pb-2 text-sm font-bold tracking-wider text-white uppercase">
              {t.footer.blogHeading}
            </h4>
            <ul className="space-y-2 text-xs">
              {BLOG_POSTS.slice(0, 5).map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block text-slate-300 hover:text-[#21a9e1] leading-snug line-clamp-2"
                  >
                    ▸ {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact & Branches */}
          <div className="lg:col-span-2">
            <h4 className="mb-3 border-b border-white/15 pb-2 text-sm font-bold tracking-wider text-white uppercase">
              {t.footer.contactHeading}
            </h4>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {BRANCHES.map((b) => (
                <Link
                  key={b.slug}
                  href={`/branches/${b.slug}`}
                  className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-sky-200 hover:bg-[#21a9e1] hover:text-white transition"
                >
                  {b.slug === "kolhapur" ? "Kolhapur" : b.city}
                </Link>
              ))}
            </div>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#21a9e1] shrink-0 mt-0.5" />
                <span>{COMPANY.headOffice.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#21a9e1] shrink-0" />
                <a href={COMPANY.mobileTel} className="hover:text-white">
                  {COMPANY.phoneLandline} / {COMPANY.mobileDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#21a9e1] shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white truncate">
                  {COMPANY.email}
                </a>
              </div>
            </div>
            <div className="mt-4">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-[#2bab1c] px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-600 transition"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trust & Copyright Strip */}
      <div className="border-t border-white/10 bg-[#040d33] py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-950/50 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              PASARA Act 2007 Verified
            </span>
            <span className="inline-flex items-center gap-1 rounded border border-sky-500/40 bg-sky-950/50 px-2.5 py-1 text-[11px] font-semibold text-sky-300">
              100% EPFO • ESIC • GST Compliant
            </span>
          </div>
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
