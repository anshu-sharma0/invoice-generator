import Link from "next/link";

import { auth } from "@/auth";
import { InvoiceListTable } from "@/components/invoices/invoice-list-table";
import { formatCurrency } from "@/lib/invoices/formatters";
import { getInvoiceDashboardSummary, getPaginatedInvoicesForUser } from "@/lib/invoices/data";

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

export default async function DashboardPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await auth();
  const userId = session?.user?.id ?? "";
  const resolvedSearchParams = (await searchParams) ?? {};
  const page = getPositiveInteger(getFirstValue(resolvedSearchParams.page), 1);
  const pageSize = getPositiveInteger(getFirstValue(resolvedSearchParams.pageSize), 5);

  const [{ activeClients, monthRevenue, totalInvoices, totalRevenue }, { invoices, totalItems }] =
    await Promise.all([
      getInvoiceDashboardSummary(userId),
      getPaginatedInvoicesForUser({
        userId,
        page,
        pageSize,
      }),
    ]);

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  return (
    <section className="space-y-6">
      <div className="rounded-[32px] border border-dashed border-orange-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
              Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950">Billing overview for your workspace</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Track revenue, active clients, and your latest invoices from one place. Settings,
              invoice creation, and history now stay connected.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              className="inline-flex h-12 items-center justify-center rounded-full bg-orange-500 px-6 text-base font-semibold text-white transition hover:bg-orange-600"
              href="/invoices/new"
            >
              New invoice
            </Link>
            <Link
              className="inline-flex h-12 items-center justify-center rounded-full border border-orange-200 px-6 text-base font-medium text-slate-700 transition hover:bg-orange-50"
              href="/settings"
            >
              Admin settings
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Total invoices", `${totalInvoices}`],
          ["Total revenue", formatCurrency(totalRevenue)],
          ["This month", formatCurrency(monthRevenue)],
          ["Active clients", `${activeClients}`],
        ].map(([label, value]) => (
          <div className="rounded-[28px] border border-dashed border-orange-200 bg-white p-5" key={label}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
            <p className="mt-3 text-2xl font-semibold text-slate-950">{value}</p>
          </div>
        ))}
      </div>

      <InvoiceListTable
        ctaHref="/invoices"
        ctaLabel="View all invoices"
        currentPage={page}
        currentPageSize={pageSize}
        description="Your latest invoices are shown here with mobile-friendly cards on small screens and a full action table on larger screens."
        invoices={invoices}
        pathname="/dashboard"
        searchParams={{}}
        title="Recent invoices"
        totalItems={totalItems}
        totalPages={totalPages}
      />
    </section>
  );
}
