"use client";

import Link from "next/link";
import { useActionState } from "react";

import { AuthSubmitButton } from "@/components/auth/auth-submit-button";

interface AuthField {
  autoComplete?: string;
  label: string;
  name: string;
  placeholder: string;
  type?: "email" | "password" | "tel" | "text";
}

interface AuthFormProps {
  action: (state: { error?: string }, formData: FormData) => Promise<{ error?: string }>;
  description: string;
  fields: AuthField[];
  footerHref: string;
  footerLabel: string;
  footerText: string;
  pendingLabel: string;
  redirectTo?: string;
  submitLabel: string;
  title: string;
}

const initialState: { error?: string } = {};

export function AuthForm({
  action,
  description,
  fields,
  footerHref,
  footerLabel,
  footerText,
  pendingLabel,
  redirectTo,
  submitLabel,
  title,
}: AuthFormProps) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <div className="rounded-[28px] border border-dashed border-orange-200 bg-white p-6 shadow-[0_24px_80px_rgba(251,146,60,0.12)] sm:p-8">
      <div className="space-y-2">
        <p className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-orange-600">
          Jewellery Billing
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">{title}</h1>
        <p className="text-sm leading-6 text-slate-600">{description}</p>
      </div>

      <form action={formAction} className="mt-8 space-y-4">
        {redirectTo ? <input name="redirectTo" type="hidden" value={redirectTo} /> : null}

        {fields.map((field) => (
          <label className="block space-y-2" htmlFor={field.name} key={field.name}>
            <span className="text-sm font-medium text-slate-700">{field.label}</span>
            <input
              autoComplete={field.autoComplete}
              className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base text-slate-900 outline-none transition focus:border-orange-400 focus:bg-white"
              id={field.name}
              name={field.name}
              placeholder={field.placeholder}
              required
              type={field.type ?? "text"}
            />
          </label>
        ))}

        {state.error ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.error}
          </p>
        ) : null}

        <AuthSubmitButton idleLabel={submitLabel} pendingLabel={pendingLabel} />
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        {footerText}{" "}
        <Link className="font-semibold text-orange-600 hover:text-orange-700" href={footerHref}>
          {footerLabel}
        </Link>
      </p>
    </div>
  );
}
