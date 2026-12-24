import type { ReactNode } from "react";

// Nearly full width: 95% of the viewport (92% on phones), capped for very large screens.
// Long text keeps its own max-width inside.
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-[92%] max-w-[1840px] sm:w-[95%] ${className}`}>{children}</div>;
}
