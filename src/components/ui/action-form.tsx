"use client";

import { createContext, useActionState, useContext, useEffect, useRef, startTransition } from "react";
import { ErrorIcon, ProcessingIcon, SuccessIcon } from "@/components/icons";
import { buttonClass } from "./button";

export type FormState = {
  ok?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
};

const FormContext = createContext<{ state: FormState; pending: boolean }>({ state: {}, pending: false });

/**
 * A form bound to a server action. Entries are kept when the action reports
 * errors; messages are announced and field errors appear beside their fields.
 */
export function ActionForm({
  action,
  children,
  className = "space-y-5",
  resetOnSuccess = false,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  children: React.ReactNode;
  className?: string;
  resetOnSuccess?: boolean;
}) {
  const [state, dispatch, pending] = useActionState(action, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && resetOnSuccess) formRef.current?.reset();
  }, [state, resetOnSuccess]);

  return (
    <form
      ref={formRef}
      noValidate
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => dispatch(data));
      }}
    >
      <FormContext value={{ state, pending }}>
        {state.error ? (
          <p role="alert" className="flex gap-2 rounded-control border border-error p-3 text-error">
            <ErrorIcon size={20} aria-hidden className="mt-0.5 shrink-0" />
            {state.error}
          </p>
        ) : null}
        {state.ok ? (
          <p role="status" className="flex gap-2 rounded-control border border-success p-3 text-success">
            <SuccessIcon size={20} aria-hidden className="mt-0.5 shrink-0" />
            {state.ok}
          </p>
        ) : null}
        {children}
      </FormContext>
    </form>
  );
}

export function SubmitButton({
  children,
  pendingLabel = "Saving",
  variant = "primary",
}: {
  children: React.ReactNode;
  pendingLabel?: string;
  variant?: "primary" | "secondary";
}) {
  const { pending } = useContext(FormContext);
  return (
    <button type="submit" disabled={pending} className={buttonClass(variant)}>
      {pending ? <ProcessingIcon size={20} aria-hidden className="animate-spin" /> : null}
      {pending ? pendingLabel : children}
    </button>
  );
}

export const inputClass =
  "mt-1 min-h-11 w-full rounded-control border border-wave-deep bg-surface px-3 py-2 text-base aria-invalid:border-error";

type FieldProps = {
  name: string;
  label: string;
  optional?: boolean;
  hint?: string;
};

function FieldShell({ name, label, optional, hint, children }: FieldProps & { children: (props: object) => React.ReactNode }) {
  const error = useContext(FormContext).state.fieldErrors?.[name];
  const describedBy = [hint ? `${name}-hint` : null, error ? `${name}-error` : null].filter(Boolean).join(" ");
  return (
    <div>
      <label htmlFor={name} className="font-bold">
        {label} {optional ? <span className="font-normal text-text-muted">(optional)</span> : null}
      </label>
      {hint ? (
        <p id={`${name}-hint`} className="text-sm text-text-muted">
          {hint}
        </p>
      ) : null}
      {children({ id: name, name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy || undefined })}
      {error ? (
        <p id={`${name}-error`} className="mt-1 flex items-start gap-1 text-error">
          <ErrorIcon size={16} aria-hidden className="mt-1 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextField({
  name,
  label,
  optional,
  hint,
  ...input
}: FieldProps & Omit<React.ComponentProps<"input">, "name" | "id" | "className">) {
  return (
    <FieldShell name={name} label={label} optional={optional} hint={hint}>
      {(props) => <input {...input} {...props} className={inputClass} />}
    </FieldShell>
  );
}

export function TextAreaField({
  name,
  label,
  optional,
  hint,
  ...input
}: FieldProps & Omit<React.ComponentProps<"textarea">, "name" | "id" | "className">) {
  return (
    <FieldShell name={name} label={label} optional={optional} hint={hint}>
      {(props) => <textarea rows={4} {...input} {...props} className={inputClass} />}
    </FieldShell>
  );
}

export function SelectField({
  name,
  label,
  optional,
  hint,
  children,
  ...input
}: FieldProps & Omit<React.ComponentProps<"select">, "name" | "id" | "className">) {
  return (
    <FieldShell name={name} label={label} optional={optional} hint={hint}>
      {(props) => (
        <select {...input} {...props} className={inputClass}>
          {children}
        </select>
      )}
    </FieldShell>
  );
}
