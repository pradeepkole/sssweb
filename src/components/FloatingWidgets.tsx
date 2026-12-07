"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useApp } from "@/context/LanguageContext";
import { UI_COMMON_BY_LANG } from "@/data/localizedContent";

export default function FloatingWidgets() {
  const { lang } = useApp();
  const ui = UI_COMMON_BY_LANG[lang];
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 no-print">
      <a
        href={COMPANY.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp with Spearhead Security"
        className="group flex items-center gap-2 rounded-full bg-[#2bab1c] px-4 py-2.5 text-xs font-bold text-white shadow-xl hover:bg-emerald-700 transition"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">{ui.whatsappFloat}</span>
      </a>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0e1c5c] text-white shadow-xl ring-2 ring-white/40 hover:bg-[#21a9e1] transition cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
