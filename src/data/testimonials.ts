import { makeRemoteImage } from "@/data/image-bank";
import type { Testimonial } from "@/types/content";

export const testimonials: Testimonial[] = [
  {
    id: "maya-bridal",
    clientName: "Maya R.",
    serviceType: "Bridal makeup",
    eventDate: "Wedding placeholder",
    quote:
      "The makeup felt like me, only more polished. It lasted through the ceremony, dinner and every photo without needing to think about it.",
    image: makeRemoteImage("testimonial-maya", 23, "Bride testimonial placeholder"),
    category: "bridal",
    featured: true
  },
  {
    id: "anna-event",
    clientName: "Anna K.",
    serviceType: "Event makeup",
    projectType: "Evening event",
    quote:
      "I asked for something clean but special. The result was elegant, comfortable and exactly right for the dress.",
    image: makeRemoteImage("testimonial-anna", 18, "Event client testimonial placeholder"),
    category: "event",
    featured: true
  },
  {
    id: "lena-lesson",
    clientName: "Lena S.",
    serviceType: "Makeup lesson",
    projectType: "One-to-one lesson",
    quote:
      "The lesson made my own products finally make sense. I left with steps I can actually repeat in the morning.",
    image: makeRemoteImage("testimonial-lena", 29, "Makeup lesson client placeholder"),
    category: "lesson",
    featured: true
  },
  {
    id: "nina-bridal-party",
    clientName: "Nina P.",
    serviceType: "Bridal party",
    eventDate: "Wedding placeholder",
    quote:
      "Everyone looked cohesive but still individual. The morning was calm, organized and beautifully timed.",
    category: "bridal",
    featured: true
  },
  {
    id: "irina-editorial",
    clientName: "Irina M.",
    serviceType: "Photoshoot makeup",
    projectType: "Portrait session",
    quote:
      "The makeup worked with the lighting rather than fighting it. It gave the images a quiet editorial finish.",
    category: "editorial"
  },
  {
    id: "sofia-event",
    clientName: "Sofia T.",
    serviceType: "Special event",
    projectType: "Dinner",
    quote:
      "The skin work was beautiful up close and in photos. I felt prepared, not overdone.",
    category: "event"
  }
];
