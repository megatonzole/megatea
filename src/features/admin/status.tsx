import { EnquiriesIcon, PendingIcon, SuccessIcon } from "@/components/icons";

export const enquiryStatuses = ["new", "in_progress", "closed"] as const;
export type EnquiryStatus = (typeof enquiryStatuses)[number];

export const statusLabel: Record<EnquiryStatus, string> = {
  new: "New",
  in_progress: "In progress",
  closed: "Closed",
};

export const typeLabel: Record<string, string> = {
  quotation: "Quotation",
  site_assessment: "Site assessment",
};

const styles: Record<EnquiryStatus, string> = {
  new: "bg-navy text-white",
  in_progress: "bg-aqua-200 text-navy",
  closed: "bg-green-grey text-navy",
};

const icons = { new: EnquiriesIcon, in_progress: PendingIcon, closed: SuccessIcon };

/** Status is always text plus an icon, never colour alone. */
export function StatusBadge({ status }: { status: EnquiryStatus }) {
  const Icon = icons[status];
  return (
    <span className={`inline-flex items-center gap-1 rounded-control px-2 py-1 text-sm font-bold whitespace-nowrap ${styles[status]}`}>
      <Icon size={16} aria-hidden />
      {statusLabel[status]}
    </span>
  );
}
