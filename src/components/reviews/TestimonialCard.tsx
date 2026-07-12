import Image from "next/image";

import type { Testimonial } from "@/types/content";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="grid gap-5 border-t border-charcoal/10 pt-5">
      <p className="font-serif text-3xl leading-tight">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="flex items-center gap-4">
        {testimonial.image ? (
          <div className="relative h-14 w-14 overflow-hidden rounded-full bg-linen">
            <Image src={testimonial.image.src} alt={testimonial.image.alt} fill sizes="56px" className="object-cover" />
          </div>
        ) : null}
        <div>
          <p className="font-bold">{testimonial.clientName}</p>
          <p className="text-sm text-ink-soft">{testimonial.serviceType} {testimonial.eventDate || testimonial.projectType ? `- ${testimonial.eventDate || testimonial.projectType}` : ""}</p>
        </div>
      </div>
      {testimonial.sourceUrl ? (
        <a href={testimonial.sourceUrl} className="editorial-link w-fit text-sm font-bold">
          External review
        </a>
      ) : null}
    </article>
  );
}
