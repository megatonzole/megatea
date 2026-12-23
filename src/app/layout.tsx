import type { Metadata, Viewport } from "next";
import { cantarell, universalis } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Megaton Water & Energy Solutions Ltd",
    template: "%s | Megaton Water & Energy Solutions Ltd",
  },
  // The site is not launched. Remove once the owner approves publication.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-KE" className={`${universalis.variable} ${cantarell.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
