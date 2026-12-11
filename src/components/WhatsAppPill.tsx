"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/social";

export function WhatsAppPill() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/checkout")) {
    return null;
  }

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rinen on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-espresso text-ivory border border-gold/40 px-4 py-2.5 sm:px-5 sm:py-3 shadow-espresso-sm hover:bg-terracotta transition-colors text-xs uppercase tracking-[0.14em]"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <MessageCircle className="w-4 h-4 text-gold shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
