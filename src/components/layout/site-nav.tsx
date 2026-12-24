"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AboutIcon, GalleryIcon, NavHomeIcon, ServicesIcon } from "@/components/icons";

// The same four destinations everywhere: a top bar from tablet width up,
// a bottom bar on phones (within reach of the thumb).
const links = [
  { href: "/", label: "Home", icon: NavHomeIcon },
  { href: "/services", label: "Services", icon: ServicesIcon },
  { href: "/gallery", label: "Gallery", icon: GalleryIcon },
  { href: "/about", label: "About us", icon: AboutIcon },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex items-center gap-8">
        {links.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center border-b-4 px-1 text-base font-bold transition-colors duration-200 ${
                  active ? "border-primary text-primary" : "border-transparent text-text hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-header pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgb(11_38_59/0.12)] md:hidden"
    >
      <ul className="grid grid-cols-4">
        {links.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 border-t-4 text-xs font-bold ${
                  active ? "border-primary text-primary" : "border-transparent text-text"
                }`}
              >
                <link.icon size={22} aria-hidden />
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
