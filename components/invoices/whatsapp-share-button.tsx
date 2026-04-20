import Link from "next/link";
import { MessageCircleMore } from "lucide-react";

import { buildInvoiceWhatsAppMessage } from "@/lib/invoices/formatters";
import type { SerializedInvoice } from "@/lib/types/invoices";

export function WhatsAppShareButton({ invoice }: { invoice: SerializedInvoice }) {
  const href = `https://wa.me/?text=${encodeURIComponent(buildInvoiceWhatsAppMessage(invoice))}`;

  return (
    <Link
      className="inline-flex h-11 items-center justify-center rounded-full border border-green-200 bg-green-50 px-5 text-sm font-medium text-green-700 transition hover:bg-green-100"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircleMore className="mr-2 h-4 w-4" />
      Share on WhatsApp
    </Link>
  );
}
