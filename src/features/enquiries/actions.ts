"use server";

import { type EnquiryErrors, type EnquiryType, enquiryTypes, validateEnquiry } from "./validation";

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: EnquiryErrors; values: Record<string, string> }
  | { status: "failed"; values: Record<string, string> }
  | { status: "sent" };

const fields = ["service", "fullName", "phone", "email", "location", "details"];

export async function submitEnquiry(_previous: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const values = Object.fromEntries(fields.map((name) => [name, String(formData.get(name) ?? "")]));

  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("company") ?? "") !== "") return { status: "sent" };

  const type = String(formData.get("type")) as EnquiryType;
  if (!enquiryTypes.includes(type)) return { status: "failed", values };

  const result = validateEnquiry(type, values);
  if (!result.ok) return { status: "invalid", errors: result.errors, values };

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.error("Enquiry not stored: Supabase environment variables are missing.");
    return { status: "failed", values };
  }

  try {
    const response = await fetch(`${url}/rest/v1/enquiries`, {
      method: "POST",
      headers: {
        apikey: key,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        type: result.data.type,
        service_slug: result.data.serviceSlug,
        full_name: result.data.fullName,
        phone: result.data.phone,
        email: result.data.email,
        location: result.data.location,
        details: result.data.details,
      }),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error(`Enquiry not stored: database answered ${response.status}.`);
      return { status: "failed", values };
    }
  } catch {
    console.error("Enquiry not stored: database could not be reached.");
    return { status: "failed", values };
  }

  return { status: "sent" };
}
