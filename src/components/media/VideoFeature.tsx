"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import type { VideoFeature as VideoFeatureType } from "@/types/content";

export function VideoFeature({ video }: { video: VideoFeatureType }) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="section-pad bg-charcoal text-warm-white">
      <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div>
          <p className="eyebrow text-taupe">Video</p>
          <h2 className="section-heading mt-4">{video.title}</h2>
          <p className="subheading mt-5 text-warm-white/72">{video.description}</p>
        </div>
        <div className="relative aspect-video overflow-hidden bg-black">
          {playing ? (
            <video className="h-full w-full object-cover" controls autoPlay playsInline poster={video.poster.src}>
              <source src={video.videoUrl} />
              {video.captionsUrl ? <track src={video.captionsUrl} kind="captions" srcLang="en" label="English captions" default /> : null}
            </video>
          ) : (
            <>
              <Image src={video.poster.src} alt={video.poster.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover opacity-90" />
              <button
                type="button"
                className="focus-ring absolute inset-0 flex items-center justify-center"
                onClick={() => setPlaying(true)}
                aria-label={`Play ${video.title}`}
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-warm-white text-charcoal">
                  <Play fill="currentColor" aria-hidden="true" />
                </span>
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
