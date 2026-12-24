import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ExternalLinkIcon, SignOutIcon } from "@/components/icons";
import { signOut } from "@/features/auth/actions";
import { requireStaff } from "@/lib/auth";
import { company } from "@/lib/company";
import { AdminNav } from "./admin-nav";

export const metadata: Metadata = { title: { default: "Dashboard", template: "%s | Megaton dashboard" } };

const roleLabel = { administrator: "Administrator", staff: "Staff" };

async function Shell({ children }: { children: React.ReactNode }) {
  const user = await requireStaff();
  return (
    <div className="flex min-h-full flex-1 flex-col lg:flex-row">
      <aside className="bg-navy p-3 text-white lg:w-64 lg:shrink-0 lg:p-4">
        <p className="px-3 pb-3 font-heading text-xl font-bold">{company.shortName} dashboard</p>
        <AdminNav isAdmin={user.role === "administrator"} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2 sm:px-6">
          <p className="min-w-0 truncate">
            <span className="font-bold">{user.fullName ?? user.email}</span>{" "}
            <span className="text-text-muted">({roleLabel[user.role]})</span>
          </p>
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex min-h-11 items-center gap-1 font-bold hover:text-primary">
              View website <ExternalLinkIcon size={16} aria-hidden />
            </Link>
            <form action={signOut}>
              <button type="submit" className="inline-flex min-h-11 items-center gap-1 font-bold hover:text-primary">
                <SignOutIcon size={20} aria-hidden /> Sign out
              </button>
            </form>
          </div>
        </div>
        <main id="main" className="min-w-0 flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

function ShellSkeleton() {
  return (
    <div className="flex min-h-full flex-1 flex-col lg:flex-row" aria-busy="true">
      <div className="h-16 bg-navy lg:h-auto lg:w-64" />
      <div className="flex-1 p-6">
        <div className="h-8 w-48 animate-pulse rounded-control bg-surface" />
        <div className="mt-6 h-64 animate-pulse rounded-card bg-surface" />
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
