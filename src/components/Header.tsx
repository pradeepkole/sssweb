"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Globe,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  PhoneCall,
  X,
} from "lucide-react";
import { useApp } from "@/context/LanguageContext";
import { COMPANY } from "@/data/company";
import { FACILITY_SERVICES, MANPOWER_SERVICES, SECURITY_SERVICES } from "@/data/services";
import { getLocalizedService } from "@/data/localizedServices";
import { UI_COMMON_BY_LANG } from "@/data/localizedContent";
import { LANGUAGE_OPTIONS } from "@/data/translations";
import { assetUrl } from "@/lib/asset";

export default function Header() {
  const { lang, setLang, t, openQuoteModal } = useApp();
  const ui = UI_COMMON_BY_LANG[lang];
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-md transition-all duration-300 no-print">
      {/* Top Utility Bar (Desktop) */}
      <div className="border-b border-slate-200 bg-[#f8fafc]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-xs">
          {/* Left Tagline / Language Bar */}
          <div className="flex items-center gap-2">
            <span className="hidden lg:inline-block font-semibold text-[#0e1c5c]">
              {COMPANY.tagline}
            </span>
            <div className="flex items-center gap-1 rounded-full border border-slate-300 bg-white px-2 py-0.5 shadow-2xs">
              <Globe className="h-3.5 w-3.5 text-[#0174be]" />
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                    lang === opt.code
                      ? "bg-[#0e1c5c] text-white"
                      : "text-slate-600 hover:bg-sky-50 hover:text-[#0174be]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Contact Utility Items matching Globe Security */}
          <div className="hidden md:flex flex-wrap items-center gap-2 lg:gap-3">
            <button
              type="button"
              onClick={() => openQuoteModal("Security Guard")}
              className="font-bold text-[#0e1c5c] hover:text-[#21a9e1] transition cursor-pointer"
            >
              {t.topBar.requestQuote}
            </button>
            <span className="text-slate-300">|</span>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#2bab1c] px-2.5 py-1 text-[11px] font-bold text-white shadow-2xs hover:bg-emerald-700 transition"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {t.topBar.whatsapp}
            </a>
            <a
              href={COMPANY.mobileTel}
              className="hidden xl:inline-flex items-center gap-1 rounded border border-[#0174be] bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0e1c5c] hover:bg-[#0174be] hover:text-white transition"
            >
              <PhoneCall className="h-3 w-3" />
              {t.topBar.connectWithUs}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-[#0174be]"
            >
              <Mail className="h-3.5 w-3.5 text-[#0174be]" />
              {COMPANY.email}
            </a>
            <a
              href={COMPANY.mobileTel}
              className="inline-flex items-center gap-1 font-bold text-[#0e1c5c] hover:text-[#21a9e1]"
            >
              <Phone className="h-3.5 w-3.5 text-[#21a9e1]" />
              {COMPANY.phoneLandline} / {COMPANY.mobileDisplay}
            </a>
            <button
              type="button"
              onClick={() => openQuoteModal("Security Guard")}
              className="rounded bg-[#21a9e1] px-3 py-1.5 text-[11px] font-bold tracking-wider text-white uppercase shadow hover:bg-[#0e1c5c] transition cursor-pointer"
            >
              {t.topBar.getStarted}
            </button>
          </div>
        </div>
      </div>

      {/* Main Logo + Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-2 lg:py-0">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 py-1 shrink-0 group">
          <img
            src={assetUrl("/images/spearhead-logo.png")}
            alt="Spearhead Security Service Emblem"
            className={`object-contain transition-all duration-300 ${
              scrolled ? "h-12 w-12" : "h-14 w-14 sm:h-16 sm:w-16"
            }`}
          />
          <div className="leading-tight">
            <div className="text-sm sm:text-base lg:text-[17px] font-extrabold tracking-tight text-[#0e1c5c] group-hover:text-[#0174be] transition">
              SPEARHEAD SECURITY SERVICE
            </div>
            <div className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              {ui.brandSubline}
            </div>
          </div>
        </Link>

        {/* Desktop 10-Link Navbar */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          <NavLink href="/" active={pathname === "/"} label={t.nav.home} />
          <NavLink href="/about-us" active={pathname.startsWith("/about-us")} label={t.nav.about} />

          {/* Security Services Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("security")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/security-services"
              className={`inline-flex items-center gap-1 px-2.5 py-5 text-[13px] font-semibold transition ${
                pathname.startsWith("/security-services")
                  ? "text-[#0174be]"
                  : "text-slate-800 hover:text-[#0174be]"
              }`}
            >
              {t.nav.securityServices}
              <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            {openDropdown === "security" && (
              <div className="nav-dropdown-anim absolute left-0 top-full z-50 w-[520px] rounded-b-md border-t-4 border-[#0e1c5c] bg-[#e2eff4] p-4 shadow-2xl">
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {SECURITY_SERVICES.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/security-services/${srv.slug}`}
                      className="rounded px-2.5 py-1.5 text-xs font-medium text-[#0e1c5c] hover:bg-[#0e1c5c] hover:text-white transition"
                    >
                      {getLocalizedService(srv.slug, lang, srv.title, srv.shortDesc).title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Facility Service Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("facility")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/facility-service"
              className={`inline-flex items-center gap-1 px-2.5 py-5 text-[13px] font-semibold transition ${
                pathname.startsWith("/facility-service")
                  ? "text-[#0174be]"
                  : "text-slate-800 hover:text-[#0174be]"
              }`}
            >
              {t.nav.facilityService}
              <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            {openDropdown === "facility" && (
              <div className="nav-dropdown-anim absolute left-0 top-full z-50 w-56 rounded-b-md border-t-4 border-[#0d5202] bg-[#e2eff4] p-2 shadow-xl">
                {FACILITY_SERVICES.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/facility-service/${srv.slug}`}
                    className="block rounded px-3 py-2 text-xs font-medium text-[#0e1c5c] hover:bg-[#0d5202] hover:text-white transition"
                  >
                    {getLocalizedService(srv.slug, lang, srv.title, srv.shortDesc).title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Manpower Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("manpower")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/manpower-service"
              className={`inline-flex items-center gap-1 px-2.5 py-5 text-[13px] font-semibold transition ${
                pathname.startsWith("/manpower-service")
                  ? "text-[#0174be]"
                  : "text-slate-800 hover:text-[#0174be]"
              }`}
            >
              {t.nav.manpowerServices}
              <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            {openDropdown === "manpower" && (
              <div className="nav-dropdown-anim absolute left-0 top-full z-50 w-60 rounded-b-md border-t-4 border-[#0e1c5c] bg-[#e2eff4] p-2 shadow-xl">
                {MANPOWER_SERVICES.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/manpower-service/${srv.slug}`}
                    className="block rounded px-3 py-2 text-xs font-medium text-[#0e1c5c] hover:bg-[#0e1c5c] hover:text-white transition"
                  >
                    {getLocalizedService(srv.slug, lang, srv.title, srv.shortDesc).title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink href="/operation" active={pathname === "/operation"} label={t.nav.operation} />
          <NavLink href="/training" active={pathname === "/training"} label={t.nav.training} />
          <NavLink href="/why-us" active={pathname === "/why-us"} label={t.nav.whyUs} />
          <NavLink href="/clients" active={pathname === "/clients"} label={t.nav.clients} />
          <NavLink href="/contact-us" active={pathname === "/contact-us"} label={t.nav.contact} />
        </nav>

        {/* Mobile Quick Call + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={COMPANY.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Spearhead"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2bab1c] text-white shadow"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={COMPANY.mobileTel}
            aria-label="Call Spearhead"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#21a9e1] text-white shadow"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open Menu"
            className="flex h-10 w-10 items-center justify-center rounded border border-[#0e1c5c] text-[#0e1c5c]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Off-Canvas Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 lg:hidden" onClick={() => setMobileOpen(false)}>
          <div
            className="h-full w-72 overflow-y-auto bg-[#06134b] text-white shadow-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-2">
                <img src={assetUrl("/images/spearhead-logo.png")} alt="Logo" className="h-9 w-9 bg-white rounded p-0.5" />
                <span className="text-xs font-bold">SPEARHEAD SECURITY SERVICE</span>
              </div>
              <button type="button" onClick={() => setMobileOpen(false)} className="p-1 text-white">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Mobile Language Switcher */}
            <div className="mt-3 flex flex-wrap gap-1.5 border-b border-white/10 pb-3">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`rounded px-2.5 py-1 text-xs font-semibold ${
                    lang === opt.code ? "bg-[#408e01] text-white" : "bg-white/10 text-slate-200"
                  }`}
                >
                  {opt.native}
                </button>
              ))}
            </div>

            <div className="mt-3 space-y-1 text-sm">
              <Link href="/" className="block rounded px-3 py-2 hover:bg-white/10">
                {t.nav.home}
              </Link>
              <Link href="/about-us" className="block rounded px-3 py-2 hover:bg-white/10">
                {t.nav.about}
              </Link>

              {/* Security Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileSubmenu(mobileSubmenu === "sec" ? null : "sec")}
                  className="flex w-full items-center justify-between rounded px-3 py-2 hover:bg-white/10"
                >
                  <span>{t.nav.securityServices}</span>
                  <ChevronDown className={`h-4 w-4 transition ${mobileSubmenu === "sec" ? "rotate-180" : ""}`} />
                </button>
                {mobileSubmenu === "sec" && (
                  <div className="ml-3 space-y-1 border-l border-sky-400/40 pl-3 text-xs text-sky-200">
                    <Link href="/security-services" className="block py-1 font-semibold text-white">
                      All Security Services
                    </Link>
                    {SECURITY_SERVICES.map((s) => (
                      <Link key={s.slug} href={`/security-services/${s.slug}`} className="block py-1 hover:text-white">
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Facility Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileSubmenu(mobileSubmenu === "fac" ? null : "fac")}
                  className="flex w-full items-center justify-between rounded px-3 py-2 hover:bg-white/10"
                >
                  <span>{t.nav.facilityService}</span>
                  <ChevronDown className={`h-4 w-4 transition ${mobileSubmenu === "fac" ? "rotate-180" : ""}`} />
                </button>
                {mobileSubmenu === "fac" && (
                  <div className="ml-3 space-y-1 border-l border-emerald-400/40 pl-3 text-xs text-emerald-200">
                    {FACILITY_SERVICES.map((s) => (
                      <Link key={s.slug} href={`/facility-service/${s.slug}`} className="block py-1 hover:text-white">
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Manpower Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileSubmenu(mobileSubmenu === "man" ? null : "man")}
                  className="flex w-full items-center justify-between rounded px-3 py-2 hover:bg-white/10"
                >
                  <span>{t.nav.manpowerServices}</span>
                  <ChevronDown className={`h-4 w-4 transition ${mobileSubmenu === "man" ? "rotate-180" : ""}`} />
                </button>
                {mobileSubmenu === "man" && (
                  <div className="ml-3 space-y-1 border-l border-sky-400/40 pl-3 text-xs text-sky-200">
                    {MANPOWER_SERVICES.map((s) => (
                      <Link key={s.slug} href={`/manpower-service/${s.slug}`} className="block py-1 hover:text-white">
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/operation" className="block rounded px-3 py-2 hover:bg-white/10">
                {t.nav.operation}
              </Link>
              <Link href="/training" className="block rounded px-3 py-2 hover:bg-white/10">
                {t.nav.training}
              </Link>
              <Link href="/why-us" className="block rounded px-3 py-2 hover:bg-white/10">
                {t.nav.whyUs}
              </Link>
              <Link href="/clients" className="block rounded px-3 py-2 hover:bg-white/10">
                {t.nav.clients}
              </Link>
              <Link href="/career" className="block rounded px-3 py-2 hover:bg-white/10">
                {ui.careerMenu}
              </Link>
              <Link href="/contact-us" className="block rounded px-3 py-2 hover:bg-white/10">
                {t.nav.contact}
              </Link>
            </div>

            <div className="mt-5 space-y-2 border-t border-white/15 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openQuoteModal("Security Guard");
                }}
                className="w-full rounded bg-[#21a9e1] py-2.5 text-xs font-bold uppercase text-white"
              >
                {t.topBar.requestQuote}
              </button>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded bg-[#2bab1c] py-2.5 text-xs font-bold uppercase text-white"
              >
                <MessageCircle className="h-4 w-4" />
                {t.topBar.whatsapp}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={`px-2 xl:px-2.5 py-5 text-[13px] font-semibold transition whitespace-nowrap ${
        active
          ? "text-[#0174be] border-b-2 border-[#0174be]"
          : "text-slate-800 hover:text-[#0174be]"
      }`}
    >
      {label}
    </Link>
  );
}
