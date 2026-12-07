"use client";

import React, { useEffect, useState } from "react";
import {
  Award,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Users,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useApp, type VideoMode } from "@/context/LanguageContext";
import { COMPANY } from "@/data/company";
import { assetUrl } from "@/lib/asset";

interface Scene {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  statValue?: string;
  statLabel?: string;
  image: string;
  bullets?: string[];
}

const DECKS: Record<Exclude<VideoMode, null>, Scene[]> = {
  corporate: [
    {
      id: 1,
      tag: "CORPORATE AV • EST. 2014",
      title: "SPEARHEAD SECURITY SERVICE",
      subtitle: "Vigilance • Discipline • Trust Since 2014 — Headquartered in Jaysingpur (Kolhapur), Protecting Enterprises Across Maharashtra, Goa & Karnataka.",
      statValue: "12+ YRS",
      statLabel: "Trusted Operational Excellence",
      image: "/images/hero-guard.jpg",
    },
    {
      id: 2,
      tag: "STATUTORY STRENGTH",
      title: "100% PASARA & LABOUR COMPLIANT",
      subtitle: "Licensed under PASARA Act 2007 (PSA/L/15/MH/2022/JAN/3/1499) with full EPFO (PF), ESIC, GST, Contract Labour & UDYAM registrations.",
      statValue: "100%",
      statLabel: "Audit-Ready Documentation",
      image: "/images/hero-team.jpg",
      bullets: ["PASARA Act 2007 Licensed", "Monthly PF & ESIC Challans", "Police-Verified Personnel"],
    },
    {
      id: 3,
      tag: "SCALE & FOOTPRINT",
      title: "2000+ TRAINED MANPOWER • 190+ CLIENTS",
      subtitle: "Active hubs in Kolhapur, Sangli, Pune, Mumbai, Goa & Belagavi safeguarding leading factories, hospitals, banks, and universities.",
      statValue: "190+",
      statLabel: "Industrial & Institutional Clients",
      image: "/images/service-industrial.jpg",
    },
    {
      id: 4,
      tag: "TRAINING & READINESS",
      title: "DRILLED FOR REAL EMERGENCIES",
      subtitle: "Every guard completes gate-control, fire-hose drill, first aid, weighbridge inspection, and courteous visitor-handling modules.",
      statValue: "24×7",
      statLabel: "Surprise Night Supervision",
      image: "/images/training-drill.jpg",
    },
    {
      id: 5,
      tag: "ALL-IN-ONE PARTNER",
      title: "ARMED, CIVILIAN, LADY GUARDS & FACILITY",
      subtitle: "From Armed Bank Guards, Ex-Servicemen & VIP Bouncers to Housekeeping Teams and Skilled/Unskilled Industrial Manpower.",
      statValue: "4 VERTICALS",
      statLabel: "Security • Armed • Facility • Manpower",
      image: "/images/lady-guard.jpg",
    },
    {
      id: 6,
      tag: "PARTNER WITH US",
      title: "BOOK YOUR FREE SITE SECURITY SURVEY",
      subtitle: `Call ${COMPANY.phoneLandline} or ${COMPANY.mobileDisplay} • Email ${COMPANY.email}`,
      statValue: "48 HRS",
      statLabel: "Rapid Deployment & Resolution",
      image: "/images/service-armed.jpg",
    },
  ],
  intro: [
    {
      id: 1,
      tag: "INTRODUCTION FILM",
      title: "WHO WE ARE — SPEARHEAD SECURITY",
      subtitle: "Founded in 2014 in Jaysingpur (Dist. Kolhapur), Spearhead Security Service delivers disciplined manned guarding and facility solutions.",
      statValue: "SINCE 2014",
      statLabel: "Proprietorship Built on Integrity",
      image: "/images/hero-team.jpg",
    },
    {
      id: 2,
      tag: "OUR CORE VALUES",
      title: "VIGILANCE • DISCIPLINE • TRUST",
      subtitle: "Serving Government, Semi-Government, MIDC Manufacturing, Healthcare, Banking, and University campuses.",
      statValue: "2000+",
      statLabel: "Active Guards & Facility Staff",
      image: "/images/hero-guard.jpg",
    },
    {
      id: 3,
      tag: "SECTOR LEADERSHIP",
      title: "190+ CLIENTS ACROSS 6 HUBS",
      subtitle: "Trusted by Kirloskar Oil Engines, Unichem Labs, Grasim, Supreme Industries, Astral, Dalmia Sugar, and Sanjay Ghodawat University.",
      statValue: "6 HUBS",
      statLabel: "Kolhapur • Sangli • Pune • Mumbai • Goa • Belagavi",
      image: "/images/service-industrial.jpg",
    },
    {
      id: 4,
      tag: "GET IN TOUCH",
      title: "EXPERIENCE ZERO-GAP PROTECTION",
      subtitle: `Connect with our Head Office today at ${COMPANY.mobileDisplay} or ${COMPANY.email}.`,
      statValue: "96%",
      statLabel: "Client Retention Rate",
      image: "/images/service-facility.jpg",
    },
  ],
  switch: [
    {
      id: 1,
      tag: "WHY SWITCH TO SPEARHEAD?",
      title: "TIRED OF SLEEPING GUARDS & ABSENTEEISM?",
      subtitle: "Most agencies leave factory gates vulnerable during night shifts or fail statutory PF/ESIC audits.",
      statValue: "0% GAP",
      statLabel: "Guaranteed Shift Reliever Backup",
      image: "/images/service-industrial.jpg",
    },
    {
      id: 2,
      tag: "THE SPEARHEAD DIFFERENCE",
      title: "FIELD OFFICERS ON SURPRISE NIGHT PATROL",
      subtitle: "Our Area Supervisors inspect sites unexpectedly at night, audit material registers, and resolve issues within 48 hours.",
      statValue: "24×7",
      statLabel: "Active Field Command",
      image: "/images/training-drill.jpg",
    },
    {
      id: 3,
      tag: "SINGLE-WINDOW SAVINGS",
      title: "SECURITY + HOUSEKEEPING + LABOUR",
      subtitle: "Consolidate Security Guards, Lady Guards, Armed Guards, and Housekeeping under one compliant 1st-to-30th invoice.",
      statValue: "08h / 12h",
      statLabel: "Flexible Duty Shifts",
      image: "/images/service-manpower.jpg",
    },
    {
      id: 4,
      tag: "MAKE THE SWITCH TODAY",
      title: "FREE ON-SITE RISK AUDIT & QUOTATION",
      subtitle: "Invite our Senior Security Officer for a complimentary vulnerability survey of your premises.",
      statValue: "100%",
      statLabel: "PASARA & Statutory Peace of Mind",
      image: "/images/service-bouncer.jpg",
    },
  ],
};

