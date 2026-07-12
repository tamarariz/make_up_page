export type ImageFocalPoint = {
  x: number;
  y: number;
};

export type SiteImage = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category?: string;
  projectSlug?: string;
  photographerCredit?: string;
  focalPoint?: ImageFocalPoint;
  featured?: boolean;
  permissionDocumented?: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type SiteSettings = {
  artistName: string;
  brandName: string;
  city: string;
  serviceArea: string;
  phone: string;
  email: string;
  instagram: string;
  instagramHandle: string;
  tiktok: string;
  whatsapp: string;
  telegram: string;
  currency: string;
  bookingResponseTime: string;
  studioAddress: string;
  businessHours: string;
  websiteCredit: string;
  socialLinks: SocialLink[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  hero: {
    statement: string;
    subline: string;
    image: SiteImage;
    videoSrc?: string;
    poster?: SiteImage;
  };
  bookingImage: SiteImage;
  artistPortrait: SiteImage;
  consentNotice: string;
};

export type PortfolioCategory = {
  id: string;
  title: string;
  slug: string;
  description?: string;
};

export type PortfolioImage = SiteImage & {
  title: string;
  credit?: string;
  projectTitle?: string;
};

export type PortfolioProject = {
  id: string;
  title: string;
  slug: string;
  category: string;
  year?: string;
  client?: string;
  photographer?: string;
  hairStylist?: string;
  publication?: string;
  description: string;
  coverImage: PortfolioImage;
  images: PortfolioImage[];
  video?: VideoFeature;
  featured?: boolean;
};

export type ServiceAddon = {
  name: string;
  price: string;
};

export type Service = {
  id: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  startingPrice: string;
  duration: string;
  location: string;
  includes: string[];
  addOns?: ServiceAddon[];
  preparation?: string[];
  travelInfo?: string;
  image: SiteImage;
  relatedPortfolioSlugs: string[];
};

export type TrainingService = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  duration: string;
  startingPrice: string;
  location: string;
  covers: string[];
  image: SiteImage;
};

export type Testimonial = {
  id: string;
  clientName: string;
  serviceType: string;
  eventDate?: string;
  projectType?: string;
  quote: string;
  image?: SiteImage;
  sourceUrl?: string;
  category: "bridal" | "event" | "lesson" | "editorial";
  featured?: boolean;
};

export type FAQItem = {
  id: string;
  category: "Booking" | "Bridal" | "Services" | "Travel" | "Hygiene" | "Payments" | "Photography Permission" | "Makeup Lessons";
  question: string;
  answer: string;
};

export type VideoFeature = {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  poster: SiteImage;
  captionsUrl?: string;
};

export type ClientLogo = {
  id: string;
  name: string;
  logo?: SiteImage;
  type: "client" | "brand" | "production" | "photographer";
  placeholder: boolean;
};

export type Publication = {
  id: string;
  title: string;
  url?: string;
  placeholder: boolean;
};

export type SocialPost = {
  id: string;
  image: SiteImage;
  href: string;
  label: string;
};

export type BeforeAfterItem = {
  id: string;
  title: string;
  before: SiteImage;
  after: SiteImage;
};
