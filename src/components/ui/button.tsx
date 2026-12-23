import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-5 py-2 text-base font-bold transition-colors duration-200 disabled:cursor-not-allowed disabled:bg-disabled";

const variants = {
  primary: "bg-primary text-on-primary hover:bg-navy",
  secondary: "border-2 border-primary bg-surface text-primary hover:border-navy hover:text-navy",
} as const;

type Variant = keyof typeof variants;

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`.trim();
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
