import type { Types } from "mongoose";

type InvoiceLike = {
  _id: Types.ObjectId | string;
  userId: Types.ObjectId | string;
  clientId: Types.ObjectId | string;
  clientSnapshot?: {
    name: string;
    phone?: string;
  } | null;
  invoiceNumber?: string;
  invoiceDate: Date | string;
  items: Array<{
    name: string;
    description?: string;
    hsnCode?: string;
    quantity: number;
    weight: number;
  }>;
  goldRate: number;
  makingCharges: number;
  wastageCost: number;
  gstPercent: number;
  totalWeight: number;
  goldPrice: number;
  making: number;
  wastage: number;
  subtotal: number;
  gst: number;
  finalAmount: number;
  notes?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
};

export function serializeInvoice(invoice: InvoiceLike) {
  return {
    id: invoice._id.toString(),
    userId: invoice.userId.toString(),
    clientId: invoice.clientId.toString(),
    client: {
      name: invoice.clientSnapshot?.name ?? "",
      phone: invoice.clientSnapshot?.phone ?? "",
    },
    invoiceNumber: invoice.invoiceNumber ?? "",
    invoiceDate: new Date(invoice.invoiceDate).toISOString(),
    items: invoice.items.map((item) => ({
      name: item.name,
      description: item.description ?? "",
      hsnCode: item.hsnCode ?? "",
      quantity: item.quantity,
      weight: item.weight,
    })),
    goldRate: invoice.goldRate,
    makingCharges: invoice.makingCharges,
    wastageCost: invoice.wastageCost,
    gstPercent: invoice.gstPercent,
    totalWeight: invoice.totalWeight,
    goldPrice: invoice.goldPrice,
    making: invoice.making,
    wastage: invoice.wastage,
    subtotal: invoice.subtotal,
    gst: invoice.gst,
    finalAmount: invoice.finalAmount,
    notes: invoice.notes ?? "",
    createdAt: new Date(invoice.createdAt).toISOString(),
    updatedAt: new Date(invoice.updatedAt).toISOString(),
  };
}
