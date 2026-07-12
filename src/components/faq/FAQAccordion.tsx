"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import type { FAQItem } from "@/types/content";

export function FAQAccordion({ items, allowMultiple = true }: { items: FAQItem[]; allowMultiple?: boolean }) {
  const [openIds, setOpenIds] = useState<string[]>(items[0] ? [items[0].id] : []);

  const toggle = (id: string) => {
    setOpenIds((current) => {
      const isOpen = current.includes(id);
      if (allowMultiple) {
        return isOpen ? current.filter((item) => item !== id) : [...current, id];
      }
      return isOpen ? [] : [id];
    });
  };

  return (
    <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
      {items.map((item) => {
        const open = openIds.includes(item.id);
        const panelId = `${item.id}-panel`;
        const buttonId = `${item.id}-button`;

        return (
          <div key={item.id}>
            <button
              type="button"
              id={buttonId}
              aria-controls={panelId}
              aria-expanded={open}
              className="focus-ring flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left"
              onClick={() => toggle(item.id)}
            >
              <span className="font-serif text-2xl leading-tight">{item.question}</span>
              <ChevronDown className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className="pb-6 text-ink-soft">
              <p className="max-w-3xl leading-7">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
