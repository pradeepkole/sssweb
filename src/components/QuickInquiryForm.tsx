"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { useApp } from "@/context/LanguageContext";
import { COMPANY } from "@/data/company";
import { UI_COMMON_BY_LANG } from "@/data/localizedContent";
import { ALL_SERVICES } from "@/data/services";
import { getLocalizedService } from "@/data/localizedServices";

interface QuickInquiryFormProps {
  defaultService?: string;
  compact?: boolean;
  onSuccessClose?: () => void;
}

const SERVICE_CHOICES = [
  "Security Guard",
  "Armed Guard",
  "Ex-Servicemen Guard",
  "Lady Security Guard",
  "Industrial & Factory Security",
  "Hospital Security",
  "Bank & Finance Security",
  "School & University Security",
  "Bouncer & Bodyguard",
  "Event Security",
  "Housekeeping Services",
  "Office Boy / Pantry Staff",
  "Skilled & Unskilled Labour",
];

export default function QuickInquiryForm({
  defaultService = "Security Guard",
  compact = false,
  onSuccessClose,
}: QuickInquiryFormProps) {
  const { lang, t } = useApp();
  const ui = UI_COMMON_BY_LANG[lang];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Kolhapur / Jaysingpur");
  const [team, setTeam] = useState<"Sales Team" | "HR Team">("Sales Team");
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const buildWhatsAppLink = () => {
    const text = [
      `Hello Spearhead Security Service,`,
      `*New Inquiry (${team})*`,
      `Name/Company: ${name || "N/A"}`,
      `Phone: ${phone || "N/A"}`,
      `Email: ${email || "N/A"}`,
      `City/Location: ${city}`,
      `Service: ${service}`,
      message ? `Notes: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `https://api.whatsapp.com/send?phone=${COMPANY.mobileRaw}&text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch(`https://formsubmit.co/ajax/${COMPANY.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Spearhead Website Inquiry (${team}) - ${name}`,
          Name: name,
          Phone: phone,
          Email: email,
          City: city,
          Department: team,
          Service: service,
          Message: message || "Requested site survey / quotation",
        }),
      });
    } catch {
      // Fallback gracefully if offline or blocked in local demo
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-lg bg-white p-6 text-center shadow-lg border border-sky-200">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h4 className="text-lg font-bold text-[#0e1c5c]">{t.quickForm.successTitle}</h4>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">{t.quickForm.successDesc}</p>
        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded bg-[#2bab1c] px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-emerald-700 transition"
          >
            <MessageCircle className="h-4 w-4" />
            {t.quickForm.whatsappBtn}
          </a>
          <a
            href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Inquiry from ${name} - ${service}`)}&body=${encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nCity: ${city}\nService: ${service}\nMessage: ${message}`)}`}
            className="inline-flex items-center justify-center gap-2 rounded bg-[#0e1c5c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#21a9e1] transition"
          >
            <Mail className="h-4 w-4" />
            Open Email App ({COMPANY.email})
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              if (onSuccessClose) onSuccessClose();
            }}
            className="mt-1 text-xs font-medium text-slate-500 underline hover:text-[#0e1c5c]"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md bg-white shadow-[0_8px_30px_rgba(14,28,92,0.16)] border border-slate-200">
      <div className="bg-[#0e1c5c] px-5 py-3.5 text-center">
        <h3 className="text-lg font-bold tracking-wide text-white uppercase">{t.quickForm.header}</h3>
        <p className="text-[11px] text-sky-200 mt-0.5">
          {ui.formDirectTo} {COMPANY.email} & WhatsApp {COMPANY.mobileDisplay}
        </p>
      </div>
      <form onSubmit={handleSubmit} className={compact ? "space-y-2.5 p-4" : "space-y-3 p-5"}>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.quickForm.namePlaceholder}
          className="w-full rounded border border-slate-300 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#21a9e1] focus:outline-none focus:ring-1 focus:ring-[#21a9e1]"
        />
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.quickForm.phonePlaceholder}
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#21a9e1] focus:outline-none focus:ring-1 focus:ring-[#21a9e1]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.quickForm.emailPlaceholder}
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#21a9e1] focus:outline-none focus:ring-1 focus:ring-[#21a9e1]"
          />
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              {t.quickForm.serviceLabel}
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-[#21a9e1] focus:outline-none"
            >
              {ALL_SERVICES.slice(0, 14).map((item) => (
                <option key={item.slug} value={item.title}>
                  {getLocalizedService(item.slug, lang, item.title, item.shortDesc).title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              {ui.formCityLabel}
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-[#21a9e1] focus:outline-none"
            >
              <option>Kolhapur / Jaysingpur</option>
              <option>Sangli / Miraj / Kupwad</option>
              <option>Pune</option>
              <option>Mumbai / Boisar</option>
              <option>Goa</option>
              <option>Belagavi / Hubballi</option>
              <option>Other Location</option>
            </select>
          </div>
        </div>

        <div>
          <span className="mb-1 block text-[11px] font-semibold text-slate-600">
            {t.quickForm.connectWithLabel}
          </span>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center gap-2 rounded border border-slate-200 px-2.5 py-1.5 text-xs hover:bg-sky-50">
              <input
                type="radio"
                name="connect_team"
                checked={team === "Sales Team"}
                onChange={() => setTeam("Sales Team")}
                className="accent-[#0e1c5c]"
              />
              <span className="font-medium text-slate-700">{t.quickForm.salesOption}</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded border border-slate-200 px-2.5 py-1.5 text-xs hover:bg-sky-50">
              <input
                type="radio"
                name="connect_team"
                checked={team === "HR Team"}
                onChange={() => setTeam("HR Team")}
                className="accent-[#0e1c5c]"
              />
              <span className="font-medium text-slate-700">{t.quickForm.hrOption}</span>
            </label>
          </div>
        </div>

        {!compact && (
          <textarea
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={ui.formMessagePlaceholder}
            className="w-full rounded border border-slate-300 px-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#21a9e1] focus:outline-none"
          />
        )}

        <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-1.5 rounded bg-[#21a9e1] px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow hover:bg-[#0e1c5c] transition disabled:opacity-60 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            {submitting ? "Sending..." : t.quickForm.submitBtn}
          </button>
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded bg-[#2bab1c] px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow hover:bg-emerald-700 transition"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {t.quickForm.whatsappBtn}
          </a>
        </div>

        <div className="border-t border-slate-100 pt-2 text-center">
          <Link
            href="/career"
            className="text-[11px] font-semibold text-[#0174be] hover:text-[#0e1c5c] hover:underline"
          >
            {t.quickForm.careerLink}
          </Link>
        </div>
      </form>
    </div>
  );
}