interface PlayerProps {
  mode?: Exclude<VideoMode, null>;
  inline?: boolean;
}

export function CorporateAVPlayer({ mode = "corporate", inline = false }: PlayerProps) {
  const { openQuoteModal, closeVideoModal } = useApp();
  const [activeMode, setActiveMode] = useState<Exclude<VideoMode, null>>(mode);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const scenes = DECKS[activeMode];
  const current = scenes[sceneIdx] || scenes[0];

  useEffect(() => {
    setActiveMode(mode);
    setSceneIdx(0);
    setProgress(0);
    setPlaying(true);
  }, [mode]);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setSceneIdx((idx) => (idx + 1) % scenes.length);
          return 0;
        }
        return prev + 2;
      });
    }, 110);
    return () => clearInterval(interval);
  }, [playing, scenes.length]);

  const playChime = () => {
    if (muted || typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch {
      // audio optional
    }
  };

  const goScene = (idx: number) => {
    setSceneIdx((idx + scenes.length) % scenes.length);
    setProgress(0);
    playChime();
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#06134b] shadow-2xl text-white">
      {/* Mode Selector Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#040d33] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <img
            src={assetUrl("/images/spearhead-logo.png")}
            alt="Spearhead Shield"
            className="h-7 w-7 rounded bg-white p-0.5 object-contain"
          />
          <span className="text-xs font-bold tracking-wider text-sky-300 uppercase">
            Spearhead Corporate AV Studio
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(["corporate", "intro", "switch"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setActiveMode(m);
                setSceneIdx(0);
                setProgress(0);
                setPlaying(true);
              }}
              className={`rounded px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                activeMode === m
                  ? "bg-[#21a9e1] text-white"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              {m === "corporate" ? "Corporate AV" : m === "intro" ? "Introduction" : "Switch to Spearhead"}
            </button>
          ))}
        </div>
      </div>

      {/* Main 16:9 Animated Viewport */}
      <div className={`relative w-full overflow-hidden bg-slate-950 ${inline ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-video"}`}>
        {/* Animated Background Image with Ken Burns */}
        <img
          key={`${activeMode}-${current.id}`}
          src={assetUrl(current.image)}
          alt={current.title}
          className="h-full w-full object-cover opacity-45 animate-kenburns"
        />

        {/* Brand Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06134b]/95 via-[#0e1c5c]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040d33] via-transparent to-black/30" />

        {/* Animated Shield Watermark Corner */}
        <div className="absolute right-4 top-4 hidden sm:flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-semibold tracking-wider text-white">
            SCENE {sceneIdx + 1} / {scenes.length}
          </span>
        </div>

        {/* Scene Content */}
        <div className="absolute inset-0 flex flex-col justify-center p-5 sm:p-8 md:p-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded bg-[#21a9e1]/20 border border-[#21a9e1]/50 px-2.5 py-1 text-[10px] sm:text-xs font-bold tracking-widest text-sky-300 uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
              {current.tag}
            </span>

            <h3 className="mt-2.5 text-xl sm:text-3xl md:text-4xl font-extrabold leading-tight tracking-tight text-white drop-shadow">
              {current.title}
            </h3>

            <p className="mt-2.5 text-xs sm:text-sm md:text-base leading-relaxed text-slate-200 max-w-xl">
              {current.subtitle}
            </p>

            {current.bullets && (
              <div className="mt-3 flex flex-wrap gap-2">
                {current.bullets.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300"
                  >
                    <CheckCircle2 className="h-3 w-3" /> {b}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {current.statValue && (
                <div className="flex items-center gap-2.5 rounded-lg border border-amber-400/40 bg-white/10 px-3.5 py-2 backdrop-blur-sm">
                  <Award className="h-5 w-5 text-amber-400 shrink-0" />
                  <div>
                    <div className="text-base sm:text-xl font-extrabold text-amber-300 leading-none">
                      {current.statValue}
                    </div>
                    <div className="text-[10px] sm:text-xs text-slate-200 mt-0.5">{current.statLabel}</div>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  if (!inline) closeVideoModal();
                  openQuoteModal("Security Guard");
                }}
                className="rounded bg-[#21a9e1] px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-lg hover:bg-amber-500 transition cursor-pointer"
              >
                Request Free Survey
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Player Controls */}
      <div className="bg-[#040d33] px-4 py-3">
        {/* Progress bar */}
        <div className="mb-2.5 grid grid-cols-6 gap-1.5">
          {scenes.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goScene(idx)}
              aria-label={`Jump to scene ${idx + 1}`}
              className="h-1.5 overflow-hidden rounded-full bg-white/15 cursor-pointer"
            >
              <div
                className="h-full bg-[#21a9e1] transition-all duration-100"
                style={{
                  width: idx < sceneIdx ? "100%" : idx === sceneIdx ? `${progress}%` : "0%",
                }}
              />
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 font-semibold hover:bg-[#21a9e1] transition cursor-pointer"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={() => goScene(sceneIdx - 1)}
              className="rounded bg-white/10 p-1.5 hover:bg-white/20 transition cursor-pointer"
              title="Previous Scene"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goScene(sceneIdx + 1)}
              className="rounded bg-white/10 p-1.5 hover:bg-white/20 transition cursor-pointer"
              title="Next Scene"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goScene(0)}
              className="rounded bg-white/10 p-1.5 hover:bg-white/20 transition cursor-pointer"
              title="Restart Presentation"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-3 text-slate-300">
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px]">
              <Building2 className="h-3.5 w-3.5 text-sky-400" /> 190+ Clients
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px]">
              <Users className="h-3.5 w-3.5 text-emerald-400" /> 2000+ Manpower
            </span>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="inline-flex items-center gap-1 rounded bg-white/10 px-2.5 py-1 hover:bg-white/20 transition cursor-pointer"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-sky-300" />}
              <span className="text-[11px]">{muted ? "Muted" : "Chime On"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CorporateAVModal() {
  const { videoModalMode, closeVideoModal } = useApp();

  if (!videoModalMode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 sm:p-6 backdrop-blur-sm"
      onClick={closeVideoModal}
    >
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={closeVideoModal}
          aria-label="Close Video Player"
          className="absolute -right-2 -top-2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0e1c5c] shadow-lg hover:bg-rose-600 hover:text-white transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
        <CorporateAVPlayer mode={videoModalMode} />
      </div>
    </div>
  );
}
