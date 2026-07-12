import Image from "next/image";

import type { SiteSettings, SocialPost } from "@/types/content";

export function SocialGallery({ posts, settings }: { posts: SocialPost[]; settings: SiteSettings }) {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Social</p>
            <h2 className="section-heading mt-4">{settings.instagramHandle}</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={settings.instagram} className="button-base button-dark focus-ring">
              Follow on Instagram
            </a>
            <a href={settings.tiktok} className="button-base button-outline focus-ring">
              TikTok
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">
          {posts.map((post, index) => (
            <a key={post.id} href={post.href} className="focus-ring group block" aria-label={post.label}>
              <span className={`image-frame block ${index % 2 === 0 ? "aspect-[4/5]" : "aspect-square"}`}>
                <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 1024px) 16vw, 50vw" className="object-cover" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
