"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileDown,
  PhoneCall,
  PlayCircle,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useApp } from "@/context/LanguageContext";
import QuickInquiryForm from "@/components/QuickInquiryForm";
import { CorporateAVPlayer } from "@/components/CorporateAVPlayer";
import {
  COMPANY,
  CONCERNS_LIST,
  SAMPLE_TESTIMONIALS,
  WHY_CHOOSE_POINTS,
} from "@/data/company";
import { FEATURED_CLIENT_LOGOS } from "@/data/clients";
import {
  FACILITY_SERVICES,
  MANPOWER_SERVICES,
  SECURITY_SERVICES,
} from "@/data/services";
import { assetUrl } from "@/lib/asset";

export default function HomePage() {
  const { t, openQuoteModal, openVideoModal } = useApp();
  const [heroIdx, setHeroIdx] = useState(0);
  const [concernIdx, setConcernIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const group1 = SECURITY_SERVICES.filter((s) => s.group === "personnel");
  const group2 = SECURITY_SERVICES.filter((s) => s.group === "vertical");

  useEffect(() => {
    const heroTimer = setInterval(() => setHeroIdx((p) => (p + 1) % 2), 6000);
    const concernTimer = setInterval(
      () => setConcernIdx((p) => (p + 1) % CONCERNS_LIST.length),
      4200
    );
    const testTimer = setInterval(
      () => setTestimonialIdx((p) => (p + 1) % SAMPLE_TESTIMONIALS.length),
      6500
    );
    return () => {
      clearInterval(heroTimer);
      clearInterval(concernTimer);
      clearInterval(testTimer);
    };
  }, []);

  const heroSlides = [
    {
      image: "/images/hero-guard.jpg",
      overline: t.hero.slide1Overline,
      title: t.hero.slide1Title,
      ctaText: t.hero.slide1Cta,
      onCta: () => openQuoteModal("Security Guard"),
    },
    {
      image: "/images/hero-team.jpg",
      overline: t.hero.slide2Overline,
      title: t.hero.slide2Title,
      ctaText: t.hero.slide2Cta,
      onCta: () => {
        const el = document.getElementById("security-grid");
        el?.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];

  const activeSlide = heroSlides[heroIdx];
  const activeTestimonial = SAMPLE_TESTIMONIALS[testimonialIdx];

  return (
    <div className="w-full">
      {/* 2. HERO BANNER SLIDER */}
      <section className="relative h-[430px] sm:h-[490px] lg:h-[520px] w-full overflow-hidden bg-[#06134b]">
        {heroSlides.map((slide, idx) => (
          <img
            key={slide.image}
            src={assetUrl(slide.image)}
            alt={slide.title}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
              idx === heroIdx ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06134b]/90 via-[#0e1c5c]/65 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6">
          <div className="max-w-2xl text-white">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/50 bg-[#0e1c5c]/80 px-3.5 py-1 text-[11px] sm:text-xs font-bold tracking-widest text-sky-300 uppercase backdrop-blur-xs">
              <ShieldCheck className="h-4 w-4 text-amber-400" />
              {activeSlide.overline}
            </div>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight drop-shadow-md">
              {activeSlide.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-xl">
              {COMPANY.name} — {COMPANY.tagline}. Serving Kolhapur, Sangli, Pune, Mumbai, Goa & Belagavi.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={COMPANY.mobileTel}
                className="inline-flex items-center gap-2 rounded bg-[#21a9e1] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-lg hover:bg-white hover:text-[#0e1c5c] transition"
              >
                <PhoneCall className="h-4 w-4" />
                {t.hero.callLabel} {COMPANY.mobileDisplay}
              </a>
              <button
                type="button"
                onClick={activeSlide.onCta}
                className="inline-flex items-center gap-2 rounded border-2 border-white bg-[#0e1c5c]/70 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white hover:text-[#0e1c5c] transition cursor-pointer"
              >
                {activeSlide.ctaText}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Controls & Dots */}
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setHeroIdx(idx)}
              aria-label={`Hero slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === heroIdx ? "w-8 bg-[#21a9e1]" : "w-2.5 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 3. QUICK CONTACT FORM + WELCOME SECTION */}
      <section className="relative bg-[#f7f7f7] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left 5 cols: Quick Contact Card */}
            <div className="lg:col-span-5">
              <QuickInquiryForm />
            </div>

            {/* Right 7 cols: Welcome to Spearhead */}
            <div className="lg:col-span-7 lg:pl-4">
              <div className="mid-title">
                <span className="text-xs font-bold tracking-widest text-[#0174be] uppercase">
                  {t.welcome.subtitle}
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0e1c5c]">
                  {t.welcome.title}
                </h2>
              </div>

              <div className="mt-5 space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                <p>{t.welcome.p1}</p>
                <p>{t.welcome.p2}</p>
                <p>{t.welcome.p3}</p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[t.welcome.badge1, t.welcome.badge2, t.welcome.badge3].map((badge) => (
                  <div
                    key={badge}
                    className="flex items-center gap-2 rounded-md border border-sky-200 bg-white px-3 py-2.5 shadow-2xs"
                  >
                    <ShieldCheck className="h-5 w-5 text-[#0174be] shrink-0" />
                    <span className="text-xs font-bold text-[#0e1c5c]">{badge}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link href="/about-us" className="btn-arrow-navy">
                  {t.welcome.readMore}
                </Link>
                <Link
                  href="/about-us#compliance"
                  className="text-xs font-bold text-[#0174be] underline underline-offset-4 hover:text-[#0e1c5c]"
                >
                  View PASARA & Statutory Registrations →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STATS / COUNTERS BAR (5 Equal Columns) */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {t.stats.map((stat) => (
              <div key={stat.label} className="px-4 py-7 text-center hover:bg-sky-50/50 transition">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0e1c5c]">{stat.value}</div>
                <div className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECURITY SERVICES GRID (Group 1: 8 Cards -> Grey Divider -> Group 2: 8 Cards) */}
      <section id="security-grid" className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0e1c5c] uppercase">
              {t.sections.securityTitle}
            </h2>
            <div className="mx-auto mt-2 h-1 w-20 rounded bg-[#21a9e1]" />
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.sections.securityIntro}
            </p>
          </div>

          {/* Group 1: 8 Personnel & Specialized Security Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {group1.map((srv) => (
              <Link key={srv.slug} href={`/security-services/${srv.slug}`} className="service-card group overflow-hidden flex flex-col">
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={assetUrl(srv.image)}
                    alt={srv.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06134b]/95 via-[#06134b]/60 to-transparent p-3.5 pt-10">
                    <h3 className="text-sm font-bold tracking-wide text-white uppercase">{srv.title}</h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <p className="text-xs leading-relaxed text-slate-600 line-clamp-3">{srv.shortDesc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0174be] group-hover:text-[#0e1c5c]">
                    Explore Service <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Dark Grey Divider Banner with Downward Arrow */}
          <div className="relative my-10 rounded-md bg-[#626262] px-6 py-5 text-center text-white shadow-md">
            <p className="text-sm sm:text-base font-semibold tracking-wide">{t.sections.dividerBanner}</p>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 border-x-[14px] border-t-[14px] border-x-transparent border-t-[#626262]" />
          </div>

          {/* Group 2: 8 Industry Vertical Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {group2.map((srv) => (
              <Link key={srv.slug} href={`/security-services/${srv.slug}`} className="service-card group overflow-hidden flex flex-col">
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={assetUrl(srv.image)}
                    alt={srv.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06134b]/95 via-[#06134b]/60 to-transparent p-3.5 pt-10">
                    <h3 className="text-sm font-bold tracking-wide text-white uppercase">{srv.title}</h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <p className="text-xs leading-relaxed text-slate-600 line-clamp-3">{srv.shortDesc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0174be] group-hover:text-[#0e1c5c]">
                    Explore Sector <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FACILITY MANAGEMENT SERVICE (Deep Green #0d5202 Band + Light Green #89d96a Cards) */}
      <section className="bg-[#0d5202] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
              {t.sections.facilityTitle}
            </h2>
            <div className="mx-auto mt-2 h-1 w-20 rounded bg-[#89d96a]" />
            <p className="mt-4 text-sm sm:text-base text-emerald-100 leading-relaxed">
              {t.sections.facilityIntro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FACILITY_SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                href={`/facility-service/${srv.slug}`}
                className="group overflow-hidden rounded-lg bg-[#89d96a] text-slate-900 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl flex flex-col"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <img
                    src={assetUrl(srv.image)}
                    alt={srv.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d5202]/95 to-transparent p-3.5 pt-8">
                    <h3 className="text-base font-extrabold text-white uppercase">{srv.title}</h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-xs sm:text-sm font-medium leading-relaxed text-slate-900">
                    {srv.shortDesc}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#0d5202]">
                    View Details <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MANPOWER SERVICES (Dark Navy #0e1c5c Band + 3 Cards) */}
      <section className="bg-[#0e1c5c] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
              {t.sections.manpowerTitle}
            </h2>
            <div className="mx-auto mt-2 h-1 w-20 rounded bg-[#21a9e1]" />
            <p className="mt-4 text-sm sm:text-base text-sky-100 leading-relaxed">
              {t.sections.manpowerIntro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MANPOWER_SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                href={`/manpower-service/${srv.slug}`}
                className="service-card group overflow-hidden text-slate-800 flex flex-col"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <img
                    src={assetUrl(srv.image)}
                    alt={srv.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06134b]/95 to-transparent p-3.5 pt-8">
                    <h3 className="text-base font-bold text-white uppercase">{srv.title}</h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600">{srv.shortDesc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0174be]">
                    Explore Manpower <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TRAINING SPLIT SECTION */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mid-title">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e1c5c] uppercase">
                  {t.sections.trainingTitle}
                </h2>
              </div>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-700">
                {t.sections.trainingDesc}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs font-semibold text-[#0e1c5c]">
                <div className="rounded bg-sky-50 p-3 border border-sky-100">✓ Fire Safety & Hose Drill</div>
                <div className="rounded bg-sky-50 p-3 border border-sky-100">✓ Gate & Challan Auditing</div>
                <div className="rounded bg-sky-50 p-3 border border-sky-100">✓ Visitor Etiquette & Frisking</div>
                <div className="rounded bg-sky-50 p-3 border border-sky-100">✓ Emergency First Aid & Evacuation</div>
              </div>
              <div className="mt-6">
                <Link href="/training" className="btn-arrow-grey">
                  {t.sections.readMore}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative h-72 w-72 sm:h-96 sm:w-96 overflow-hidden rounded-full border-8 border-[#e2eff4] shadow-2xl">
                <img
                  src={assetUrl("/images/training-drill.jpg")}
                  alt="Spearhead Security Guard Fire & Parade Training"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. COMPARISON SECTION: MANY CONCERNS vs ONE SOLUTION */}
      <section className="bg-gradient-to-b from-[#eef4f8] to-[#dfe9f2] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-[#0e1c5c] uppercase">
            {t.sections.hireHeading}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Many Concerns Card (Red-bordered rotating carousel) */}
            <div className="flex flex-col justify-between rounded-lg border-2 border-rose-500 bg-white p-6 shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-rose-100 pb-3">
                  <span className="inline-flex items-center gap-2 text-base font-extrabold text-rose-600 uppercase">
                    <AlertCircle className="h-5 w-5" />
                    {t.sections.manyConcerns}
                  </span>
                  <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-700">
                    {concernIdx + 1} / {CONCERNS_LIST.length}
                  </span>
                </div>
                <p className="mt-6 min-h-[84px] text-base sm:text-lg font-semibold leading-relaxed text-slate-800">
                  “{CONCERNS_LIST[concernIdx]}”
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2">
                {CONCERNS_LIST.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setConcernIdx(i)}
                    aria-label={`Concern ${i + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === concernIdx ? "w-7 bg-rose-500" : "w-2 bg-rose-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* One Solution Card (Green-bordered) */}
            <div className="flex flex-col justify-between rounded-lg border-2 border-emerald-600 bg-white p-6 shadow-md">
              <div>
                <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
                  <span className="inline-flex items-center gap-2 text-base font-extrabold text-emerald-700 uppercase">
                    <CheckCircle2 className="h-5 w-5" />
                    {t.sections.oneSolution}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    SPEARHEAD GUARANTEE
                  </span>
                </div>
                <p className="mt-6 text-sm sm:text-base font-medium leading-relaxed text-slate-700">
                  {t.sections.oneSolutionText}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-emerald-700">
                <span className="rounded bg-emerald-50 px-2.5 py-1">✓ PASARA Licensed</span>
                <span className="rounded bg-emerald-50 px-2.5 py-1">✓ 24x7 Night Audit</span>
                <span className="rounded bg-emerald-50 px-2.5 py-1">✓ Instant Relievers</span>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="mb-3 text-sm sm:text-base font-semibold text-[#0e1c5c]">
              {t.sections.hirePrompt}
            </p>
            <button
              type="button"
              onClick={() => openQuoteModal("Security Guard")}
              className="btn-arrow-navy cursor-pointer"
            >
              {t.sections.requestQuoteBtn}
            </button>
          </div>
        </div>
      </section>

      {/* 10. WHY CHOOSE SPEARHEAD SPLIT SECTION */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative h-72 w-72 sm:h-96 sm:w-96 overflow-hidden rounded-full border-8 border-[#e2eff4] shadow-2xl">
                <img
                  src={assetUrl("/images/lady-guard.jpg")}
                  alt="Spearhead Lady Security Guard on Corporate Duty"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="mid-title">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e1c5c] uppercase">
                  {t.sections.whyUsTitle}
                </h2>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {WHY_CHOOSE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-[#21a9e1] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <Link href="/why-us" className="btn-arrow-navy">
                  {t.sections.readMore}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FEATURED INTERACTIVE ANIMATED CORPORATE AV PLAYER */}
      <section className="bg-[#f7f7f7] py-14 border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mb-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e1c5c] uppercase">
              {t.sections.videoTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t.sections.videoSubtitle}</p>
          </div>
          <CorporateAVPlayer mode="corporate" inline />
        </div>
      </section>

      {/* 12. TESTIMONIALS SECTION */}
      <section className="bg-slate-100 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e1c5c] uppercase">
              {t.sections.testimonialsTitle}
            </h2>
            <div className="mx-auto mt-2 h-1 w-20 rounded bg-[#21a9e1]" />
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left: Interactive Operational Spotlight Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl bg-[#0e1c5c] text-white shadow-xl">
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={assetUrl("/images/service-industrial.jpg")}
                    alt="Spearhead Operational Excellence"
                    className="h-full w-full object-cover opacity-75"
                  />
                  <div className="absolute inset-0 bg-[#06134b]/50 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => openVideoModal("intro")}
                      className="flex items-center gap-2 rounded-full bg-[#21a9e1] px-5 py-3 text-xs font-bold uppercase text-white shadow-2xl hover:bg-amber-500 transition cursor-pointer"
                    >
                      <PlayCircle className="h-5 w-5" />
                      Watch Client Story AV
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase">
                    <Award className="h-4 w-4" />
                    190+ Industrial & Institutional Installations
                  </div>
                  <p className="mt-2 text-xs text-slate-200 leading-relaxed">
                    Trusted by major foundries, textile clusters, multi-specialty hospitals, sugar factories, and universities since 2014.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Speech Bubble Carousel */}
            <div className="lg:col-span-7">
              <div className="speech-bubble rounded-xl bg-white p-6 sm:p-8 shadow-lg border border-slate-200">
                <div className="flex items-center justify-between">
                  <Quote className="h-9 w-9 text-[#21a9e1]/40" />
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm sm:text-base italic leading-relaxed text-slate-700">
                  “{activeTestimonial.quote}”
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pl-4">
                <div>
                  <div className="text-sm font-extrabold text-[#0e1c5c]">{activeTestimonial.author}</div>
                  <div className="text-xs font-medium text-slate-600">
                    {activeTestimonial.role} • {activeTestimonial.company}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialIdx(
                        (p) => (p - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length
                      )
                    }
                    aria-label="Previous testimonial"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0e1c5c] bg-white text-[#0e1c5c] hover:bg-[#0e1c5c] hover:text-white transition cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTestimonialIdx((p) => (p + 1) % SAMPLE_TESTIMONIALS.length)}
                    aria-label="Next testimonial"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0e1c5c] bg-white text-[#0e1c5c] hover:bg-[#0e1c5c] hover:text-white transition cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. CLIENTS LOGO CAROUSEL (190+ Real Clients Preview) */}
      <section className="bg-white py-14 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e1c5c] uppercase">
            {t.sections.clientsTitle}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">{t.sections.clientsSub}</p>
        </div>

        <div className="mt-8 overflow-hidden py-3">
          <div className="animate-marquee gap-5 px-4">
            {[...FEATURED_CLIENT_LOGOS, ...FEATURED_CLIENT_LOGOS].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex w-60 shrink-0 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3.5 shadow-[0_3px_12px_rgba(0,0,0,0.06)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0e1c5c] text-white">
                  <Building2 className="h-5 w-5 text-sky-300" />
                </div>
                <div className="min-w-0 text-left">
                  <div className="truncate text-xs font-bold text-[#0e1c5c]">{client.name}</div>
                  <div className="text-[11px] text-slate-500">
                    {client.location} • {client.sector}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/clients" className="btn-arrow-navy">
            {t.sections.viewAllClients}
          </Link>
        </div>
      </section>

      {/* 14. MEDIA & BROCHURE CTA STRIP */}
      <section className="border-t border-slate-200 bg-[#edf2f7] py-7">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 px-4">
          <button
            type="button"
            onClick={() => openVideoModal("intro")}
            className="inline-flex items-center gap-2 rounded bg-[#0e1c5c] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase shadow hover:bg-[#21a9e1] transition cursor-pointer"
          >
            <PlayCircle className="h-4 w-4" />
            {t.sections.introVideoBtn}
          </button>
          <button
            type="button"
            onClick={() => openVideoModal("switch")}
            className="inline-flex items-center gap-2 rounded bg-[#0e1c5c] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase shadow hover:bg-[#21a9e1] transition cursor-pointer"
          >
            <PlayCircle className="h-4 w-4" />
            {t.sections.switchBtn}
          </button>
          <button
            type="button"
            onClick={() => openVideoModal("corporate")}
            className="inline-flex items-center gap-2 rounded bg-[#0e1c5c] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase shadow hover:bg-[#21a9e1] transition cursor-pointer"
          >
            <PlayCircle className="h-4 w-4" />
            {t.sections.corpAvBtn}
          </button>
          <Link
            href="/brochure"
            className="inline-flex items-center gap-2 rounded bg-[#0174be] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase shadow hover:bg-[#0d5202] transition"
          >
            <FileDown className="h-4 w-4" />
            {t.sections.brochureBtn}
          </Link>
        </div>
      </section>
    </div>
  );
}
