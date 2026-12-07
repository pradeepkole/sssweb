"use client";

import React, { useState } from "react";
import { CheckCircle2, MessageCircle, Send, ShieldCheck } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { useApp } from "@/context/LanguageContext";
import { COMPANY } from "@/data/company";
import { INNER_COPY } from "@/data/localizedInnerPages";

const ROLES = [
  "Security Guard (Civilian)",
  "Ex-Servicemen Guard / Officer",
  "Armed Guard (Valid Arms Licence)",
  "Lady Security Guard",
  "Security Supervisor",
  "Housekeeping Supervisor / Boy / Lady",
  "Office Boy / Pantry Staff",
];

export default function CareerPage() {
  const { lang } = useApp();
  const copy = INNER_COPY[lang].career;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Kolhapur / Jaysingpur");
  const [role, setRole] = useState(ROLES[0]);
  const [experience, setExperience] = useState("1-3 Years");
  const [done, setDone] = useState(false);

  const waUrl = `https://api.whatsapp.com/send?phone=${COMPANY.mobileRaw}&text=${encodeURIComponent(
    `*Job Application - Spearhead Security Service*\nName: ${name}\nPhone: ${phone}\nRole: ${role}\nPreferred Location: ${city}\nExperience: ${experience}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`https://formsubmit.co/ajax/${COMPANY.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Job Application: ${role} - ${name}`,
          Name: name,
          Phone: phone,
          Role: role,
          Location: city,
          Experience: experience,
        }),
      });
    } catch {
      // ignore offline
    }
    setDone(true);
  };

  return (
    <div>
      <PageBanner
        title={copy.bannerTitle}
        subtitle={copy.bannerSub}
        breadcrumb={[{ label: copy.bannerTitle }]}
      />
      <section className="py-12 bg-[#f7f7f7]">
        <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <div className="mid-title">
              <h2 className="text-2xl font-extrabold text-[#0e1c5c] uppercase">{copy.heading}</h2>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{copy.intro}</p>
            <div className="rounded-lg bg-white p-5 border border-slate-200 space-y-2.5 text-sm">
              <h3 className="font-bold text-[#0e1c5c] uppercase text-xs">{copy.docsHeading}</h3>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {copy.docs.map((doc) => (
                  <li key={doc} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#21a9e1]" /> {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            {done ? (
              <div className="rounded-lg bg-white p-6 text-center shadow-md border border-emerald-200">
                <ShieldCheck className="mx-auto h-12 w-12 text-emerald-600" />
                <h3 className="mt-3 text-lg font-bold text-[#0e1c5c]">{copy.doneTitle}</h3>
                <p className="mt-2 text-xs text-slate-600">{copy.doneDesc}</p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded bg-[#2bab1c] px-5 py-2.5 text-xs font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" /> {copy.waBtn}
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-lg bg-white p-6 shadow-md border border-slate-200 space-y-3"
              >
                <h3 className="text-base font-extrabold text-[#0e1c5c] uppercase border-b pb-2">
                  {copy.formHeading}
                </h3>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.namePh}
                  className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={copy.phonePh}
                  className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
                />
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {ROLES.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option>Kolhapur / Jaysingpur</option>
                    <option>Sangli / Miraj</option>
                    <option>Pune</option>
                    <option>Mumbai / Boisar</option>
                    <option>Goa</option>
                    <option>Belagavi</option>
                  </select>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option>Fresher</option>
                    <option>1-3 Years</option>
                    <option>3-7 Years</option>
                    <option>Ex-Servicemen (15+ Years)</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded bg-[#0e1c5c] py-2.5 text-xs font-bold text-white uppercase hover:bg-[#21a9e1] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" /> {copy.submitBtn}
                  </button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded bg-[#2bab1c] py-2.5 text-xs font-bold text-white uppercase hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> {copy.waBtn}
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
