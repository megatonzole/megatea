import localFont from "next/font/local";

// Exact faces required by the design system. Never substitute look-alikes.
export const universalis = localFont({
  src: [{ path: "../fonts/UniversalisADFStd-Bold.otf", weight: "700", style: "normal" }],
  variable: "--font-universalis",
  display: "swap",
});

export const cantarell = localFont({
  src: [
    { path: "../fonts/cantarell-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/cantarell-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cantarell",
  display: "swap",
});
