import Link from "next/link";

import { auth } from "@/auth";
import { InvoiceListTable } from "@/components/invoices/invoice-list-table";
import { getPaginatedInvoicesForUser } from "@/lib/invoices/data";

function getFirstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function getPositiveInteger(value: string | undefined, fallback: number) {
  const parsedValue = Number.parseInt(value ?? "", 10);

  if (!Number.isFinite(parsedValue) || parsedValue < 1) {
    return fallback;
  }

  return parsedValue;
}

export default async function InvoicesPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await auth();
  const userId = session?.user?.id ?? "";
  const resolvedSearchParams = (await searchParams) ?? {};
  const page = getPositiveInteger(getFirstValue(resolvedSearchParams.page), 1);
  const pageSize = getPositiveInteger(getFirstValue(resolvedSearchParams.pageSize), 10);
  const search = getFirstValue(resolvedSearchParams.search)?.trim() ?? "";
  const from = getFirstValue(resolvedSearchParams.from) ?? "";
  const to = getFirstValue(resolvedSearchParams.to) ?? "";

  const { invoices, totalItems } = await getPaginatedInvoicesForUser({
    userId,
    page,
    pageSize,
    search,
    from,
    to,
  });

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  return (
    <section className="space-y-6">
      <div className="rounded-[32px] border border-dashed border-orange-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
              Invoices
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950">Search and manage invoice history</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Filter by customer name or invoice date, then use the same reusable table actions to
              view, download, and share invoices.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              className="inline-flex h-12 items-center justify-center rounded-full border border-orange-200 px-6 text-base font-medium text-slate-700 transition hover:bg-orange-50"
              href="/settings"
            >
              Admin settings
            </Link>
            <Link
              className="inline-flex h-12 items-center justify-center rounded-full bg-orange-500 px-6 text-base font-semibold text-white transition hover:bg-orange-600"
              href="/invoices/new"
            >
              New invoice
            </Link>
          </div>
        </div>

        <form className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,0.7fr))]">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Customer search</span>
            <input
              className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base text-slate-900 outline-none transition focus:border-orange-400 focus:bg-white"
              defaultValue={search}
              name="search"
              placeholder="Search by client name"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">From</span>
            <input
              className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base text-slate-900 outline-none transition focus:border-orange-400 focus:bg-white"
              defaultValue={from}
              name="from"
              type="date"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">To</span>
            <input
              className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base text-slate-900 outline-none transition focus:border-orange-400 focus:bg-white"
              defaultValue={to}
              name="to"
              type="date"
            />
          </label>

          <div className="flex items-end gap-3">
            <input name="pageSize" type="hidden" value={pageSize} />
            <button
              className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-slate-950 px-5 text-base font-semibold text-white transition hover:bg-slate-800"
              type="submit"
            >
              Apply filters
            </button>
            <Link
              className="inline-flex h-12 items-center justify-center rounded-full border border-orange-200 px-5 text-base font-medium text-slate-700 transition hover:bg-orange-50"
              href="/invoices"
            >
              Reset
            </Link>
          </div>
        </form>
      </div>

      <InvoiceListTable
        currentPage={page}
        currentPageSize={pageSize}
        description="Invoice history stays paginated and responsive, with the same actions available across the dashboard and list view."
        emptyMessage="No invoices match the current filters."
        invoices={invoices}
        pathname="/invoices"
        searchParams={{
          search,
          from,
          to,
        }}
        title="Invoice list"
        totalItems={totalItems}
        totalPages={totalPages}
      />
    </section>
  );
}
