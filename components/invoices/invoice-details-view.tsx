import { InvoiceSummaryCard } from "@/components/invoices/invoice-summary-card";
import type { SerializedInvoice } from "@/lib/types/invoices";

export function InvoiceDetailsView({ invoice }: { invoice: SerializedInvoice }) {
  return (
    <section className="space-y-4">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
          Invoice details
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">
          {invoice.invoiceNumber || `Invoice ${invoice.id.slice(-6).toUpperCase()}`}
        </h1>
      </div>

      <InvoiceSummaryCard invoice={invoice} />
    </section>
  );
}
