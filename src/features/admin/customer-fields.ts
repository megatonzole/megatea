export type CustomerInput = {
  full_name: string;
  organisation: string | null;
  phone: string;
  email: string | null;
  location: string | null;
  notes: string | null;
};

const clean = (value: FormDataEntryValue | null) => String(value ?? "").trim().replace(/\s+/g, " ");

export function parseCustomer(
  formData: FormData,
): { ok: true; data: CustomerInput } | { ok: false; fieldErrors: Record<string, string> } {
  const fieldErrors: Record<string, string> = {};
  const full_name = clean(formData.get("full_name"));
  const organisation = clean(formData.get("organisation"));
  const phone = clean(formData.get("phone"));
  const email = clean(formData.get("email"));
  const location = clean(formData.get("location"));
  const notes = String(formData.get("notes") ?? "").trim();

  if (full_name.length < 2 || full_name.length > 120) fieldErrors.full_name = "Enter the customer's name (2 to 120 characters).";
  if (organisation.length > 160) fieldErrors.organisation = "Use 160 characters or fewer.";
  const digits = phone.replace(/\D/g, "");
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 9 || digits.length > 15)
    fieldErrors.phone = "Enter a valid phone number, for example 0712 345 678.";
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))
    fieldErrors.email = "Enter a valid email address, or leave it empty.";
  if (location.length > 160) fieldErrors.location = "Use 160 characters or fewer.";
  if (notes.length > 4000) fieldErrors.notes = "Use 4,000 characters or fewer.";

  if (Object.keys(fieldErrors).length) return { ok: false, fieldErrors };
  return {
    ok: true,
    data: {
      full_name,
      organisation: organisation || null,
      phone,
      email: email || null,
      location: location || null,
      notes: notes || null,
    },
  };
}
