import { Calendar, Clock } from "lucide-react";
import Link from "next/link";

import { EditorialImage } from "@/components/ui/EditorialImage";
import type { Service } from "@/types/content";

export function ServicePreview({ service }: { service: Service }) {
  return (
    <article className="group grid gap-4">
      <Link href={`/services/${service.slug}`} className="focus-ring block">
        <EditorialImage image={service.image} className="aspect-[4/5]" sizes="(min-width: 1024px) 33vw, 100vw" />
      </Link>
      <div className="grid gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
          <span className="inline-flex items-center gap-2">
            <Clock size={14} aria-hidden="true" />
            {service.duration}
          </span>
          <span className="inline-flex items-center gap-2">
            <Calendar size={14} aria-hidden="true" />
            {service.startingPrice}
          </span>
        </div>
        <h3 className="font-serif text-3xl leading-none">{service.name}</h3>
        <p className="leading-7 text-ink-soft">{service.summary}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href={`/services/${service.slug}`} className="button-base button-outline focus-ring">
            View Details
          </Link>
          <Link href={`/contact?service=${encodeURIComponent(service.name)}`} className="button-base button-dark focus-ring">
            Book This Service
          </Link>
        </div>
      </div>
    </article>
  );
}
