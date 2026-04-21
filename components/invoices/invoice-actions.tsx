import Link from "next/link";

import { DownloadInvoicePdfButton } from "@/components/invoices/download-invoice-pdf-button";
import { WhatsAppShareButton } from "@/components/invoices/whatsapp-share-button";
import type { SerializedInvoice } from "@/lib/types/invoices";

export function InvoiceActions({ invoice }: { invoice: SerializedInvoice }) {
  return (
    <div className="flex flex-wrap gap-3">
      <DownloadInvoicePdfButton invoice={invoice} />
      <WhatsAppShareButton invoice={invoice} />
      <Link
        className="inline-flex h-11 items-center justify-center rounded-full border border-orange-200 px-5 text-sm font-medium text-slate-700 transition hover:bg-orange-50"
        href={`/invoices/${invoice.id}`}
      >
        View details
      </Link>
    </div>
  );
}
