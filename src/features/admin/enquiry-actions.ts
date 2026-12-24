"use server";

import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import type { FormState } from "@/components/ui/action-form";
import { requireStaff } from "@/lib/auth";
import { sessionClient } from "@/lib/supabase/server";
import { type EnquiryStatus, enquiryStatuses } from "./status";

export async function setEnquiryStatus(id: string, _state: FormState, formData: FormData): Promise<FormState> {
  await requireStaff();
  const status = String(formData.get("status")) as EnquiryStatus;
  if (!enquiryStatuses.includes(status)) return { error: "Choose a status." };

  const supabase = await sessionClient();
  const { data, error } = await supabase
    .from("enquiries")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select("id");
  if (error || data.length === 0) return { error: "The status could not be changed. Please try again." };
  refresh();
  return { ok: "Status saved." };
}

export async function addEnquiryNote(id: string, _state: FormState, formData: FormData): Promise<FormState> {
  const user = await requireStaff();
  const body = String(formData.get("body") ?? "").trim();
  if (!body) return { error: "The note was not added.", fieldErrors: { body: "Write a note first." } };
  if (body.length > 4000) return { error: "The note was not added.", fieldErrors: { body: "Use 4,000 characters or fewer." } };

  const supabase = await sessionClient();
  const { error } = await supabase.from("enquiry_notes").insert({ enquiry_id: id, author_id: user.id, body });
  if (error) return { error: "The note could not be added. Please try again." };
  refresh();
  return { ok: "Note added." };
}

/** Creates a customer record from the enquiry's contact details and links the two. */
export async function createCustomerFromEnquiry(id: string): Promise<FormState> {
  const user = await requireStaff();
  const supabase = await sessionClient();
  const { data: enquiry } = await supabase
    .from("enquiries")
    .select("full_name, phone, email, location, customer_id")
    .eq("id", id)
    .maybeSingle();
  if (!enquiry) return { error: "This enquiry no longer exists." };
  if (enquiry.customer_id) redirect(`/admin/customers/${enquiry.customer_id}`);

  const { data: customer, error } = await supabase
    .from("customers")
    .insert({
      full_name: enquiry.full_name,
      phone: enquiry.phone,
      email: enquiry.email,
      location: enquiry.location,
      created_by: user.id,
    })
    .select("id")
    .single();
  if (error) return { error: "The customer could not be created. Please try again." };

  const { error: linkError } = await supabase
    .from("enquiries")
    .update({ customer_id: customer.id, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (linkError) return { error: "The customer was created but could not be linked to this enquiry." };
  redirect(`/admin/customers/${customer.id}`);
}

export async function linkEnquiryToCustomer(id: string, customerId: string): Promise<FormState> {
  await requireStaff();
  const supabase = await sessionClient();
  const { data, error } = await supabase
    .from("enquiries")
    .update({ customer_id: customerId, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select("id");
  if (error || data.length === 0) return { error: "The enquiry could not be linked. Please try again." };
  refresh();
  return { ok: "Linked to customer." };
}
