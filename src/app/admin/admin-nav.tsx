"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AccountIcon,
  ContentIcon,
  CustomersIcon,
  DashboardIcon,
  EnquiriesIcon,
  ServicesIcon,
  UsersIcon,
} from "@/components/icons";

const items = [
  { href: "/admin", label: "Dashboard", icon: DashboardIcon, adminOnly: false },
  { href: "/admin/enquiries", label: "Enquiries", icon: EnquiriesIcon, adminOnly: false },
  { href: "/admin/customers", label: "Customers", icon: CustomersIcon, adminOnly: false },
  { href: "/admin/services", label: "Services", icon: ServicesIcon, adminOnly: true },
  { href: "/admin/content", label: "Website content", icon: ContentIcon, adminOnly: true },
  { href: "/admin/users", label: "Users", icon: UsersIcon, adminOnly: true },
  { href: "/admin/account", label: "My account", icon: AccountIcon, adminOnly: false },
];

export function AdminNav({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {items
          .filter((item) => isAdmin || !item.adminOnly)
          .map((item) => {
            const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-control px-3 font-bold whitespace-nowrap transition-colors duration-200 ${
                    active ? "bg-primary text-on-primary" : "text-white hover:bg-white/10"
                  }`}
                >
                  <item.icon size={20} aria-hidden />
                  {item.label}
                </Link>
              </li>
            );
          })}
      </ul>
    </nav>
  );
}
