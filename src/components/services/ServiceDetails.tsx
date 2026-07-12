import Link from "next/link";

import { EditorialImage } from "@/components/ui/EditorialImage";
import type { Service } from "@/types/content";

export function ServiceDetails({ service }: { service: Service }) {
  return (
    <article className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <EditorialImage image={service.image} className="aspect-[4/5] lg:sticky lg:top-28" sizes="(min-width: 1024px) 42vw, 100vw" priority />
      <div className="grid gap-8">
        <div>
          <p className="eyebrow">{service.location}</p>
          <h1 className="section-heading mt-4">{service.name}</h1>
          <p className="subheading mt-5">{service.description}</p>
        </div>
        <dl className="grid gap-4 border-y border-charcoal/10 py-6 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">Starting price</dt>
            <dd className="mt-2 font-serif text-2xl">{service.startingPrice}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">Duration</dt>
            <dd className="mt-2 font-serif text-2xl">{service.duration}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">Location</dt>
            <dd className="mt-2 font-serif text-2xl">{service.location}</dd>
          </div>
        </dl>
        <div className="grid gap-8 md:grid-cols-2">
          <DetailList title="What is included" items={service.includes} />
          <DetailList title="Preparation" items={service.preparation || []} />
        </div>
        {service.addOns?.length ? (
          <section>
            <h2 className="font-serif text-3xl">Optional add-ons</h2>
            <ul className="mt-4 grid gap-3">
              {service.addOns.map((addon) => (
                <li key={addon.name} className="flex justify-between border-b border-charcoal/10 pb-3">
                  <span>{addon.name}</span>
                  <span className="font-bold">{addon.price}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {service.travelInfo ? <p className="border-l border-rosewood pl-5 text-ink-soft">{service.travelInfo}</p> : null}
        <div className="flex flex-wrap gap-3">
          <Link href={`/contact?service=${encodeURIComponent(service.name)}`} className="button-base button-dark focus-ring">
            Book This Service
          </Link>
          <Link href="/portfolio" className="button-base button-outline focus-ring">
            View Portfolio
          </Link>
        </div>
      </div>
    </article>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  if (!items.length) {
    return null;
  }

  return (
    <section>
      <h2 className="font-serif text-3xl">{title}</h2>
      <ul className="mt-4 grid gap-3 text-ink-soft">
        {items.map((item) => (
          <li key={item} className="border-b border-charcoal/10 pb-3">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
