import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ActionForm, SubmitButton, TextField } from "@/components/ui/action-form";
import { signIn } from "@/features/auth/actions";
import { company } from "@/lib/company";

export const metadata: Metadata = { title: "Staff sign-in" };

export default function SignInPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
      <Link href="/" className="mx-auto" aria-label={`${company.name} home`}>
        <Image src="/megaton-logo.svg" alt={company.name} width={864} height={166} priority unoptimized className="h-12 w-auto" />
      </Link>
      <div className="mt-8 rounded-card border border-border bg-surface p-6">
        <h1 className="text-2xl">Staff sign-in</h1>
        <p className="mt-1 text-text-muted">For Megaton staff. Accounts are created by an administrator.</p>
        <div className="mt-5">
          <ActionForm action={signIn}>
            <TextField name="email" label="Email" type="email" inputMode="email" autoComplete="username" required />
            <TextField name="password" label="Password" type="password" autoComplete="current-password" required />
            <SubmitButton pendingLabel="Signing in">Sign in</SubmitButton>
          </ActionForm>
        </div>
      </div>
    </main>
  );
}
