import type { SerializedInvoice } from "@/lib/types/invoices";

export function formatCurrency(amount: number, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
  }).format(typeof date === "string" ? new Date(date) : date);
}

export function buildInvoiceWhatsAppMessage(invoice: SerializedInvoice) {
  const lines = [
    `Invoice ${invoice.invoiceNumber || invoice.id.slice(-6).toUpperCase()}`,
    `Client: ${invoice.client.name}`,
    `Date: ${formatDate(invoice.invoiceDate)}`,
    `Subtotal: ${formatCurrency(invoice.subtotal)}`,
    `GST (${invoice.gstPercent}%): ${formatCurrency(invoice.gst)}`,
    `Final Amount: ${formatCurrency(invoice.finalAmount)}`,
  ];

  return lines.join("\n");
}

export function enquireInvoiceWhatsAppMessage() {
  return `Hello, I would like to enquire about your Invoice Generator service. Please share the details and onboarding process. Thank you!`;
}
