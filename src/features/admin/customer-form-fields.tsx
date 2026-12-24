import { TextAreaField, TextField } from "@/components/ui/action-form";
import type { CustomerInput } from "./customer-fields";

export function CustomerFormFields({ customer }: { customer?: CustomerInput }) {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="full_name" label="Name" required maxLength={120} autoComplete="off" defaultValue={customer?.full_name} />
        <TextField name="organisation" label="Organisation" optional maxLength={160} autoComplete="off" defaultValue={customer?.organisation ?? ""} />
        <TextField name="phone" label="Phone number" type="tel" inputMode="tel" required autoComplete="off" defaultValue={customer?.phone} />
        <TextField name="email" label="Email" type="email" inputMode="email" optional maxLength={254} autoComplete="off" defaultValue={customer?.email ?? ""} />
      </div>
      <TextField name="location" label="Location (town or area)" optional maxLength={160} autoComplete="off" defaultValue={customer?.location ?? ""} />
      <TextAreaField name="notes" label="Notes" optional maxLength={4000} defaultValue={customer?.notes ?? ""} />
    </>
  );
}
