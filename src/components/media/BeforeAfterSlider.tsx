"use client";

import Image from "next/image";
import { useState } from "react";

import type { BeforeAfterItem } from "@/types/content";

export function BeforeAfterSlider({ item }: { item: BeforeAfterItem }) {
  const [value, setValue] = useState(50);

  return (
    <div className="grid gap-4">
      <div className="relative aspect-[4/5] overflow-hidden bg-linen">
        <Image src={item.after.src} alt={item.after.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${value}%` }}>
          <Image src={item.before.src} alt={item.before.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div className="absolute inset-y-0 w-px bg-warm-white" style={{ left: `${value}%` }} />
        <span className="absolute left-3 top-3 bg-charcoal px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-warm-white">Before</span>
        <span className="absolute right-3 top-3 bg-charcoal px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-warm-white">After</span>
      </div>
      <label className="form-field">
        <span className="form-label">Compare {item.title}</span>
        <input
          className="focus-ring accent-rosewood"
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          aria-label={`Compare before and after for ${item.title}`}
        />
      </label>
    </div>
  );
}
