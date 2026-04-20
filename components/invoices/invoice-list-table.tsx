import Link from "next/link";

import { DataTable, type DataTableColumn } from "@/components/data-table/data-table";
import { PaginationControls } from "@/components/data-table/pagination-controls";
import { InvoiceActions } from "@/components/invoices/invoice-actions";
import { formatCurrency, formatDate } from "@/lib/invoices/formatters";
import type { SerializedInvoice } from "@/lib/types/invoices";

interface InvoiceListTableProps {
  ctaHref?: string;
  ctaLabel?: string;
  currentPage: number;
  currentPageSize: number;
  description: string;
  emptyMessage?: string;
  invoices: SerializedInvoice[];
  pathname: string;
  searchParams?: Record<string, string | undefined>;
  title: string;
  totalItems: number;
  totalPages: number;
}

const columns: DataTableColumn<SerializedInvoice>[] = [
  {
    header: "Invoice",
    key: "invoice",
    render: (invoice) => (
      <div className="min-w-[160px]">
        <p className="font-semibold text-slate-900">
          {invoice.invoiceNumber || `Invoice ${invoice.id.slice(-6).toUpperCase()}`}
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">
          {invoice.items.length} item{invoice.items.length === 1 ? "" : "s"}
        </p>
      </div>
    ),
  },
  {
    header: "Customer",
    key: "customer",
    render: (invoice) => (
      <div className="min-w-[150px]">
        <p className="font-medium text-slate-900">{invoice.client.name}</p>
        <p className="mt-1 text-sm text-slate-500">{invoice.client.phone || "No phone added"}</p>
      </div>
    ),
  },
  {
    header: "Date",
    key: "date",
    render: (invoice) => <span>{formatDate(invoice.invoiceDate)}</span>,
  },
  {
    className: "text-right",
    header: "Amount",
    key: "amount",
    render: (invoice) => (
      <div className="min-w-[120px] text-right">
        <p className="font-semibold text-slate-950">{formatCurrency(invoice.finalAmount)}</p>
        <p className="mt-1 text-xs text-slate-500">GST {invoice.gstPercent}% included</p>
      </div>
    ),
  },
  {
    header: "Weight",
    key: "weight",
    render: (invoice) => <span>{invoice.totalWeight.toFixed(2)} g</span>,
  },
  {
    className: "min-w-[220px]",
    header: "Actions",
    key: "actions",
    render: (invoice) => <InvoiceActions invoice={invoice} />,
  },
];

export function InvoiceListTable({
  ctaHref,
  ctaLabel,
  currentPage,
  currentPageSize,
  description,
  emptyMessage = "No invoices found.",
  invoices,
  pathname,
  searchParams,
  title,
  totalItems,
  totalPages,
}: InvoiceListTableProps) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-4 rounded-[32px] border border-dashed border-orange-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">{title}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-medium text-orange-700">
              {totalItems} invoice{totalItems === 1 ? "" : "s"}
            </span>
            {ctaHref && ctaLabel ? (
              <Link
                className="inline-flex h-11 items-center justify-center rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
                href={ctaHref}
              >
                {ctaLabel}
              </Link>
            ) : null}
          </div>
        </div>

        <div className="space-y-3 md:hidden">
          {invoices.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-orange-200 bg-[#fffdf8] px-4 py-8 text-center text-sm text-slate-500">
              {emptyMessage}
            </div>
          ) : (
            invoices.map((invoice) => (
              <article
                className="rounded-3xl border border-dashed border-orange-200 bg-[#fffdf8] p-4"
                key={invoice.id}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-slate-950">
                      {invoice.invoiceNumber || `Invoice ${invoice.id.slice(-6).toUpperCase()}`}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{invoice.client.name}</p>
                  </div>
                  <div className="rounded-2xl bg-white px-3 py-2 text-right">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Amount</p>
                    <p className="mt-1 text-sm font-semibold text-slate-950">
                      {formatCurrency(invoice.finalAmount)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white px-3 py-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Date</p>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {formatDate(invoice.invoiceDate)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white px-3 py-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Weight</p>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {invoice.totalWeight.toFixed(2)} g
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <InvoiceActions invoice={invoice} />
                </div>
              </article>
            ))
          )}
        </div>

        <div className="hidden md:block">
          <DataTable columns={columns} emptyMessage={emptyMessage} rows={invoices} />
        </div>
      </div>

      <PaginationControls
        page={currentPage}
        pageSize={currentPageSize}
        pathname={pathname}
        searchParams={searchParams}
        totalPages={totalPages}
      />
    </section>
  );
}
