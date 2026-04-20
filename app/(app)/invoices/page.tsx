import Link from "next/link";

export default function InvoicesPage() {
  return (
    <section className="rounded-3xl border border-dashed border-orange-200 bg-white p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
            Invoices
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-950">Invoice history will live here</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            This route is protected and ready for the backend invoice list in the next steps.
          </p>
        </div>

        <Link
          className="inline-flex h-11 items-center justify-center rounded-full bg-orange-500 px-5 text-sm font-semibold text-white transition hover:bg-orange-600"
          href="/invoices/new"
        >
          New invoice
        </Link>
      </div>
    </section>
  );
}
