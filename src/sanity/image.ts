import imageUrlBuilder from "@sanity/image-url";

import { sanityClient } from "./client";

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;
type SanityImageSource = Parameters<ReturnType<typeof imageUrlBuilder>["image"]>[0];

export const urlForImage = (source: SanityImageSource) => {
  if (!builder) {
    return null;
  }

  return builder.image(source).auto("format").fit("crop");
};
