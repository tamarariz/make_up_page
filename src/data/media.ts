import { imageBank, makeRemoteImage } from "@/data/image-bank";
import type { BeforeAfterItem, ClientLogo, Publication, SocialPost, VideoFeature } from "@/types/content";

export const videoFeatures: VideoFeature[] = [
  {
    id: "behind-the-scenes",
    title: "Behind the chair",
    description:
      "A short placeholder video module for application details, bridal preparation or an artist introduction.",
    videoUrl: "https://videos.pexels.com/video-files/3997798/3997798-hd_1920_1080_25fps.mp4",
    poster: imageBank.videoPoster
  }
];

export const beforeAfterItems: BeforeAfterItem[] = [
  {
    id: "soft-evening",
    title: "Soft evening polish",
    before: makeRemoteImage("before-soft-evening", 30, "Before image placeholder with documented permission", "before-and-after"),
    after: makeRemoteImage("after-soft-evening", 31, "After image placeholder with documented permission", "before-and-after")
  },
  {
    id: "natural-skin",
    title: "Natural skin focus",
    before: makeRemoteImage("before-natural-skin", 32, "Before natural skin placeholder with documented permission", "before-and-after"),
    after: makeRemoteImage("after-natural-skin", 33, "After natural skin placeholder with documented permission", "before-and-after")
  }
];

export const clientLogos: ClientLogo[] = [
  { id: "client-one", name: "Publication Placeholder", type: "client", placeholder: true },
  { id: "client-two", name: "Beauty Brand Placeholder", type: "brand", placeholder: true },
  { id: "client-three", name: "Production Company Placeholder", type: "production", placeholder: true },
  { id: "client-four", name: "Photographer Placeholder", type: "photographer", placeholder: true },
  { id: "client-five", name: "Editorial Client Placeholder", type: "client", placeholder: true }
];

export const publications: Publication[] = [
  { id: "publication-one", title: "Magazine Feature Placeholder", placeholder: true },
  { id: "publication-two", title: "Online Editorial Placeholder", placeholder: true },
  { id: "publication-three", title: "Campaign Credit Placeholder", placeholder: true }
];

export const socialPosts: SocialPost[] = Array.from({ length: 6 }, (_, index) => ({
  id: `social-${index + 1}`,
  image: makeRemoteImage(`social-${index + 1}`, index + 14, `Selected social post placeholder ${index + 1}`),
  href: "[INSTAGRAM URL]",
  label: `Recent post placeholder ${index + 1}`
}));
