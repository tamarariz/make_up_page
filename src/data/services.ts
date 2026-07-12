import { makeRemoteImage } from "@/data/image-bank";
import type { Service, TrainingService } from "@/types/content";

export const services: Service[] = [
  {
    id: "bridal-makeup-hair",
    name: "Bridal Makeup and Hair",
    slug: "bridal-makeup-hair",
    summary: "A calm, polished wedding-morning experience for the bride and party.",
    description:
      "Bridal beauty designed around your features, dress, setting and the way you want to feel in photographs and in person.",
    startingPrice: "from [CURRENCY] 000",
    duration: "Bride: 2-2.5 hours",
    location: "Studio or on location",
    includes: ["Skin preparation", "Makeup application", "Individual lashes when desired", "Touch-up guidance"],
    addOns: [
      { name: "Bridal trial", price: "[CURRENCY] 000" },
      { name: "Additional guest", price: "[CURRENCY] 000" }
    ],
    preparation: ["Arrive with clean skin", "Share inspiration images", "Bring veil or hair accessories when relevant"],
    travelInfo: "Travel is available within [SERVICE AREA]. Early starts and long-distance travel are quoted individually.",
    image: makeRemoteImage("service-bridal", 22, "Bride with soft polished makeup", "bridal", "quiet-radiance"),
    relatedPortfolioSlugs: ["quiet-radiance", "garden-vows"]
  },
  {
    id: "event-makeup",
    name: "Event Makeup",
    slug: "event-makeup",
    summary: "Elevated makeup for dinners, celebrations, launches and special evenings.",
    description:
      "Refined event makeup that reads beautifully in daylight, evening light and photographs without feeling heavy.",
    startingPrice: "from [CURRENCY] 000",
    duration: "75-90 minutes",
    location: "Studio or on location",
    includes: ["Skin preparation", "Makeup application", "Optional lashes", "Finishing kit recommendations"],
    preparation: ["Share outfit and lighting details", "Avoid new active skincare the day before"],
    travelInfo: "On-location appointments are available by request.",
    image: makeRemoteImage("service-event", 6, "Evening makeup with refined skin finish", "events", "after-dark"),
    relatedPortfolioSlugs: ["after-dark", "evening-architecture"]
  },
  {
    id: "photoshoot-editorial",
    name: "Photoshoot and Editorial Makeup",
    slug: "photoshoot-editorial",
    summary: "Camera-ready beauty direction for portraits, campaigns and creative shoots.",
    description:
      "A collaborative shoot service for photographers, production teams and personal branding clients.",
    startingPrice: "from [CURRENCY] 000",
    duration: "Half day or full day",
    location: "Studio, set or location",
    includes: ["Creative brief review", "Look planning", "On-set touchups", "Product continuity notes"],
    addOns: [{ name: "Additional look", price: "quoted individually" }],
    preparation: ["Send the call sheet", "Confirm model count", "Share lighting references"],
    travelInfo: "Travel, parking and kit fees may apply for production work.",
    image: makeRemoteImage("service-editorial", 2, "Editorial beauty portrait with sculptural makeup", "editorial", "soft-power"),
    relatedPortfolioSlugs: ["soft-power", "chrome-and-rose"]
  },
  {
    id: "vip-red-carpet",
    name: "Red-Carpet and VIP Makeup",
    slug: "vip-red-carpet",
    summary: "Quietly polished makeup for public appearances and high-visibility events.",
    description:
      "A discreet appointment with durable, camera-aware makeup and a schedule designed around call times.",
    startingPrice: "from [CURRENCY] 000",
    duration: "90-120 minutes",
    location: "Hotel, studio or venue",
    includes: ["Skin preparation", "Long-wear makeup", "Flash-friendly finishing", "Optional touch-up hold"],
    preparation: ["Confirm call time", "Share dress code", "Provide natural-light access when possible"],
    travelInfo: "Concierge and out-of-hours appointments are quoted individually.",
    image: makeRemoteImage("service-vip", 3, "Polished evening beauty makeup", "red-carpet", "evening-architecture"),
    relatedPortfolioSlugs: ["evening-architecture"]
  },
  {
    id: "grooming",
    name: "Grooming",
    slug: "grooming",
    summary: "Natural, precise grooming for portraits, film, stage and events.",
    description:
      "Subtle complexion, brows, shine control and detail work for clients who want to look rested and camera-ready.",
    startingPrice: "from [CURRENCY] 000",
    duration: "45-60 minutes",
    location: "Studio or on location",
    includes: ["Skin prep", "Complexion correction", "Brow and beard detail", "Anti-shine finishing"],
    preparation: ["Arrive clean shaven or with groomed facial hair", "Avoid heavy moisturizers immediately before"],
    travelInfo: "Available for individuals, groups and production teams.",
    image: makeRemoteImage("service-grooming", 8, "Natural grooming portrait", "grooming", "polished-grooming"),
    relatedPortfolioSlugs: ["polished-grooming"]
  },
  {
    id: "personal-makeup-lesson",
    name: "Personal Makeup Lesson",
    slug: "personal-makeup-lesson",
    summary: "A practical one-to-one lesson built around your face, bag and routine.",
    description:
      "A guided session for learning everyday makeup, evening upgrades, brush care and product choices without pressure.",
    startingPrice: "from [CURRENCY] 000",
    duration: "2-2.5 hours",
    location: "Studio or virtual by request",
    includes: ["Makeup-bag review", "Skin and face assessment", "Guided practice", "Personalized notes"],
    addOns: [{ name: "Lesson for two", price: "[CURRENCY] 000" }],
    preparation: ["Bring your current products", "Share what feels difficult", "Arrive with clean skin"],
    travelInfo: "Virtual lessons and gift-card options can be added in the CMS.",
    image: makeRemoteImage("service-lesson", 10, "Makeup lesson tools and soft beauty setup", "beauty", "studio-skin"),
    relatedPortfolioSlugs: ["studio-skin", "clean-lines"]
  }
];

export const trainingServices: TrainingService[] = [
  {
    id: "one-to-one-lesson",
    title: "One-to-One Makeup Lesson",
    slug: "one-to-one-lesson",
    summary: "A private lesson focused on your features, products and everyday rhythm.",
    duration: "2-2.5 hours",
    startingPrice: "from [CURRENCY] 000",
    location: "Studio, home visit or virtual option",
    covers: [
      "Makeup-bag review",
      "Skin preparation",
      "Everyday look",
      "Day-to-evening transition",
      "Brush selection and care",
      "Guided practice"
    ],
    image: makeRemoteImage("training-one-to-one", 12, "Private makeup lesson setup")
  },
  {
    id: "lesson-for-two",
    title: "Lesson for Two",
    slug: "lesson-for-two",
    summary: "A relaxed shared session for friends, family or a gift experience.",
    duration: "3 hours",
    startingPrice: "from [CURRENCY] 000",
    location: "Studio or private location",
    covers: ["Shared product edits", "Personalized face charts", "Everyday and evening techniques", "Brush-care guidance"],
    image: makeRemoteImage("training-two", 13, "Two-person makeup lesson placeholder")
  }
];
