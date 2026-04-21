import { InvoiceActions } from "@/components/invoices/invoice-actions";
import { formatCurrency, formatDate } from "@/lib/invoices/formatters";
import type { SerializedInvoice } from "@/lib/types/invoices";

export function InvoiceSummaryCard({ invoice }: { invoice: SerializedInvoice }) {
  return (
    <section className="rounded-[32px] border border-dashed border-orange-200 bg-white p-6 shadow-[0_24px_70px_rgba(251,146,60,0.10)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
            Saved invoice
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            {invoice.invoiceNumber || `Invoice ${invoice.id.slice(-6).toUpperCase()}`}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {invoice.client.name} • {formatDate(invoice.invoiceDate)}
          </p>
        </div>
        <div className="rounded-3xl bg-orange-50 px-4 py-3 text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">
            Final amount
          </p>
          <p className="mt-1 text-2xl font-semibold text-slate-950">
            {formatCurrency(invoice.finalAmount)}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Gold price", formatCurrency(invoice.goldPrice)],
          ["Making", formatCurrency(invoice.making)],
          ["Wastage", formatCurrency(invoice.wastage)],
          ["GST", formatCurrency(invoice.gst)],
        ].map(([label, value]) => (
          <div className="rounded-3xl border border-dashed border-orange-200 bg-[#fffaf5] p-4" key={label}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-3xl border border-dashed border-orange-200 bg-[#fffdf8] p-4">
        <div className="flex items-center justify-between border-b border-dashed border-orange-100 pb-3">
          <p className="text-sm font-semibold text-slate-900">Items</p>
          <p className="text-sm text-slate-600">{invoice.totalWeight.toFixed(2)} g total</p>
        </div>

        <div className="divide-y divide-dashed divide-orange-100">
          {invoice.items.map((item, index) => (
            <div className="flex items-start justify-between gap-4 py-3" key={`${item.name}-${index}`}>
              <div>
                <p className="font-medium text-slate-900">{item.name}</p>
                {item.description ? (
                  <p className="mt-1 text-sm text-slate-500">{item.description}</p>
                ) : null}
              </div>
              <p className="text-sm text-slate-600">
                {item.quantity} x {item.weight.toFixed(2)} g
              </p>
            </div>
          ))}
        </div>
      </div>

      {invoice.notes ? (
        <p className="mt-4 rounded-3xl border border-dashed border-orange-200 bg-white px-4 py-3 text-sm text-slate-600">
          {invoice.notes}
        </p>
      ) : null}

      <div className="mt-6">
        <InvoiceActions invoice={invoice} />
      </div>
    </section>
  );
}
