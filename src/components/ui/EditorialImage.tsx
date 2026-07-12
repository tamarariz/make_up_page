import Image from "next/image";

import type { SiteImage } from "@/types/content";

type EditorialImageProps = {
  image: SiteImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function EditorialImage({ image, className = "", sizes = "(min-width: 1024px) 50vw, 100vw", priority }: EditorialImageProps) {
  const objectPosition = image.focalPoint ? `${image.focalPoint.x}% ${image.focalPoint.y}%` : "50% 40%";

  return (
    <div className={`image-frame ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        style={{ objectPosition }}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
