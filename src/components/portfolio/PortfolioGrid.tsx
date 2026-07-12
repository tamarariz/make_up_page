"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import type { PortfolioCategory, PortfolioImage } from "@/types/content";

type PortfolioGridProps = {
  images: PortfolioImage[];
  categories: PortfolioCategory[];
};

export function PortfolioGrid({ images, categories }: PortfolioGridProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const selected = searchParams.get("category") || "all";
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const filteredImages = useMemo(
    () => (selected === "all" ? images : images.filter((image) => image.category === selected)),
    [images, selected]
  );

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((index) => (index === null ? index : (index + 1) % filteredImages.length));
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) => (index === null ? index : (index - 1 + filteredImages.length) % filteredImages.length));
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, filteredImages.length]);

  const setCategory = (slug: string) => {
    setActiveIndex(null);
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    router.push(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false });
  };

  const activeImage = activeIndex === null ? null : filteredImages[activeIndex];

  return (
    <div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-3" aria-label="Portfolio filters">
        {categories.map((category) => {
          const active = selected === category.slug;
          return (
            <button
              type="button"
              key={category.slug}
              className={`focus-ring min-h-11 shrink-0 border px-4 text-xs font-extrabold uppercase tracking-[0.12em] transition-colors ${
                active ? "border-charcoal bg-charcoal text-warm-white" : "border-charcoal/15 text-charcoal hover:border-charcoal"
              }`}
              onClick={() => setCategory(category.slug)}
              aria-pressed={active}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      <p className="mb-6 text-sm uppercase tracking-[0.14em] text-ink-soft">{filteredImages.length} images</p>

      <motion.div layout className="masonry">
        <AnimatePresence initial={false}>
          {filteredImages.map((image, index) => (
            <motion.button
              type="button"
              key={image.id}
              layout
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.24 }}
              className="masonry-item group focus-ring block w-full text-left"
              onClick={() => setActiveIndex(index)}
            >
              <span className="image-frame block">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1440px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full object-cover"
                  loading={index < 6 ? "eager" : "lazy"}
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/70 to-transparent p-4 text-warm-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="block font-serif text-2xl">{image.projectTitle || image.title}</span>
                  <span className="block text-xs uppercase tracking-[0.14em]">{image.category}</span>
                </span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {activeImage ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio image viewer"
          className="fixed inset-0 z-[70] grid bg-charcoal/95 p-4 text-warm-white"
          onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
          onTouchEnd={(event) => {
            if (touchStart === null) {
              return;
            }
            const delta = touchStart - (event.changedTouches[0]?.clientX ?? touchStart);
            if (Math.abs(delta) > 40) {
              setActiveIndex((index) => (index === null ? index : delta > 0 ? (index + 1) % filteredImages.length : (index - 1 + filteredImages.length) % filteredImages.length));
            }
            setTouchStart(null);
          }}
        >
          <button type="button" aria-label="Close lightbox" className="focus-ring absolute right-4 top-4 z-10 flex min-h-11 min-w-11 items-center justify-center" onClick={() => setActiveIndex(null)}>
            <X aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            className="focus-ring absolute left-3 top-1/2 z-10 hidden min-h-11 min-w-11 -translate-y-1/2 items-center justify-center md:flex"
            onClick={() => setActiveIndex((index) => (index === null ? index : (index - 1 + filteredImages.length) % filteredImages.length))}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            className="focus-ring absolute right-3 top-1/2 z-10 hidden min-h-11 min-w-11 -translate-y-1/2 items-center justify-center md:flex"
            onClick={() => setActiveIndex((index) => (index === null ? index : (index + 1) % filteredImages.length))}
          >
            <ChevronRight aria-hidden="true" />
          </button>

          <div className="m-auto grid max-h-[92svh] w-full max-w-6xl gap-4">
            <div className="relative mx-auto h-[76svh] w-full">
              <Image src={activeImage.src} alt={activeImage.alt} fill sizes="100vw" className="object-contain" priority />
            </div>
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-2 border-t border-warm-white/15 pt-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-serif text-3xl">{activeImage.projectTitle || activeImage.title}</h2>
                <p className="text-sm text-warm-white/70">{activeImage.credit || activeImage.photographerCredit}</p>
              </div>
              <p className="text-sm uppercase tracking-[0.14em] text-warm-white/70">
                {(activeIndex ?? 0) + 1} / {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
