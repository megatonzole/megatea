const dateTime = new Intl.DateTimeFormat("en-KE", {
  timeZone: "Africa/Nairobi",
  dateStyle: "medium",
  timeStyle: "short",
});

/** Dates are stored in UTC and shown in East Africa Time. */
export function formatDateTime(iso: string): string {
  return `${dateTime.format(new Date(iso))} EAT`;
}
