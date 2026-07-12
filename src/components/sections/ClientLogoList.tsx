import type { ClientLogo, Publication } from "@/types/content";

export function ClientLogoList({ clients, publications }: { clients: ClientLogo[]; publications: Publication[] }) {
  const names = [
    ...clients.map((client) => `${client.name}${client.placeholder ? " (placeholder)" : ""}`),
    ...publications.map((publication) => `${publication.title}${publication.placeholder ? " (placeholder)" : ""}`)
  ];

  return (
    <section className="section-pad bg-ivory">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Selected credits</p>
          <h2 className="section-heading mt-4">Clients, brands and publications</h2>
        </div>
        <div className="grid grid-cols-2 border-l border-t border-charcoal/10 md:grid-cols-3">
          {names.map((name) => (
            <div key={name} className="flex min-h-28 items-center border-b border-r border-charcoal/10 p-5 text-center font-serif text-2xl leading-tight text-charcoal/78">
              <span className="mx-auto">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
