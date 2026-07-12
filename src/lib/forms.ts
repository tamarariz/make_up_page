import { z } from "zod";

const consent = z.boolean().refine((value) => value, {
  message: "Please confirm consent before sending."
});

export const inquirySchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(5, "Enter a phone number."),
  preferredContact: z.enum(["Email", "Phone", "WhatsApp", "Telegram"]),
  service: z.string().min(2, "Choose or enter a service."),
  eventType: z.string().min(2, "Tell us the occasion."),
  date: z.string().min(1, "Choose a date."),
  preferredTime: z.string().optional(),
  location: z.string().min(2, "Enter the location or city."),
  numberOfPeople: z.coerce.number().min(1, "At least one person is required.").max(80, "Please inquire directly for large groups."),
  message: z.string().min(10, "Share a few details so the inquiry can be reviewed."),
  consent,
  company: z.string().optional()
});

export const bridalInquirySchema = z.object({
  brideName: z.string().min(2, "Enter the bride's name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(5, "Enter a phone number."),
  weddingDate: z.string().min(1, "Choose the wedding date."),
  gettingReadyLocation: z.string().min(2, "Enter the getting-ready location."),
  ceremonyTime: z.string().min(1, "Enter the ceremony time."),
  numberOfPeople: z.coerce.number().min(1, "At least one person is required."),
  requestedServices: z.string().min(2, "Tell us which services you need."),
  trialPreference: z.enum(["I would like a trial", "Not sure yet", "No trial needed"]),
  message: z.string().optional(),
  consent,
  company: z.string().optional()
});

export type InquiryFormValues = z.input<typeof inquirySchema>;
export type InquiryValues = z.output<typeof inquirySchema>;
export type BridalInquiryFormValues = z.input<typeof bridalInquirySchema>;
export type BridalInquiryValues = z.output<typeof bridalInquirySchema>;
