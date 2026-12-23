import { getService } from "@/features/services/catalogue";

export const enquiryTypes = ["quotation", "site_assessment"] as const;
export type EnquiryType = (typeof enquiryTypes)[number];

export type EnquiryInput = {
  type: EnquiryType;
  serviceSlug: string | null;
  fullName: string;
  phone: string;
  email: string | null;
  location: string;
  details: string;
};

export type EnquiryField = "service" | "fullName" | "phone" | "email" | "location" | "details";
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

/** Server-side validation. The browser's own checks are a convenience, not the control. */
export function validateEnquiry(
  type: EnquiryType,
  raw: Record<string, unknown>,
): { ok: true; data: EnquiryInput } | { ok: false; errors: EnquiryErrors } {
  const errors: EnquiryErrors = {};

  const serviceSlug = text(raw.service);
  if (serviceSlug && !getService(serviceSlug)) errors.service = "Choose a service from the list.";

  const fullName = text(raw.fullName);
  if (fullName.length < 2) errors.fullName = "Enter your name.";
  else if (fullName.length > 120) errors.fullName = "Use 120 characters or fewer.";

  const phone = text(raw.phone);
  const digits = phone.replace(/\D/g, "");
  if (!phone) errors.phone = "Enter a phone number we can reach you on.";
  else if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 9 || digits.length > 15)
    errors.phone = "Enter a valid phone number, for example 0712 345 678.";

  const email = text(raw.email);
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))
    errors.email = "Enter a valid email address, or leave it empty.";

  const location = text(raw.location);
  if (location.length < 2) errors.location = "Enter the town or area of the site.";
  else if (location.length > 160) errors.location = "Use 160 characters or fewer.";

  const details = typeof raw.details === "string" ? raw.details.trim() : "";
  if (details.length < 10) errors.details = "Describe what you need in a sentence or two.";
  else if (details.length > 2000) errors.details = "Use 2,000 characters or fewer.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: { type, serviceSlug: serviceSlug || null, fullName, phone, email: email || null, location, details },
  };
}
