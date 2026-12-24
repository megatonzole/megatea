"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About us" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items = links.map((link) => {
    const active = isActive(pathname, link.href);
    return (
      <li key={link.href}>
        <Link
          href={link.href}
          aria-current={active ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={`flex min-h-11 items-center border-b-4 px-1 text-base font-bold transition-colors duration-200 ${
            active ? "border-primary text-primary" : "border-transparent text-text hover:text-primary"
          }`}
        >
          {link.label}
        </Link>
      </li>
    );
  });

  return (
    <>
      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex items-center gap-8">{items}</ul>
      </nav>

      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-control text-text md:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <CloseIcon size={24} aria-hidden /> : <MenuIcon size={24} aria-hidden />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full z-20 border-b border-border bg-header px-4 pb-4 md:hidden"
        >
          <ul className="flex flex-col">{items}</ul>
        </nav>
      ) : null}
    </>
  );
}
