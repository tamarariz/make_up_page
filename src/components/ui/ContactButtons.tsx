import { Mail, MessageCircle, Send, Phone } from "lucide-react";

import type { SiteSettings } from "@/types/content";

export function ContactButtons({ settings, message }: { settings: SiteSettings; message?: string }) {
  const encoded = encodeURIComponent(message || "Hello, I would like to inquire about a makeup appointment.");
  const emailHref = `mailto:${settings.email}?subject=${encodeURIComponent("Makeup appointment inquiry")}&body=${encoded}`;
  const whatsappHref = settings.whatsapp.startsWith("http") ? `${settings.whatsapp}?text=${encoded}` : settings.whatsapp;
  const telegramHref = settings.telegram.startsWith("http") ? settings.telegram : settings.telegram;

  return (
    <div className="flex flex-wrap gap-3">
      <a className="button-base button-dark focus-ring" href={emailHref}>
        <Mail size={17} aria-hidden="true" />
        Email
      </a>
      <a className="button-base button-outline focus-ring" href={whatsappHref}>
        <MessageCircle size={17} aria-hidden="true" />
        WhatsApp
      </a>
      <a className="button-base button-outline focus-ring" href={telegramHref}>
        <Send size={17} aria-hidden="true" />
        Telegram
      </a>
      <a className="button-base button-outline focus-ring" href={`tel:${settings.phone}`}>
        <Phone size={17} aria-hidden="true" />
        Call
      </a>
    </div>
  );
}
