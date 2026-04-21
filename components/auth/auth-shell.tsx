import type { ReactNode } from "react";

import Link from "next/link";

interface AuthShellProps {
  children: ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(251,146,60,0.16),_transparent_32%),linear-gradient(180deg,#fff7ed_0%,#ffffff_45%,#fffaf5_100%)]">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="max-w-xl py-8 lg:py-0">
          <Link
            className="inline-flex items-center gap-3 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 backdrop-blur"
            href="/"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-sm font-bold text-white">
              JB
            </span>
            Jewellery Billing SaaS
          </Link>

          <div className="mt-8 space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-600">
              Built for jewellers
            </p>
            <h2 className="text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
              Manage GST invoices, clients, and billing history from one place.
            </h2>
            <p className="max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
              Secure sign-in, private invoice data, and a simple mobile-first workflow for
              day-to-day jewellery billing.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ["Private data", "Each account only sees its own invoices."],
              ["Quick billing", "Large form fields and fewer clicks for staff."],
              ["GST ready", "Editable GST with backend-backed records."],
            ].map(([title, copy]) => (
              <div
                className="rounded-3xl border border-dashed border-orange-200 bg-white/70 p-4"
                key={title}
              >
                <p className="text-sm font-semibold text-slate-900">{title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full max-w-md py-8 lg:py-0">{children}</div>
      </div>
    </div>
  );
}
