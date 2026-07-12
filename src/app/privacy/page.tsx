import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSiteSettings } from "@/lib/content";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return createMetadata({
    title: "Privacy Policy",
    description: "Privacy and inquiry handling information for the makeup artist website.",
    path: "/privacy",
    settings
  });
}

export default async function PrivacyPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <section className="container-narrow pt-32">
        <SectionHeading eyebrow="Privacy" title="Privacy policy placeholder." intro="Replace this sample policy with a jurisdiction-appropriate policy before launch." />
      </section>
      <section className="container-narrow section-pad grid gap-8 text-ink-soft">
        {[
          ["Inquiry data", "When the contact form is submitted, the site validates the information and sends it by email only when Resend is configured. If email delivery is not configured, no sensitive details are stored."],
          ["Direct contact links", "WhatsApp, Telegram, email and phone links open the visitor's chosen app. Those services have their own privacy terms."],
          ["Photography permission", "Portfolio, review and before-and-after photographs should be published only with documented permission."],
          ["CMS content", "Sanity CMS stores editable site content and images when configured. Local fallback data is demo content only."],
          ["Cookies", "This starter does not add analytics cookies. Add analytics disclosures here if tracking tools are installed."]
        ].map(([title, body]) => (
          <article key={title} className="border-t border-charcoal/10 pt-5">
            <h2 className="font-serif text-4xl text-charcoal">{title}</h2>
            <p className="mt-3 leading-7">{body}</p>
          </article>
        ))}
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: settings.brandName, path: "/" }, { name: "Privacy", path: "/privacy" }])} />
    </>
  );
}
