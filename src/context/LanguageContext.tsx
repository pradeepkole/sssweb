"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "@/data/company";
import { TRANSLATIONS, type TranslationBundle } from "@/data/translations";

export type VideoMode = "intro" | "switch" | "corporate" | null;

interface AppContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: TranslationBundle;
  quoteModalOpen: boolean;
  openQuoteModal: (defaultService?: string) => void;
  closeQuoteModal: () => void;
  quoteDefaultService: string;
  videoModalMode: VideoMode;
  openVideoModal: (mode: Exclude<VideoMode, null>) => void;
  closeVideoModal: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteDefaultService, setQuoteDefaultService] = useState("Security Guard");
  const [videoModalMode, setVideoModalMode] = useState<VideoMode>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("spearhead_lang") as Lang | null;
      if (saved && (saved === "en" || saved === "mr" || saved === "hi" || saved === "kn")) {
        setLangState(saved);
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    try {
      window.localStorage.setItem("spearhead_lang", newLang);
    } catch {
      // ignore
    }
  };

  const openQuoteModal = (defaultService?: string) => {
    if (defaultService) setQuoteDefaultService(defaultService);
    setQuoteModalOpen(true);
  };

  const closeQuoteModal = () => setQuoteModalOpen(false);
  const openVideoModal = (mode: Exclude<VideoMode, null>) => setVideoModalMode(mode);
  const closeVideoModal = () => setVideoModalMode(null);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        quoteModalOpen,
        openQuoteModal,
        closeQuoteModal,
        quoteDefaultService,
        videoModalMode,
        openVideoModal,
        closeVideoModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
