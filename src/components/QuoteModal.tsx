"use client";

import React from "react";
import { X } from "lucide-react";
import { useApp } from "@/context/LanguageContext";
import QuickInquiryForm from "./QuickInquiryForm";

export default function QuoteModal() {
  const { quoteModalOpen, closeQuoteModal, quoteDefaultService } = useApp();

  if (!quoteModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={closeQuoteModal}
    >
      <div
        className="relative w-full max-w-lg animate-[slideDownSlow_0.2s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeQuoteModal}
          aria-label="Close Quote Modal"
          className="absolute -right-2 -top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0e1c5c] shadow-md hover:bg-rose-600 hover:text-white transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
        <QuickInquiryForm defaultService={quoteDefaultService} onSuccessClose={closeQuoteModal} />
      </div>
    </div>
  );
}
