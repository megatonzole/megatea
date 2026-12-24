"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { ErrorIcon, ProcessingIcon, SuccessIcon } from "@/components/icons";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import type { Division, Service } from "@/features/services/paths";
import { company } from "@/lib/company";
import { type EnquiryState, submitEnquiry } from "./actions";
import type { EnquiryField, EnquiryType } from "./validation";

const inputClass =
  "mt-1 min-h-11 w-full rounded-control border border-wave-deep bg-surface px-3 py-2 text-base aria-invalid:border-error";

function Field({
  name,
  label,
  optional,
  error,
  children,
}: {
  name: EnquiryField;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="font-bold">
        {label} {optional ? <span className="font-normal text-text-muted">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="mt-1 flex items-start gap-1 text-error">
          <ErrorIcon size={16} aria-hidden className="mt-1 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function EnquiryForm({
  type,
  divisions,
  services,
}: {
  type: EnquiryType;
  divisions: Division[];
  services: Service[];
}) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: "idle" });
  const requested = useSearchParams().get("service") ?? "";
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-card bg-surface p-6 text-center">
        <SuccessIcon size={32} aria-hidden className="mx-auto text-success" />
        <h2 className="mt-3 text-2xl">Request received</h2>
        <p className="mt-2 text-text-muted">
          Thank you. We have your request and will contact you on the phone number you gave. For anything urgent,
          call {company.phoneDisplay}.
        </p>
        <ButtonLink href="/services" variant="secondary" className="mt-5">
          Back to services
        </ButtonLink>
      </div>
    );
  }

  const values = state.status === "idle" ? null : state.values;
  const errors = state.status === "invalid" ? state.errors : {};
  const selected = values?.service ?? (services.some((s) => s.slug === requested) ? requested : "");
  const describe = (name: EnquiryField) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {});

  return (
    <form action={action} noValidate className="space-y-5 rounded-card bg-surface p-5 sm:p-8">
      <input type="hidden" name="type" value={type} />
      <div className="hidden" aria-hidden>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status !== "idle" ? (
        <div ref={statusRef} tabIndex={-1} role="alert" className="flex gap-2 rounded-control border border-error p-3 text-error">
          <ErrorIcon size={20} aria-hidden className="mt-0.5 shrink-0" />
          <p>
            {state.status === "invalid"
              ? "Some details need correcting. Nothing has been sent yet."
              : `We could not send your request. Nothing was lost; please try again, or call ${company.phoneDisplay}.`}
          </p>
        </div>
      ) : null}

      <Field name="service" label="Service" optional error={errors.service}>
        <select id="service" name="service" defaultValue={selected} key={selected} className={inputClass} {...describe("service")}>
          <option value="">Not sure yet</option>
          {divisions.map((division) => (
            <optgroup key={division.slug} label={division.title}>
              {services
                .filter((service) => service.division === division.slug)
                .map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Field>

      <Field name="details" label={type === "quotation" ? "What do you need?" : "What should we assess?"} error={errors.details}>
        <textarea id="details" name="details" rows={5} required maxLength={2000} defaultValue={values?.details} className={inputClass} {...describe("details")} />
      </Field>

      <Field name="location" label="Site location (town or area)" error={errors.location}>
        <input id="location" name="location" required maxLength={160} autoComplete="address-level2" defaultValue={values?.location} className={inputClass} {...describe("location")} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="fullName" label="Your name" error={errors.fullName}>
          <input id="fullName" name="fullName" required maxLength={120} autoComplete="name" defaultValue={values?.fullName} className={inputClass} {...describe("fullName")} />
        </Field>
        <Field name="phone" label="Phone number" error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" defaultValue={values?.phone} className={inputClass} {...describe("phone")} />
        </Field>
      </div>

      <Field name="email" label="Email" optional error={errors.email}>
        <input id="email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} defaultValue={values?.email} className={inputClass} {...describe("email")} />
      </Field>

      <p className="text-sm text-text-muted">We use these details to respond to your request.</p>

      <button type="submit" disabled={pending} className={buttonClass("primary", "w-full sm:w-auto")}>
        {pending ? <ProcessingIcon size={20} aria-hidden className="animate-spin" /> : null}
        {pending ? "Sending" : "Send request"}
      </button>
    </form>
  );
}
