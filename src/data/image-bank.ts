import type { SiteImage } from "@/types/content";

const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export const imageBank = {
  hero: {
    id: "hero-editorial-skin",
    src: unsplash("photo-1487412947147-5cebf100ffc2", 2200),
    alt: "Editorial beauty portrait with refined luminous makeup",
    width: 2200,
    height: 1467,
    photographerCredit: "Royalty-free placeholder image",
    focalPoint: { x: 48, y: 34 },
    featured: true
  },
  booking: {
    id: "booking-brushes",
    src: unsplash("photo-1512496015851-a90fb38ba796", 1800),
    alt: "Professional makeup brushes and neutral beauty products",
    width: 1800,
    height: 1200,
    photographerCredit: "Royalty-free placeholder image",
    focalPoint: { x: 52, y: 46 }
  },
  artistPortrait: {
    id: "artist-portrait-placeholder",
    src: unsplash("photo-1494790108377-be9c29b29330", 1600),
    alt: "Placeholder portrait for the makeup artist",
    width: 1600,
    height: 2000,
    photographerCredit: "Royalty-free placeholder image",
    focalPoint: { x: 50, y: 30 }
  },
  videoPoster: {
    id: "video-poster-behind-scenes",
    src: unsplash("photo-1522335789203-aabd1fc54bc9", 1800),
    alt: "Behind the scenes beauty preparation",
    width: 1800,
    height: 1200,
    photographerCredit: "Royalty-free placeholder image",
    focalPoint: { x: 45, y: 40 }
  }
} satisfies Record<string, SiteImage>;

export const portfolioSources = [
  "photo-1524504388940-b1c1722653e1",
  "photo-1496747611176-843222e1e57c",
  "photo-1515886657613-9f3515b0c78f",
  "photo-1502823403499-6ccfcf4fb453",
  "photo-1529626455594-4ff0802cfb7e",
  "photo-1524250502761-1ac6f2e30d43",
  "photo-1534528741775-53994a69daeb",
  "photo-1517841905240-472988babdf9",
  "photo-1512316609839-ce289d3eba0a",
  "photo-1531746020798-e6953c6e8e04",
  "photo-1529139574466-a303027c1d8b",
  "photo-1488426862026-3ee34a7d66df",
  "photo-1509967419530-da38b4704bc6",
  "photo-1515372039744-b8f02a3ae446",
  "photo-1521566652839-697aa473761a",
  "photo-1508214751196-bcfd4ca60f91",
  "photo-1544005313-94ddf0286df2",
  "photo-1520813792240-56fc4a3765a7",
  "photo-1506863530036-1efeddceb993",
  "photo-1485178575877-1a13bf489dfe",
  "photo-1492633423870-43d1cd2775eb",
  "photo-1519741497674-611481863552",
  "photo-1519741347686-c1e0aadf4611",
  "photo-1519225421980-715cb0215aed",
  "photo-1469371670807-013ccf25f16a",
  "photo-1529634806980-85c3dd6d34ac",
  "photo-1519699047748-de8e457a634e",
  "photo-1544725176-7c40e5a71c5e",
  "photo-1550614000-4895a10e1bfd",
  "photo-1522337660859-02fbefca4702",
  "photo-1502716119720-b23a93e5fe1b",
  "photo-1485875437342-9b39470b3d95",
  "photo-1508186225823-0963cf9ab0de",
  "photo-1525134479668-1bee5c7c6845",
  "photo-1521252659862-eec69941b071",
  "photo-1548142813-c348350df52b"
];

export const makeRemoteImage = (
  id: string,
  index: number,
  alt: string,
  category?: string,
  projectSlug?: string
): SiteImage => ({
  id,
  src: unsplash(portfolioSources[index % portfolioSources.length], index % 3 === 0 ? 1800 : 1400),
  alt,
  width: index % 4 === 0 ? 1400 : index % 4 === 1 ? 1600 : 1800,
  height: index % 4 === 0 ? 1900 : index % 4 === 1 ? 1200 : 1500,
  category,
  projectSlug,
  photographerCredit: "Royalty-free placeholder image",
  focalPoint: { x: index % 2 === 0 ? 50 : 44, y: index % 3 === 0 ? 34 : 42 },
  featured: index < 12,
  permissionDocumented: index % 7 === 0
});
