"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Field } from "@/components/forms/BookingForm";
import { bridalInquirySchema, type BridalInquiryFormValues, type BridalInquiryValues } from "@/lib/forms";
import type { SiteSettings } from "@/types/content";

type BridalResponse = {
  ok: boolean;
  emailDelivered: boolean;
  message: string;
  fallback?: {
    email: string;
    whatsapp: string;
    telegram: string;
  };
};

export function BridalDateForm({ settings }: { settings: SiteSettings }) {
  const [response, setResponse] = useState<BridalResponse | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<BridalInquiryFormValues, unknown, BridalInquiryValues>({
    resolver: zodResolver(bridalInquirySchema),
    defaultValues: {
      numberOfPeople: 1,
      trialPreference: "Not sure yet",
      consent: false,
      company: ""
    }
  });

  const onSubmit = async (values: BridalInquiryValues) => {
    setResponse(null);
    const result = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "bridal", ...values })
    });
    const body = (await result.json()) as BridalResponse;
    setResponse(body);
    if (body.ok && body.emailDelivered) {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Bride's name" error={errors.brideName?.message}>
          <input className="form-control" {...register("brideName")} autoComplete="name" />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input className="form-control" type="email" {...register("email")} autoComplete="email" />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input className="form-control" type="tel" {...register("phone")} autoComplete="tel" />
        </Field>
        <Field label="Wedding date" error={errors.weddingDate?.message}>
          <input className="form-control" type="date" {...register("weddingDate")} />
        </Field>
        <Field label="Getting-ready location" error={errors.gettingReadyLocation?.message}>
          <input className="form-control" {...register("gettingReadyLocation")} />
        </Field>
        <Field label="Ceremony time" error={errors.ceremonyTime?.message}>
          <input className="form-control" type="time" {...register("ceremonyTime")} />
        </Field>
        <Field label="Number of people" error={errors.numberOfPeople?.message}>
          <input className="form-control" type="number" min={1} {...register("numberOfPeople", { valueAsNumber: true })} />
        </Field>
        <Field label="Trial preference" error={errors.trialPreference?.message}>
          <select className="form-control" {...register("trialPreference")}>
            <option>I would like a trial</option>
            <option>Not sure yet</option>
            <option>No trial needed</option>
          </select>
        </Field>
      </div>
      <Field label="Requested services" error={errors.requestedServices?.message}>
        <input className="form-control" {...register("requestedServices")} />
      </Field>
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
        Request the Date
      </button>
      {response ? (
        <div className="border border-rosewood/30 bg-rosewood/5 p-4 text-sm leading-6" role="status">
          <p className="font-bold">{response.message}</p>
          {!response.emailDelivered && response.fallback ? (
            <div className="mt-4 flex flex-wrap gap-3">
              <a className="button-base button-outline focus-ring" href={response.fallback.email}>
                Open Email
              </a>
              <a className="button-base button-outline focus-ring" href={response.fallback.whatsapp || settings.whatsapp}>
                Open WhatsApp
              </a>
              <a className="button-base button-outline focus-ring" href={response.fallback.telegram || settings.telegram}>
                Open Telegram
              </a>
            </div>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
