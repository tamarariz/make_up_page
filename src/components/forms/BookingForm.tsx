"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { inquirySchema, type InquiryFormValues, type InquiryValues } from "@/lib/forms";
import type { Service, SiteSettings } from "@/types/content";

type InquiryResponse = {
  ok: boolean;
  emailDelivered: boolean;
  message: string;
  fallback?: {
    email: string;
    whatsapp: string;
    telegram: string;
  };
};

export function BookingForm({ settings, services }: { settings: SiteSettings; services: Service[] }) {
  const params = useSearchParams();
  const [response, setResponse] = useState<InquiryResponse | null>(null);
  const selectedService = params.get("service") || services[0]?.name || "";

  const defaultValues = useMemo<Partial<InquiryFormValues>>(
    () => ({
      preferredContact: "Email",
      service: selectedService,
      numberOfPeople: 1,
      consent: false,
      company: ""
    }),
    [selectedService]
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<InquiryFormValues, unknown, InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues
  });

  const onSubmit = async (values: InquiryValues) => {
    setResponse(null);
    const result = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "booking", ...values })
    });
    const body = (await result.json()) as InquiryResponse;
    setResponse(body);
    if (body.ok && body.emailDelivered) {
      reset(defaultValues);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Full name" error={errors.fullName?.message}>
          <input className="form-control" {...register("fullName")} autoComplete="name" />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input className="form-control" type="email" {...register("email")} autoComplete="email" />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input className="form-control" type="tel" {...register("phone")} autoComplete="tel" />
        </Field>
        <Field label="Preferred contact" error={errors.preferredContact?.message}>
          <select className="form-control" {...register("preferredContact")}>
            <option>Email</option>
            <option>Phone</option>
            <option>WhatsApp</option>
            <option>Telegram</option>
          </select>
        </Field>
        <Field label="Service" error={errors.service?.message}>
          <select className="form-control" {...register("service")}>
            {services.map((service) => (
              <option key={service.id}>{service.name}</option>
            ))}
            <option>Other / not sure yet</option>
          </select>
        </Field>
        <Field label="Event type" error={errors.eventType?.message}>
          <input className="form-control" {...register("eventType")} />
        </Field>
        <Field label="Date" error={errors.date?.message}>
          <input className="form-control" type="date" {...register("date")} />
        </Field>
        <Field label="Preferred time" error={errors.preferredTime?.message}>
          <input className="form-control" type="time" {...register("preferredTime")} />
        </Field>
        <Field label="Location" error={errors.location?.message}>
          <input className="form-control" {...register("location")} />
        </Field>
        <Field label="Number of people" error={errors.numberOfPeople?.message}>
          <input className="form-control" type="number" min={1} {...register("numberOfPeople", { valueAsNumber: true })} />
        </Field>
      </div>

      <Field label="Message" error={errors.message?.message}>
        <textarea className="form-control min-h-32 resize-y" {...register("message")} />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input tabIndex={-1} autoComplete="off" {...register("company")} />
        </label>
      </div>

      <label className="flex gap-3 text-sm leading-6 text-ink-soft">
        <input type="checkbox" className="mt-1 h-5 w-5 accent-rosewood" {...register("consent")} />
        <span>I agree to be contacted about this inquiry and understand availability will be confirmed personally.</span>
      </label>
      {errors.consent?.message ? <p className="form-error">{errors.consent.message}</p> : null}

      <button type="submit" className="button-base button-dark focus-ring w-full" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="animate-spin" size={18} aria-hidden="true" /> : null}
        Send Inquiry
      </button>

      {response ? <SubmissionResult response={response} settings={settings} /> : null}
    </form>
  );
}

export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="form-field">
      <span className="form-label">{label}</span>
      {children}
      {error ? <span className="form-error">{error}</span> : null}
    </label>
  );
}

function SubmissionResult({ response, settings }: { response: InquiryResponse; settings: SiteSettings }) {
  const fallback = response.fallback;

  return (
    <div className={`border p-4 text-sm leading-6 ${response.ok ? "border-rosewood/30 bg-rosewood/5" : "border-red-900/25 bg-red-900/5"}`} role="status">
      <p className="font-bold">{response.message}</p>
      {!response.emailDelivered && fallback ? (
        <div className="mt-4 flex flex-wrap gap-3">
          <a className="button-base button-outline focus-ring" href={fallback.email || `mailto:${settings.email}`}>
            Open Email
          </a>
          <a className="button-base button-outline focus-ring" href={fallback.whatsapp || settings.whatsapp}>
            Open WhatsApp
          </a>
          <a className="button-base button-outline focus-ring" href={fallback.telegram || settings.telegram}>
            Open Telegram
          </a>
        </div>
      ) : null}
    </div>
  );
}
