"use client";

import { BriefcaseBusiness, Images, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function MobileBookingBar({ phone, whatsapp }: { phone: string; whatsapp: string }) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  const messageHref = whatsapp.startsWith("http") ? whatsapp : `tel:${phone}`;

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 rounded-none border border-charcoal/10 bg-warm-white/95 p-2 shadow-[0_12px_40px_rgba(23,21,20,0.12)] backdrop-blur md:hidden">
      <div className="grid grid-cols-[1fr_1fr_1fr_44px] gap-1">
        <Link href="/contact" className="focus-ring flex min-h-11 items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[0.08em]">
          <BriefcaseBusiness size={16} aria-hidden="true" />
          Book
        </Link>
        <a href={messageHref} className="focus-ring flex min-h-11 items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[0.08em]">
          <MessageCircle size={16} aria-hidden="true" />
          Message
        </a>
        <Link href="/portfolio" className="focus-ring flex min-h-11 items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[0.08em]">
          <Images size={16} aria-hidden="true" />
          Work
        </Link>
        <button type="button" className="focus-ring flex min-h-11 items-center justify-center" aria-label="Dismiss booking bar" onClick={() => setIsVisible(false)}>
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
