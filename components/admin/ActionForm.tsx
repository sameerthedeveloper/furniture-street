"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/lib/admin/actions";
import { btnDark } from "./ui";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={btnDark}>
      {pending ? "Saving…" : label}
    </button>
  );
}

/** A form wired to a server action, with its result shown under the button. */
export function ActionForm({
  action,
  submit = "Save",
  children,
  className = "",
  encType,
}: {
  action: (state: FormState, fd: FormData) => Promise<FormState>;
  submit?: string;
  children: React.ReactNode;
  className?: string;
  encType?: "multipart/form-data";
}) {
  const [state, run] = useActionState(action, null);
  return (
    <form action={run} className={className} encType={encType}>
      {children}
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Submit label={submit} />
        <p role="status" aria-live="polite" className={`text-[0.875rem] ${state?.error ? "text-[#b00020]" : "text-soft"}`}>
          {state?.error ?? state?.ok ?? ""}
        </p>
      </div>
    </form>
  );
}

/** A small button that asks first, for deletes. */
export function ConfirmButton({ label, question, className }: { label: string; question: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={className}
      onClick={(e) => {
        if (!window.confirm(question)) e.preventDefault();
      }}
    >
      {label}
    </button>
  );
}
